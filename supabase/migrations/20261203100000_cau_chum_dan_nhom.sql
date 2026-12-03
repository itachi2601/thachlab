-- ============================================================================
-- Câu chùm kiểu đề Bộ (3/12/2026): một phần THÔNG TIN CHUNG cho 2–3 câu liên tiếp.
-- Mỗi câu vẫn tự đủ (rút lẻ vào luyện tập/phụ đạo/thăng hạng vẫn hiện thông tin chung), thêm 3 khoá trong
-- exams.questions[i] / question_bank.question:
--   dan          html thông tin chung (chữ + hình), chép giống hệt vào mọi câu của chùm
--   nhom         mã chùm trong đề ("g1", "g2"…) — câu liên tiếp cùng mã được gói chung một khung
--   noiCauTruoc  true = câu này dùng kết quả câu trước của chùm (để phân tích lỗi bước 2)
-- Việc của file này:
--   1. exam_q_public (bản lược đáp án cho HS) giữ dan/nhom/noiCauTruoc — không lộ đáp án.
--   2. mistake_q_public (ôn câu sai) giữ dan.
--   3. question_content_hash bỏ nhom/noiCauTruoc (cùng chùm ở hai đề khác mã "g1"/"g2" vẫn là một câu).
--      Câu cũ không có hai khoá này → hash không đổi, không phải tính lại.
--   4. guest_exam_start (đề làm bằng mã): xáo câu theo KHỐI — câu cùng chùm đi liền nhau, giữ thứ tự trong chùm.
-- Chỉ thay hàm, không quét bảng → chạy lúc nào cũng được.
-- Rollback: cuối file.
-- ============================================================================

begin;

-- ---------- 1. Bản lược đáp án ----------
create or replace function public.exam_q_public(q jsonb)
returns jsonb
language sql immutable set search_path = public
as $$
  select case when jsonb_typeof(q) <> 'object' then '{}'::jsonb else jsonb_strip_nulls(jsonb_build_object(
    'type', q -> 'type',
    'question', q -> 'question',
    'dan', q -> 'dan',
    'nhom', q -> 'nhom',
    'noiCauTruoc', q -> 'noiCauTruoc',
    'options', q -> 'options',
    'statements', case when jsonb_typeof(q -> 'statements') = 'array' then (
      select coalesce(jsonb_agg(jsonb_build_object('text', s.v -> 'text') order by s.i), '[]'::jsonb)
      from jsonb_array_elements(q -> 'statements') with ordinality as s (v, i)) end,
    'points', q -> 'points',
    'topic', q -> 'topic',
    'form', q -> 'form',
    'difficulty', q -> 'difficulty',
    'theorySection', q -> 'theorySection')) end
$$;
revoke all on function public.exam_q_public(jsonb) from public, anon, authenticated;

-- ---------- 2. Ôn câu sai ----------
create or replace function public.mistake_q_public(p_key bigint, p_exam bigint, p_idx int, p_stage int, p_kind text, q jsonb)
returns jsonb
language sql immutable set search_path = public
as $$
  select jsonb_build_object(
    'mistake_id', p_key, 'exam_id', p_exam, 'question_index', p_idx, 'stage', p_stage, 'kind', p_kind,
    'type', q ->> 'type', 'question', q ->> 'question',
    'options', coalesce(q -> 'options', '[]'::jsonb),
    'statements', case when jsonb_typeof(q -> 'statements') = 'array' then
      (select jsonb_agg(jsonb_build_object('text', s.v ->> 'text') order by s.i)
       from jsonb_array_elements(q -> 'statements') with ordinality as s (v, i))
      else '[]'::jsonb end)
  || case when jsonb_typeof(q -> 'dan') = 'string' then jsonb_build_object('dan', q -> 'dan') else '{}'::jsonb end;
$$;
revoke execute on function public.mistake_q_public(bigint, bigint, int, int, text, jsonb) from public, anon;

-- ---------- 3. Khoá trùng câu ----------
create or replace function public.question_content_hash(q jsonb)
returns text
language sql
immutable
as $$
  select md5(regexp_replace(
    (q - 'topic' - 'form' - 'explanation' - 'bank_id' - 'difficulty' - 'difficultySource' - 'distractorNotes' - 'lint_ignored'
       - 'nhom' - 'noiCauTruoc')::text,
    '/[0-9]{10,}-', '/', 'g'));
$$;

-- ---------- 4. Đề làm bằng mã: xáo theo khối chùm ----------
create or replace function public.guest_exam_start(p_code text, p_full_name text, p_student_code text, p_class_name text)
returns jsonb
language plpgsql volatile security definer set search_path = public
as $$
declare
  v_name text := regexp_replace(btrim(coalesce(p_full_name, '')), '\s+', ' ', 'g');
  v_mssv text := upper(regexp_replace(btrim(coalesce(p_student_code, '')), '\s+', '', 'g'));
  v_class text := upper(regexp_replace(btrim(coalesce(p_class_name, '')), '\s+', ' ', 'g'));
  l public.guest_exam_links%rowtype;
  e public.exams%rowtype;
  v_perm jsonb;
  v_pub jsonb;
  v_id uuid;
