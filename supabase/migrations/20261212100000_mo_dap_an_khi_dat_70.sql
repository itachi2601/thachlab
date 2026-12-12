-- ============================================================================
-- Mọi đề: chỉ mở đáp án + lời giải khi học sinh có một lượt nộp đạt từ 7,0/10 (đúng từ 70%).
-- Dưới 70% thì phải làm lại. Thầy chốt 12/12/2026.
-- Trước đó: đề luyện tập luôn mở sau khi nộp; đề đánh giá (kiểm tra/BTVN/định kỳ) mở sau 2 lượt hoặc khi đạt pass_score.
--
--  1. exam_review_unlocked(exam, uid) — hàm mới, quyết định màn kết quả sau khi nộp + trang xem lại bài cũ:
--       quiz "Kiểm tra nhanh" gắn mục ly_thuyet (đã chấm và hiện lời giải từng câu bằng nút Kiểm tra) HOẶC có lượt score >= 7.
--  2. exam_submit_payload, get_exam_review: dùng exam_review_unlocked thay exam_answers_revealed (staff vẫn luôn thấy).
--  3. exam_answers_revealed (dùng cho check_practice_answer + kho Luyện tập trộn câu): đề KHÔNG phải đánh giá giữ nguyên
--     (Luyện tập chấm từng câu là việc học, không phải nộp đề); đề đánh giá bỏ nhánh "2 lượt" và "pass_score",
--     theo cùng ngưỡng 70% — để không moi đáp án đề kiểm tra qua đường chấm từng câu.
--  get_exam_wrong_notes (vì sao phương án đã chọn sai) giữ nguyên: vẫn hiện khi chưa mở đáp án.
-- Chạy: lúc nào cũng được (chỉ thay/thêm hàm, không ghi dữ liệu). Rollback: perf/rollback/20261212100000_mo_dap_an_khi_dat_70.down.sql
-- ============================================================================
begin;

create or replace function public.exam_review_unlocked(p_exam_id bigint, p_uid uuid)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.lesson_items li
                 where li.kind = 'ly_thuyet' and p_exam_id = any (li.exam_ids))
      or exists (select 1 from public.exam_results er
                 where er.exam_id = p_exam_id and er.student_id = p_uid and er.score >= 7)
$$;
revoke all on function public.exam_review_unlocked(bigint, uuid) from public, anon, authenticated;

create or replace function public.exam_answers_revealed(p_exam_id bigint, p_uid uuid)
returns boolean
language sql stable security definer set search_path = public
as $$
  select not public.exam_is_assessment(p_exam_id)
      or public.exam_review_unlocked(p_exam_id, p_uid)
$$;

create or replace function public.exam_submit_payload(p_result_id bigint)
returns jsonb
language sql stable set search_path = public
as $$
  select jsonb_build_object(
    'result_id', er.id, 'exam_id', er.exam_id, 'score10', er.score, 'duration_seconds', er.duration_seconds,
    'created_at', er.created_at, 'correct_count', (er.detail ->> 'correctCount')::int,
    'responses', er.detail -> 'responses', 'violations', er.violations,
    'earned', coalesce(pq.earned, (g.v ->> 'earned')::numeric),
    'max', coalesce(pq.max, (g.v ->> 'max')::numeric),
    'per_question', coalesce(pq.rows, g.v -> 'per_question'),
    'answers_revealed', (public.exam_staff_can_read(e.id) or public.exam_review_unlocked(e.id, er.student_id)),
    'questions', case when public.exam_staff_can_read(e.id) or public.exam_review_unlocked(e.id, er.student_id) then e.questions
                  else (select coalesce(jsonb_agg(public.exam_q_public(x.v) order by x.i), '[]'::jsonb) from jsonb_array_elements(e.questions) with ordinality as x(v, i)) end)
  from public.exam_results er
  join public.exams e on e.id = er.exam_id
  left join lateral (
    select sum(q.earned) as earned, sum(q.max) as max,
           jsonb_agg(jsonb_build_object('question_index', q.question_index, 'earned', q.earned, 'max', q.max,
                                        'is_correct', q.is_correct, 'manual_earned', q.manual_earned,
                                        'manual_max', q.manual_max) order by q.question_index) as rows
    from public.exam_question_results q where q.exam_result_id = er.id
    having count(*) > 0) pq on true
  cross join lateral (select public.exam_grade_responses(e.questions, er.detail -> 'responses') as v) g
  where er.id = p_result_id
$$;

create or replace function public.get_exam_review(p_exam_ids bigint[])
returns setof jsonb
language sql stable security definer set search_path = public
as $$
  select jsonb_build_object('id', e.id, 'title', e.title, 'pass_score', e.pass_score,
                            'answers_revealed', (public.exam_staff_can_read(e.id) or public.exam_review_unlocked(e.id, (select auth.uid()))),
                            'questions', case when public.exam_staff_can_read(e.id) or public.exam_review_unlocked(e.id, (select auth.uid()))
                                              then coalesce(e.questions, '[]'::jsonb)
                                              else (select coalesce(jsonb_agg(public.exam_q_public(x.v) order by x.i), '[]'::jsonb)
                                                    from jsonb_array_elements(coalesce(e.questions, '[]'::jsonb)) with ordinality as x(v, i)) end)
  from public.exams e
  where (select auth.uid()) is not null
    and e.id = any (p_exam_ids[1:200])
    and (exists (select 1 from public.exam_results er where er.exam_id = e.id and er.student_id = (select auth.uid()))
         or public.exam_staff_can_read(e.id))
  order by array_position(p_exam_ids, e.id)
$$;

commit;
