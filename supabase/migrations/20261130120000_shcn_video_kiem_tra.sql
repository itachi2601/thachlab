-- SHCN: video thông báo tuần + 3 câu kiểm tra đã đọc (skill video-thong-bao-shcn, 30/11/2026).
-- Chỉ TẠO MỚI 2 bảng + 4 hàm, không đụng dữ liệu cũ. Rollback cuối file.
--
-- homeroom_week_videos       1 dòng / tuần sinh hoạt: URL mp4 + ảnh bìa + câu hỏi (CÓ đáp án).
--                            Không ai đọc trực tiếp (revoke all); script đăng dùng service role ghi.
-- homeroom_week_video_reads  1 dòng / (tuần, SV): bắt đầu xem, xem hết, số lượt nộp, số câu đúng, lúc đạt.
--                            Chỉ ghi qua RPC (SV không tự sửa được "đã đạt").
-- shcn_video_tuan(session)   SV/GVCN lấy video + câu hỏi KHÔNG kèm đáp án + trạng thái của chính mình.
-- shcn_video_ghi(session,ev) SV ghi 'bat_dau' | 'xem_het'.
-- shcn_video_nop(session,[]) SV nộp chỉ số lựa chọn (0..3); server chấm, câu sai chỉ trả mốc giây để xem lại.
-- shcn_video_tinh_hinh(course) GVCN: mỗi (tuần có video × SV đang học) một dòng.

