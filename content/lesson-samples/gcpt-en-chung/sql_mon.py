#!/usr/bin/env python3
"""Sinh migration dựng môn `gcpt-en` (GCPT song ngữ Anh–Việt) + đăng mọi bài song ngữ + chuyển Bài 7b (lesson 238) sang.

Dùng (từ gốc repo, sau khi đã chạy build.py của từng bài):
  python3 content/lesson-samples/gcpt-en-chung/sql_mon.py 1 > supabase/migrations/<ts>_mon_gcpt_en_song_ngu_1.sql   # dựng môn + bài 1–5 + chuyển 7b
  python3 content/lesson-samples/gcpt-en-chung/sql_mon.py 2 > supabase/migrations/<ts+1>_mon_gcpt_en_song_ngu_2.sql # bài 6–10
Tách 2 file vì `supabase db query -f` báo 413 khi file > ~0,8 MB.
Đề không phải Vật lí → tắt CẢ HAI trigger chép câu vào ngân hàng (AGENTS.md, sự cố 3/12/2026).
Chạy lại an toàn: bài/đề đã có (theo tên bài trong chương) thì cập nhật, không tạo mới.
Bài mới published=false (bật sau khi thầy duyệt), is_preview=true (khách đọc được lý thuyết); đề KHÔNG gán lớp
(mọi tài khoản đăng nhập làm được), giống bài 7b (migration 20261215110000).
"""
import json
import pathlib
import re
import sys

HERE = pathlib.Path(__file__).resolve().parent
LS = HERE.parent
CODE = "gcpt-en"
CLASS_NAME = "Non-traditional Machining — Gia công phi truyền thống (song ngữ)"
DESC = "Bài học tự do: mở cho mọi người, không tính vào điểm học phần."
Q = "$GEN$"

CHUONG = {  # sort_order: tên chương
    1: "Introduction · Tổng quan",
    2: "EDM · Gia công tia lửa điện",
    3: "Wire EDM · Cắt dây tia lửa điện",
    4: "ECM · Gia công điện hoá",
    5: "Laser (LBM) · Gia công laser",
    6: "Water jet (WJM, AWJ) · Tia nước",
    7: "Ultrasonic (USM) · Gia công siêu âm",
    8: "EBM & Plasma · Chùm điện tử và plasma",
    9: "Chemical (CHM, PCM) · Gia công hoá học",
    10: "Additive & Hybrid · Bồi đắp và công nghệ lai",
}
USM_LESSON_ID, USM_EXAM_ID = 238, 1614
USM_TITLE = "Bài 7. Ultrasonic Machining (USM) — Gia công siêu âm"


def lit(s):
    assert Q not in s
    return Q + s + Q


bundles = []
for d in sorted(LS.glob("gcpt-en-bai-*")):
    b = json.loads((d / "bundle.json").read_text(encoding="utf8"))
    so = int(re.match(r"gcpt-en-bai-(\d+)-", d.name).group(1))
    assert b["target"]["class_name"] == CLASS_NAME, d
    assert b["target"]["lesson_title"].startswith(f"Bài {so}. "), d
    e = b["exam"]
    assert e["subject_code"] == CODE and len(e["questions"]) == 20, d
    bundles.append((so, d.name, b))
assert len({so for so, _, _ in bundles}) == len(bundles)
PHAN = int(sys.argv[1]) if len(sys.argv) > 1 else 0  # 0 = tất cả (chỉ để xem), 1 = bài ≤5, 2 = bài >5
if PHAN:
    bundles = [x for x in bundles if (x[0] <= 5) == (PHAN == 1)]

