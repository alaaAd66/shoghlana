-- ============================================================
-- شغلانة · مين يقدر ينشر بوست
-- الباحث: بينشر دايماً (كباحث عن عمل).
-- الشركة: 3 بوستات مجانية من أول يوم، وبعدهم لازم اشتراك ساري.
-- المطوّر: بينشر دايماً.
-- العدد بيتحسب من الداتابيز نفسها (posts.author_id)، مش من المتصفح،
-- فمسح بيانات المتصفح مش بيرجّع البوستات المجانية.
-- القفل هنا في الـ RLS، والزرار في الواجهة مجرد عرض.
-- ============================================================

create or replace function public.company_free_posts()
returns int language sql immutable as $$ select 3; $$;

create or replace function public.posts_used_by_me()
returns int language sql stable security definer set search_path = public, pg_temp as $$
  select count(*)::int from public.posts where author_id = auth.uid();
$$;

create or replace function public.can_post()
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select case
    when auth.uid() is null then false
    when public.is_admin() then true
    when not exists (
      select 1 from public.profiles p
       where p.id = auth.uid() and p.role = 'company'
    ) then true
    when public.company_active(public.my_company_id()) then true
    else public.posts_used_by_me() < public.company_free_posts()
  end;
$$;

drop policy if exists posts_insert on public.posts;
create policy posts_insert on public.posts for insert to authenticated
  with check (author_id = auth.uid() and public.can_post());
