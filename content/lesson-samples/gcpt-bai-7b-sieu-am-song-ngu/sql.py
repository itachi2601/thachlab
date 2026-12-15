#!/usr/bin/env python3
"""ĐÃ THAY THẾ (15/12/2026): bài này chuyển sang môn gcpt-en — dùng content/lesson-samples/gcpt-en-chung/sql_mon.py.
Bản dưới chỉ giữ để đối chiếu migration 20261215100000.

Sinh migration đăng Bài 7b (USM song ngữ) + đề Kiểm tra 20 câu cho lớp gcpt, từ bundle.json.

Dùng: python3 build.py && python3 sql.py > ../../../supabase/migrations/20261215100000_gcpt_bai_7b_usm_song_ngu.sql
Đề không phải Vật lí → tắt CẢ HAI trigger chép câu vào ngân hàng (AGENTS.md, sự cố 3/12/2026).
Chạy lại an toàn: đã có bài cùng tên thì cập nhật lý thuyết + câu hỏi, không tạo bài/đề mới.
"""
import json
import pathlib

HERE = pathlib.Path(__file__).resolve().parent
b = json.loads((HERE / "bundle.json").read_text(encoding="utf8"))
e = b["exam"]
TITLE = b["target"]["lesson_title"]
for s in (b["theory_html"], json.dumps(e["questions"], ensure_ascii=False)):
    assert "$USM$" not in s
qs = e["questions"]
sub = f"{len(qs)} câu (TN) — {e['duration_minutes']} phút" if all(q["type"] == "multiple_choice" for q in qs) else None
assert sub


def lit(s):
    return "$USM$" + s + "$USM$"


print(f"""-- GCPT: thêm "{TITLE}" (bài song ngữ Anh–Việt, chương 7, đứng sau Bài 7) + đề Kiểm tra 20 câu trắc nghiệm.
-- Nguồn: content/lesson-samples/gcpt-bai-7b-sieu-am-song-ngu/ (build.py → bundle.json → sql.py sinh file này).
-- Bài published=false: bật sau khi thầy duyệt. Đề gán lớp gcpt (id 24) như đề 1411–1422.
-- Tắt trg_exams_sync_bank + trg_exam_classes_sync_bank trong giao dịch để 20 câu không chép vào ngân hàng môn vat-ly.
-- Không đổi schema/policy/hàm. Rollback ở cuối file.
begin;
alter table public.exams disable trigger trg_exams_sync_bank;
alter table public.exam_classes disable trigger trg_exam_classes_sync_bank;

do $do$
declare
  v_ch bigint;
  v_lesson bigint;
  v_exam bigint;
  v_item bigint;
begin
  select id into v_ch from public.chapters where subject_code = 'gcpt' and sort_order = 7;
  if v_ch is null then raise exception 'Không thấy chương gcpt sort_order 7'; end if;

  select id into v_lesson from public.lessons where chapter_id = v_ch and title = {lit(TITLE)};
  if v_lesson is null then
    insert into public.lessons (chapter_id, title, sort_order, published)
    values (v_ch, {lit(TITLE)}, 8, false) returning id into v_lesson;
  end if;

  -- Lý thuyết
  select id into v_item from public.lesson_items where lesson_id = v_lesson and kind = 'ly_thuyet';
  if v_item is null then
    insert into public.lesson_items (lesson_id, kind, title, subtitle, body_html, video_url, pdf_url, questions, exam_ids, sort_order)
    values (v_lesson, 'ly_thuyet', {lit(b['theory_title'])}, {lit(b['theory_subtitle'])}, {lit(b['theory_html'])}, '', '', '[]'::jsonb, '{{}}', 1);
  else
    update public.lesson_items set title = {lit(b['theory_title'])}, subtitle = {lit(b['theory_subtitle'])},
      body_html = {lit(b['theory_html'])} where id = v_item;
  end if;

  -- Đề Kiểm tra
  select exam_ids[1] into v_exam from public.lesson_items where lesson_id = v_lesson and kind = 'kiem_tra';
  if v_exam is null then
    insert into public.exams (title, duration_minutes, published, subject_code, topic, difficulty, questions)
    values ({lit(e['title'])}, {e['duration_minutes']}, true, 'gcpt', {lit(e['topic'])}, {lit(e['difficulty'])},
            {lit(json.dumps(qs, ensure_ascii=False))}::jsonb)
    returning id into v_exam;
    insert into public.exam_classes (exam_id, class_id) select v_exam, c.id from public.classes c where c.slug = 'gcpt';
    insert into public.lesson_items (lesson_id, kind, title, subtitle, body_html, video_url, pdf_url, questions, exam_ids, sort_order)
    values (v_lesson, 'kiem_tra', 'Kiểm tra', {lit(sub)}, '', '', '', '[]'::jsonb, array[v_exam], 5);
  else
    update public.exams set title = {lit(e['title'])}, duration_minutes = {e['duration_minutes']},
      questions = {lit(json.dumps(qs, ensure_ascii=False))}::jsonb where id = v_exam;
  end if;

  raise notice 'lesson %, exam %', v_lesson, v_exam;
end
$do$;

alter table public.exams enable trigger trg_exams_sync_bank;
alter table public.exam_classes enable trigger trg_exam_classes_sync_bank;
commit;

select y.id as lesson_id, y.title, y.sort_order, y.published, i.kind, i.exam_ids
from public.lessons y join public.chapters x on x.id = y.chapter_id
left join public.lesson_items i on i.lesson_id = y.id
where x.subject_code = 'gcpt' and x.sort_order = 7 order by y.sort_order, i.sort_order;

-- ROLLBACK (chạy tay khi cần; xoá cả bài làm của đề nếu đã có SV nộp — kiểm exam_results trước):
-- begin;
-- delete from public.exams where id in (select unnest(i.exam_ids) from public.lesson_items i join public.lessons y on y.id = i.lesson_id where y.title = {lit(TITLE)});
-- delete from public.lesson_items where lesson_id in (select id from public.lessons where title = {lit(TITLE)});
-- delete from public.lessons where title = {lit(TITLE)};
-- commit;""")