HEAD2 = f"""-- Môn `{CODE}` phần 2: đăng {", ".join(n for _, n, _ in bundles)} (môn/lớp/chương đã dựng ở phần 1).
-- Sinh bởi content/lesson-samples/gcpt-en-chung/sql_mon.py 2. Chạy SAU phần 1. Rollback: xem cuối file phần 1.
begin;
alter table public.exams disable trigger trg_exams_sync_bank;
alter table public.exam_classes disable trigger trg_exam_classes_sync_bank;
"""
out = [f"""-- Môn mới `{CODE}`: "{CLASS_NAME}" — tách các bài song ngữ GCPT thành học phần riêng (15/12/2026).
-- Sinh bởi content/lesson-samples/gcpt-en-chung/sql_mon.py từ bundle.json của {len(bundles)} bài: {", ".join(n for _, n, _ in bundles)}.
--   1. academic_subjects + subjects + classes '{CODE}' (vào tự do) + 10 chương (cùng số bài với môn gcpt) + chapter_classes.
--   2. Mỗi bài: lessons (published=false, is_preview=true) + mục ly_thuyet + đề 20 câu (subject_code '{CODE}', không gán lớp) + mục kiem_tra.
--   3. Chuyển Bài 7b USM (lesson {USM_LESSON_ID}, đề {USM_EXAM_ID}) từ chương 7 môn gcpt sang chương 7 môn {CODE}, đổi tên "{USM_TITLE}".
-- Tắt trg_exams_sync_bank + trg_exam_classes_sync_bank trong giao dịch (đề không phải Vật lí). Chỉ chèn/sửa dữ liệu. Rollback cuối file.
begin;
alter table public.exams disable trigger trg_exams_sync_bank;
alter table public.exam_classes disable trigger trg_exam_classes_sync_bank;

insert into public.academic_subjects (code, label, icon, sort_order, active)
values ('{CODE}', 'Gia công phi truyền thống (song ngữ Anh–Việt)', '🌐', 8, true)
on conflict (code) do nothing;

insert into public.subjects (code, name, area, is_practicum)
values ('{CODE}', 'Gia công phi truyền thống (song ngữ Anh–Việt)', 'cttc', false)
on conflict (code) do nothing;

insert into public.classes (name, slug, color, icon, sort_order, active, requires_approval)
select {lit(CLASS_NAME)}, '{CODE}', '#6D28D9', '🌐', 12, true, false
where not exists (select 1 from public.classes where slug = '{CODE}');

insert into public.chapters (title, sort_order, subject_code)
select v.t, v.so, '{CODE}' from (values
{(","+chr(10)).join(f"  ({so}, {lit(t)})" for so, t in CHUONG.items())}
) as v(so, t)
where not exists (select 1 from public.chapters x where x.subject_code = '{CODE}' and x.sort_order = v.so);

insert into public.chapter_classes (chapter_id, class_id)
select x.id, c.id from public.chapters x, public.classes c
where x.subject_code = '{CODE}' and c.slug = '{CODE}'
  and not exists (select 1 from public.chapter_classes cc where cc.chapter_id = x.id and cc.class_id = c.id);

-- Bài 7b → Bài 7 của môn mới (giữ id bài, id đề, bài làm của SV).
update public.lessons y set chapter_id = x.id, title = {lit(USM_TITLE)}, sort_order = 1
from public.chapters x
where y.id = {USM_LESSON_ID} and x.subject_code = '{CODE}' and x.sort_order = 7;
update public.exams set subject_code = '{CODE}' where id = {USM_EXAM_ID};
"""]
if PHAN == 2:
    out = [HEAD2]

