-- ============================================================
-- شغلانة · حماية عمولة المسوّقين
-- 1) مفيش عمولة على إحالة لنفسه أو لشركة بيملكها
-- 2) مفيش اعتماد ولا دفع قبل 30 يوم من تفعيل الاشتراك
-- 3) كل صف فيه أثر كامل: مين اعتمد ومين دفع وامتى
-- 4) المسوّق الموقوف: مفيش عمولة جديدة، والصفوف القديمة مش بتتعتمد وهو موقوف
-- 5) سجل تغييرات لكل مسوّق (إضافة، نسب، إيقاف، تفعيل)
-- شغّله مرة واحدة بعد marketers.sql
-- ============================================================

-- ---------- أعمدة الأثر والمهلة ----------
alter table public.commissions add column if not exists plan          text;
alter table public.commissions add column if not exists activated_at  timestamptz;
alter table public.commissions add column if not exists approvable_at timestamptz;
alter table public.commissions add column if not exists approved_by   uuid references public.profiles(id) on delete set null;
alter table public.commissions add column if not exists paid_by       uuid references public.profiles(id) on delete set null;

-- الصفوف القديمة: خد تاريخ الإنشاء كتاريخ تفعيل
update public.commissions set activated_at = coalesce(activated_at, created_at) where activated_at is null;
update public.commissions set approvable_at = coalesce(approvable_at, coalesce(activated_at, created_at) + interval '30 days') where approvable_at is null;

-- ---------- سجل تغييرات المسوّق ----------
create table if not exists public.marketer_events (
  id          uuid primary key default gen_random_uuid(),
  marketer_id uuid not null references public.marketers(id) on delete cascade,
  kind        text not null,          -- added | pct | suspended | reactivated | other
  detail      text,
  at          timestamptz not null default now()
);
create index if not exists marketer_events_idx on public.marketer_events (marketer_id, at desc);

alter table public.marketer_events enable row level security;
drop policy if exists marketer_events_admin on public.marketer_events;
create policy marketer_events_admin on public.marketer_events for all to authenticated
  using (public.is_admin()) with check (public.is_admin());
grant select, insert, update, delete on public.marketer_events to authenticated;

create or replace function public.marketer_log()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if tg_op = 'INSERT' then
    insert into public.marketer_events (marketer_id, kind, detail)
    values (new.id, 'added', 'اتضاف بنسبة ' || new.pct_first || '% أول و ' || new.pct_renewal || '% تجديد');
    return new;
  end if;
  if new.status is distinct from old.status then
    insert into public.marketer_events (marketer_id, kind, detail)
    values (new.id, case when new.status = 'suspended' then 'suspended' else 'reactivated' end,
            case when new.status = 'suspended' then 'اتوقف' else 'اتفعّل تاني' end);
  end if;
  if new.pct_first is distinct from old.pct_first or new.pct_renewal is distinct from old.pct_renewal then
    insert into public.marketer_events (marketer_id, kind, detail)
    values (new.id, 'pct', 'النسب اتغيّرت من ' || old.pct_first || '/' || old.pct_renewal ||
            '% لـ ' || new.pct_first || '/' || new.pct_renewal || '%');
  end if;
  return new;
end $$;

drop trigger if exists marketers_log on public.marketers;
create trigger marketers_log after insert or update on public.marketers
  for each row execute function public.marketer_log();

-- ---------- توليد العمولة: مع منع الإحالة الذاتية والمهلة ----------
create or replace function public.make_commission()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  m public.marketers%rowtype;
  co public.companies%rowtype;
  k text;
  p numeric;
