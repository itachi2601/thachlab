-- 15/12/2026: mở Bài 7b (USM song ngữ, lesson 238) cho học tự do — lớp GCPT (id 24) là lớp dạy giùm,
-- phải duyệt mới vào; bài 7b là bài bổ trợ nên mở cho mọi người, không gắn vào lớp.
--   1. lessons.is_preview = true → khách chưa đăng nhập cũng đọc được lý thuyết (policy lesson_items).
--   2. Bỏ gán lớp của đề 1614 → mọi tài khoản đăng nhập làm được (exam_open_to_student: đề không gán lớp là mở).
--   3. Ghi mô tả bài: học tự do, không tính điểm học phần.
-- Tắt trg_exam_classes_sync_bank trong giao dịch (đề không phải Vật lí, không chép câu vào ngân hàng vat-ly).
begin;
alter table public.exam_classes disable trigger trg_exam_classes_sync_bank;

update public.lessons
set is_preview = true,
    description = 'Bài học tự do: mở cho mọi người, không tính vào điểm học phần.'
where id = 238 and title like 'Bài 7b.%';

delete from public.exam_classes where exam_id = 1614 and class_id = 24;

alter table public.exam_classes enable trigger trg_exam_classes_sync_bank;
commit;

select l.id, l.is_preview, l.description,
       (select count(*) from public.exam_classes where exam_id = 1614) as exam_classes,
       (select count(*) from public.question_bank where source_exam_id = 1614) as bank
from public.lessons l where l.id = 238;

-- ROLLBACK:
-- begin;
-- alter table public.exam_classes disable trigger trg_exam_classes_sync_bank;
-- update public.lessons set is_preview = false, description = '' where id = 238;
-- insert into public.exam_classes (exam_id, class_id) values (1614, 24) on conflict do nothing;
-- alter table public.exam_classes enable trigger trg_exam_classes_sync_bank;
-- commit;
