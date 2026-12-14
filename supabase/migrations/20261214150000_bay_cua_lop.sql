-- ============================================================================
-- "Bẫy của lớp" (14/12/2026)
--
-- Mục đích:
--   Giáo viên/trợ giảng chọn câu khó trong đề đã chữa (câu nhiều học sinh sa bẫy) → "Lưu vào Bẫy của lớp",
--   kèm "Vì sao dễ nhầm" / "Mẹo tránh". Học sinh trong lớp luyện các bẫy theo bộ (gom theo chương) bằng
--   CÂU TƯƠNG TỰ CÙNG DẠNG lấy từ question_bank (không lặp câu gốc), chấm từng câu ngay. Làm sai → câu gốc
--   vào Kho bẫy cá nhân (student_mistakes).
--   Học sinh "xoá cá nhân" một bẫy: làm đúng ở >= 2 ngày khác nhau (ngày theo Asia/Ho_Chi_Minh).
--   Lớp "xoá" một bẫy: >= 5 học sinh đã thử và >= 80% số học sinh đã thử đã xoá cá nhân.
--
-- Tạo mới:
--   bảng  class_traps, class_trap_sessions, class_trap_results (RLS bật, không policy, revoke anon/authenticated
--         → chỉ đọc/ghi qua RPC security definer)
--   hàm   class_trap_save, class_trap_remove, class_traps_of_exam      (giáo viên lớp / trợ giảng lớp / admin)
--         class_trap_overview, class_trap_session_start, class_trap_answer (học sinh, auth.uid())
--         helper nội bộ (không grant): class_trap_state, class_trap_q_public, class_trap_answer_key
--
-- Ai đọc / ghi được gì:
--   | Vai                       | class_traps                        | sessions / results           | student_mistakes        |
--   |---------------------------|------------------------------------|------------------------------|-------------------------|
--   | anon                      | không                              | không                        | không (như cũ)          |
--   | Học sinh (active ở lớp)   | đọc bẫy lớp mình qua overview/     | ghi + đọc CỦA MÌNH qua       | RPC answer ghi dòng của |
--   |                           | session_start/answer; không ghi    | session_start/answer         | chính mình khi làm sai  |
--   | Học sinh lớp khác         | không (session_start báo lỗi)      | không                        | —                       |
--   | Trợ giảng (assists_class) | đọc/ghi/archive bẫy lớp được giao  | không                        | —                       |
--   | Giáo viên (manages_class) | đọc/ghi/archive bẫy lớp mình       | không                        | —                       |
--   | Admin (is_admin)          | mọi lớp                            | không qua RPC (SQL Editor)   | —                       |
--   Truy cập bảng trực tiếp bằng supabase-js: bị chặn với mọi vai (revoke + RLS không policy).
--
-- An toàn đáp án:
--   * session_start trả câu KHÔNG kèm đáp án.
--   * Câu tương tự bị loại nếu source_exam_id là đề được giao cho lớp của học sinh mà
--     exam_answers_revealed(source_exam_id, uid) = false.
--   * Khi phải dùng câu gốc (không có câu tương tự) mà đề gốc chưa mở đáp án cho học sinh đó, class_trap_answer
--     chỉ trả đúng/sai — "answer", "explanation", "original" = null.
--   * items của lượt lưu nguyên câu (có đáp án) để chấm đúng câu đã phát; bảng bị revoke nên client không đọc được.
--   * session_start: p_chapter_id null = mọi chương; 0 = bộ "Chủ đề khác" (chapter_id null).
--   * class_trap_save: đề phải được giao cho lớp (exam_classes), trừ admin.
--
-- Cách chạy: bash scripts/run-migrations.sh — lúc nào cũng được (chỉ tạo bảng mới + hàm, không quét bảng lớn).
-- Rollback: khối ROLLBACK cuối file (bỏ "-- " rồi chạy bằng supabase db query --linked).
-- ============================================================================

begin;

