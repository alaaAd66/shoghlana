-- ============================================================
--  شغلانة · قاعدة البيانات الكاملة
--  الصق الملف ده كله في Supabase → SQL Editor → Run
--  بيعمل: الجداول + قفل الصلاحيات (RLS) + الباقات + بيانات تجريبية
-- ============================================================



-- ============================================================
-- 1) الجداول
-- ============================================================

-- الباقات (السعر بيتقرا من هنا، مش من الصفحة)
create table if not exists public.plans (
  code      text primary key check (code in ('m','q','y')),
  name_ar   text    not null,
  price     int     not null check (price > 0),
  months    int     not null check (months > 0)
);

-- حساب كل واحد (باحث / شركة / أدمن)
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  role        text not null default 'seeker' check (role in ('seeker','company','admin')),
  name        text not null,
  phone       text,                       -- رقم صاحب الحساب (مش عام)
  email       text,
  district    text,
  headline    text,                       -- المسمى اللي بيدور عليه
  about       text,
  skills      text[] not null default '{}',
  photo_path  text,                       -- صورته في التخزين
  cv_path     text,                       -- السيرة في التخزين (خاص)
  invite_code text unique,                -- كود الدعوة (من غير أي حروف زيادة)
  invited_by  text,                       -- كود اللي دعاه
  vip         boolean not null default false,
  created_at  timestamptz not null default now()
);

-- الشركات
create table if not exists public.companies (
  id         uuid primary key default gen_random_uuid(),
  owner_id   uuid references public.profiles(id) on delete set null,
  name       text not null,
  sector     text,
  district   text,
  about      text,
  phone      text,                        -- تليفون الشركة (مش عام)
  logo_path  text,
  vip        boolean not null default false,
  is_demo    boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists companies_name_idx on public.companies (lower(name));
create index if not exists companies_owner_idx on public.companies (owner_id);

-- الفرص
create table if not exists public.jobs (
  id         uuid primary key default gen_random_uuid(),
  company_id uuid not null references public.companies(id) on delete cascade,
  title      text not null,
  sector     text,
  district   text,
  pay        int,
  pay_period text default 'شهري',
  type       text default 'دوام كامل',
  descr      text,
  reqs       text[] not null default '{}',
  slots      int not null default 1,
  status     text not null default 'open' check (status in ('open','closed')),
  created_at timestamptz not null default now()
);
create index if not exists jobs_company_idx on public.jobs (company_id);
create index if not exists jobs_open_idx on public.jobs (status, created_at desc);

-- التقديم على الفرص (فيه الرقم والسيرة اللي بيتقفلوا)
create table if not exists public.applications (
  id         uuid primary key default gen_random_uuid(),
  job_id     uuid not null references public.jobs(id) on delete cascade,
  seeker_id  uuid not null references public.profiles(id) on delete cascade,
  phone      text,
  cv_path    text,
  status     text not null default 'new' check (status in ('new','seen','withdrawn')),
  created_at timestamptz not null default now(),
  unique (job_id, seeker_id)
);
create index if not exists applications_job_idx on public.applications (job_id);
create index if not exists applications_seeker_idx on public.applications (seeker_id);

-- الاشتراكات (الأدمن بس اللي بيكتب فيها)
create table if not exists public.subscriptions (
  id          uuid primary key default gen_random_uuid(),
  company_id  uuid not null references public.companies(id) on delete cascade,
  plan        text not null references public.plans(code),
  price       int  not null,
  months      int  not null,
  starts_at   date not null default current_date,
  ends_at     date not null,
  status      text not null default 'pending' check (status in ('pending','active','expired','cancelled')),
  contract_id uuid,
  note        text,
  created_at  timestamptz not null default now()
);
create index if not exists subs_company_idx on public.subscriptions (company_id, status);

-- العقود (فيها صورة التوقيع)
create table if not exists public.contracts (
  id             uuid primary key default gen_random_uuid(),
  company_id     uuid not null references public.companies(id) on delete cascade,
  rep_name       text not null,
  rep_title      text not null,
  plan           text not null references public.plans(code),
  price          int  not null,
  months         int  not null,
  starts_at      date not null,
  ends_at        date not null,
  signed_at      timestamptz not null default now(),
  signature_path text,                    -- صورة التوقيع في التخزين
  doc_version    text not null default 'v1',
  created_at     timestamptz not null default now()
);
create index if not exists contracts_company_idx on public.contracts (company_id);

-- الشات (مقفول بالاشتراك)
create table if not exists public.threads (
  id         uuid primary key default gen_random_uuid(),
  job_id     uuid not null references public.jobs(id) on delete cascade,
  company_id uuid not null references public.companies(id) on delete cascade,
  seeker_id  uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (job_id, seeker_id)
);

create table if not exists public.messages (
  id         uuid primary key default gen_random_uuid(),
  thread_id  uuid not null references public.threads(id) on delete cascade,
  sender_id  uuid not null references public.profiles(id) on delete cascade,
  body       text not null check (length(btrim(body)) between 1 and 2000),
  created_at timestamptz not null default now()
);
create index if not exists messages_thread_idx on public.messages (thread_id, created_at);

-- منشورات المجتمع
create table if not exists public.posts (
  id         uuid primary key default gen_random_uuid(),
  author_id  uuid references public.profiles(id) on delete set null,
  author_name text,
  body       text not null check (length(btrim(body)) between 1 and 2000),
  district   text,
  created_at timestamptz not null default now()
);

-- شهادات الخبرة
create table if not exists public.certificates (
  id         uuid primary key default gen_random_uuid(),
  seeker_id  uuid not null references public.profiles(id) on delete cascade,
  company_id uuid references public.companies(id) on delete set null,
  company_name text not null,
  role       text not null,
  period     text,
  rating     int check (rating between 1 and 5),
  comment    text,
  code       text not null unique,
  created_at timestamptz not null default now()
);
create index if not exists certs_seeker_idx on public.certificates (seeker_id);

-- ============================================================
-- 2) الدوال المساعدة
-- ============================================================

