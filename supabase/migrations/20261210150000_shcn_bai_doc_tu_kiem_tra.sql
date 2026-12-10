-- SHCN 3 năm: câu tự kiểm tra trong bài đọc /sinh-hoat/hkN/bNN, chấm ở server (10/12/2026).
-- Chỉ TẠO MỚI 2 bảng + 3 hàm, và thay thân shcn_video_tuan (thêm đáp án cho GVCN/admin). Không đụng dữ liệu cũ.
-- Rollback cuối file.
--
-- homeroom_reading_questions  1 dòng / bài đọc (lesson_key "hk1/b02"): câu hỏi CÓ đáp án. Nguồn soạn:
--                             content/shcn-3-nam/hkN/bNN.cau-hoi.json → scripts/shcn-bai-doc/dang-cau-hoi.mts (service role).
-- homeroom_reading_answers    1 dòng / (bài đọc, SV): kết quả lần chọn gần nhất từng câu, số lần chưa khớp, lúc "đã nắm".
-- shcn_bai_doc_tai(key)       SV: câu hỏi KHÔNG đáp án + kết quả của chính mình. Giáo viên (admin/instructor): kèm đáp án.
-- shcn_bai_doc_tra_loi(key, cau, chon)  chấm 1 câu; sai chỉ trả đoạn cần đọc lại, không lộ đáp án.
-- shcn_bai_doc_tinh_hinh(course)        GVCN: mỗi (tuần có bài đọc có câu hỏi × SV đang học) một dòng.
-- shcn_video_tuan(session)    như cũ + 'la_gv'; GVCN/admin nhận luôn dap_an + giai_thich để duyệt, không phải xem hết video.

create table if not exists public.homeroom_reading_questions (
  lesson_key text primary key check (lesson_key ~ '^hk[0-9]/b[0-9]{2}$'),
  -- [{id, nhom:'nhanh'|'cuoi', doan, hoi, lua_chon:[4 chuỗi], dap_an:0..3, giai_thich}]
  questions jsonb not null
    check (jsonb_typeof(questions) = 'array' and jsonb_array_length(questions) between 1 and 12),
  updated_at timestamptz not null default now()
);
alter table public.homeroom_reading_questions enable row level security;
revoke all on public.homeroom_reading_questions from anon, authenticated;

create table if not exists public.homeroom_reading_answers (
  lesson_key text not null references public.homeroom_reading_questions(lesson_key) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  -- {"<id câu>": true|false} — kết quả lần chọn gần nhất
  ket_qua jsonb not null default '{}'::jsonb,
  so_lan_chua_khop int not null default 0,
  started_at timestamptz not null default now(),
  passed_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (lesson_key, student_id)
);
alter table public.homeroom_reading_answers enable row level security;
revoke all on public.homeroom_reading_answers from anon, authenticated;

-- Giáo viên được xem đáp án bài đọc: admin hoặc giảng viên (không gồm trợ giảng).
create or replace function public.shcn_la_giao_vien()
returns boolean language sql security definer stable set search_path = public
as $$
  select exists (select 1 from profiles where id = (select auth.uid()) and role in ('admin', 'instructor'));
$$;

-- ---------- SV / GV: tải câu hỏi bài đọc ----------
create or replace function public.shcn_bai_doc_tai(p_lesson_key text)
returns jsonb language plpgsql security definer stable set search_path = public
as $$
declare
  v_q jsonb;
  v_gv boolean;
  r record;