-- ---------- 1. Bảng ----------
create table if not exists public.class_traps (
  id bigserial primary key,
  class_id bigint not null references public.classes (id) on delete cascade,
  exam_id bigint not null references public.exams (id) on delete cascade,
  question_index int not null,
  topic_id bigint references public.question_topics (id) on delete set null,
  form text,
  chapter_id bigint references public.chapters (id) on delete set null,
  pct_correct int,
  trap_note text,
  why text,
  avoid text,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  archived boolean not null default false,
  constraint class_traps_unique unique (class_id, exam_id, question_index)
);
create index if not exists class_traps_class_active_idx on public.class_traps (class_id) where not archived;

create table if not exists public.class_trap_sessions (
  id bigserial primary key,
  student_id uuid not null references public.profiles (id) on delete cascade,
  class_id bigint not null references public.classes (id) on delete cascade,
  chapter_id bigint references public.chapters (id) on delete set null,
  items jsonb not null,
  created_at timestamptz not null default now()
);
create index if not exists class_trap_sessions_student_idx on public.class_trap_sessions (student_id, created_at desc);

create table if not exists public.class_trap_results (
  id bigserial primary key,
  session_id bigint not null references public.class_trap_sessions (id) on delete cascade,
  item int not null,
  student_id uuid not null references public.profiles (id) on delete cascade,
  class_id bigint not null references public.classes (id) on delete cascade,
  class_trap_id bigint not null references public.class_traps (id) on delete cascade,
  bank_question_id bigint references public.question_bank (id) on delete set null,
  is_correct boolean not null,
  response jsonb,
  created_at timestamptz not null default now(),
  constraint class_trap_results_unique unique (session_id, item)
);
create index if not exists class_trap_results_trap_student_idx on public.class_trap_results (class_trap_id, student_id);

alter table public.class_traps enable row level security;
alter table public.class_trap_sessions enable row level security;
alter table public.class_trap_results enable row level security;
revoke all on public.class_traps from anon, authenticated;
revoke all on public.class_trap_sessions from anon, authenticated;
revoke all on public.class_trap_results from anon, authenticated;
revoke all on sequence public.class_traps_id_seq from anon, authenticated;
revoke all on sequence public.class_trap_sessions_id_seq from anon, authenticated;
revoke all on sequence public.class_trap_results_id_seq from anon, authenticated;

-- ---------- 2. Helper nội bộ ----------
-- Trạng thái từng bẫy (chưa archived) của các lớp p_class_ids, nhìn từ học sinh p_uid. Một truy vấn gộp.
create or replace function public.class_trap_state(p_class_ids bigint[], p_uid uuid)
returns table (trap_id bigint, class_id bigint, chapter_id bigint, tried_n int, cleared_n int,
               class_cleared boolean, my_tried boolean, my_cleared boolean, my_last_at timestamptz)
language sql stable set search_path = public
as $$
  with t as (
    select ct.id, ct.class_id, ct.chapter_id
    from public.class_traps ct
    where ct.class_id = any (coalesce(p_class_ids, '{}'::bigint[])) and not ct.archived
  ), per as (
    select r.class_trap_id, r.student_id,
           count(distinct (r.created_at at time zone 'Asia/Ho_Chi_Minh')::date) filter (where r.is_correct) as ok_days,
           max(r.created_at) as last_at
    from public.class_trap_results r
    join t on t.id = r.class_trap_id
    group by r.class_trap_id, r.student_id
  )
  select t.id, t.class_id, t.chapter_id,
         count(per.student_id)::int,
         (count(*) filter (where per.ok_days >= 2))::int,
         count(per.student_id) >= 5
           and (count(*) filter (where per.ok_days >= 2))::numeric >= 0.8 * count(per.student_id),
         coalesce(bool_or(per.student_id = p_uid), false),
         coalesce(bool_or(per.student_id = p_uid and per.ok_days >= 2), false),
         max(per.last_at) filter (where per.student_id = p_uid)
  from t left join per on per.class_trap_id = t.id
  group by t.id, t.class_id, t.chapter_id
$$;
revoke all on function public.class_trap_state(bigint[], uuid) from public, anon, authenticated;

