-- Báo lỗi 9/12/2026 — sửa dữ liệu nhỏ (giao dịch, có sao lưu).
-- #193/#194: SV CĐ CK 25B (GCPT) vào nhầm lớp 12 → bỏ lớp 12, thêm lớp nội dung gcpt (trigger tự ghi danh lớp học phần 13).
-- #212/#213: 4 câu ngân hàng bài 7 L12 mất hình (còn chữ "[có hình]"/"(Hình vẽ)", stem cụt) → archived để Luyện tập ngừng bốc.
begin;
create table if not exists public.bk_bao_loi_20261209_uc as select * from public.user_classes where user_id = '7057c427-1518-458e-b71d-75c3b2b69aa9';
alter table public.bk_bao_loi_20261209_uc enable row level security; revoke all on public.bk_bao_loi_20261209_uc from anon, authenticated;
create table if not exists public.bk_bao_loi_20261209_qb as select id, archived, note from public.question_bank where id in (574608, 1556294, 1549961, 1550649);
alter table public.bk_bao_loi_20261209_qb enable row level security; revoke all on public.bk_bao_loi_20261209_qb from anon, authenticated;

delete from public.user_classes where user_id = '7057c427-1518-458e-b71d-75c3b2b69aa9' and class_id = 18;
insert into public.user_classes (user_id, class_id, status, requested_at, reviewed_at)
values ('7057c427-1518-458e-b71d-75c3b2b69aa9', 24, 'active', now(), now())
on conflict (user_id, class_id) do update set status = 'active';

update public.question_bank
set archived = true,
    note = concat_ws(' | ', nullif(note, ''), 'archived 9/12/2026 báo lỗi #213: mất hình')
where id in (574608, 1556294, 1549961, 1550649) and archived = false;

select
  (select json_agg(json_build_object('class', class_id, 'status', status)) from public.user_classes where user_id = '7057c427-1518-458e-b71d-75c3b2b69aa9') as lop_sang,
  (select json_agg(json_build_object('course', course_id, 'status', status)) from public.course_enrollments where student_id = '7057c427-1518-458e-b71d-75c3b2b69aa9') as lhp_sang,
  (select track from public.profiles where id = '7057c427-1518-458e-b71d-75c3b2b69aa9') as track_sang,
  (select count(*) from public.question_bank where id in (574608, 1556294, 1549961, 1550649) and archived) as qb_archived;
commit;