for so, name, b in bundles:
    e = b["exam"]
    qs = json.dumps(e["questions"], ensure_ascii=False)
    title = b["target"]["lesson_title"]
    sub = f"{len(e['questions'])} câu (TN) — {e['duration_minutes']} phút"
    out.append(f"""
-- {name}
do $do$
declare v_ch bigint; v_lesson bigint; v_exam bigint; v_item bigint;
begin
  select id into v_ch from public.chapters where subject_code = '{CODE}' and sort_order = {so};
  if v_ch is null then raise exception 'Không thấy chương {CODE} sort_order {so}'; end if;
  select id into v_lesson from public.lessons where chapter_id = v_ch and title = {lit(title)};
  if v_lesson is null then
    insert into public.lessons (chapter_id, title, sort_order, published, is_preview, description)
    values (v_ch, {lit(title)}, 1, false, true, {lit(DESC)}) returning id into v_lesson;
  end if;

  select id into v_item from public.lesson_items where lesson_id = v_lesson and kind = 'ly_thuyet';
  if v_item is null then
    insert into public.lesson_items (lesson_id, kind, title, subtitle, body_html, video_url, pdf_url, questions, exam_ids, sort_order)
    values (v_lesson, 'ly_thuyet', {lit(b['theory_title'])}, {lit(b['theory_subtitle'])}, {lit(b['theory_html'])}, '', '', '[]'::jsonb, '{{}}', 1);
  else
    update public.lesson_items set title = {lit(b['theory_title'])}, subtitle = {lit(b['theory_subtitle'])},
      body_html = {lit(b['theory_html'])} where id = v_item;
  end if;

  select exam_ids[1] into v_exam from public.lesson_items where lesson_id = v_lesson and kind = 'kiem_tra';
  if v_exam is null then
    insert into public.exams (title, duration_minutes, published, subject_code, topic, difficulty, questions)
    values ({lit(e['title'])}, {e['duration_minutes']}, true, '{CODE}', {lit(e['topic'])}, {lit(e['difficulty'])}, {lit(qs)}::jsonb)
    returning id into v_exam;
    insert into public.lesson_items (lesson_id, kind, title, subtitle, body_html, video_url, pdf_url, questions, exam_ids, sort_order)
    values (v_lesson, 'kiem_tra', 'Kiểm tra', {lit(sub)}, '', '', '', '[]'::jsonb, array[v_exam], 5);
  else
    update public.exams set title = {lit(e['title'])}, duration_minutes = {e['duration_minutes']},
      questions = {lit(qs)}::jsonb where id = v_exam;
  end if;
  raise notice '{name}: lesson %, exam %', v_lesson, v_exam;
end
$do$;
""")

out.append(f"""
alter table public.exams enable trigger trg_exams_sync_bank;
alter table public.exam_classes enable trigger trg_exam_classes_sync_bank;
commit;

select x.sort_order as chuong, y.id as lesson_id, y.title, y.published, y.is_preview, i.kind, i.exam_ids,
       (select count(*) from public.question_bank q where q.source_exam_id = any(i.exam_ids)) as bank
from public.chapters x join public.lessons y on y.chapter_id = x.id
left join public.lesson_items i on i.lesson_id = y.id
where x.subject_code = '{CODE}' order by x.sort_order, i.sort_order;

{"-- (rollback cả môn: xem cuối file phần 1)" if PHAN == 2 else ""}
-- ROLLBACK (chạy tay; kiểm exam_results của các đề trước khi xoá):
-- begin;
-- update public.lessons y set chapter_id = x.id, title = 'Bài 7b. Ultrasonic Machining (USM) — song ngữ Anh–Việt', sort_order = 8
--   from public.chapters x where y.id = {USM_LESSON_ID} and x.subject_code = 'gcpt' and x.sort_order = 7;
-- update public.exams set subject_code = 'gcpt' where id = {USM_EXAM_ID};
-- delete from public.exams where subject_code = '{CODE}';
-- delete from public.lesson_items where lesson_id in (select y.id from public.lessons y join public.chapters x on x.id = y.chapter_id where x.subject_code = '{CODE}');
-- delete from public.lessons where chapter_id in (select id from public.chapters where subject_code = '{CODE}');
-- delete from public.chapter_classes where chapter_id in (select id from public.chapters where subject_code = '{CODE}');
-- delete from public.chapters where subject_code = '{CODE}';
-- delete from public.user_classes where class_id in (select id from public.classes where slug = '{CODE}');
-- delete from public.classes where slug = '{CODE}';
-- delete from public.subjects where code = '{CODE}';
-- delete from public.academic_subjects where code = '{CODE}';
-- commit;""")
print("".join(out))