begin
  if auth.uid() is null then return null; end if;
  select questions into v_q from homeroom_reading_questions where lesson_key = p_lesson_key;
  if v_q is null then return null; end if;
  v_gv := shcn_la_giao_vien();
  select * into r from homeroom_reading_answers where lesson_key = p_lesson_key and student_id = auth.uid();
  return jsonb_build_object(
    'la_gv', v_gv,
    'questions', (
      select coalesce(jsonb_agg(
        jsonb_build_object('id', q->'id', 'nhom', q->'nhom', 'doan', q->'doan', 'hoi', q->'hoi', 'lua_chon', q->'lua_chon')
        || case when v_gv then jsonb_build_object('dap_an', q->'dap_an', 'giai_thich', q->'giai_thich')
                -- câu SV đã chọn đúng: trả lại phương án đúng + lời giải thích để hiện khi mở lại bài
                when coalesce((r.ket_qua->>(q->>'id'))::boolean, false)
                  then jsonb_build_object('dap_an', q->'dap_an', 'giai_thich', q->'giai_thich')
                else '{}'::jsonb end
        order by i), '[]'::jsonb)
      from jsonb_array_elements(v_q) with ordinality as t(q, i)
    ),
    'cua_toi', case when r.lesson_key is null then null
               else jsonb_build_object('ket_qua', r.ket_qua, 'passed_at', r.passed_at) end
  );
end; $$;

-- ---------- SV: chấm một câu ----------
create or replace function public.shcn_bai_doc_tra_loi(p_lesson_key text, p_cau_id text, p_chon int)
returns jsonb language plpgsql security definer volatile set search_path = public
as $$
declare
  v_qs jsonb;
  v_q jsonb;
  v_ok boolean;
  v_kq jsonb;
  v_passed timestamptz;
begin
  if auth.uid() is null then raise exception 'Vui lòng đăng nhập để kiểm tra câu trả lời.'; end if;
  if p_chon is null or p_chon not between 0 and 3 then raise exception 'Lựa chọn không hợp lệ.'; end if;
  select questions into v_qs from homeroom_reading_questions where lesson_key = p_lesson_key;
  select q into v_q from jsonb_array_elements(coalesce(v_qs, '[]'::jsonb)) q where q->>'id' = p_cau_id;
  if v_q is null then raise exception 'Không tìm thấy câu hỏi.'; end if;
  v_ok := p_chon = (v_q->>'dap_an')::int;

  insert into homeroom_reading_answers as a (lesson_key, student_id, ket_qua, so_lan_chua_khop)
    values (p_lesson_key, auth.uid(), jsonb_build_object(p_cau_id, v_ok), case when v_ok then 0 else 1 end)
  on conflict (lesson_key, student_id) do update
    set ket_qua = a.ket_qua || jsonb_build_object(p_cau_id, v_ok),
        so_lan_chua_khop = a.so_lan_chua_khop + case when v_ok then 0 else 1 end,
        updated_at = now()
  returning ket_qua into v_kq;

  -- "Đã nắm" khi mọi câu nhóm 'cuoi' đều đúng ở lần chọn gần nhất; đã nắm rồi thì giữ.
  if exists (select 1 from jsonb_array_elements(v_qs) q where q->>'nhom' = 'cuoi')
     and not exists (
    select 1 from jsonb_array_elements(v_qs) q
     where q->>'nhom' = 'cuoi' and not coalesce((v_kq->>(q->>'id'))::boolean, false)
  ) then
    update homeroom_reading_answers set passed_at = coalesce(passed_at, now())
     where lesson_key = p_lesson_key and student_id = auth.uid()
     returning passed_at into v_passed;
  else
    select passed_at into v_passed from homeroom_reading_answers
     where lesson_key = p_lesson_key and student_id = auth.uid();
  end if;

  -- Câu sai KHÔNG trả đáp án: chỉ đoạn cần đọc lại.
  return jsonb_build_object('dung', v_ok, 'doan', v_q->'doan',
                            'giai_thich', case when v_ok then v_q->'giai_thich' end,
                            'da_nam', v_passed is not null);
end; $$;

-- ---------- GVCN: ai đã nắm bài đọc ----------
create or replace function public.shcn_bai_doc_tinh_hinh(p_course_id bigint)
returns table (session_id bigint, week_no int, lesson_key text, student_id uuid, full_name text,
               student_code text, started_at timestamptz, so_dung_cuoi int, tong_cuoi int,
               so_lan_chua_khop int, passed_at timestamptz)
