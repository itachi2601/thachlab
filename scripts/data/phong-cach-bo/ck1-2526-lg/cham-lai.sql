-- Chấm lại bài nộp 7 đề CK1 25-26 sau khi sửa đáp án (thầy chốt 11/12/2026). Chỉ UPDATE (trigger chấm chỉ chạy lúc INSERT).
-- Không đụng ô điểm GV chấm tay (manual_earned). Sao lưu trước: cham-lai-saoluu.sql → scripts/logs/.
begin;
create temp table g on commit drop as
  select r.id, public.exam_grade_responses(e.questions, r.detail->'responses') g
  from public.exam_results r join public.exams e on e.id = r.exam_id
  where r.exam_id in (1432,1492,1494,1496,1497,1502,1503) and jsonb_typeof(r.detail->'responses') = 'array';
update public.exam_results r
   set score = (g.g->>'score10')::numeric,
       detail = r.detail || jsonb_build_object('correctCount', (g.g->>'correct_count')::int, 'cham_lai', '2026-12-11 sua dap an')
  from g where g.id = r.id
   and (r.score is distinct from (g.g->>'score10')::numeric or (r.detail->>'correctCount')::int is distinct from (g.g->>'correct_count')::int);
update public.exam_question_results q
   set earned = (pq->>'earned')::numeric, max = (pq->>'max')::numeric, is_correct = (pq->>'is_correct')::boolean
  from (select g.id, (x.i - 1)::int idx, x.v pq from g, jsonb_array_elements(g.g->'per_question') with ordinality x(v, i)) s
 where q.exam_result_id = s.id and q.question_index = s.idx and q.manual_earned is null
   and (q.earned is distinct from (pq->>'earned')::numeric or q.is_correct is distinct from (pq->>'is_correct')::boolean);
select count(*) filter (where (detail->>'cham_lai') is not null) da_cham_lai from public.exam_results where exam_id in (1432,1492,1494,1496,1497,1502,1503);
commit;
