-- Xem trước (chỉ đọc): bài nộp của 7 đề, điểm cũ → điểm chấm lại theo đáp án hiện tại trong exams.questions
with g as (
  select r.id, r.exam_id, r.score, (r.detail->>'correctCount')::int cc,
         public.exam_grade_responses(e.questions, r.detail->'responses') g
  from public.exam_results r join public.exams e on e.id = r.exam_id
  where r.exam_id in (1432,1492,1494,1496,1497,1502,1503) and jsonb_typeof(r.detail->'responses') = 'array')
select exam_id, count(*) bai, count(*) filter (where score is distinct from (g->>'score10')::numeric) doi_diem,
       round(avg((g->>'score10')::numeric - score), 3) tb_chenh,
       min((g->>'score10')::numeric - score) min_chenh, max((g->>'score10')::numeric - score) max_chenh,
       (select count(*) from public.exam_results r2 where r2.exam_id = g.exam_id and jsonb_typeof(r2.detail->'responses') is distinct from 'array') khong_co_bai_lam
from g group by exam_id order by exam_id;
