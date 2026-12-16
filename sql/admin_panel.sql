-- ============================================================
--  شغلانة · لوحة المطور (إضافة على ملف shoghlana.sql)
--  شغّله مرة واحدة في Supabase → SQL Editor
--  بيعمل: إيقاف/تفعيل الحسابات، تعديل وحذف أي فرصة،
--          أسعار الباقات من الداتابيز، وكلام التطبيق.
-- ============================================================

-- ---------- 1) أعمدة الإيقاف ----------
alter table public.profiles  add column if not exists suspended boolean not null default false;
alter table public.companies add column if not exists suspended boolean not null default false;

-- ---------- 2) هل الحساب موقوف؟ ----------
create or replace function public.is_suspended()
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select coalesce((select p.suspended from public.profiles p where p.id = auth.uid()), false);
$$;

-- ---------- 3) إعدادات وكلام التطبيق ----------
create table if not exists public.app_settings (
  key        text primary key,
  value      text not null default '',
  updated_at timestamptz not null default now()
);
alter table public.app_settings enable row level security;

drop policy if exists app_settings_read on public.app_settings;
create policy app_settings_read on public.app_settings for select to anon, authenticated using (true);

drop policy if exists app_settings_write on public.app_settings;
create policy app_settings_write on public.app_settings for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

insert into public.app_settings (key, value) values
  ('hero_title', 'شغل في القاهرة، من غير وسيط'),
  ('hero_sub',   'فرص شغل ومنشورات من كل مناطق القاهرة، من الجروبات اللي الشغل بيتوه فيها. دوّر، قدّم، وكلّم صاحب الشغل على طول.'),
  ('notice',     '')
on conflict (key) do nothing;

-- ---------- 4) صلاحيات المطور ----------
-- الحسابات: الأدمن يعدّل أي بروفايل (الإيقاف والتفعيل)
drop policy if exists profiles_admin_update on public.profiles;
create policy profiles_admin_update on public.profiles for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- الشركات: الأدمن يعدّل أي شركة (موجود في الأصل، بس بنتأكد)
drop policy if exists companies_admin_update on public.companies;
create policy companies_admin_update on public.companies for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- الفرص: الأدمن يحذف أي فرصة، والشركة تحذف فرصها
drop policy if exists jobs_delete on public.jobs;
create policy jobs_delete on public.jobs for delete to authenticated
  using (public.is_admin() or company_id = public.my_company_id());

-- الباقات: الأدمن يعدّل السعر والمدة والاسم
drop policy if exists plans_admin_write on public.plans;
create policy plans_admin_write on public.plans for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- الشركات: الأدمن يضيف شركة من غير ما يبقى صاحبها
drop policy if exists companies_insert_self on public.companies;
create policy companies_insert_self on public.companies for insert to authenticated
  with check (owner_id = auth.uid() or public.is_admin());

-- العقود: الأدمن يقرا الكل (موجود) ويقدر يمسح عقد غلط
-- وكمان يقدر يكتب عقد لأي شركة (مش بس لشركته)
drop policy if exists contracts_insert_admin on public.contracts;
create policy contracts_insert_admin on public.contracts for insert to authenticated
  with check (public.is_admin());

drop policy if exists contracts_admin_delete on public.contracts;
create policy contracts_admin_delete on public.contracts for delete to authenticated
  using (public.is_admin());

-- الاشتراكات: الأدمن يمسح اشتراك غلط كمان
drop policy if exists subs_admin_delete on public.subscriptions;
create policy subs_admin_delete on public.subscriptions for delete to authenticated
  using (public.is_admin());

-- ---------- 5) الحساب الموقوف ما يقدرش يكتب ----------
-- سياسات تقييدية: بتتضاف على الموجود، ومش بتلغي حاجة
drop policy if exists not_suspended_applications on public.applications;
create policy not_suspended_applications on public.applications as restrictive
  for insert to authenticated with check (not public.is_suspended());

drop policy if exists not_suspended_jobs on public.jobs;
create policy not_suspended_jobs on public.jobs as restrictive
  for insert to authenticated with check (not public.is_suspended());

drop policy if exists not_suspended_messages on public.messages;
create policy not_suspended_messages on public.messages as restrictive
  for insert to authenticated with check (not public.is_suspended());

drop policy if exists not_suspended_threads on public.threads;
create policy not_suspended_threads on public.threads as restrictive
  for insert to authenticated with check (not public.is_suspended());

drop policy if exists not_suspended_posts on public.posts;
create policy not_suspended_posts on public.posts as restrictive
  for insert to authenticated with check (not public.is_suspended());

drop policy if exists not_suspended_contracts on public.contracts;
create policy not_suspended_contracts on public.contracts as restrictive
  for insert to authenticated with check (not public.is_suspended());

-- ---------- 6) الصلاحيات على الجدول الجديد ----------
grant select on public.app_settings to anon, authenticated;
grant insert, update, delete on public.app_settings to authenticated;

-- ---------- 7) فحص سريع ----------
select 'profiles.suspended' as item, count(*)::text as value from information_schema.columns
 where table_schema='public' and table_name='profiles' and column_name='suspended'
union all
select 'app_settings rows', count(*)::text from public.app_settings
union all
select 'policies', count(*)::text from pg_policies where schemaname='public';