begin
  if length(v_name) < 2 or length(v_name) > 80 then raise exception 'Họ tên chưa hợp lệ' using errcode = '22023'; end if;
  if length(v_mssv) < 3 or length(v_mssv) > 20 or v_mssv !~ '^[A-Z0-9._-]+$' then
    raise exception 'Mã số sinh viên chưa hợp lệ' using errcode = '22023';
  end if;
  if length(v_class) < 2 or length(v_class) > 30 then raise exception 'Lớp chưa hợp lệ' using errcode = '22023'; end if;

  select * into l from public.guest_exam_links where code = upper(btrim(coalesce(p_code, ''))) and is_open;
  if not found then raise exception 'Mã đề không đúng hoặc đã đóng' using errcode = 'P0002'; end if;
  select * into e from public.exams where id = l.exam_id;
  if not found or jsonb_typeof(e.questions) <> 'array' or jsonb_array_length(e.questions) = 0 then
    raise exception 'Đề chưa có câu hỏi' using errcode = 'P0002';
  end if;

  -- Hoán vị: giữ thứ tự các PHẦN, xáo câu trong từng phần THEO KHỐI: câu cùng `nhom` là một khối
  -- (một số ngẫu nhiên chung cho cả khối), trong khối giữ thứ tự gốc. Câu lẻ là khối một câu.
  with o as (
    select (t.i - 1)::int as src, t.v,
           case t.v ->> 'type' when 'multiple_choice' then 1 when 'true_false' then 2 when 'short_answer' then 3
                               when 'translation' then 4 else 5 end as part,
           coalesce(nullif(t.v ->> 'nhom', ''), '#' || t.i) as gk
    from jsonb_array_elements(e.questions) with ordinality as t (v, i)
  ), g as (
    select gk, random() as r from (select distinct gk from o) d
  )
  select jsonb_agg(jsonb_build_object(
           'src', o.src,
           'opt', case when o.v ->> 'type' = 'multiple_choice' and jsonb_typeof(o.v -> 'options') = 'array' then (
                    select jsonb_agg(k - 1 order by random()) from generate_series(1, jsonb_array_length(o.v -> 'options')) k) end,
           'st',  case when o.v ->> 'type' = 'true_false' and jsonb_typeof(o.v -> 'statements') = 'array' then (
                    select jsonb_agg(k - 1 order by random()) from generate_series(1, jsonb_array_length(o.v -> 'statements')) k) end
         ) order by o.part, g.r, o.src)
    into v_perm
  from o join g on g.gk = o.gk;

  select jsonb_agg(
           case p.pq ->> 'type'
             when 'multiple_choice' then jsonb_set(p.pq, '{options}', coalesce((
               select jsonb_agg(p.q -> 'options' -> (x.o)::int order by x.n)
               from jsonb_array_elements_text(p.perm -> 'opt') with ordinality as x (o, n)), '[]'::jsonb))
             when 'true_false' then jsonb_set(p.pq, '{statements}', coalesce((
               select jsonb_agg(p.pq -> 'statements' -> (x.o)::int order by x.n)
               from jsonb_array_elements_text(p.perm -> 'st') with ordinality as x (o, n)), '[]'::jsonb))
             else p.pq end
           order by p.pos)
    into v_pub
  from (
    select pe.pos, pe.perm, e.questions -> (pe.perm ->> 'src')::int as q,
           public.exam_q_public(e.questions -> (pe.perm ->> 'src')::int) as pq
    from jsonb_array_elements(v_perm) with ordinality as pe (perm, pos)
  ) p;

  insert into public.guest_exam_sessions (link_id, exam_id, gradebook, full_name, student_code, class_name, perm)
  values (l.id, e.id, l.gradebook, v_name, v_mssv, v_class, v_perm)
  returning id into v_id;

  return jsonb_build_object('session_id', v_id, 'title', e.title, 'duration_minutes', e.duration_minutes,
                            'gradebook', l.gradebook, 'questions', v_pub);
end;
$$;
revoke all on function public.guest_exam_start(text, text, text, text) from public;
grant execute on function public.guest_exam_start(text, text, text, text) to anon, authenticated;

commit;

-- ROLLBACK (chạy tay nếu cần): chạy lại đúng các khối định nghĩa cũ —
--   exam_q_public            : supabase/migrations/20261024150000_exam_answer_server_grading.sql (dòng ~190)
--   mistake_q_public         : supabase/migrations/20261011190000_mistake_review_mix_ok.sql (dòng ~20)
--   question_content_hash    : supabase/migrations/20261011120000_question_bank_lint_flags.sql (dòng ~14)
--   guest_exam_start         : supabase/migrations/20261027120000_de_ma_khach_xao_de_bang_diem.sql (dòng ~72)
-- Không có dữ liệu nào bị đổi nên rollback chỉ là thay lại hàm.