-- Câu đưa cho học sinh (không đáp án, không lời giải)
create or replace function public.class_trap_q_public(p_item int, q jsonb, p_is_original boolean)
returns jsonb
language sql immutable set search_path = public
as $$
  select jsonb_build_object(
    'item', p_item,
    'type', q ->> 'type',
    'question', q ->> 'question',
    'dan', case when jsonb_typeof(q -> 'dan') = 'string' then q -> 'dan' end,
    'options', coalesce(q -> 'options', '[]'::jsonb),
    'statements', case when jsonb_typeof(q -> 'statements') = 'array' then
      (select coalesce(jsonb_agg(jsonb_build_object('text', s.v ->> 'text') order by s.i), '[]'::jsonb)
       from jsonb_array_elements(q -> 'statements') with ordinality as s (v, i))
      else '[]'::jsonb end,
    'is_original', p_is_original)
$$;
revoke all on function public.class_trap_q_public(int, jsonb, boolean) from public, anon, authenticated;

-- Đáp án dạng client: multiple_choice → số; true_false → mảng bool; short_answer → chuỗi
create or replace function public.class_trap_answer_key(q jsonb)
returns jsonb
language sql immutable set search_path = public
as $$
  select case q ->> 'type'
    when 'multiple_choice' then
      case when jsonb_typeof(q -> 'answer') = 'number' then q -> 'answer'
           when (q ->> 'answer') ~ '^\s*-?[0-9]+\s*$' then to_jsonb(btrim(q ->> 'answer')::int)
           when upper(btrim(q ->> 'answer')) in ('A', 'B', 'C', 'D') then
             to_jsonb(ascii(upper(btrim(q ->> 'answer'))) - ascii('A'))
           end
    when 'true_false' then
      case when jsonb_typeof(q -> 'statements') = 'array' then
        (select coalesce(jsonb_agg(coalesce(s.v -> 'answer', 'null'::jsonb) order by s.i), '[]'::jsonb)
         from jsonb_array_elements(q -> 'statements') with ordinality as s (v, i)) end
    when 'short_answer' then to_jsonb(q ->> 'answer')
  end
$$;
revoke all on function public.class_trap_answer_key(jsonb) from public, anon, authenticated;

-- ---------- 3. Giáo viên / trợ giảng / admin ----------
-- A. Lưu (upsert) một bẫy
create or replace function public.class_trap_save(p_class_id bigint, p_exam_id bigint, p_question_index int,
  p_pct_correct int, p_trap_note text, p_why text, p_avoid text)
returns bigint
language plpgsql security definer set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_topic bigint;
  v_form text;
  v_chapter bigint;
  v_id bigint;
