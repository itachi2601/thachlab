#!/usr/bin/env python3
"""Sinh SQL đăng 40 đề Kiểm tra từ vựng Chapter 1–3 AVCN. Chạy: python3 sql.py --phan 1 > a.sql; python3 sql.py --phan 2 > b.sql

- Đề HIỆN (published=true) để thầy mở được bằng /kiem-tra/lam/?id=…; KHÔNG gắn vào mục bài học
  (tránh 40 đề hiện trong tab Kiểm tra) — sinh viên vào bằng số đề (Quét mã → gõ số) hoặc link.
- Gán lớp AVCN (class 20, như đề 1177) để chỉ lớp này làm được.
- Tắt trg_exams_sync_bank VÀ trg_exam_classes_sync_bank (gán lớp cũng chép đề vào ngân hàng — 3/12/2026 lần đầu
  chỉ tắt cái thứ nhất nên 1.194 câu vào ngân hàng môn vat-ly, đã archived + sao lưu question_bank_bk_avcn_tv_20261203).
- Chạy lại an toàn: đề cùng tiêu đề → chỉ cập nhật câu hỏi.
"""
import json, pathlib, sys

HERE = pathlib.Path(__file__).resolve().parent
lit = lambda s: "'" + s.replace("'", "''") + "'"
print("begin;")
print("alter table exams disable trigger trg_exams_sync_bank;")
print("alter table exam_classes disable trigger trg_exam_classes_sync_bank;")
print("do $$ declare v_exam bigint; begin")
print("  perform 1 from classes where id = 20; if not found then raise exception 'không có lớp 20'; end if;")
exams = json.load(open(HERE / "exams.json"))
# file `supabase db query -f` phải ≤0,8 MB → chia 2 phần: --phan 1 (đề 1–20), --phan 2 (đề 21–40)
if "--phan" in sys.argv:
    k = int(sys.argv[sys.argv.index("--phan") + 1])
    exams = exams[(k - 1) * 20: k * 20]
for e in exams:
    qj = lit(json.dumps(e["questions"], ensure_ascii=False))
    print(f"""  select id into v_exam from exams where title = {lit(e['title'])} and subject_code = 'avcn' limit 1;
  if v_exam is null then
    insert into exams (title, duration_minutes, published, subject_code, topic, difficulty, questions)
    values ({lit(e['title'])}, {e['duration_minutes']}, true, 'avcn', {lit(e['topic'])}, 'de', {qj}::jsonb)
    returning id into v_exam;
  else
    update exams set questions = {qj}::jsonb, duration_minutes = {e['duration_minutes']} where id = v_exam;
  end if;
  insert into exam_classes (exam_id, class_id) values (v_exam, 20) on conflict do nothing;""")
print("end $$;")
print("alter table exam_classes enable trigger trg_exam_classes_sync_bank;")
print("alter table exams enable trigger trg_exams_sync_bank;")
print("commit;")
print("select id, title, published, question_count, duration_minutes from exams "
      "where title like 'Kiểm tra từ vựng Chapter 1–3 – Đề %' order by title;")
