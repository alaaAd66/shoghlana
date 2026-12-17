-- ============================================================
-- شغلانة · صلاحية قراءة السيرة الذاتية
-- اتطبّق على البرودكشن 2026-12-17
--
-- القاعدة: صاحب السيرة، أو شركة وصلها تقديم من الشخص ده واشتراكها ساري،
-- أو الأدمن. مفيش أي حد تاني — ولا زائر.
-- ============================================================

create or replace function public.can_read_cv(p_name text)
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select public.is_admin()
      or exists (select 1 from public.profiles p where p.cv_path = p_name and p.id = auth.uid())
      -- الشركة اللي وصلها تقديم من صاحب السيرة: تقرا سيرته الحالية (من غير شرط اشتراك — موافقة صاحب المنصة)
      or exists (
           select 1
             from public.profiles p
             join public.applications a on a.seeker_id = p.id
             join public.jobs j on j.id = a.job_id
            where p.cv_path = p_name
              and public.my_company_id() is not null
              and j.company_id = public.my_company_id()
         )
      -- أو السيرة المرفقة بتقديم قديم (نسخة وقت التقديم)
      or exists (
           select 1
             from public.applications a
             join public.jobs j on j.id = a.job_id
            where a.cv_path = p_name
              and public.my_company_id() is not null
              and j.company_id = public.my_company_id()
         );
$$;
revoke all on function public.can_read_cv(text) from public, anon;
grant execute on function public.can_read_cv(text) to authenticated;

-- المالك بس يقدر يحذف سيرته (عشان استبدال الملف يلغي الوصول للقديم)
do $do$ begin
  if exists (select 1 from information_schema.schemata where schema_name = 'storage') then
    execute $p$ drop policy if exists cvs_delete on storage.objects $p$;
    execute $p$ create policy cvs_delete on storage.objects for delete to authenticated
      using (bucket_id = 'cvs' and (storage.foldername(name))[1] = auth.uid()::text) $p$;
  end if;
end $do$;
