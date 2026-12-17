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

-- ٢) أرقام المتقدمين: الأدمن، أو الشركة صاحبة الفرصة اللي وصلها التقديم
--    (موافقة صاحب المنصة: من غير شرط اشتراك — الرقم بيتفتح للشركة اللي الشخص قدّم عندها بس)
--    السيرة لسه للمشترك بس.
create or replace function public.job_applicants(p_job uuid)
returns table (
  application_id uuid, seeker_id uuid, name text, headline text, district text,
  vip boolean, applied_at timestamptz, phone_masked text, phone text, cv_path text, locked boolean
)
language plpgsql stable security definer set search_path = public, pg_temp as $$
declare
  v_company uuid;
  v_mine uuid;
  v_owner_ok boolean;
begin
  select j.company_id into v_company from public.jobs j where j.id = p_job;
  if v_company is null then return; end if;

  v_mine := public.my_company_id();
  /* مقارنة آمنة مع NULL: قبل كده أي حساب من غير شركة كان بيعدّي الشرط ويشوف القايمة */
  v_owner_ok := public.is_admin() or (v_mine is not null and v_company = v_mine);
  if not v_owner_ok then return; end if;

  return query
    select a.id, a.seeker_id, p.name, coalesce(p.headline,''), coalesce(p.district,''),
           p.vip, a.created_at,
           left(coalesce(coalesce(a.phone, p.phone),''),3) || '•••••••',
           coalesce(a.phone, p.phone),
           case when public.is_admin() or public.company_active(v_company) then a.cv_path else null end,
           false
      from public.applications a
      join public.profiles p on p.id = a.seeker_id
     where a.job_id = p_job
     order by p.vip desc, a.created_at asc;
end $$;
revoke all on function public.job_applicants(uuid) from public, anon;
grant execute on function public.job_applicants(uuid) to authenticated;