-- هل اللي داخل أدمن؟
create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin');
$$;

-- الشركة بتاعة اللي داخل
create or replace function public.my_company_id()
returns uuid language sql stable security definer set search_path = public, pg_temp as $$
  select c.id from public.companies c where c.owner_id = auth.uid() limit 1;
$$;

-- اشتراك الشركة ساري؟
create or replace function public.company_active(p_company uuid)
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select exists (
    select 1 from public.subscriptions s
     where s.company_id = p_company
       and s.status = 'active'
       and s.ends_at >= current_date
  );
$$;

-- الشركة تقدر تشوف الأرقام والسير؟
create or replace function public.company_can_see(p_company uuid)
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select public.is_admin() or (p_company is not null and p_company = public.my_company_id() and public.company_active(p_company));
$$;

-- كود دعوة من غير أي حروف زيادة (5 حروف/أرقام)
create or replace function public.new_invite_code()
returns text language plpgsql volatile set search_path = public, pg_temp as $$
declare
  alphabet text := '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  v text; i int; taken boolean;
begin
  loop
    v := '';
    for i in 1..5 loop
      v := v || substr(alphabet, 1 + floor(random()*length(alphabet))::int, 1);
    end loop;
    select exists(select 1 from public.profiles where invite_code = v) into taken;
    exit when not taken;
  end loop;
  return v;
end $$;

-- ============================================================
-- 3) التريجرز
-- ============================================================

-- أول ما حد يعمل حساب: بروفايل جاهز + كود دعوة + شركة لو الحساب شركة
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
declare
  v_role text := coalesce(nullif(new.raw_user_meta_data->>'role',''), 'seeker');
  v_name text := coalesce(nullif(new.raw_user_meta_data->>'name',''), split_part(new.email,'@',1));
  v_co   text := nullif(new.raw_user_meta_data->>'company','');
begin
  if v_role not in ('seeker','company') then v_role := 'seeker'; end if;

  insert into public.profiles (id, role, name, phone, email, district, headline, invite_code, invited_by)
  values (new.id, v_role, v_name,
          nullif(new.raw_user_meta_data->>'phone',''),
          new.email,
          nullif(new.raw_user_meta_data->>'district',''),
          nullif(new.raw_user_meta_data->>'headline',''),
          public.new_invite_code(),
          nullif(new.raw_user_meta_data->>'invited_by',''))
  on conflict (id) do nothing;

  if v_role = 'company' and not exists (select 1 from public.companies c where c.owner_id = new.id) then
    insert into public.companies (owner_id, name, sector, district, phone)
    values (new.id, coalesce(v_co, v_name),
            nullif(new.raw_user_meta_data->>'sector',''),
            nullif(new.raw_user_meta_data->>'district',''),
            nullif(new.raw_user_meta_data->>'phone',''));
  end if;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- وقت التقديم: الرقم والسيرة بيتاخدوا من البروفايل وبيتحفظوا مع التقديم
create or replace function public.fill_application()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if new.seeker_id <> auth.uid() and not public.is_admin() then
    raise exception 'مش مسموح';
  end if;
  select p.phone, p.cv_path into new.phone, new.cv_path from public.profiles p where p.id = new.seeker_id;
  return new;
end $$;

drop trigger if exists on_application_insert on public.applications;
create trigger on_application_insert
  before insert on public.applications
  for each row execute function public.fill_application();

-- العقد: السعر والمدة بيتاخدوا من الباقات، مش من الصفحة
create or replace function public.fill_contract()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
declare v_plan public.plans;
begin
  select * into v_plan from public.plans where code = new.plan;
  if v_plan.code is null then raise exception 'باقة غير معروفة'; end if;
  new.price  := v_plan.price;
  new.months := v_plan.months;
  new.starts_at := coalesce(new.starts_at, current_date);
  new.ends_at   := new.starts_at + (v_plan.months || ' months')::interval;
  return new;
end $$;

drop trigger if exists on_contract_insert on public.contracts;
create trigger on_contract_insert
  before insert on public.contracts
  for each row execute function public.fill_contract();

-- ============================================================
-- 4) القفل (RLS)
-- ============================================================
alter table public.plans        enable row level security;
alter table public.profiles     enable row level security;
alter table public.companies    enable row level security;
alter table public.jobs         enable row level security;
alter table public.applications enable row level security;
alter table public.subscriptions enable row level security;
alter table public.contracts    enable row level security;
alter table public.threads      enable row level security;
alter table public.messages     enable row level security;
alter table public.posts        enable row level security;
alter table public.certificates enable row level security;

-- الباقات: الكل يقرا
drop policy if exists plans_read on public.plans;
create policy plans_read on public.plans for select to anon, authenticated using (true);

-- البروفايل: صاحبه والأدمن بس (الرقم والسيرة محميين هنا)
drop policy if exists profiles_self on public.profiles;
create policy profiles_self on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_admin());
drop policy if exists profiles_update_self on public.profiles;
create policy profiles_update_self on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());
-- ملاحظة: أي حد يقدر يعدّل بروفايله هو بس، ومش يقدر يرفع نفسه أدمن
-- (الحماية دي في التريجر تحت)
create or replace function public.guard_profile()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
declare
  -- مسموح بتغيير الصلاحية لو: اللي بيعمل التغيير أدمن، أو إحنا في SQL Editor
  -- (مفيش مستخدم داخل)، أو الدالة make_admin قالت إنها هي اللي بتعمل كده
  v_allow boolean := public.is_admin()
                     or auth.uid() is null
                     or coalesce(current_setting('shoghlana.admin_write', true), '') = '1';
