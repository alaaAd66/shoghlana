-- ============================================================
-- شغلانة · مين شاف البوست
-- صف واحد لكل مشاهد لكل بوست في اليوم (مش كل تحديث صفحة).
-- الزائر بيدخل بزائر مجهول بدون هوية، وبيتحسب في العدد.
-- قايمة المشاهدين بتظهر لصاحب البوست والأدمن بس — والقفل في السيرفر.
-- ============================================================

create table if not exists public.post_views (
  id          uuid primary key default gen_random_uuid(),
  post_id     uuid not null references public.posts(id) on delete cascade,
  viewer_id   uuid references public.profiles(id) on delete set null,
  visitor_key text,
  day         date not null default ((now() at time zone 'Africa/Cairo')::date),
  created_at  timestamptz not null default now(),
  check (viewer_id is not null or visitor_key is not null)
);
create index if not exists post_views_post_idx on public.post_views (post_id, day);
alter table public.post_views enable row level security;

drop policy if exists post_views_insert on public.post_views;
create policy post_views_insert on public.post_views for insert to anon, authenticated
  with check (
    (viewer_id is not null and viewer_id = auth.uid())
    or (viewer_id is null and visitor_key is not null)
  );

drop policy if exists post_views_read on public.post_views;
create policy post_views_read on public.post_views for select to authenticated
  using (
    public.is_admin()
    or exists (
      select 1 from public.posts p
       where p.id = post_views.post_id and p.author_id = auth.uid()
    )
  );

create or replace function public.post_views_dedupe()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
begin
  if exists (
    select 1 from public.post_views v
     where v.post_id = new.post_id
       and v.day = new.day
       and (
         (new.viewer_id is not null and v.viewer_id = new.viewer_id)
         or (new.viewer_id is null and new.visitor_key is not null and v.visitor_key = new.visitor_key)
       )
  ) then
    return null;
  end if;
  return new;
end $$;
drop trigger if exists post_views_dedupe on public.post_views;
create trigger post_views_dedupe before insert on public.post_views
  for each row execute function public.post_views_dedupe();

grant select on public.post_views to authenticated;
grant insert on public.post_views to anon, authenticated;
