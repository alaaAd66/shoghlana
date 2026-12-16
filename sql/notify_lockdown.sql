-- ============================================================
-- شغلانة · قفل الإشعارات + تعميم للأدمن
-- اتطبّق على البرودكشن 2026-12-17
--
-- المشكلة: public.notify كانت متاحة افتراضيًا لكل المستخدمين المسجلين،
-- يعني أي حساب يقدر يبعت إشعار لأي حساب تاني.
-- الحل: نسحب الصلاحية، ونضيف دالة تعميم للأدمن بس.
-- ============================================================

revoke all on function public.notify(uuid, text, text, text, text) from public, anon, authenticated;
revoke all on function public.notify_admins(text, text, text, text) from public, anon, authenticated;

create or replace function public.admin_broadcast(p_title text, p_body text default null, p_link text default null)
returns integer language plpgsql security definer set search_path = public, pg_temp as $$
declare n integer := 0;
begin
  if not public.is_admin() then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if coalesce(btrim(p_title), '') = '' then
    raise exception 'title required';
  end if;
  insert into public.notifications (user_id, kind, title, body, link)
  select p.id, 'broadcast', btrim(p_title),
         nullif(btrim(coalesce(p_body, '')), ''),
         nullif(btrim(coalesce(p_link, '')), '')
    from public.profiles p;
  get diagnostics n = row_count;
  return n;
end $$;

revoke all on function public.admin_broadcast(text, text, text) from public, anon;
grant execute on function public.admin_broadcast(text, text, text) to authenticated;

-- التريجرات بتنده notify من جوه دوال security definer، فمش متأثرة بالسحب.