begin
  if v_uid is null then raise exception 'Cần đăng nhập'; end if;
  if not (public.manages_class(p_class_id) or public.assists_class(p_class_id) or public.is_admin()) then
    raise exception 'Không có quyền quản lý lớp này';
  end if;
  if p_question_index is null or p_question_index < 0 or not exists (
       select 1 from public.exams e
       where e.id = p_exam_id and jsonb_typeof(e.questions) = 'array' and e.questions -> p_question_index is not null) then
    raise exception 'Không tìm thấy câu hỏi trong đề';
  end if;
  if not public.is_admin() and not exists (
       select 1 from public.exam_classes ec where ec.exam_id = p_exam_id and ec.class_id = p_class_id) then
    raise exception 'Đề này chưa được giao cho lớp';
  end if;

  -- Chủ đề/Dạng: ưu tiên ngân hàng (câu nguồn của đề), rơi về giá trị gặp nhiều nhất trong exam_question_results
  select b.topic_id, nullif(btrim(b.form), '') into v_topic, v_form
  from public.question_bank b
  where b.source_exam_id = p_exam_id and b.source_index = p_question_index and b.archived = false
  order by (b.topic_id is not null) desc, b.updated_at desc nulls last, b.id desc
  limit 1;

  if v_topic is null then
    select x.topic_id, nullif(btrim(x.form), '') into v_topic, v_form
    from public.exam_question_results x
    where x.exam_id = p_exam_id and x.question_index = p_question_index and x.topic_id is not null
    group by x.topic_id, nullif(btrim(x.form), '')
    order by count(*) desc, (nullif(btrim(x.form), '') is not null) desc
    limit 1;
  elsif v_form is null then
    select nullif(btrim(x.form), '') into v_form
    from public.exam_question_results x
    where x.exam_id = p_exam_id and x.question_index = p_question_index
      and x.topic_id = v_topic and nullif(btrim(x.form), '') is not null
    group by nullif(btrim(x.form), '')
    order by count(*) desc
    limit 1;
  end if;

  if v_topic is not null then
    select coalesce(t.chapter_id, p.chapter_id) into v_chapter
    from public.question_topics t
    left join public.question_topics p on p.id = t.parent_id
    where t.id = v_topic;
  end if;

  insert into public.class_traps as ct (class_id, exam_id, question_index, topic_id, form, chapter_id,
    pct_correct, trap_note, why, avoid, created_by, archived)
  values (p_class_id, p_exam_id, p_question_index, v_topic, v_form, v_chapter,
    case when p_pct_correct is null then null else greatest(0, least(100, p_pct_correct)) end,
    nullif(left(btrim(coalesce(p_trap_note, '')), 300), ''),
    nullif(left(btrim(coalesce(p_why, '')), 1000), ''),
    nullif(left(btrim(coalesce(p_avoid, '')), 1000), ''),
    v_uid, false)
  on conflict (class_id, exam_id, question_index) do update
    set topic_id = coalesce(excluded.topic_id, ct.topic_id),
        form = coalesce(excluded.form, ct.form),
        chapter_id = coalesce(excluded.chapter_id, ct.chapter_id),
        pct_correct = coalesce(excluded.pct_correct, ct.pct_correct),
        trap_note = coalesce(excluded.trap_note, ct.trap_note),
        why = excluded.why,
        avoid = excluded.avoid,
        archived = false,
        updated_at = now()
  returning ct.id into v_id;

  return v_id;
end; $$;

-- B. Gỡ bẫy (archive, giữ kết quả cũ)
create or replace function public.class_trap_remove(p_class_id bigint, p_exam_id bigint, p_question_index int)
returns void
language plpgsql security definer set search_path = public
as $$
begin
  if auth.uid() is null then raise exception 'Cần đăng nhập'; end if;
  if not (public.manages_class(p_class_id) or public.assists_class(p_class_id) or public.is_admin()) then
    raise exception 'Không có quyền quản lý lớp này';
  end if;
  update public.class_traps
    set archived = true, updated_at = now()
  where class_id = p_class_id and exam_id = p_exam_id and question_index = p_question_index and not archived;
end; $$;

-- C. Bẫy đang có của một đề trong lớp (đánh dấu trên màn chữa đề)
create or replace function public.class_traps_of_exam(p_class_id bigint, p_exam_id bigint)
returns table (question_index int, trap_id bigint, why text, avoid text, trap_note text)
language plpgsql stable security definer set search_path = public
as $$
begin
  if auth.uid() is null then raise exception 'Cần đăng nhập'; end if;
  if not (public.manages_class(p_class_id) or public.assists_class(p_class_id) or public.is_admin()) then
    raise exception 'Không có quyền quản lý lớp này';
  end if;
  return query
    select ct.question_index, ct.id, ct.why, ct.avoid, ct.trap_note
    from public.class_traps ct
    where ct.class_id = p_class_id and ct.exam_id = p_exam_id and not ct.archived
    order by ct.question_index;
end; $$;

