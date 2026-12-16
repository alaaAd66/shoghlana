-- شغلانة · تقوية الأمان (قرارات صاحب التطبيق)
-- 1) أي شركة جديدة بتتعمل من مستخدم بتبقى مستنية موافقة الأدمن، ومبتنشرش فرص قبلها.
-- 2) أعمدة البروفايل الحساسة (vip / vip_until / invite_code / role / suspended) مفيش حد يغيّرها غير الأدمن.
-- 3) تليفون الشركة مش مقروء للزوار من غير تسجيل دخول.

-- ---------- 1) اعتماد الشركات ----------
alter table public.companies add column if not exists approved boolean not null default false;

-- اللي موجود بالفعل (داتا تجريبية واللي الأدمن ضافه) بيتعتمد مرة واحدة
update public.companies set approved = true where approved is distinct from true;

create or replace function public.jobs_require_approved_company()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if not exists (
    select 1 from public.companies c
     where c.id = new.company_id and (c.approved or public.is_admin())
  ) then
    raise exception 'الشركة لسه مستنية موافقة الإدارة ومش قادرة تنشر فرص';
  end if;
  return new;
end $$;

drop trigger if exists jobs_approved on public.jobs;
create trigger jobs_approved before insert on public.jobs
  for each row execute function public.jobs_require_approved_company();

-- ---------- 2) قفل أعمدة البروفايل ----------
create or replace function public.profiles_guard_cols()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  -- الأدمن بيغيّر، والمنح التلقائي للـVIP بيمرر علم خاص
  if public.is_admin() or coalesce(current_setting('shoghlana.allow_vip', true), '0') = '1' then
    return new;
  end if;
  new.role        := old.role;
  new.vip         := old.vip;
  new.vip_until   := old.vip_until;
  new.invite_code := old.invite_code;
  new.suspended   := old.suspended;
  new.created_at  := old.created_at;
  return new;
end $$;

drop trigger if exists profiles_guard on public.profiles;
create trigger profiles_guard before update on public.profiles
  for each row execute function public.profiles_guard_cols();

-- ---------- 3) منح الدعوات بيمرر العلم ----------
create or replace function public.referral_grant()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  inviter public.profiles%rowtype;
  cnt int;
  base timestamptz;
begin
  if coalesce(new.invited_by, '') = '' then return new; end if;

  select * into inviter from public.profiles
   where invite_code is not null and upper(invite_code) = upper(new.invited_by) limit 1;
  if not found then return new; end if;
  if inviter.id = new.id then return new; end if;

  select count(*) into cnt from public.profiles where upper(invited_by) = upper(inviter.invite_code);

  base := greatest(now(), coalesce(inviter.vip_until, now()));
  perform set_config('shoghlana.allow_vip', '1', true);

  if cnt >= 3 and not exists (select 1 from public.referral_grants g where g.profile_id = inviter.id and g.tier = 3) then
    insert into public.referral_grants (profile_id, tier, days) values (inviter.id, 3, 7);
    update public.profiles set vip = true, vip_until = base + interval '7 days' where id = inviter.id;
    base := base + interval '7 days';
  end if;

  if cnt >= 10 and not exists (select 1 from public.referral_grants g where g.profile_id = inviter.id and g.tier = 10) then
    insert into public.referral_grants (profile_id, tier, days) values (inviter.id, 10, 30);
    update public.profiles set vip = true, vip_until = base + interval '30 days' where id = inviter.id;
  end if;

  perform set_config('shoghlana.allow_vip', '0', true);
  return new;
end $$;

-- ---------- 4) تليفون الشركة للزوار ----------
revoke select (phone) on public.companies from anon;
notify pgrst, 'reload schema';

select (select count(*) from public.companies where approved is false) as pending_companies,
       (select count(*) from public.companies) as companies_total,
       (select count(*) from pg_trigger where tgname in ('jobs_approved','profiles_guard')) as new_triggers;