create table if not exists public.homeroom_week_videos (
  session_id bigint primary key references public.homeroom_weekly_sessions(id) on delete cascade,
  video_url text not null,
  poster_url text,
  duration_s numeric(6,1),
  -- [{hoi, lua_chon:[4 chuỗi], dap_an:0..3, giay:mốc xem lại, giai_thich}] — 1..5 câu
  questions jsonb not null
    check (jsonb_typeof(questions) = 'array' and jsonb_array_length(questions) between 1 and 5),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.homeroom_week_videos enable row level security;
revoke all on public.homeroom_week_videos from anon, authenticated;

create table if not exists public.homeroom_week_video_reads (
  session_id bigint not null references public.homeroom_weekly_sessions(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  started_at timestamptz not null default now(),
  watched_end_at timestamptz,
  attempts int not null default 0,
  last_correct int not null default 0,
  total int not null default 0,
  passed_at timestamptz,
  last_answers jsonb,
  updated_at timestamptz not null default now(),
  primary key (session_id, student_id)
);
alter table public.homeroom_week_video_reads enable row level security;
revoke all on public.homeroom_week_video_reads from anon, authenticated;

-- ---------- SV / GVCN: lấy video tuần (không đáp án) ----------
create or replace function public.shcn_video_tuan(p_session_id bigint)
returns jsonb language plpgsql security definer stable set search_path = public
as $$
declare
  v_course bigint;
  v record;
  r record;
begin
  select course_id into v_course from homeroom_weekly_sessions where id = p_session_id;
  if v_course is null or not (is_course_member(v_course) or can_manage_course(v_course)) then
    return null;
  end if;
  select * into v from homeroom_week_videos where session_id = p_session_id;
  if not found then return null; end if;
  select * into r from homeroom_week_video_reads where session_id = p_session_id and student_id = auth.uid();
  return jsonb_build_object(
    'video_url', v.video_url,
    'poster_url', v.poster_url,
    'duration_s', v.duration_s,
    'questions', (
      select coalesce(jsonb_agg(jsonb_build_object('hoi', q->'hoi', 'lua_chon', q->'lua_chon', 'giay', q->'giay') order by i), '[]'::jsonb)
      from jsonb_array_elements(v.questions) with ordinality as t(q, i)
    ),
    'cua_em', case when r.session_id is null then null else jsonb_build_object(
      'started_at', r.started_at, 'watched_end_at', r.watched_end_at, 'attempts', r.attempts,
      'last_correct', r.last_correct, 'total', r.total, 'passed_at', r.passed_at) end
  );
end; $$;

-- ---------- SV: ghi bắt đầu / xem hết ----------
create or replace function public.shcn_video_ghi(p_session_id bigint, p_su_kien text)
returns void language plpgsql security definer volatile set search_path = public
as $$
declare v_course bigint;
begin
  if p_su_kien not in ('bat_dau', 'xem_het') then raise exception 'su_kien khong hop le'; end if;
  select s.course_id into v_course from homeroom_weekly_sessions s
    join homeroom_week_videos v on v.session_id = s.id where s.id = p_session_id;
  if v_course is null or not is_course_member(v_course) then return; end if;
  insert into homeroom_week_video_reads(session_id, student_id, watched_end_at)
    values (p_session_id, auth.uid(), case when p_su_kien = 'xem_het' then now() end)
  on conflict (session_id, student_id) do update
    set watched_end_at = coalesce(homeroom_week_video_reads.watched_end_at, excluded.watched_end_at),
        updated_at = now();
end; $$;

-- ---------- SV: nộp câu trả lời ----------
create or replace function public.shcn_video_nop(p_session_id bigint, p_tra_loi int[])
returns jsonb language plpgsql security definer volatile set search_path = public
as $$
declare
  v_course bigint;
  v_q jsonb;
  v_n int;
  v_dung int := 0;
  v_kq jsonb := '[]'::jsonb;
  v_ok boolean;
  i int;
begin
  select s.course_id, v.questions into v_course, v_q from homeroom_weekly_sessions s
    join homeroom_week_videos v on v.session_id = s.id where s.id = p_session_id;
  if v_course is null or not is_course_member(v_course) then raise exception 'khong thuoc lop'; end if;
  if not exists (select 1 from homeroom_week_video_reads
                 where session_id = p_session_id and student_id = auth.uid() and watched_end_at is not null) then
    raise exception 'chua xem het video';
  end if;
  v_n := jsonb_array_length(v_q);
  if coalesce(array_length(p_tra_loi, 1), 0) <> v_n then raise exception 'thieu cau tra loi'; end if;
  for i in 0 .. v_n - 1 loop
    v_ok := p_tra_loi[i + 1] = (v_q->i->>'dap_an')::int;
    if v_ok then v_dung := v_dung + 1; end if;
    -- Câu sai KHÔNG trả đáp án: chỉ mốc giây để SV xem lại đúng đoạn rồi tự chọn lại.
    v_kq := v_kq || jsonb_build_object('dung', v_ok, 'giay', v_q->i->'giay',
                                       'giai_thich', case when v_ok then v_q->i->'giai_thich' end);
  end loop;
  update homeroom_week_video_reads
     set attempts = attempts + 1, last_correct = v_dung, total = v_n, last_answers = to_jsonb(p_tra_loi),
         passed_at = coalesce(passed_at, case when v_dung = v_n then now() end), updated_at = now()
   where session_id = p_session_id and student_id = auth.uid();
  return jsonb_build_object('ket_qua', v_kq, 'dung', v_dung, 'tong', v_n, 'dat', v_dung = v_n);
end; $$;

-- ---------- GVCN: tình hình xem của cả lớp ----------
create or replace function public.shcn_video_tinh_hinh(p_course_id bigint)
returns table (session_id bigint, week_no int, student_id uuid, full_name text, student_code text,
               started_at timestamptz, watched_end_at timestamptz, attempts int, last_correct int,
               total int, passed_at timestamptz)
language plpgsql security definer stable set search_path = public
as $$
begin
  if not can_manage_course(p_course_id) then raise exception 'khong co quyen'; end if;
  return query
    select s.id, s.week_no, e.student_id, p.full_name, p.student_code,
           r.started_at, r.watched_end_at, coalesce(r.attempts, 0), coalesce(r.last_correct, 0),
           coalesce(r.total, jsonb_array_length(v.questions)), r.passed_at
      from homeroom_weekly_sessions s
      join homeroom_week_videos v on v.session_id = s.id
      join course_enrollments e on e.course_id = s.course_id and e.status = 'active'
      join profiles p on p.id = e.student_id
      left join homeroom_week_video_reads r on r.session_id = s.id and r.student_id = e.student_id
     where s.course_id = p_course_id and coalesce(p.is_test, false) = false
     order by s.week_no desc, p.full_name;
end; $$;

revoke all on function public.shcn_video_tuan(bigint) from public, anon;
revoke all on function public.shcn_video_ghi(bigint, text) from public, anon;
revoke all on function public.shcn_video_nop(bigint, int[]) from public, anon;
revoke all on function public.shcn_video_tinh_hinh(bigint) from public, anon;
grant execute on function public.shcn_video_tuan(bigint) to authenticated;
grant execute on function public.shcn_video_ghi(bigint, text) to authenticated;
grant execute on function public.shcn_video_nop(bigint, int[]) to authenticated;
grant execute on function public.shcn_video_tinh_hinh(bigint) to authenticated;

-- ---------- Rollback ----------
-- drop function if exists public.shcn_video_tinh_hinh(bigint);
-- drop function if exists public.shcn_video_nop(bigint, int[]);
-- drop function if exists public.shcn_video_ghi(bigint, text);
-- drop function if exists public.shcn_video_tuan(bigint);
-- drop table if exists public.homeroom_week_video_reads;
-- drop table if exists public.homeroom_week_videos;