-- ---------- 4. Học sinh ----------
-- D. Tổng quan các bộ bẫy của mọi lớp học sinh đang học
create or replace function public.class_trap_overview()
returns jsonb
language sql stable security definer set search_path = public
as $$
  with me as (
    select (select auth.uid()) as uid
  ), cls as (
    select coalesce(array_agg(uc.class_id), '{}'::bigint[]) as ids
    from public.user_classes uc, me
    where uc.user_id = me.uid and uc.status = 'active'
  ), s as (
    select st.* from me, cls, lateral public.class_trap_state(cls.ids, me.uid) st
  ), g as (
    select s.class_id, s.chapter_id,
           count(*)::int as total,
           (count(*) filter (where s.class_cleared))::int as class_cleared,
           (count(*) filter (where s.my_cleared))::int as my_cleared,
           (count(*) filter (where s.my_tried))::int as my_tried
    from s
    group by s.class_id, s.chapter_id
  )
  select jsonb_build_object(
    'sets', coalesce(jsonb_agg(jsonb_build_object(
              'class_id', g.class_id, 'class_name', c.name,
              'chapter_id', g.chapter_id, 'chapter_title', coalesce(ch.title, 'Chủ đề khác'),
              'total', g.total, 'class_cleared', g.class_cleared,
              'my_cleared', g.my_cleared, 'my_tried', g.my_tried)
            order by c.sort_order nulls last, c.id, (g.chapter_id is null), ch.sort_order nulls last, g.chapter_id),
            '[]'::jsonb),
    'class_total', coalesce(sum(g.total), 0)::int,
    'class_cleared', coalesce(sum(g.class_cleared), 0)::int)
  from g
  join public.classes c on c.id = g.class_id
  left join public.chapters ch on ch.id = g.chapter_id
$$;

-- E. Bắt đầu một lượt luyện bẫy (≤ 5 câu)
create or replace function public.class_trap_session_start(p_class_id bigint, p_chapter_id bigint, p_count int default 5)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_limit int := greatest(1, least(coalesce(p_count, 5), 5));
  v_assigned bigint[];
  v_used bigint[] := '{}';
  v_items jsonb := '[]'::jsonb;
  v_qs jsonb := '[]'::jsonb;
  v_n int := 0;
  v_hash text;
  v_bank_id bigint;
  v_q jsonb;
  v_sid bigint;
  r record;
begin
  if v_uid is null then raise exception 'Cần đăng nhập'; end if;
  if not exists (select 1 from public.user_classes uc
                 where uc.user_id = v_uid and uc.class_id = p_class_id and uc.status = 'active') then
    raise exception 'Học sinh chưa ghi danh lớp này';
  end if;

  -- Đề được giao cho các lớp của học sinh: câu nguồn từ đề này chỉ dùng khi đề đã mở đáp án cho học sinh
  select coalesce(array_agg(distinct ec.exam_id), '{}'::bigint[]) into v_assigned
  from public.exam_classes ec
  join public.user_classes uc on uc.class_id = ec.class_id
  where uc.user_id = v_uid and uc.status = 'active';

  for r in
    select ct.id, ct.exam_id, ct.question_index, ct.topic_id, ct.form, e.questions -> ct.question_index as orig
    from public.class_trap_state(array[p_class_id], v_uid) s
    join public.class_traps ct on ct.id = s.trap_id
    join public.exams e on e.id = ct.exam_id
    where p_chapter_id is null
       or (p_chapter_id = 0 and ct.chapter_id is null)
       or ct.chapter_id = p_chapter_id
    order by s.my_cleared, s.my_tried, s.my_last_at asc nulls first, random()
  loop
    exit when v_n >= v_limit;
    v_bank_id := null;
    v_q := null;

    if r.topic_id is not null then
      v_hash := case when jsonb_typeof(r.orig) = 'object' then public.question_content_hash(r.orig) end;
      select b.id, b.question into v_bank_id, v_q
      from public.question_bank b
      where b.archived = false
        and b.topic_id = r.topic_id
        and b.question ->> 'type' in ('multiple_choice', 'true_false', 'short_answer')
        and coalesce(b.qtype, b.question ->> 'type') in ('multiple_choice', 'true_false', 'short_answer')
        and not (b.source_exam_id is not distinct from r.exam_id and b.source_index is not distinct from r.question_index)
        and (v_hash is null or b.content_hash is distinct from v_hash)
        and b.id <> all (v_used)
        and case when b.source_exam_id is null or not (b.source_exam_id = any (v_assigned)) then true
                 else public.exam_answers_revealed(b.source_exam_id, v_uid) end
      order by (r.form is not null and lower(btrim(coalesce(b.form, ''))) = lower(btrim(r.form))) desc,
               (not exists (select 1 from public.class_trap_results x
                            where x.class_trap_id = r.id and x.student_id = v_uid and x.bank_question_id = b.id)) desc,
               random()
      limit 1;
    end if;

    if v_bank_id is null then
      if coalesce(jsonb_typeof(r.orig), '') <> 'object'
         or coalesce(r.orig ->> 'type', '') not in ('multiple_choice', 'true_false', 'short_answer') then
        continue;
      end if;
      v_q := r.orig;
    else
      v_used := v_used || v_bank_id;
    end if;

    v_n := v_n + 1;
    v_items := v_items || jsonb_build_array(jsonb_build_object(
      'item', v_n, 'trap_id', r.id, 'bank_id', v_bank_id, 'exam_id', r.exam_id, 'qi', r.question_index, 'q', v_q));
    v_qs := v_qs || jsonb_build_array(public.class_trap_q_public(v_n, v_q, v_bank_id is null));
  end loop;

  if v_n = 0 then
    return jsonb_build_object('ok', false, 'reason', 'empty');
  end if;

  insert into public.class_trap_sessions (student_id, class_id, chapter_id, items)
  values (v_uid, p_class_id, nullif(p_chapter_id, 0), v_items)
  returning id into v_sid;

  return jsonb_build_object('ok', true, 'session_id', v_sid, 'questions', v_qs);
