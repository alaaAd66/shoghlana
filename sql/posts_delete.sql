-- ============================================================
-- شغلانة · حذف المنشورات
-- صاحب المنشور يحذف منشوره، والأدمن يحذف أي منشور. القفل في الداتابيز نفسها.
-- شغّله مرة واحدة في SQL Editor بعد marketers.sql
-- ============================================================

drop policy if exists posts_delete on public.posts;
create policy posts_delete on public.posts for delete to authenticated
  using (author_id = auth.uid() or public.is_admin());

grant delete on public.posts to authenticated;
