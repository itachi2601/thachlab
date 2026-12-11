select coalesce(jsonb_agg(jsonb_build_object('id', r.id, 'exam_id', r.exam_id, 'score', r.score, 'detail_correctCount', r.detail->'correctCount',
  'eqr', (select jsonb_agg(jsonb_build_object('i', q.question_index, 'earned', q.earned, 'max', q.max, 'is_correct', q.is_correct)) from public.exam_question_results q where q.exam_result_id = r.id))), '[]') sao_luu
from public.exam_results r where r.exam_id in (1432,1492,1494,1496,1497,1502,1503);
