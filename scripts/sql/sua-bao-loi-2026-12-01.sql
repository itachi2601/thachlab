-- Báo lỗi 01/12/2026 — chạy: cd /Users/MAC/Projects/thachlab && supabase db query --linked -f <đường dẫn tuyệt đối file này>
-- #180: 16 câu của đề 1004 (Kiểm tra nhanh — Bài 14. Bài tập về sóng) bị gán chung chủ đề 174 "Tính bước sóng… từ sóng dừng"
--       nên lọt vào kho Luyện tập bài 13 Sóng dừng (giao thoa, sóng điện từ, Young…). Gán lại đúng chủ đề chương 7.
--       Trigger trg_bank_tags_to_exams tự chép topic mới vào exams.questions của đề 1004.
-- #182: đề 1444 câu 28 (idx 27) thiếu "không vận tốc đầu" → sửa CẢ exams lẫn question_bank, tính lại content_hash.
-- Sao lưu: bk_bao_loi_20261201_bank, bk_bao_loi_20261201_exams (RLS bật, revoke anon/authenticated).
begin;

create table public.bk_bao_loi_20261201_bank as
  select * from public.question_bank
  where source_exam_id = 1004
     or content_hash = (select public.question_content_hash(questions -> 27) from public.exams where id = 1444);
alter table public.bk_bao_loi_20261201_bank enable row level security;
revoke all on public.bk_bao_loi_20261201_bank from anon, authenticated;

create table public.bk_bao_loi_20261201_exams as
  select e.* from public.exams e
  where e.id = 1004
     or exists (select 1 from jsonb_array_elements(e.questions) q(v)
                where public.question_content_hash(q.v) = (select public.question_content_hash(questions -> 27) from public.exams where id = 1444));
alter table public.bk_bao_loi_20261201_exams enable row level security;
revoke all on public.bk_bao_loi_20261201_exams from anon, authenticated;

-- ---------- #180 gán lại chủ đề ----------
with m(id, tid) as (values
  (1542791,164),(1542792,165),(1542793,170),(1542794,165),(1542797,168),(1542798,172),(1542799,172),(1542800,168),
  (1542801,164),(1542802,164),(1542803,167),(1542804,165),(1542805,168),(1542806,172),(1542807,172),(1542808,172))
update public.question_bank b
   set topic_id = t.id,
       topic_name = t.name,
       question = case when b.question ? 'topic' then jsonb_set(b.question, '{topic}', to_jsonb(t.name)) else b.question end
  from m join public.question_topics t on t.id = m.tid
 where b.id = m.id and b.source_exam_id = 1004 and b.topic_id = 174;

-- ---------- #182 thêm "không vận tốc đầu" ----------
alter table public.exams disable trigger trg_exams_sync_bank;

create temp table fix182 as
  select public.question_content_hash(questions -> 27) as old_hash,
         jsonb_set(questions -> 27, '{question}',
           to_jsonb(replace(questions -> 27 ->> 'question',
             'Một vật trượt từ đỉnh mặt phẳng nghiêng dài 10m, cao 5m.',
             'Một vật bắt đầu trượt không vận tốc đầu từ đỉnh mặt phẳng nghiêng dài $10$ m, cao $5$ m.'))) as new_q
  from public.exams where id = 1444;

do $$ begin
  if (select new_q ->> 'question' from fix182) not like '%không vận tốc đầu%' then
    raise exception '#182: không khớp chuỗi câu gốc, dừng';
  end if;
end $$;

-- mọi đề chứa câu này (cùng content_hash)
update public.exams e
   set questions = (
     select jsonb_agg(case when public.question_content_hash(q.v) = f.old_hash then f.new_q else q.v end order by q.o)
     from jsonb_array_elements(e.questions) with ordinality q(v, o))
  from fix182 f
 where exists (select 1 from jsonb_array_elements(e.questions) q(v) where public.question_content_hash(q.v) = f.old_hash);

update public.question_bank b
   set question = jsonb_set(b.question, '{question}', f.new_q -> 'question'),
       content_hash = public.question_content_hash(jsonb_set(b.question, '{question}', f.new_q -> 'question'))
  from fix182 f
 where b.content_hash = f.old_hash;

alter table public.exams enable trigger trg_exams_sync_bank;

-- ---------- kiểm ----------
select 'bank_1004_topic' as k, topic_id::text as v, count(*) from public.question_bank where source_exam_id = 1004 group by topic_id
union all
select 'e1444_q28', left(questions -> 27 ->> 'question', 90), 1 from public.exams where id = 1444
union all
select 'bank_182_new', left(question ->> 'question', 90), count(*) from public.question_bank
 where content_hash = (select public.question_content_hash(questions -> 27) from public.exams where id = 1444) group by 2
union all
select 'e1004_topics', q.v ->> 'topic', count(*) from public.exams e, jsonb_array_elements(e.questions) q(v) where e.id = 1004 group by 2;

commit;