end; $$;

-- F. Trả lời một câu trong lượt (chấm ngay)
create or replace function public.class_trap_answer(p_session_id bigint, p_item int, p_response jsonb)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_s public.class_trap_sessions%rowtype;
  v_t public.class_traps%rowtype;
  v_it jsonb;
  v_bank_id bigint;
  v_q jsonb;
  v_orig jsonb;
  v_title text;
  v_ok boolean;
  v_revealed boolean;
  v_show boolean;
  v_diff text;
  v_me_cleared boolean;
  v_total int;
  v_cleared int;
begin
  if v_uid is null then raise exception 'Cần đăng nhập'; end if;

  select * into v_s from public.class_trap_sessions
  where id = p_session_id and student_id = v_uid
  for update;
  if not found then raise exception 'Không tìm thấy lượt luyện bẫy'; end if;

  select x.v into v_it
  from jsonb_array_elements(v_s.items) as x (v)
  where (x.v ->> 'item')::int = p_item
  limit 1;
  if v_it is null then raise exception 'Không tìm thấy câu trong lượt luyện'; end if;

  select * into v_t from public.class_traps where id = (v_it ->> 'trap_id')::bigint;
  if not found then raise exception 'Bẫy này đã bị gỡ'; end if;

  v_bank_id := (v_it ->> 'bank_id')::bigint;
  select e.title, e.questions -> v_t.question_index into v_title, v_orig
  from public.exams e where e.id = v_t.exam_id;

  -- Chấm đúng câu học sinh đã thấy (lưu trong items lúc bắt đầu); lượt cũ thiếu 'q' thì đọc lại nguồn
  v_q := case when jsonb_typeof(v_it -> 'q') = 'object' then v_it -> 'q' end;
  if v_q is null then
    if v_bank_id is not null then
      select b.question into v_q from public.question_bank b where b.id = v_bank_id;
    else
      v_q := v_orig;
    end if;
  end if;

  select r.is_correct into v_ok
  from public.class_trap_results r
  where r.session_id = v_s.id and r.item = p_item;

  if not found then
    v_ok := public.rank_grade_question(coalesce(v_q, '{}'::jsonb), p_response);

    insert into public.class_trap_results (session_id, item, student_id, class_id, class_trap_id,
      bank_question_id, is_correct, response)
    values (v_s.id, p_item, v_uid, v_s.class_id, v_t.id, v_bank_id, v_ok, p_response)
    on conflict (session_id, item) do nothing;

    if not v_ok then
      v_diff := coalesce(nullif(btrim(v_orig ->> 'difficulty'), ''),
                         (select nullif(btrim(b.difficulty), '') from public.question_bank b
                          where b.source_exam_id = v_t.exam_id and b.source_index = v_t.question_index
                            and b.archived = false
                          order by b.id desc limit 1),
                         '');
      insert into public.student_mistakes as sm (student_id, exam_id, question_index, topic_id, form, difficulty,
        mistake_count, consecutive_correct, stage, cleared, last_wrong_at, next_review_at)
      values (v_uid, v_t.exam_id, v_t.question_index, v_t.topic_id, coalesce(v_t.form, ''), v_diff,
        1, 0, 0, false, now(), now() + interval '1 day')
      on conflict on constraint student_mistakes_unique do update
        set mistake_count = sm.mistake_count + 1,
            consecutive_correct = 0,
            stage = 0,
            cleared = false,
            last_wrong_at = now(),
            next_review_at = now() + interval '1 day',
            topic_id = coalesce(sm.topic_id, excluded.topic_id),
            form = case when sm.form = '' then excluded.form else sm.form end,
            difficulty = case when sm.difficulty = '' then excluded.difficulty else sm.difficulty end;
    end if;
  end if;

  v_revealed := public.exam_answers_revealed(v_t.exam_id, v_uid);
  -- Câu tương tự: luôn trả đáp án (đã lọc an toàn ở session_start). Câu gốc: chỉ khi đề gốc đã mở đáp án.
  v_show := v_bank_id is not null or v_revealed;

  select count(distinct (r.created_at at time zone 'Asia/Ho_Chi_Minh')::date) >= 2 into v_me_cleared
  from public.class_trap_results r
  where r.class_trap_id = v_t.id and r.student_id = v_uid and r.is_correct;

  select count(*)::int, (count(*) filter (where s.class_cleared))::int into v_total, v_cleared
  from public.class_trap_state(array[v_s.class_id], v_uid) s;

  return jsonb_build_object(
    'correct', v_ok,
    'answer', case when v_show then public.class_trap_answer_key(v_q) end,
    'explanation', case when v_show then v_q ->> 'explanation' end,
    'trap_note', v_t.trap_note,
    'why', v_t.why,
    'avoid', v_t.avoid,
    'exam_title', v_title,
    'question_index', v_t.question_index,
    'original', case when v_orig is null or not v_revealed then null else
      public.class_trap_q_public(null, v_orig, true) - 'item' - 'is_original'
      || jsonb_build_object('answer', public.class_trap_answer_key(v_orig)) end,
    'trap_cleared_me', coalesce(v_me_cleared, false),
    'class_total', coalesce(v_total, 0),
    'class_cleared', coalesce(v_cleared, 0));
