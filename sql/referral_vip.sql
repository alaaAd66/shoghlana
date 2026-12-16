-- ============================================================
-- شغلانة · برنامج دعوة الباحثين + VIP
-- 3 دعوات = أسبوع VIP · 10 دعوات = شهر VIP · والتراكم بيضيف مش بيستبدل
-- الوظائف المقفولة (vip_only) مش بتظهر لحد مش VIP — القفل في RLS
-- شغّله مرة واحدة بعد marketers_guard.sql
-- ============================================================

-- ---------- 1) الأعمدة ----------
alter table public.profiles add column if not exists vip_until timestamptz;
alter table public.jobs     add column if not exists vip_only  boolean not null default false;

-- ---------- 2) هل الحساب VIP دلوقتي؟ ----------
create or replace function public.is_vip()
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select (p.vip and (p.vip_until is null or p.vip_until > now()))
                     from public.profiles p where p.id = auth.uid()), false)
$$;
grant execute on function public.is_vip() to anon, authenticated;

-- ---------- 3) الوظائف المقفولة: RLS ----------
drop policy if exists jobs_read on public.jobs;
create policy jobs_read on public.jobs for select to anon, authenticated
  using (
    (status = 'open' or company_id = public.my_company_id() or public.is_admin())
    and (
      not vip_only
      or public.is_vip()
      or company_id = public.my_company_id()
      or public.is_admin()
    )
  );

-- ---------- 4) سجل المنح (عشان مفيش منحة بتتكرر) ----------
create table if not exists public.referral_grants (
  profile_id uuid not null references public.profiles(id) on delete cascade,
  tier       int  not null,
  days       int  not null,
  granted_at timestamptz not null default now(),
  primary key (profile_id, tier)
);
alter table public.referral_grants enable row level security;
drop policy if exists referral_grants_own on public.referral_grants;
create policy referral_grants_own on public.referral_grants for select to authenticated
  using (profile_id = auth.uid() or public.is_admin());
grant select on public.referral_grants to authenticated;
grant all on public.referral_grants to authenticated;

-- ---------- 5) المنح نفسها ----------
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
  if inviter.id = new.id then return new; end if;             -- مفيش دعوة لنفسه

  select count(*) into cnt from public.profiles where upper(invited_by) = upper(inviter.invite_code);

  base := greatest(now(), coalesce(inviter.vip_until, now()));

  -- 3 دعوات = أسبوع
  if cnt >= 3 and not exists (select 1 from public.referral_grants g where g.profile_id = inviter.id and g.tier = 3) then
    insert into public.referral_grants (profile_id, tier, days) values (inviter.id, 3, 7);
    update public.profiles set vip = true, vip_until = base + interval '7 days' where id = inviter.id;
    base := base + interval '7 days';
  end if;

  -- 10 دعوات = شهر
  if cnt >= 10 and not exists (select 1 from public.referral_grants g where g.profile_id = inviter.id and g.tier = 10) then
    insert into public.referral_grants (profile_id, tier, days) values (inviter.id, 10, 30);
    update public.profiles set vip = true, vip_until = base + interval '30 days' where id = inviter.id;
  end if;

  return new;
end $$;

drop trigger if exists profiles_referral on public.profiles;
create trigger profiles_referral after insert or update of invited_by on public.profiles
  for each row execute function public.referral_grant();

-- ---------- 6) صفحة تقدّم الدعوات ----------
create or replace function public.my_referral_stats()
returns json language plpgsql security definer set search_path = public as $$
declare
  me public.profiles%rowtype;
  cnt int;
begin
  select * into me from public.profiles where id = auth.uid();
  if not found then return json_build_object('found', false); end if;

  select count(*) into cnt from public.profiles
   where me.invite_code is not null and upper(invited_by) = upper(me.invite_code);

  return json_build_object(
    'found', true,
    'code', me.invite_code,
    'count', cnt,
    'to_week', greatest(0, 3 - cnt),
    'to_month', greatest(0, 10 - cnt),
    'vip', public.is_vip(),
    'vip_until', me.vip_until,
    'next_at', case when cnt < 3 then 3 when cnt < 10 then 10 else null end
  );
end $$;
revoke all on function public.my_referral_stats() from public;
grant execute on function public.my_referral_stats() to authenticated;
