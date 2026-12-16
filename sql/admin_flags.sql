-- شارة الحساب وعلامة VIP على البوست/الفرصة — بيد الأدمن بس
alter table public.profiles add column if not exists badge boolean not null default false;
alter table public.profiles add column if not exists badge_at timestamptz;
alter table public.posts    add column if not exists vip boolean not null default false;
alter table public.jobs     add column if not exists vip boolean not null default false;

-- الحساب: الشارة ما تتغيّرش إلا من أدمن
create or replace function public.profiles_guard_badge()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if public.is_admin() then return new; end if;
  new.badge    := old.badge;
  new.badge_at := old.badge_at;
  return new;
end $$;
drop trigger if exists profiles_guard_badge on public.profiles;
create trigger profiles_guard_badge before update on public.profiles
  for each row execute function public.profiles_guard_badge();

-- البوست: علامة VIP ما تتغيّرش إلا من أدمن
create or replace function public.posts_guard_vip()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if public.is_admin() then return new; end if;
  new.vip := old.vip;
  return new;
end $$;
drop trigger if exists posts_guard_vip on public.posts;
create trigger posts_guard_vip before update on public.posts
  for each row execute function public.posts_guard_vip();

-- الفرصة: نفس القفل
create or replace function public.jobs_guard_vip()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if public.is_admin() then return new; end if;
  new.vip := old.vip;
  return new;
end $$;
drop trigger if exists jobs_guard_vip on public.jobs;
create trigger jobs_guard_vip before update on public.jobs
  for each row execute function public.jobs_guard_vip();

-- إشعار بكلام بسيط لما الأدمن يمنح الشارة أو VIP
create or replace function public.on_badge_granted()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if new.badge and not coalesce(old.badge, false) then
    perform public.notify(new.id, 'badge', 'خدت شارة شغلانة',
      'شارة بتظهر جنب اسمك على منشوراتك وصفحة شركتك وكروت الفرص.', '#/me');
  elsif old.badge and not new.badge then
    perform public.notify(new.id, 'badge', 'الشارة اتشالت',
      'الشارة اللي كانت جنب اسمك اتشالت.', '#/me');
  end if;
  return new;
end $$;
drop trigger if exists profiles_badge_notify on public.profiles;
create trigger profiles_badge_notify after update of badge on public.profiles
  for each row execute function public.on_badge_granted();

create or replace function public.on_post_vip()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if new.vip and not coalesce(old.vip, false) and new.author_id is not null then
    perform public.notify(new.author_id, 'badge', 'منشورك بقى VIP',
      'منشورك ظاهر فوق المنشورات التانية في المنشورات.', '#/posts');
  end if;
  return new;
end $$;
drop trigger if exists posts_vip_notify on public.posts;
create trigger posts_vip_notify after update of vip on public.posts
  for each row execute function public.on_post_vip();

create or replace function public.on_job_vip()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
declare v_owner uuid;
begin
  if new.vip and not coalesce(old.vip, false) then
    select owner_id into v_owner from public.companies where id = new.company_id;
    if v_owner is not null then
      perform public.notify(v_owner, 'badge', 'فرصتك بقى VIP',
        'الفرصة ظاهرة فوق الفرص التانية على لوحة الفرص.', '#/board');
    end if;
  end if;
  return new;
end $$;
drop trigger if exists jobs_vip_notify on public.jobs;
create trigger jobs_vip_notify after update of vip on public.jobs
  for each row execute function public.on_job_vip();
