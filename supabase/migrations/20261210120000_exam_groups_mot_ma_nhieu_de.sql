-- Nhóm đề: MỘT mã QR cho cả bộ đề, mỗi học sinh/sinh viên được chia một đề (thầy chốt 10/12/2026).
-- Chia LẦN LƯỢT theo thứ tự quét (người 1 → đề 1, người 2 → đề 2, …, hết vòng quay lại đề 1):
-- hai em ngồi cạnh nhau quét liền nhau nên gần như chắc chắn khác đề (bốc ngẫu nhiên vẫn có thể trùng).
-- Đã giao thì GIỮ: quét lại / mất mạng vào lại vẫn ra đúng đề cũ, không "đổi đề" được.
-- Trang dùng: /kiem-tra/nhom/?ma=<CODE> (HS), /quan-tri/nhom-de (thầy). Chỉ thêm bảng + hàm; rollback cuối file.
-- Nhóm đầu: AVCN Kiểm tra từ vựng Chapter 1–3, đề 1449–1488, mã AVCN13.

begin;

create table if not exists public.exam_groups (
  id bigint generated always as identity primary key,
  code text not null unique check (code ~ '^[A-Z][A-Z0-9]{2,11}$'),
  title text not null,
  exam_ids bigint[] not null check (cardinality(exam_ids) between 1 and 200),
  next_index int not null default 0,
  active boolean not null default true,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.exam_group_assignments (
  group_id bigint not null references public.exam_groups(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  exam_id bigint not null references public.exams(id) on delete cascade,
  assigned_at timestamptz not null default now(),
  primary key (group_id, student_id)
);
create index if not exists exam_group_assignments_exam on public.exam_group_assignments (exam_id);

alter table public.exam_groups enable row level security;
alter table public.exam_group_assignments enable row level security;
revoke all on public.exam_groups from anon, authenticated;
revoke all on public.exam_group_assignments from anon, authenticated;

-- HS: nhận đề của mình trong nhóm (giao mới nếu chưa có). Trả exam_id; lỗi bằng mã ngắn để UI dịch.
create or replace function public.exam_group_take(p_code text)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_group public.exam_groups%rowtype;
  v_exam bigint;
  v_n int;
begin
  if v_uid is null then
    raise exception 'auth_required';
  end if;

  select * into v_group from public.exam_groups where code = upper(trim(p_code));
  if not found then
    raise exception 'group_not_found';
  end if;

  select exam_id into v_exam
    from public.exam_group_assignments
   where group_id = v_group.id and student_id = v_uid;
  if found then
    return v_exam;
  end if;

  if not v_group.active then
    raise exception 'group_closed';
  end if;

  -- Khoá dòng nhóm: hai em quét cùng lúc không nhận cùng một lượt chia.
  select * into v_group from public.exam_groups where id = v_group.id for update;

  -- Có thể đã được giao trong lúc chờ khoá (bấm hai lần).
  select exam_id into v_exam
    from public.exam_group_assignments
   where group_id = v_group.id and student_id = v_uid;
  if found then
    return v_exam;
  end if;

  v_n := cardinality(v_group.exam_ids);
  v_exam := v_group.exam_ids[(v_group.next_index % v_n) + 1];

  insert into public.exam_group_assignments (group_id, student_id, exam_id)
  values (v_group.id, v_uid, v_exam);

  update public.exam_groups set next_index = next_index + 1 where id = v_group.id;
  return v_exam;
end;
$$;

-- Thầy: danh sách nhóm + số đã giao.
create or replace function public.exam_group_admin_list()
returns table (
  id bigint, code text, title text, exam_ids bigint[], next_index int, active boolean,
  created_at timestamptz, assigned_count bigint
)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'forbidden';
  end if;
  return query
    select g.id, g.code, g.title, g.exam_ids, g.next_index, g.active, g.created_at,
           (select count(*) from public.exam_group_assignments a where a.group_id = g.id)
      from public.exam_groups g
     order by g.created_at desc;
end;
$$;

-- Thầy: ai được giao đề nào, đã nộp chưa, điểm.
create or replace function public.exam_group_admin_assignments(p_group_id bigint)
returns table (
  student_id uuid, full_name text, exam_id bigint, assigned_at timestamptz,
  submitted_at timestamptz, score numeric
)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then
    raise exception 'forbidden';
  end if;
  return query
    select a.student_id, p.full_name, a.exam_id, a.assigned_at, r.created_at, r.score
      from public.exam_group_assignments a
      left join public.profiles p on p.id = a.student_id
      left join lateral (
        select er.created_at, er.score from public.exam_results er
         where er.exam_id = a.exam_id and er.student_id = a.student_id
         order by er.created_at desc limit 1
      ) r on true
     where a.group_id = p_group_id
     order by a.assigned_at;
end;
$$;

-- Thầy: tạo nhóm mới hoặc sửa tên/danh sách đề/mở-đóng (theo mã). Không đụng đề đã giao.
create or replace function public.exam_group_admin_upsert(
  p_code text, p_title text, p_exam_ids bigint[], p_active boolean default true
)
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  v_id bigint;
  v_missing bigint;
begin
  if not public.is_admin() then
    raise exception 'forbidden';
  end if;
  select x into v_missing from unnest(p_exam_ids) x
   where not exists (select 1 from public.exams e where e.id = x) limit 1;
  if v_missing is not null then
    raise exception 'exam_not_found:%', v_missing;
  end if;
  insert into public.exam_groups (code, title, exam_ids, active, created_by)
  values (upper(trim(p_code)), trim(p_title), p_exam_ids, coalesce(p_active, true), auth.uid())
  on conflict (code) do update
     set title = excluded.title, exam_ids = excluded.exam_ids, active = excluded.active
  returning id into v_id;
  return v_id;
end;
$$;

revoke all on function public.exam_group_take(text) from public, anon;
revoke all on function public.exam_group_admin_list() from public, anon;
revoke all on function public.exam_group_admin_assignments(bigint) from public, anon;
revoke all on function public.exam_group_admin_upsert(text, text, bigint[], boolean) from public, anon;
grant execute on function public.exam_group_take(text) to authenticated;
grant execute on function public.exam_group_admin_list() to authenticated;
grant execute on function public.exam_group_admin_assignments(bigint) to authenticated;
grant execute on function public.exam_group_admin_upsert(text, text, bigint[], boolean) to authenticated;

insert into public.exam_groups (code, title, exam_ids)
select 'AVCN13', 'AVCN · Kiểm tra từ vựng Chapter 1–3',
       array(select g::bigint from generate_series(1449, 1488) g)
on conflict (code) do nothing;

commit;

-- ROLLBACK (chạy tay nếu cần):
-- begin;
-- drop function if exists public.exam_group_admin_upsert(text, text, bigint[], boolean);
-- drop function if exists public.exam_group_admin_assignments(bigint);
-- drop function if exists public.exam_group_admin_list();
-- drop function if exists public.exam_group_take(text);
-- drop table if exists public.exam_group_assignments;
-- drop table if exists public.exam_groups;
-- commit;