language plpgsql security definer stable set search_path = public
as $$
begin
  if not can_manage_course(p_course_id) then raise exception 'Không có quyền xem lớp này.'; end if;
  return query
    select s.id, s.week_no, s.lesson_key, e.student_id, p.full_name, p.student_code, a.started_at,
           (select count(*)::int from jsonb_array_elements(q.questions) x
             where x->>'nhom' = 'cuoi' and coalesce((a.ket_qua->>(x->>'id'))::boolean, false)),
           (select count(*)::int from jsonb_array_elements(q.questions) x where x->>'nhom' = 'cuoi'),
           coalesce(a.so_lan_chua_khop, 0), a.passed_at
      from homeroom_weekly_sessions s
      join homeroom_reading_questions q on q.lesson_key = s.lesson_key
      join course_enrollments e on e.course_id = s.course_id and e.status = 'active'
      join profiles p on p.id = e.student_id
      left join homeroom_reading_answers a on a.lesson_key = s.lesson_key and a.student_id = e.student_id
     where s.course_id = p_course_id and coalesce(p.is_test, false) = false
     order by s.week_no desc, p.full_name;
end; $$;

-- ---------- Video tuần: GVCN/admin nhận đáp án để duyệt ----------
create or replace function public.shcn_video_tuan(p_session_id bigint)
returns jsonb language plpgsql security definer stable set search_path = public
as $$
declare
  v_course bigint;
  v_gv boolean;
  v record;
  r record;
begin
  select course_id into v_course from homeroom_weekly_sessions where id = p_session_id;
  if v_course is null then return null; end if;
  v_gv := can_manage_course(v_course);
  if not (v_gv or is_course_member(v_course)) then return null; end if;
  select * into v from homeroom_week_videos where session_id = p_session_id;
  if not found then return null; end if;
  select * into r from homeroom_week_video_reads where session_id = p_session_id and student_id = auth.uid();
  return jsonb_build_object(
    'video_url', v.video_url,
    'poster_url', v.poster_url,
    'duration_s', v.duration_s,
    'la_gv', v_gv,
    'questions', (
      select coalesce(jsonb_agg(
        jsonb_build_object('hoi', q->'hoi', 'lua_chon', q->'lua_chon', 'giay', q->'giay')
        || case when v_gv then jsonb_build_object('dap_an', q->'dap_an', 'giai_thich', q->'giai_thich') else '{}'::jsonb end
        order by i), '[]'::jsonb)
      from jsonb_array_elements(v.questions) with ordinality as t(q, i)
    ),
    'cua_em', case when r.session_id is null then null else jsonb_build_object(
      'started_at', r.started_at, 'watched_end_at', r.watched_end_at, 'attempts', r.attempts,
      'last_correct', r.last_correct, 'total', r.total, 'passed_at', r.passed_at) end
  );
end; $$;

revoke all on function public.shcn_la_giao_vien() from public, anon;
revoke all on function public.shcn_bai_doc_tai(text) from public, anon;
revoke all on function public.shcn_bai_doc_tra_loi(text, text, int) from public, anon;
revoke all on function public.shcn_bai_doc_tinh_hinh(bigint) from public, anon;
revoke all on function public.shcn_video_tuan(bigint) from public, anon;
grant execute on function public.shcn_la_giao_vien() to authenticated;
grant execute on function public.shcn_bai_doc_tai(text) to authenticated;
grant execute on function public.shcn_bai_doc_tra_loi(text, text, int) to authenticated;
grant execute on function public.shcn_bai_doc_tinh_hinh(bigint) to authenticated;
grant execute on function public.shcn_video_tuan(bigint) to authenticated;

-- ---------- Rollback ----------
-- drop function if exists public.shcn_bai_doc_tinh_hinh(bigint);
-- drop function if exists public.shcn_bai_doc_tra_loi(text, text, int);
-- drop function if exists public.shcn_bai_doc_tai(text);
-- drop function if exists public.shcn_la_giao_vien();
-- drop table if exists public.homeroom_reading_answers;
-- drop table if exists public.homeroom_reading_questions;
-- shcn_video_tuan: chạy lại khối "SV / GVCN: lấy video tuần" trong 20261130120000_shcn_video_kiem_tra.sql
-- (bản cũ không trả 'la_gv'/đáp án; client vẫn chạy được vì hai trường này tuỳ chọn).