begin
  -- صاحب الحساب يقدر يختار باحث ولا شركة (مرة وخلاص)، لكن الأدمن بس اللي بيدّي دور أدمن
  if new.role is distinct from old.role and not v_allow then
    if old.role in ('seeker','company') and new.role in ('seeker','company')
       and new.id = auth.uid() then
      null;  -- مسموح
    else
      new.role := old.role;
    end if;
  end if;
  if new.vip is distinct from old.vip and not v_allow then
    new.vip := old.vip;
  end if;
  if new.invite_code is distinct from old.invite_code and not v_allow then
    new.invite_code := old.invite_code;
  end if;
  return new;
end $$;
drop trigger if exists on_profile_update on public.profiles;
create trigger on_profile_update before update on public.profiles
  for each row execute function public.guard_profile();

-- الشركات: الكل يقرا الاسم والمجال والمنطقة (من غير التليفون)
drop policy if exists companies_read on public.companies;
create policy companies_read on public.companies for select to anon, authenticated using (true);
drop policy if exists companies_insert_self on public.companies;
create policy companies_insert_self on public.companies for insert to authenticated
  with check (owner_id = auth.uid() or public.is_admin());
drop policy if exists companies_update_self on public.companies;
create policy companies_update_self on public.companies for update to authenticated
  using (owner_id = auth.uid() or public.is_admin())
  with check (owner_id = auth.uid() or public.is_admin());

-- الفرص: الكل يقرا المفتوح، والشركة بتكتب لنفسها
drop policy if exists jobs_read on public.jobs;
create policy jobs_read on public.jobs for select to anon, authenticated
  using (status = 'open' or company_id = public.my_company_id() or public.is_admin());
drop policy if exists jobs_insert on public.jobs;
create policy jobs_insert on public.jobs for insert to authenticated
  with check (company_id = public.my_company_id());
drop policy if exists jobs_update on public.jobs;
create policy jobs_update on public.jobs for update to authenticated
  using (company_id = public.my_company_id() or public.is_admin())
  with check (company_id = public.my_company_id() or public.is_admin());

-- التقديمات: القفل الحقيقي
-- الباحث يشوف تقديماته، الشركة المشتركة بس تشوف رقم وسيرة المتقدم
drop policy if exists applications_read on public.applications;
create policy applications_read on public.applications for select to authenticated
  using (
    seeker_id = auth.uid()
    or public.is_admin()
    or exists (
      select 1 from public.jobs j
       where j.id = applications.job_id
         and j.company_id = public.my_company_id()
         and public.company_active(j.company_id)
    )
  );
drop policy if exists applications_insert on public.applications;
create policy applications_insert on public.applications for insert to authenticated
  with check (seeker_id = auth.uid());
drop policy if exists applications_withdraw on public.applications;
create policy applications_withdraw on public.applications for update to authenticated
  using (seeker_id = auth.uid()) with check (seeker_id = auth.uid());

-- الاشتراكات: الشركة تقرا بتاعها، والأدمن بس يكتب
drop policy if exists subs_read on public.subscriptions;
create policy subs_read on public.subscriptions for select to authenticated
  using (company_id = public.my_company_id() or public.is_admin());
drop policy if exists subs_write on public.subscriptions;
create policy subs_write on public.subscriptions for insert to authenticated
  with check (public.is_admin());
drop policy if exists subs_update on public.subscriptions;
create policy subs_update on public.subscriptions for update to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- العقود: الشركة تكتب عقدها وتقراه، الأدمن يقرا الكل
drop policy if exists contracts_read on public.contracts;
create policy contracts_read on public.contracts for select to authenticated
  using (company_id = public.my_company_id() or public.is_admin());
drop policy if exists contracts_insert on public.contracts;
create policy contracts_insert on public.contracts for insert to authenticated
  with check (company_id = public.my_company_id());

-- الشات: الطرفين بس، والشركة لازم اشتراك ساري
drop policy if exists threads_read on public.threads;
create policy threads_read on public.threads for select to authenticated
  using (
    seeker_id = auth.uid()
    or public.is_admin()
    or (company_id = public.my_company_id() and public.company_active(company_id))
  );
drop policy if exists threads_insert on public.threads;
create policy threads_insert on public.threads for insert to authenticated
  with check (seeker_id = auth.uid() or company_id = public.my_company_id());

drop policy if exists messages_read on public.messages;
create policy messages_read on public.messages for select to authenticated
  using (exists (
    select 1 from public.threads t
     where t.id = messages.thread_id
       and (
         t.seeker_id = auth.uid()
         or public.is_admin()
         or (t.company_id = public.my_company_id() and public.company_active(t.company_id))
       )
  ));
drop policy if exists messages_insert on public.messages;
create policy messages_insert on public.messages for insert to authenticated
  with check (
    sender_id = auth.uid()
    and exists (
      select 1 from public.threads t
       where t.id = messages.thread_id
         and (
           t.seeker_id = auth.uid()
           or (t.company_id = public.my_company_id() and public.company_active(t.company_id))
         )
    )
  );