begin
  if new.status <> 'active' then return new; end if;
  if coalesce(new.ref_code, '') = '' then return new; end if;

  select * into m from public.marketers
   where lower(code) = lower(new.ref_code) and status = 'active' limit 1;
  if not found then return new; end if;             -- موقوف أو كود غلط

  select * into co from public.companies where id = new.company_id;

  -- 1) ممنوع يحيل نفسه أو شركة بيملكها
  if m.user_id is not null and (
       (co.owner_id is not null and co.owner_id = m.user_id)
       or co.owner_id = m.user_id) then
    insert into public.marketer_events (marketer_id, kind, detail)
    values (m.id, 'other', 'محاولة إحالة لنفسه أو لشركة بيملكها — اترفضت');
    return new;
  end if;

  k := case when coalesce(new.is_renewal, false) then 'renewal' else 'first' end;
  p := case when k = 'renewal' then m.pct_renewal else m.pct_first end;

  insert into public.commissions
    (marketer_id, subscription_id, company_id, kind, base, pct, amount, status, plan, activated_at, approvable_at)
  values
    (m.id, new.id, new.company_id, k, coalesce(new.price, 0), p,
     round(coalesce(new.price, 0) * p / 100.0, 2), 'pending', new.plan,
     now(), now() + interval '30 days')
  on conflict (marketer_id, subscription_id, kind) do nothing;

  return new;
end $$;

-- ---------- 2 + 4) قفل الاعتماد والدفع ----------
create or replace function public.commission_guard()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  m public.marketers%rowtype;
begin
  if new.status in ('approved','paid') and old.status is distinct from new.status then
    if new.approvable_at is not null and now() < new.approvable_at then
      raise exception 'العمولة دي مش قابلة للاعتماد قبل %', to_char(new.approvable_at, 'YYYY-MM-DD');
    end if;
    select * into m from public.marketers where id = new.marketer_id;
    if found and m.status = 'suspended' then
      raise exception 'المسوّق موقوف — مينفعش تعتمد أو تدفع عمولته';
    end if;
    if new.status = 'approved' then
      new.approved_at := coalesce(new.approved_at, now());
      new.approved_by := coalesce(new.approved_by, auth.uid());
    end if;
    if new.status = 'paid' then
      new.paid_at := coalesce(new.paid_at, now());
      new.paid_by := coalesce(new.paid_by, auth.uid());
      new.approved_at := coalesce(new.approved_at, now());
      new.approved_by := coalesce(new.approved_by, auth.uid());
    end if;
  end if;
  return new;
end $$;

drop trigger if exists commissions_guard on public.commissions;
create trigger commissions_guard before update on public.commissions
  for each row execute function public.commission_guard();

-- ---------- صفحة المسوّق: بتوري تاريخ الاعتماد كمان ----------
create or replace function public.marketer_stats(p_code text)
returns json language plpgsql security definer set search_path = public as $$
declare
  m public.marketers%rowtype; brought int; owed numeric; paid numeric; rows json; hist json;
begin
  select * into m from public.marketers where lower(code) = lower(p_code) limit 1;
  if not found then return json_build_object('found', false); end if;

  select count(distinct company_id) into brought from public.commissions where marketer_id = m.id;
  select coalesce(sum(amount) filter (where status in ('pending','approved')), 0),
         coalesce(sum(amount) filter (where status = 'paid'), 0)
    into owed, paid from public.commissions where marketer_id = m.id;

  select coalesce(json_agg(x order by x.at desc), '[]'::json) into rows from (
    select c.id, c.kind, c.base, c.pct, c.amount, c.status, c.created_at as at,
           c.approvable_at, coalesce(co.name, 'شركة') as company
      from public.commissions c left join public.companies co on co.id = c.company_id
     where c.marketer_id = m.id) x;

  select coalesce(json_agg(h order by h.at desc), '[]'::json) into hist from (
    select kind, detail, at from public.marketer_events where marketer_id = m.id) h;

  return json_build_object(
    'found', true, 'name', m.name, 'code', m.code, 'status', m.status,
    'pct_first', m.pct_first, 'pct_renewal', m.pct_renewal,
    'brought', brought, 'owed', owed, 'paid', paid, 'ledger', rows, 'history', hist);
end $$;

revoke all on function public.marketer_stats(text) from public;
grant execute on function public.marketer_stats(text) to anon, authenticated;
