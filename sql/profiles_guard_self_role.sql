create or replace function public.profiles_guard_cols()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if public.is_admin() or coalesce(current_setting('shoghlana.allow_vip', true), '0') = '1' then
    return new;
  end if;
  -- المستخدم بيقدر يبدّل دوره بين باحث وشركة بس (زي شاشة تسجيل الشركة)، ومش بيقدر يبقى أدمن
  if new.role is distinct from old.role
     and not (old.role in ('seeker','company') and new.role in ('seeker','company')) then
    new.role := old.role;
  end if;
  new.vip         := old.vip;
  new.vip_until   := old.vip_until;
  new.invite_code := old.invite_code;
  new.suspended   := old.suspended;
  new.created_at  := old.created_at;
  return new;
end $$;
