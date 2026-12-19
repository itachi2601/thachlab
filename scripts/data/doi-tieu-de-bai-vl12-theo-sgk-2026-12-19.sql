-- Đổi số bài trong tiêu đề các bài Vật lí 12 trên web theo SGK Kết nối tri thức, khớp ruột tập in (rà lệch ruột tập–web 19/12/2026, mục A2).
-- Chỉ đổi phần "Bài N." đầu tiêu đề (giữ nguyên tên bài) và đưa "Nội năng" (id 4) lên trước "Thang nhiệt độ" (id 3) như SGK.
-- Lưu ý: phiên Claude trên Mac chiều 19/12 cũng sửa thứ tự VL12 Chương 1 (nhánh chưa vào main) — xem nhánh đó trước, tránh làm hai lần.
-- Chạy: mở Supabase SQL editor (hoặc psql), chạy cả file. Khối cuối đang là ROLLBACK: xem bảng TRƯỚC/SAU, đúng thì đổi ROLLBACK thành COMMIT rồi chạy lại.
-- Hoàn tác sau khi COMMIT: update lessons l set title = b.title, sort_order = b.sort_order from lessons_title_bak_20261219 b where l.id = b.id;
begin;

create table if not exists public.lessons_title_bak_20261219 as
  select id, title, sort_order from public.lessons where id in (2,3,4,5,6,7,8,9,10,11,12,13,14,125,126,127,15,16,17,18,19);
alter table public.lessons_title_bak_20261219 enable row level security;
revoke all on public.lessons_title_bak_20261219 from anon, authenticated;

select id, title, sort_order from public.lessons where id in (select id from public.lessons_title_bak_20261219) order by chapter_id, sort_order;

with m(id, so) as (values
  (2,'Bài 1'), (4,'Bài 2'), (3,'Bài 3'), (5,'Bài 4'),
  (6,'Bài 8'), (7,'Bài 9–10'), (8,'Bài 11'), (9,'Bài 12'),
  (10,'Bài 14'), (11,'Bài 15'), (12,'Bài 15 (mục III)'), (13,'Bài 16'), (14,'Bài 17'),
  (125,'Bài 17 (III–IV) và Bài 18 (I)'), (126,'Bài 18'), (127,'Bài 19'),
  (15,'Bài 21'), (16,'Bài 22'), (17,'Bài 22 (IV) và Bài 24'), (18,'Bài 23'), (19,'Bài 23 (III–IV) và Bài 24'))
update public.lessons l
set title = m.so || '. ' || regexp_replace(l.title, '^\s*Bài\s+[0-9]+[^.:]*[.:]\s*', '')
from m where l.id = m.id;

-- Nội năng (4) trước Thang nhiệt độ (3): đổi chỗ sort_order nếu đang ngược
update public.lessons l set sort_order = x.new_so
from (select a.id, case a.id when 3 then b4.sort_order when 4 then b3.sort_order end as new_so
      from public.lessons a, public.lessons b3, public.lessons b4
      where a.id in (3,4) and b3.id = 3 and b4.id = 4 and b3.sort_order < b4.sort_order) x
where l.id = x.id;

select id, title, sort_order from public.lessons where id in (select id from public.lessons_title_bak_20261219) order by chapter_id, sort_order;

rollback;  -- đúng rồi thì đổi thành: commit;