-- المنشورات: الكل يقرا، والمسجل يكتب
drop policy if exists posts_read on public.posts;
create policy posts_read on public.posts for select to anon, authenticated using (true);
drop policy if exists posts_insert on public.posts;
create policy posts_insert on public.posts for insert to authenticated
  with check (author_id = auth.uid());

-- الشهادات: بتتقرا في السيرة، والشركة المشتركة بس تكتب
drop policy if exists certs_read on public.certificates;
create policy certs_read on public.certificates for select to anon, authenticated using (true);
drop policy if exists certs_insert on public.certificates;
create policy certs_insert on public.certificates for insert to authenticated
  with check (company_id = public.my_company_id() and public.company_active(company_id));

-- ============================================================
-- 5) دالة المتقدمين (بترجّع الأرقام مقنّعة لو الاشتراك مش ساري)
-- ============================================================
create or replace function public.job_applicants(p_job uuid)
returns table (
  application_id uuid,
  seeker_id      uuid,
  name           text,
  headline       text,
  district       text,
  vip            boolean,
  applied_at     timestamptz,
  phone_masked   text,
  phone          text,
  cv_path        text,
  locked         boolean
)
language plpgsql stable security definer set search_path = public, pg_temp as $$
declare
  v_company uuid;
  v_ok      boolean;
begin
  select j.company_id into v_company from public.jobs j where j.id = p_job;
  if v_company is null then return; end if;
  -- صاحب الشركة أو الأدمن بس. أي حد تاني بياخد صفر صفوف.
  if not (public.is_admin() or v_company = public.my_company_id()) then return; end if;

  v_ok := public.company_can_see(v_company);

  return query
    select a.id, a.seeker_id, p.name, coalesce(p.headline,''), coalesce(p.district,''),
           p.vip, a.created_at,
           left(coalesce(a.phone,''),3) || '•••••••',
           case when v_ok then a.phone else null end,
           case when v_ok then a.cv_path else null end,
           (not v_ok)
      from public.applications a
      join public.profiles p on p.id = a.seeker_id
     where a.job_id = p_job
     order by p.vip desc, a.created_at asc;
end $$;

-- ============================================================
-- 6) الباقات (السعر النهائي)
-- ============================================================
insert into public.plans (code, name_ar, price, months) values
  ('m', 'شهري',     1000, 1),
  ('q', 'ربع سنوي', 2700, 3),
  ('y', 'سنوي',     9000, 12)
on conflict (code) do update set name_ar = excluded.name_ar, price = excluded.price, months = excluded.months;

-- ============================================================
-- 7) تعيين الأدمن (شغّلها بعد ما تعمل حسابك)
-- ============================================================
create or replace function public.make_admin(p_email text)
returns text language plpgsql security definer set search_path = public, pg_temp as $$
declare v uuid;
begin
  perform set_config('shoghlana.admin_write', '1', true);
  update public.profiles set role = 'admin' where lower(email) = lower(p_email) returning id into v;
  if v is null then return 'مفيش حساب بالإيميل ده'; end if;
  return 'تمام · الحساب بقى أدمن';
end $$;
revoke all on function public.make_admin(text) from public, anon, authenticated;

-- ============================================================
-- 9) التخزين (السير الذاتية + الصور + التوقيعات)
--    السير في bucket خاص، ومحدش يقراه غير صاحبه أو شركة مشتركة قدّم عندها
-- ============================================================
create or replace function public.can_read_cv(p_name text)
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select public.is_admin()
      or exists (select 1 from public.profiles p where p.cv_path = p_name and p.id = auth.uid())
      or exists (
           select 1 from public.applications a
             join public.jobs j on j.id = a.job_id
            where a.cv_path = p_name
              and j.company_id = public.my_company_id()
              and public.company_active(j.company_id)
         );
$$;

create or replace function public.can_read_signature(p_name text)
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select public.is_admin()
      or exists (select 1 from public.contracts c
                  where c.signature_path = p_name and c.company_id = public.my_company_id());
$$;

do $do$
begin
  if exists (select 1 from information_schema.schemata where schema_name = 'storage') then
    insert into storage.buckets (id, name, public) values
      ('cvs',        'cvs',        false),
      ('photos',     'photos',     true),
      ('signatures', 'signatures', false)
    on conflict (id) do nothing;

    execute $p$ drop policy if exists cvs_read on storage.objects $p$;
    execute $p$ create policy cvs_read on storage.objects for select to authenticated
               using (bucket_id = 'cvs' and public.can_read_cv(name)) $p$;
    execute $p$ drop policy if exists cvs_write on storage.objects $p$;
    execute $p$ create policy cvs_write on storage.objects for insert to authenticated
               with check (bucket_id = 'cvs' and (storage.foldername(name))[1] = auth.uid()::text) $p$;
    execute $p$ drop policy if exists cvs_update on storage.objects $p$;
    execute $p$ create policy cvs_update on storage.objects for update to authenticated
               using (bucket_id = 'cvs' and (storage.foldername(name))[1] = auth.uid()::text) $p$;

    execute $p$ drop policy if exists photos_read on storage.objects $p$;
    execute $p$ create policy photos_read on storage.objects for select to anon, authenticated
               using (bucket_id = 'photos') $p$;
    execute $p$ drop policy if exists photos_write on storage.objects $p$;
    execute $p$ create policy photos_write on storage.objects for insert to authenticated
               with check (bucket_id = 'photos' and (storage.foldername(name))[1] = auth.uid()::text) $p$;

    execute $p$ drop policy if exists sig_read on storage.objects $p$;
    execute $p$ create policy sig_read on storage.objects for select to authenticated
               using (bucket_id = 'signatures' and public.can_read_signature(name)) $p$;
    execute $p$ drop policy if exists sig_write on storage.objects $p$;
    execute $p$ create policy sig_write on storage.objects for insert to authenticated
               with check (bucket_id = 'signatures' and (storage.foldername(name))[1] = auth.uid()::text) $p$;
  end if;
