-- Bàn giao buổi lên lớp giữa các trợ giảng (2/12/2026)
--
-- 1) ta_handover_feed(p_from, p_to): đọc báo cáo buổi LÊN LỚP (session_type = 'lop') đã nộp/đã duyệt.
--    - Giáo viên (is_admin): mọi lớp, mọi khoảng ngày → làm tiền đề kế hoạch buổi kế tiếp.
--    - Trợ giảng: chỉ các khối lớp mình đã đứng lớp trong 60 ngày gần nhất, tối đa 31 ngày dữ liệu;
--      không thấy cột ghi chú riêng gửi giáo viên (note).
--    RLS của ta_sessions chỉ cho trợ giảng đọc phiếu của mình nên hàm là security definer.
-- 2) Trigger ta_sessions_handover_notify: khi một phiếu buổi lên lớp chuyển sang 'submitted'/'approved'
--    lần đầu, gửi thông báo trong web cho trợ giảng các buổi CÙNG KHỐI LỚP diễn ra vào NGÀY SAU trong cùng
--    tuần (thứ 2 → CN) và chưa qua. "Trợ giảng của buổi sau" = trợ giảng đã đứng lớp khối đó vào thứ đó
--    trong 35 ngày gần nhất. Mỗi người nhận một lần cho mỗi phiếu (chống trùng theo href).
--    Lỗi trong trigger không bao giờ chặn việc lưu phiếu.

create or replace function public.ta_handover_feed(p_from date, p_to date)
returns table (
  id uuid,
  work_date date,
  start_time time,
  class_id bigint,
  class_name text,
  course_name text,
  assistant_name text,
  status text,
  lesson_content text,
  error_note text,
  teaching_note text,
  attention_note text,
  followups jsonb,
  homework_checked boolean,
  student_touches int,
  note text
)
language sql
stable
security definer
set search_path = public
as $$
  with me as (
    select public.ta_current_assistant_id() as aid, public.is_admin() as adm
  ),
  my_classes as (
    select distinct s.class_id
    from public.ta_sessions s, me
    where me.aid is not null
      and s.assistant_id = me.aid
      and s.session_type = 'lop'
      and s.class_id is not null
      and s.work_date >= current_date - 60
  )
  select
    s.id,
    s.work_date,
    s.start_time,
    s.class_id,
    c.name,
    co.name,
    a.short_name,
    s.status,
    nullif(btrim(s.policy ->> 'lesson_content'), ''),
    nullif(btrim(s.error_note), ''),
    nullif(btrim(s.policy ->> 'teaching_note'), ''),
    nullif(btrim(s.policy ->> 'attention_note'), ''),
    coalesce(s.policy -> 'followups', '[]'::jsonb),
    coalesce((s.policy ->> 'homework_checked')::boolean, false),
    s.student_touches,
    case when me.adm then nullif(btrim(s.note), '') end
  from public.ta_sessions s
  cross join me
  join public.ta_assistants a on a.id = s.assistant_id
  left join public.classes c on c.id = s.class_id
  left join lateral (
    select tc.name
    from public.thpt_courses tc
    join public.thpt_course_schedules sc on sc.course_id = tc.id
    where tc.class_id = s.class_id
      and tc.status = 'active'
      and sc.weekday = extract(isodow from s.work_date)::int
    order by abs(extract(epoch from (sc.start_time - coalesce(s.start_time, sc.start_time))))
    limit 1
  ) co on true
  where s.session_type = 'lop'
    and s.status in ('submitted', 'approved')
    and s.work_date between p_from and p_to
    and (
      me.adm
      or (
        me.aid is not null
        and s.class_id in (select mc.class_id from my_classes mc)
        and s.work_date >= p_to - 31
      )
    )
  order by s.class_id, s.work_date, s.start_time nulls first;
$$;

revoke all on function public.ta_handover_feed(date, date) from public, anon;
grant execute on function public.ta_handover_feed(date, date) to authenticated;


create or replace function public.ta_sessions_handover_notify()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_dow int;
  v_week_start date;
  v_class text;
  v_author text;
  v_lesson text;
  v_error text;
  v_attention text;
  v_body text;
  v_href text;
  r record;
begin
  if new.session_type <> 'lop' or new.class_id is null or new.status not in ('submitted', 'approved') then
    return new;
  end if;
  -- Chỉ lần đầu phiếu vào trạng thái nộp (duyệt submitted → approved không gửi lại).
  if tg_op = 'UPDATE' and old.status in ('submitted', 'approved') then
    return new;
  end if;

  v_lesson := nullif(btrim(new.policy ->> 'lesson_content'), '');
  v_error := nullif(btrim(new.error_note), '');
  if v_error is not null and lower(v_error) in ('không', 'khong', 'ko', 'không có', 'không có lỗi', '-', '.') then
    v_error := null;
  end if;
  v_attention := nullif(btrim(new.policy ->> 'attention_note'), '');
  if v_attention is not null and lower(v_attention) in ('không', 'khong', 'ko', 'không có', '-', '.') then
    v_attention := null;
  end if;
  if v_lesson is null and v_error is null and v_attention is null then
    return new;
  end if;

  v_dow := extract(isodow from new.work_date)::int;
  v_week_start := new.work_date - (v_dow - 1);
  select name into v_class from public.classes where id = new.class_id;
  select short_name into v_author from public.ta_assistants where id = new.assistant_id;

  v_body := left(concat_ws(E'\n',
    case when v_lesson is not null then 'Bài: ' || v_lesson end,
    case when v_error is not null then 'Lỗi lớp hay mắc: ' || v_error end,
    case when v_attention is not null then 'Học sinh cần chú ý: ' || v_attention end
  ), 600);
  v_href := '/tro-giang/ban-giao?buoi=' || new.id::text;

  for r in
    select distinct a.user_id
    from public.ta_sessions s
    join public.ta_assistants a on a.id = s.assistant_id
    where s.session_type = 'lop'
      and s.class_id = new.class_id
      and s.assistant_id <> new.assistant_id
      and s.status <> 'rejected'
      and s.work_date >= new.work_date - 35
      and a.active
      and a.user_id is not null
      and extract(isodow from s.work_date)::int > v_dow
      and v_week_start + (extract(isodow from s.work_date)::int - 1) >= current_date
  loop
    if not exists (
      select 1 from public.notifications n where n.user_id = r.user_id and n.href = v_href
    ) then
      insert into public.notifications (user_id, kind, title, body, href)
      values (
        r.user_id,
        'ta_handover',
        left('Bàn giao buổi ' || coalesce(v_class, 'lớp') || ' ngày ' || to_char(new.work_date, 'DD/MM')
          || coalesce(' (' || v_author || ')', ''), 200),
        v_body,
        v_href
      );
    end if;
  end loop;

  return new;
exception when others then
  -- Thông báo là phụ: không bao giờ làm hỏng việc lưu phiếu.
  return new;
end;
$$;

revoke all on function public.ta_sessions_handover_notify() from public, anon, authenticated;

drop trigger if exists ta_sessions_handover_notify on public.ta_sessions;
create trigger ta_sessions_handover_notify
  after insert or update of status on public.ta_sessions
  for each row execute function public.ta_sessions_handover_notify();

-- ROLLBACK:
-- drop trigger if exists ta_sessions_handover_notify on public.ta_sessions;
-- drop function if exists public.ta_sessions_handover_notify();
-- drop function if exists public.ta_handover_feed(date, date);
