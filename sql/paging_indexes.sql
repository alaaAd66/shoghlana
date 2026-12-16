-- فهارس البورد والصفحات · شغلانة 0.9.9
-- البورد بيسأل: status = 'open' مرتب بـ created_at desc، وبيفلتر على المحافظة
create index if not exists jobs_board_idx        on jobs (governorate, status, created_at desc);
create index if not exists jobs_status_created_idx on jobs (status, created_at desc);
create index if not exists jobs_district_idx     on jobs (district);
-- كود الدعوة بيتقارن بحروف كبيرة
create index if not exists profiles_invited_by_upper_idx on profiles (upper(invited_by));
