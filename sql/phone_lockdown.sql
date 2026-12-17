-- ============================================================
-- شغلانة · قفل أرقام الموبايل
-- اتطبّق على البرودكشن 2026-12-17
--
-- القاعدة: الرقم بيظهر لصاحبه، ولشركة عندها اشتراك ساري ووصلها تقديم
-- من الشخص ده، وللأدمن. مفيش رقم في أي مكان عام.
-- ============================================================

-- ١) تليفون الشركة مبقاش مقروء لأي مستخدم أو زائر (كان متاح لكل حساب مسجل)
do $do$
declare cols text;
begin
  select string_agg(quote_ident(column_name), ', ') into cols
    from information_schema.columns
   where table_schema='public' and table_name='companies' and column_name <> 'phone';
  execute 'revoke select on public.companies from anon, authenticated';
  execute 'grant select (' || cols || ') on public.companies to anon, authenticated';
end $do$;

-- ٢) أرقام المتقدمين: الأدمن، أو الشركة صاحبة الفرصة وباشتراك ساري بس
create or replace function public.job_applicants(p_job uuid)
returns table (
  application_id uuid, seeker_id uuid, name text, headline text, district text,
  vip boolean, applied_at timestamptz, phone_masked text, phone text, cv_path text, locked boolean
)
language plpgsql stable security definer set search_path = public, pg_temp as $$
declare
  v_company uuid;
  v_ok boolean;
begin
  select j.company_id into v_company from public.jobs j where j.id = p_job;
  if v_company is null then return; end if;
  if not (public.is_admin() or v_company = public.my_company_id()) then return; end if;

  v_ok := public.is_admin() or public.company_active(v_company);

  return query
    select a.id, a.seeker_id, p.name, coalesce(p.headline,''), coalesce(p.district,''),
           p.vip, a.created_at,
           left(coalesce(coalesce(a.phone, p.phone),''),3) || '•••••••',
           case when v_ok then coalesce(a.phone, p.phone) else null end,
           case when v_ok then a.cv_path else null end,
           (not v_ok)
      from public.applications a
      join public.profiles p on p.id = a.seeker_id
     where a.job_id = p_job
     order by p.vip desc, a.created_at asc;
end $$;
revoke all on function public.job_applicants(uuid) from public, anon;
grant execute on function public.job_applicants(uuid) to authenticated;
