-- ============================================================
-- شغلانة · الإشعارات
-- جدول واحد بيخدم الاتجاهين:
--   • للإدارة: تسجيل جديد، شركة جديدة، تقديم جديد، اشتراك اتفعّل
--   • للمستخدم: رد على رسالته، أو تغيّر حالة تقديمه
-- كل الكتابة بتحصل من triggers (security definer)، مفيش insert policy.
-- ============================================================

create table if not exists public.notifications (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.profiles(id) on delete cascade,
  kind       text not null,
  title      text not null,
  body       text,
  link       text,
  read       boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists notifications_user_idx on public.notifications (user_id, read, created_at desc);

alter table public.notifications enable row level security;

drop policy if exists notif_read on public.notifications;
create policy notif_read on public.notifications for select to authenticated
  using (user_id = auth.uid());

drop policy if exists notif_update on public.notifications;
create policy notif_update on public.notifications for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------- كتابة إشعار ----------
create or replace function public.notify(p_user uuid, p_kind text, p_title text, p_body text default null, p_link text default null)
returns void language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if p_user is null then return; end if;
  insert into public.notifications (user_id, kind, title, body, link)
  values (p_user, p_kind, p_title, p_body, p_link);
end $$;

create or replace function public.notify_admins(p_kind text, p_title text, p_body text default null, p_link text default null)
returns void language plpgsql security definer set search_path = public, pg_temp as $$
declare r record;
begin
  for r in select id from public.profiles where role = 'admin' loop
    perform public.notify(r.id, p_kind, p_title, p_body, p_link);
  end loop;
end $$;

-- ---------- ١) مستخدم جديد ----------
create or replace function public.on_profile_created()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
begin
  perform public.notify_admins('signup', 'مستخدم جديد سجل',
    coalesce(new.name, 'مستخدم') || ' · ' || coalesce(new.role, 'seeker'), '#/admin');
  return new;
end $$;
drop trigger if exists on_profile_created on public.profiles;
create trigger on_profile_created after insert on public.profiles
  for each row execute function public.on_profile_created();

-- ---------- ٢) شركة جديدة ----------
create or replace function public.on_company_created()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
begin
  perform public.notify_admins('company', 'شركة جديدة سجلت',
    new.name || coalesce(' · ' || new.district, ''), '#/admin');
  return new;
end $$;
drop trigger if exists on_company_created on public.companies;
create trigger on_company_created after insert on public.companies
  for each row execute function public.on_company_created();

-- ---------- ٣) تقديم جديد: للشركة وللإدارة ----------
create or replace function public.on_application_created()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
declare v_job text; v_co uuid; v_owner uuid; v_name text;
begin
  select j.title, j.company_id, c.owner_id into v_job, v_co, v_owner
    from public.jobs j left join public.companies c on c.id = j.company_id
   where j.id = new.job_id;
  select name into v_name from public.profiles where id = new.seeker_id;

  if v_owner is not null then
    perform public.notify(v_owner, 'application', 'تقديم جديد على ' || coalesce(v_job, 'فرصة'),
      coalesce(v_name, 'باحث') || ' قدّم على الفرصة', '#/applicants');
  end if;
  perform public.notify_admins('application', 'تقديم جديد',
    coalesce(v_name, 'باحث') || ' على ' || coalesce(v_job, 'فرصة'), '#/admin');
  return new;
end $$;
drop trigger if exists on_application_created on public.applications;
create trigger on_application_created after insert on public.applications
  for each row execute function public.on_application_created();

-- ---------- ٤) رسالة جديدة: للطرف التاني في الشات ----------
create or replace function public.on_message_created()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
declare v_seeker uuid; v_owner uuid; v_job text;
begin
  select t.seeker_id, c.owner_id, j.title into v_seeker, v_owner, v_job
    from public.threads t
    left join public.companies c on c.id = t.company_id
    left join public.jobs j on j.id = t.job_id
   where t.id = new.thread_id;

  if new.sender_id = v_seeker then
    if v_owner is not null then
      perform public.notify(v_owner, 'message', 'رسالة جديدة من متقدم',
        coalesce(v_job, 'شات') || ': ' || left(new.body, 80), '#/threads');
    end if;
  else
    perform public.notify(v_seeker, 'message', 'رد جديد من الشركة',
      coalesce(v_job, 'شات') || ': ' || left(new.body, 80), '#/threads');
  end if;
  return new;
end $$;
drop trigger if exists on_message_created on public.messages;
create trigger on_message_created after insert on public.messages
  for each row execute function public.on_message_created();

-- ---------- ٥) اشتراك اتفعّل ----------
create or replace function public.on_subscription_active()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
declare v_co text;
begin
  if new.status = 'active' and coalesce(old.status, '') <> 'active' then
    select name into v_co from public.companies where id = new.company_id;
    perform public.notify_admins('subscription', 'اشتراك اتفعّل',
      coalesce(v_co, 'شركة') || ' · ' || new.plan || ' · لحد ' || new.ends_at::text, '#/admin');
  end if;
  return new;
end $$;
drop trigger if exists on_subscription_active on public.subscriptions;
create trigger on_subscription_active after insert or update on public.subscriptions
  for each row execute function public.on_subscription_active();

-- ---------- ٦) حالة التقديم اتغيرت: للباحث ----------
create or replace function public.on_application_status()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
declare v_job text;
begin
  if new.status is distinct from old.status then
    select title into v_job from public.jobs where id = new.job_id;
    perform public.notify(new.seeker_id, 'application_status',
      'حالة تقديمك اتغيرت: ' || new.status,
      coalesce(v_job, 'فرصة'), '#/applications');
  end if;
  return new;
end $$;
drop trigger if exists on_application_status on public.applications;
create trigger on_application_status after update on public.applications
  for each row execute function public.on_application_status();