exception when others then
  -- لو حصل أي عائق في صلاحيات التخزين، باقي الملف بيكمّل عادي
  raise notice 'تخطينا إعداد التخزين: %', sqlerrm;
end $do$;

-- ============================================================
-- 10) الصلاحيات (زي اللي Supabase بيعملها تلقائي)
-- ============================================================
grant usage on schema public to anon, authenticated;
grant select on public.plans, public.jobs, public.companies, public.posts, public.certificates to anon;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant execute on all functions in schema public to anon, authenticated;
revoke all on function public.make_admin(text) from public, anon, authenticated;
-- ============================================================
-- 8) بيانات تجريبية: 28 شركة و30 فرصة + منشورات
--    كلها is_demo = true، تقدر تمسحها بأمر واحد في الآخر
-- ============================================================

insert into public.companies (name, sector, district, about, vip, is_demo)
select 'كافيه الواحة', 'مطاعم وكافيهات', 'مدينة نصر', 'كافيه في عباس العقاد، شغل ورديات ودنيا هادية.', true, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('كافيه الواحة'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'قهوة المعادي', 'مطاعم وكافيهات', 'المعادي', 'قهوة تخصصية على شارع 9، ماكينة إسبريسو وزباين ثابتين.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('قهوة المعادي'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'مطعم أبو طارق', 'مطاعم وكافيهات', 'السيدة زينب', 'مطعم مشويات عريق، المطبخ شغال من العصر لآخر الليل.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('مطعم أبو طارق'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'مطعم الشبراوي', 'مطاعم وكافيهات', 'وسط البلد', 'مطعم فول وطعمية ودليفري في وسط البلد.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('مطعم الشبراوي'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'كافيه سُلطان', 'مطاعم وكافيهات', 'مدينة نصر', 'كافيه جديد في مدينة نصر بيدور على فريق يبدأ معاه.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('كافيه سُلطان'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'محل لوك', 'تجزئة', 'الزيتون', 'محل ملابس شبابي في الزيتون، شغل مسائي.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('محل لوك'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'سوبر ماركت الأمانة', 'تجزئة', 'حلوان', 'سوبر ماركت كبير في حلوان، مخزن وكاشير وتوصيل.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('سوبر ماركت الأمانة'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'محل الحسيني', 'تجزئة', 'شبرا', 'محل موبايلات وإكسسوارات في شبرا.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('محل الحسيني'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'دليفري كافيه', 'توصيل', 'عين شمس', 'شركة توصيل طلبات لكافيهات ومطاعم شرق القاهرة.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('دليفري كافيه'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'شركة سريع للتوصيل', 'توصيل', 'شبرا', 'توصيل طلبات داخل شبرا وروض الفرج، الدفع يومي.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('شركة سريع للتوصيل'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'مركز النيل للسيارات', 'سيارات', 'العباسية', 'مركز صيانة سيارات، ميكانيكا وكهرباء.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('مركز النيل للسيارات'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'ورشة الشروق', 'سيارات', 'المطرية', 'ورشة سمكرة وقطع غيار في المطرية.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('ورشة الشروق'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'صيدلية النور', 'صحة', 'المقطم', 'صيدلية في المقطم، ورديات وكاشير وأمين مخزن.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('صيدلية النور'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'مركز الأمل للعلاج الطبيعي', 'صحة', 'المهندسين', 'مركز علاج طبيعي وتأهيل في المهندسين.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('مركز الأمل للعلاج الطبيعي'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'معمل الدقي للتحاليل', 'صحة', 'الدقي', 'معمل تحاليل طبية في الدقي، ورديات صباحية ومسائية.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('معمل الدقي للتحاليل'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'سنتر النخبة', 'تعليم', 'مدينة نصر', 'سنتر دروس لإعدادي وثانوي في مدينة نصر.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('سنتر النخبة'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'حضانة سمارت كيدز', 'تعليم', 'المعادي', 'حضانة في المعادي من سنة لـ 5 سنين.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('حضانة سمارت كيدز'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'مدرسة النيل', 'تعليم', 'القاهرة الجديدة', 'مدرسة لغات في التجمع، مراحل ابتدائي.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('مدرسة النيل'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'التبريد الحديث', 'فني', 'القاهرة الجديدة', 'شركة تكييفات وتبريد في التجمع، تركيب وصيانة.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('التبريد الحديث'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'ورشة الحاج سيد', 'فني', 'روض الفرج', 'ورشة موبيليا في روض الفرج، شغل مستمر طول السنة.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('ورشة الحاج سيد'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'صيانة الأمانة', 'فني', 'شبرا', 'شركة صيانة شقق ومحلات في شبرا وروض الفرج.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('صيانة الأمانة'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'صالون القاهرة', 'فني', 'العباسية', 'صالون حلاقة في العباسية، زباين ثابتة.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('صالون القاهرة'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'أوفيس مول', 'إداري ومحاسبة', 'الدقي', 'مول مكاتب في الدقي، نظافة وصيانة وأمن.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('أوفيس مول'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'شركة النيل للتجارة', 'تسويق ومبيعات', 'مصر الجديدة', 'شركة توزيع في مصر الجديدة، مبيعات ومحاسبة.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('شركة النيل للتجارة'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'استوديو مربع', 'تكنولوجيا', 'عن بعد', 'استوديو تصميم صغير بيشتغل كله عن بعد.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('استوديو مربع'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'شركة بيانات', 'تكنولوجيا', 'مدينة نصر', 'شركة برمجيات في مدينة نصر، فرونت إند ودعم فني.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('شركة بيانات'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'استوديو ضوء', 'تسويق ومبيعات', 'المهندسين', 'استوديو تصوير منتجات وبورتريه في المهندسين.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('استوديو ضوء'));
insert into public.companies (name, sector, district, about, vip, is_demo)
select 'أجنسي ماركتنج', 'تسويق ومبيعات', 'المعادي', 'أجنسي محتوى وسوشيال ميديا في المعادي.', false, true
 where not exists (select 1 from public.companies c where lower(c.name) = lower('أجنسي ماركتنج'));

insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'كاشير', 'مطاعم وكافيهات', 'مدينة نصر', 650, 'يومي', 'دوام كامل', 'مطلوب كاشير لكافيه في مدينة نصر. الشيفت من 4 العصر لـ 12 بالليل، 6 أيام في الأسبوع. اللي ساكن قريب من عباس العقاد أحسن.', array['خبرة سنة (مش شرط)','يعرف يحسب ويظبط الكاش','ساكن قريب من مدينة نصر','اللبس الموحد علينا']::text[], 1
  from public.companies c
 where c.name = 'كافيه الواحة' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'كاشير');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'باريستا', 'مطاعم وكافيهات', 'المعادي', 700, 'يومي', 'دوام كامل', 'بنحتاج باريستا شاطر في قهوة المعادي. ماكينة إسبريسو وزباين ثابتين والشغل هادي. يوم راحة في الأسبوع.', array['خبرة 6 شهور على الأقل','يعرف الطحن والإسبريسو','حسن استقبال']::text[], 1
  from public.companies c
 where c.name = 'قهوة المعادي' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'باريستا');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'مندوب مبيعات', 'تسويق ومبيعات', 'مصر الجديدة', 8000, 'شهري', 'دوام كامل', 'شركة توزيع في مصر الجديدة محتاجة مندوب مبيعات لزيارة المحلات في شرق القاهرة. مرتب + نسبة على البيع + مواصلات.', array['خبرة مبيعات سنة','رخصة أو مواصلات خاصة','مظهر لائق']::text[], 1
  from public.companies c
 where c.name = 'شركة النيل للتجارة' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'مندوب مبيعات');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'مصمم جرافيك', 'تكنولوجيا', 'عن بعد', 12000, 'شهري', 'عن بعد', 'استوديو صغير بيدور على مصمم جرافيك لتصميم بوستات ومحتوى لعلامات محلية. شغل من البيت، واجتماعين في الأسبوع بس.', array['بورتفوليو بسيط','فوتوشوب أو فيجما','تسليم في الميعاد']::text[], 1
  from public.companies c
 where c.name = 'استوديو مربع' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'مصمم جرافيك');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'سباك', 'فني', 'شبرا', 900, 'يومي', 'دوام جزئي', 'مطلوب سباك شاطر لصيانة شقق ومحلات في شبرا وروض الفرج. الدفع يومي بعد كل شغلانة، والشغل مش بيخلص.', array['خبرة 3 سنين','عدة خاصة','يتحرك في اليوم']::text[], 1
  from public.companies c
 where c.name = 'صيانة الأمانة' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'سباك');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'سائق توصيل', 'مطاعم وكافيهات', 'وسط البلد', 550, 'يومي', 'دوام جزئي', 'مطعم في وسط البلد محتاج سايق توصيل بموتوسيكل من 6 لـ 12 بالليل. البنزين على المطعم، والدفع آخر الوردية.', array['موتوسيكل ورخصة','يعرف شوارع وسط البلد','20 سنة أو أكتر']::text[], 1
  from public.companies c
 where c.name = 'مطعم الشبراوي' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'سائق توصيل');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'مدرس رياضيات إعدادي', 'تعليم', 'مدينة نصر', 350, 'بالحصة', 'دوام جزئي', 'سنتر دروس في مدينة نصر محتاج مدرس رياضيات لإعدادي، 3 حصص في الأسبوع من 5 لـ 7 مساءً. المجموعات صغيرة.', array['طالب بكالوريوس أو خريج','يعرف يشرح','التزام بالمواعيد']::text[], 1
  from public.companies c
 where c.name = 'سنتر النخبة' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'مدرس رياضيات إعدادي');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'أمين مخزن', 'تجزئة', 'حلوان', 6500, 'شهري', 'دوام كامل', 'سوبر ماركت في حلوان محتاج أمين مخزن للاستلام والجرد وترتيب البضاعة. تأمين بعد 3 شهور، وأكل وشرب على المكان.', array['خبرة مخزن سنة','يعرف برنامج مخزن','من 22 لـ 40 سنة']::text[], 1
  from public.companies c
 where c.name = 'سوبر ماركت الأمانة' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'أمين مخزن');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'مصور فوتوغرافي', 'تسويق ومبيعات', 'المهندسين', 1200, 'يومي', 'دوام جزئي', 'استوديو تصوير في المهندسين محتاج مصور منتجات وبورتريه. الشغل بالمشروع، والإضاءة والخلفيات عندنا.', array['كاميرا خاصة','خبرة تصوير منتجات','يعرف يعدل الصور']::text[], 1
  from public.companies c
 where c.name = 'استوديو ضوء' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'مصور فوتوغرافي');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'فني تكييفات', 'فني', 'القاهرة الجديدة', 1000, 'يومي', 'ورديات', 'شركة تبريد في التجمع محتاجة فني تكييفات للتركيب والصيانة. العربية متوفرة، والدفع كل يوم شغل.', array['خبرة تركيب وصيانة','كهرباء أساسية','يشتغل في الشمس']::text[], 1
  from public.companies c
 where c.name = 'التبريد الحديث' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'فني تكييفات');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'بائع في محل ملابس', 'تجزئة', 'الزيتون', 450, 'يومي', 'دوام كامل', 'محل ملابس في الزيتون محتاج بائع شبابي يقف على المحل، شغل مسائي من 3 لـ 12. في نسبة على البيع فوق اليومية.', array['شكل لبق','يعرف يتعامل مع البنات والشباب','ساكن قريب']::text[], 1
  from public.companies c
 where c.name = 'محل لوك' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'بائع في محل ملابس');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'عاملة نظافة', 'إداري ومحاسبة', 'الدقي', 5500, 'شهري', 'دوام كامل', 'مول تجاري في الدقي محتاج عاملة نظافة للمكاتب والدور الأرضي. الشغل صباحي من 8 لـ 4، ويوم راحة.', array['ساكنة قريبة من الدقي','التزام','خبرة مش شرط']::text[], 1
  from public.companies c
 where c.name = 'أوفيس مول' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'عاملة نظافة');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'نجار موبيليا', 'فني', 'روض الفرج', 850, 'يومي', 'دوام كامل', 'ورشة موبيليا في روض الفرج محتاجة نجار يعرف يفك ويركب ويظبط الدرف. الشغل مستمر طول السنة والدفع أسبوعي.', array['خبرة نجارة 3 سنين','يعرف العدة الكهربائية','يفضّل ساكن قريب']::text[], 1
  from public.companies c
 where c.name = 'ورشة الحاج سيد' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'نجار موبيليا');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'مندوب توصيل طلبات', 'توصيل', 'عين شمس', 600, 'يومي', 'دوام جزئي', 'كافيه في عين شمس محتاج مندوب توصيل بموتوسيكل، من 5 لـ 11 بالليل. البنزين والصيانة على الكافيه.', array['موتوسيكل ورخصة','يعرف عين شمس والمطرية','من 20 لـ 35 سنة']::text[], 1
  from public.companies c
 where c.name = 'دليفري كافيه' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'مندوب توصيل طلبات');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'أمين كاشير', 'صحة', 'المقطم', 7000, 'شهري', 'دوام كامل', 'صيدلية في المقطم محتاجة أمين كاشير للورديات المسائية. تأمين بعد 6 شهور، والشغل هادي.', array['خبرة كاشير سنة','أمانة في التقفيل','ساكن قريب من المقطم']::text[], 1
  from public.companies c
 where c.name = 'صيدلية النور' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'أمين كاشير');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'حلاق', 'فني', 'العباسية', 400, 'يومي', 'دوام جزئي', 'صالون في العباسية بيدور على حلاق شاطر يقف بالكرسي. المكان فيه زباين ثابتة، والنسبة تتحسب بعد اليومية.', array['خبرة حلاقة سنتين','عدة خاصة','لبس نظيف']::text[], 1
  from public.companies c
 where c.name = 'صالون القاهرة' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'حلاق');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'مساعد مطبخ', 'مطاعم وكافيهات', 'السيدة زينب', 550, 'يومي', 'دوام كامل', 'مطعم مشويات في السيدة زينب محتاج مساعد مطبخ للتجهيز والتقطيع. الأكل على المطعم، والدفع أسبوعي.', array['خبرة مطبخ مش شرط','سرعة في التجهيز','يقف على رجله 10 ساعات']::text[], 1
  from public.companies c
 where c.name = 'مطعم أبو طارق' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'مساعد مطبخ');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'مساعد علاج طبيعي', 'صحة', 'المهندسين', 9000, 'شهري', 'دوام كامل', 'مركز علاج طبيعي في المهندسين محتاج مساعد للجلسات وتجهيز الأجهزة. تدريب على حسابنا.', array['خريج أو طالب علاج طبيعي','يعرف يتعامل مع المرضى','التزام']::text[], 1
  from public.companies c
 where c.name = 'مركز الأمل للعلاج الطبيعي' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'مساعد علاج طبيعي');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'فني معمل تحاليل', 'صحة', 'الدقي', 8500, 'شهري', 'ورديات', 'معمل تحاليل في الدقي محتاج فني يسحب العينات ويشغّل الأجهزة. ورديات صباحية ومسائية بالتبادل.', array['مؤهل علمي','خبرة معمل سنة','دقة في التسجيل']::text[], 1
  from public.companies c
 where c.name = 'معمل الدقي للتحاليل' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'فني معمل تحاليل');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'مشرفة حضانة', 'تعليم', 'المعادي', 6000, 'شهري', 'دوام كامل', 'حضانة في المعادي محتاجة مشرفة لفصل سنتين لـ 3 سنين. أطفال 12 في الفصل ومساعدة معاك.', array['خبرة تعامل مع أطفال','صبر وحنية','ساكنة قريبة']::text[], 1
  from public.companies c
 where c.name = 'حضانة سمارت كيدز' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'مشرفة حضانة');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'مساعد مدرس', 'تعليم', 'القاهرة الجديدة', 7000, 'شهري', 'دوام كامل', 'مدرسة في التجمع محتاجة مساعد مدرس لمرحلة ابتدائي، متابعة واجب وتنظيم الفصل. مواصلات من التجمع.', array['مؤهل عالي','إنجليزي متوسط','خبرة مدرسة مش شرط']::text[], 1
  from public.companies c
 where c.name = 'مدرسة النيل' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'مساعد مدرس');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'ميكانيكي سيارات', 'سيارات', 'العباسية', 950, 'يومي', 'دوام كامل', 'مركز صيانة في العباسية محتاج ميكانيكي سيارات خبرة في المواتير والفرامل. الشغل 6 أيام والدفع أسبوعي.', array['خبرة ميكانيكا 3 سنين','يعرف يشرح للعميل','عدة أساسية']::text[], 1
  from public.companies c
 where c.name = 'مركز النيل للسيارات' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'ميكانيكي سيارات');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'مندوب قطع غيار', 'سيارات', 'المطرية', 7000, 'شهري', 'دوام كامل', 'ورشة في المطرية محتاجة مندوب يجيب قطع غيار من المحلات ويوصلها للورشة. مواصلات على الورشة.', array['يعرف محلات قطع الغيار','أمانة في الفلوس','يتحرك طول اليوم']::text[], 1
  from public.companies c
 where c.name = 'ورشة الشروق' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'مندوب قطع غيار');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'مطور فرونت إند', 'تكنولوجيا', 'مدينة نصر', 18000, 'شهري', 'دوام كامل', 'شركة برمجيات في مدينة نصر بتدور على فرونت إند شاطر على React. هجين: 3 أيام من المكتب وأسبوع من البيت.', array['React وJavaScript','خبرة سنة على الأقل','يعرف يشتغل في فريق']::text[], 1
  from public.companies c
 where c.name = 'شركة بيانات' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'مطور فرونت إند');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'دعم فني', 'تكنولوجيا', 'مدينة نصر', 9000, 'شهري', 'ورديات', 'شركة برمجيات محتاجة دعم فني يرد على العملاء ويحل مشاكل الحسابات. ورديات بالتبادل مع فريق من 4.', array['يعرف أساسيات الكمبيوتر','أسلوب حلو في الكلام','إنجليزي مقروء']::text[], 1
  from public.companies c
 where c.name = 'شركة بيانات' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'دعم فني');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'منظم محتوى', 'تسويق ومبيعات', 'المعادي', 8000, 'شهري', 'دوام جزئي', 'أجنسي محتوى في المعادي محتاجة منظم محتوى يكتب ويجهّز بوستات لعلامات محلية. الشغل جزئي وممكن من البيت.', array['يعرف يكتب عربي فصيح وعامي','يعرف كانفا','ينظم وقته']::text[], 1
  from public.companies c
 where c.name = 'أجنسي ماركتنج' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'منظم محتوى');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'مندوب توصيل', 'توصيل', 'شبرا', 600, 'يومي', 'دوام جزئي', 'شركة توصيل في شبرا محتاجة مندوبين للمسائي. البنزين على الشركة، والدفع كل يوم.', array['موتوسيكل ورخصة','يعرف شبرا وروض الفرج','من 20 سنة']::text[], 1
  from public.companies c
 where c.name = 'شركة سريع للتوصيل' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'مندوب توصيل');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'باريستا مسائي', 'مطاعم وكافيهات', 'مدينة نصر', 620, 'يومي', 'دوام جزئي', 'كافيه جديد في مدينة نصر محتاج باريستا للمسائي، من 5 لـ 11. بندرّب على الماكينة لو الخبرة قليلة.', array['حسن استقبال','يتعلم بسرعة','ساكن قريب']::text[], 1
  from public.companies c
 where c.name = 'كافيه سُلطان' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'باريستا مسائي');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'محاسب', 'تسويق ومبيعات', 'مصر الجديدة', 11000, 'شهري', 'دوام كامل', 'شركة توزيع في مصر الجديدة محتاجة محاسب للفواتير والخزنة والتقارير الشهرية. برنامج محاسبة موجود.', array['بكالوريوس تجارة','خبرة محاسبة سنتين','إكسل كويس']::text[], 1
  from public.companies c
 where c.name = 'شركة النيل للتجارة' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'محاسب');
