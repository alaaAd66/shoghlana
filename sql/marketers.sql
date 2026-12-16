-- ============================================================
-- شغلانة · برنامج عمولة المسوّقين
-- شغّله مرة واحدة في Supabase ← SQL Editor، بعد shoghlana.sql و admin_panel.sql
-- ============================================================

-- ---------- 1) المسوّقين ----------
create table if not exists public.marketers (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  phone       text,
  code        text not null unique,
  pct_first   numeric not null default 10 check (pct_first >= 0 and pct_first <= 100),
  pct_renewal numeric not null default 5  check (pct_renewal >= 0 and pct_renewal <= 100),
  status      text not null default 'active' check (status in ('active','suspended')),
  user_id     uuid references public.profiles(id) on delete set null,   -- لو المسوّق عنده حساب في التطبيق
  created_at  timestamptz not null default now()
);
create index if not exists marketers_code_idx on public.marketers (lower(code));

-- ---------- 2) العمولة ----------
create table if not exists public.commissions (
  id              uuid primary key default gen_random_uuid(),
  marketer_id     uuid not null references public.marketers(id) on delete cascade,
  subscription_id uuid references public.subscriptions(id) on delete set null,
  company_id      uuid references public.companies(id) on delete set null,
  kind            text not null default 'first' check (kind in ('first','renewal')),
  base            numeric not null default 0,
  pct             numeric not null default 0,
  amount          numeric not null default 0,
  status          text not null default 'pending' check (status in ('pending','approved','paid')),
  created_at      timestamptz not null default now(),
  approved_at     timestamptz,
  paid_at         timestamptz,
  unique (marketer_id, subscription_id, kind)
);
create index if not exists commissions_marketer_idx on public.commissions (marketer_id, created_at desc);

-- ---------- 3) كود الإحالة على الشركة والاشتراك ----------
-- على الشركة: عشان الإحالة تفضل معاها لو سجّلت قبل ما تشترك
alter table public.companies     add column if not exists ref_code    text;
alter table public.subscriptions add column if not exists ref_code    text;
alter table public.subscriptions add column if not exists is_renewal  boolean not null default false;

-- ---------- 4) القفل ----------
alter table public.marketers    enable row level security;
alter table public.commissions  enable row level security;

drop policy if exists marketers_admin on public.marketers;
create policy marketers_admin on public.marketers for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

drop policy if exists commissions_admin on public.commissions;
create policy commissions_admin on public.commissions for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

-- المسوّق بيقرا صفه بس (لو مربوط بحساب)
drop policy if exists marketers_self_read on public.marketers;
create policy marketers_self_read on public.marketers for select to authenticated
  using (user_id = auth.uid());

-- الجداول الجديدة محتاجة نفس المنح اللي باقي الجداول واخداها
grant select, insert, update, delete on public.marketers   to authenticated;
grant select, insert, update, delete on public.commissions to authenticated;

-- ---------- 5) العمولة بتتولد لوحدها لما الاشتراك يتفعّل ----------
create or replace function public.make_commission()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  m public.marketers%rowtype;
  k text;
  p numeric;
begin
  if new.status <> 'active' then return new; end if;
  if coalesce(new.ref_code, '') = '' then return new; end if;

  select * into m from public.marketers
   where lower(code) = lower(new.ref_code) and status = 'active'
   limit 1;
  if not found then return new; end if;          -- مسوّق موقوف أو كود غلط = مفيش عمولة

  k := case when coalesce(new.is_renewal, false) then 'renewal' else 'first' end;
  p := case when k = 'renewal' then m.pct_renewal else m.pct_first end;

  insert into public.commissions (marketer_id, subscription_id, company_id, kind, base, pct, amount, status)
  values (m.id, new.id, new.company_id, k, coalesce(new.price, 0), p,
          round(coalesce(new.price, 0) * p / 100.0, 2), 'pending')
  on conflict (marketer_id, subscription_id, kind) do nothing;

  return new;
end $$;

drop trigger if exists subscriptions_make_commission on public.subscriptions;
create trigger subscriptions_make_commission
  after insert or update of status, ref_code on public.subscriptions
  for each row execute function public.make_commission();

-- ---------- 6) صفحة المسوّق (قراءة بس، بالكود) ----------
-- بترجّع ملخّص المسوّق وشركاته والحركة. الكود نفسه هو المفتاح، مفيش تعديل من هنا.
create or replace function public.marketer_stats(p_code text)
returns json language plpgsql security definer set search_path = public as $$
declare
  m public.marketers%rowtype;
  brought int;
  owed numeric;
  paid numeric;
  rows json;
begin
  select * into m from public.marketers where lower(code) = lower(p_code) limit 1;
  if not found then return json_build_object('found', false); end if;

  select count(distinct c.id) into brought
    from public.commissions c where c.marketer_id = m.id;

  select coalesce(sum(amount) filter (where status in ('pending','approved')), 0),
         coalesce(sum(amount) filter (where status = 'paid'), 0)
    into owed, paid
    from public.commissions where marketer_id = m.id;

  select coalesce(json_agg(x order by x.at desc), '[]'::json) into rows from (
    select c.id, c.kind, c.base, c.pct, c.amount, c.status, c.created_at as at,
           coalesce(co.name, 'شركة') as company
      from public.commissions c
      left join public.companies co on co.id = c.company_id
     where c.marketer_id = m.id
  ) x;

  return json_build_object(
    'found', true, 'name', m.name, 'code', m.code, 'status', m.status,
    'pct_first', m.pct_first, 'pct_renewal', m.pct_renewal,
    'brought', brought, 'owed', owed, 'paid', paid, 'ledger', rows
  );
end $$;

revoke all on function public.marketer_stats(text) from public;
grant execute on function public.marketer_stats(text) to anon, authenticated;
