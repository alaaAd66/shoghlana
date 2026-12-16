-- ============================================================
-- شغلانة · التواصل على واتساب
-- الشركة بتشوف المتقدمين على فرصها، والرقم والسيرة بيتفتحوا
-- بس لما اشتراكها ساري. القفل على السيرفر مش في الشاشة.
-- ============================================================

-- ١) الشركة صاحبة الفرصة تشوف التقديمات حتى لو اشتراكها مش ساري
drop policy if exists applications_read on public.applications;
create policy applications_read on public.applications for select to authenticated
  using (
    seeker_id = auth.uid()
    or public.is_admin()
    or exists (
      select 1 from public.jobs j
       where j.id = applications.job_id
         and j.company_id = public.my_company_id()
    )
  );

-- ٢) الرقم والسيرة مش مقروءين من الجدول لأي عميل.
--    بييجوا من public.job_applicants() بس، وهي بتفتحهم للشركة المشتركة.
revoke select on public.applications from authenticated, anon;
grant select (id, job_id, seeker_id, status, created_at) on public.applications to authenticated;

-- ٣) مفتاح «تفعيل الاشتراك» اللي بيتحكم فيه من لوحة المطور
create or replace function public.subs_enforced()
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select coalesce((select value in ('on','true','1') from public.app_settings where key = 'subs_gate'), false);
$$;

create or replace function public.company_can_see(p_company uuid)
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select public.is_admin()
      or (p_company is not null and p_company = public.my_company_id()
          and (not public.subs_enforced() or public.company_active(p_company)));
$$;

insert into public.app_settings (key, value, updated_at) values ('subs_gate','off', now())
  on conflict (key) do nothing;