end; $$;

-- ---------- 5. Quyền gọi hàm ----------
revoke all on function public.class_trap_save(bigint, bigint, int, int, text, text, text) from public, anon;
revoke all on function public.class_trap_remove(bigint, bigint, int) from public, anon;
revoke all on function public.class_traps_of_exam(bigint, bigint) from public, anon;
revoke all on function public.class_trap_overview() from public, anon;
revoke all on function public.class_trap_session_start(bigint, bigint, int) from public, anon;
revoke all on function public.class_trap_answer(bigint, int, jsonb) from public, anon;
grant execute on function public.class_trap_save(bigint, bigint, int, int, text, text, text) to authenticated;
grant execute on function public.class_trap_remove(bigint, bigint, int) to authenticated;
grant execute on function public.class_traps_of_exam(bigint, bigint) to authenticated;
grant execute on function public.class_trap_overview() to authenticated;
grant execute on function public.class_trap_session_start(bigint, bigint, int) to authenticated;
grant execute on function public.class_trap_answer(bigint, int, jsonb) to authenticated;

commit;

-- ============================================================================
-- KIỂM THỬ (chạy tay sau migration trong SQL Editor; mỗi khối là một giao dịch rồi ROLLBACK, không để lại dữ liệu).
-- Thay <uuid_hs>, <uuid_tg>, <uuid_gv>, <uuid_admin>, <lop>, <lop_khac>, <de>, <cau> bằng giá trị thật.
--
-- -- Học sinh (active ở <lop>): đọc thẳng bảng bị chặn; overview chạy; không lưu được bẫy; lớp khác báo lỗi.
-- begin;
--   set local role authenticated;
--   set local request.jwt.claims = '{"sub":"<uuid_hs>","role":"authenticated"}';
--   select count(*) from public.class_traps;                         -- kỳ vọng: lỗi permission denied
--   select public.class_trap_overview();                             -- kỳ vọng: {"sets":[...],"class_total":..}
--   select public.class_trap_session_start(<lop>, null, 5);          -- kỳ vọng: ok true, câu KHÔNG có "answer"
--   select public.class_trap_save(<lop>, <de>, <cau>, 40, null, 'x', 'y');   -- kỳ vọng: 'Không có quyền quản lý lớp này'
--   select public.class_trap_session_start(<lop_khac>, null, 5);     -- kỳ vọng: 'Học sinh chưa ghi danh lớp này'
-- rollback;
--
-- -- Trợ giảng (assists_class(<lop>) = true): lưu/xem/gỡ bẫy lớp được giao; lớp khác bị chặn; bảng thẳng bị chặn.
-- begin;
--   set local role authenticated;
--   set local request.jwt.claims = '{"sub":"<uuid_tg>","role":"authenticated"}';
--   select public.class_trap_save(<lop>, <de>, <cau>, 38, '62% chọn C', 'Nhầm dấu', 'Vẽ hình trước');  -- id
--   select * from public.class_traps_of_exam(<lop>, <de>);            -- có dòng vừa lưu
--   select public.class_trap_remove(<lop>, <de>, <cau>);
--   select count(*) from public.class_traps_of_exam(<lop>, <de>) where question_index = <cau>;  -- 0
--   select public.class_traps_of_exam(<lop_khac>, <de>);              -- 'Không có quyền quản lý lớp này'
--   select count(*) from public.class_trap_results;                  -- permission denied
-- rollback;
--
-- -- Giáo viên lớp (manages_class) — như trợ giảng; Admin — mọi lớp:
-- begin;
--   set local role authenticated;
--   set local request.jwt.claims = '{"sub":"<uuid_admin>","role":"authenticated"}';
--   select public.class_trap_save(<lop_khac>, <de>, <cau>, null, null, null, null);   -- id (admin mọi lớp)
--   select topic_id, form, chapter_id from public.class_traps where class_id = <lop_khac>;  -- permission denied
-- rollback;                                                           -- (xem bảng: chạy với role postgres)
--
-- -- anon: mọi hàm bị chặn
-- begin; set local role anon; select public.class_trap_overview(); rollback;   -- permission denied for function
-- ============================================================================

-- ---------- ROLLBACK ----------
-- begin;
-- drop function if exists public.class_trap_answer(bigint, int, jsonb);
-- drop function if exists public.class_trap_session_start(bigint, bigint, int);
-- drop function if exists public.class_trap_overview();
-- drop function if exists public.class_traps_of_exam(bigint, bigint);
-- drop function if exists public.class_trap_remove(bigint, bigint, int);
-- drop function if exists public.class_trap_save(bigint, bigint, int, int, text, text, text);
-- drop function if exists public.class_trap_answer_key(jsonb);
-- drop function if exists public.class_trap_q_public(int, jsonb, boolean);
-- drop function if exists public.class_trap_state(bigint[], uuid);
-- drop table if exists public.class_trap_results;
-- drop table if exists public.class_trap_sessions;
-- drop table if exists public.class_traps;
-- commit;
-- (student_mistakes đã ghi do làm sai bẫy lớp giữ nguyên — là câu sai thật của học sinh.)