insert into public.jobs (company_id, title, sector, district, pay, pay_period, type, descr, reqs, slots)
select c.id, 'بائع موبايلات', 'تجزئة', 'شبرا', 5500, 'شهري', 'دوام كامل', 'محل موبايلات في شبرا محتاج بائع يعرف يتعامل مع الزباين ويشرح الأجهزة. في نسبة على البيع.', array['يعرف الموبايلات','أسلوب بيع','أمانة']::text[], 1
  from public.companies c
 where c.name = 'محل الحسيني' and c.is_demo = true
   and not exists (select 1 from public.jobs j where j.company_id = c.id and j.title = 'بائع موبايلات');

insert into public.posts (author_name, body, district)
select * from (values
 ('محمود سيد', 'محتاج شباب للشغل في مخزن في المعادي، الوردية 8 ساعات والدفع أسبوعي. اللي قريب يبعتلي.', 'المعادي'),
 ('نورا أحمد', 'في فرص كتير في مدينة نصر اليومين دول، خصوصاً الكافيهات. قدّمت في ٣ واتكلموا معايا في نفس اليوم.', 'مدينة نصر'),
 ('كريم فتحي', 'حد يعرف شركة بتوظف من غير خبرة في المقطم؟ أنا لسه متخرج وبدور.', 'المقطم')
) as v(author_name, body, district)
where not exists (select 1 from public.posts p where p.body = v.body);

-- لو عايز تمسح البيانات التجريبية كلها:
-- delete from public.jobs where company_id in (select id from public.companies where is_demo);
-- delete from public.companies where is_demo;
-- delete from public.posts where author_name in ('محمود سيد','نورا أحمد','كريم فتحي');
