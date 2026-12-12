-- ============================================================================
-- Thu hẹp quy tắc 70% của 20261212100000 (thầy chốt lại 12/12/2026): CHỈ đề ở mục Kiểm tra lấy từ ngân hàng đề
-- các trường hoặc đề thi thử trường/sở mới phải đạt từ 7,0/10 mới xem đáp án; mọi mục khác về quy tắc 9/11/2026
-- (luyện tập luôn mở; đề đánh giá mở sau 2 lượt hoặc khi đạt pass_score; quiz lý thuyết luôn mở).
--
--  1. exam_reveal_at_70(exam): đề nằm trong lesson_items kind = 'kiem_tra' của bài lesson_kind 'kiem_tra_giua_ki' /
--     'kiem_tra_cuoi_ki' (kho đề giữa/cuối kì các trường, lessons 96, 113–123) hoặc bài 132 (Đề thi thử các trường, sở),
--     trừ đề tự ra "Đề nhanh …". Đề mới thêm vào các mục này tự theo quy tắc.
--  2. exam_answers_revealed: đề thuộc (1) → chỉ mở khi có lượt score >= 7; đề khác → y hệt bản 9/11.
--  3. exam_submit_payload, get_exam_review: về lại exam_answers_revealed, thêm khoá 'reveal_at_70' cho màn khoá nói đúng điều kiện.
--  4. Bỏ hàm exam_review_unlocked (thay bằng (1)+(2)).
-- Chạy: lúc nào cũng được (chỉ thay/thêm/bỏ hàm). Rollback: perf/rollback/20261212140000_mo_dap_an_70_chi_de_truong_so.down.sql
-- ============================================================================
begin;

create or replace function public.exam_reveal_at_70(p_exam_id bigint)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1
    from public.lesson_items li
    join public.lessons l on l.id = li.lesson_id
    join public.exams e on e.id = p_exam_id
    where li.kind = 'kiem_tra'
      and p_exam_id = any (li.exam_ids)
      and (l.lesson_kind in ('kiem_tra_giua_ki', 'kiem_tra_cuoi_ki') or l.id = 132)
      and e.title not ilike 'Đề nhanh%')
$$;
revoke all on function public.exam_reveal_at_70(bigint) from public, anon, authenticated;

create or replace function public.exam_answers_revealed(p_exam_id bigint, p_uid uuid)
returns boolean
language sql stable security definer set search_path = public
as $$
  select case when public.exam_reveal_at_70(p_exam_id) then
      exists (select 1 from public.exam_results er
              where er.exam_id = p_exam_id and er.student_id = p_uid and er.score >= 7)
    else
      not public.exam_is_assessment(p_exam_id)
      or exists (select 1 from public.lesson_items li
                 where li.kind = 'ly_thuyet' and p_exam_id = any (li.exam_ids))
      or (select count(*) from public.exam_results er where er.exam_id = p_exam_id and er.student_id = p_uid) >= 2
      or exists (select 1 from public.exam_results er join public.exams e on e.id = er.exam_id
                 where er.exam_id = p_exam_id and er.student_id = p_uid
                   and e.pass_score is not null and er.score >= e.pass_score)
    end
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
    'answers_revealed', (public.exam_staff_can_read(e.id) or public.exam_answers_revealed(e.id, er.student_id)),
    'reveal_at_70', public.exam_reveal_at_70(e.id),
    'questions', case when public.exam_staff_can_read(e.id) or public.exam_answers_revealed(e.id, er.student_id) then e.questions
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
                            'answers_revealed', (public.exam_staff_can_read(e.id) or public.exam_answers_revealed(e.id, (select auth.uid()))),
                            'reveal_at_70', public.exam_reveal_at_70(e.id),
                            'questions', case when public.exam_staff_can_read(e.id) or public.exam_answers_revealed(e.id, (select auth.uid()))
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

drop function if exists public.exam_review_unlocked(bigint, uuid);

commit;
