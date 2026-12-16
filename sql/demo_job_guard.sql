-- ============================================================
-- شغلانة · منع التقديم أو فتح شات على فرص الشركات التجريبية
-- الشرط: وظيفة شركة is_demo = true متتقدرش تستقبل تقديم ولا شات.
-- الحماية في قاعدة البيانات نفسها (trigger)، مش في الواجهة بس.
-- ============================================================

create or replace function public.guard_demo_job()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
declare
  v_demo boolean;
begin
  select coalesce(c.is_demo, false) into v_demo
    from public.jobs j
    join public.companies c on c.id = j.company_id
   where j.id = new.job_id;

  if coalesce(v_demo, false) then
    raise exception 'demo_job'
      using errcode = 'P0001',
            hint = 'وظيفة مثال للعرض بس · مش فرصة حقيقية';
  end if;

  return new;
end $$;

drop trigger if exists on_application_demo_guard on public.applications;
create trigger on_application_demo_guard
  before insert on public.applications
  for each row execute function public.guard_demo_job();

drop trigger if exists on_thread_demo_guard on public.threads;
create trigger on_thread_demo_guard
  before insert on public.threads
  for each row execute function public.guard_demo_job();
