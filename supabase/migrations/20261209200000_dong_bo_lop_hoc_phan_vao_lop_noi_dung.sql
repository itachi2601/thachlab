-- Đồng bộ chiều ngược: ghi danh lớp học phần (course_enrollments) → lớp nội dung (user_classes) (9/12/2026).
-- Sự cố 4/12/2026 (báo lỗi #195–#211): 15 SV CĐ CK 25C vào lớp học phần "CĐ CK 25C - Công nghệ chế tạo máy 1"
-- bằng mã CNCTM-25C (course_enrollments active) nhưng KHÔNG có dòng user_classes của lớp nội dung `cnctm`
-- (id 23). Đề 1445 chỉ gán lớp 23 → RPC trả 0 dòng → "Không tìm thấy đề / Không tải được đề" khi quét QR.
-- Trigger 20261127180000 chỉ đồng bộ một chiều (user_classes → course_enrollments).
-- Migration này (idempotent):
--   1. Trigger: SV được ghi danh active vào lớp học phần thì có luôn user_classes active ở lớp nội dung có
--      slug = mã môn (classes.slug = subjects.code). Không có lớp nội dung trùng mã → bỏ qua.
--      Không ghi đè dòng user_classes đang 'rejected' (giáo viên đã từ chối).
--      pg_trigger_depth() > 1 → bỏ qua (đang được gọi từ trigger chiều xuôi, tránh vòng lặp).
--   2. Backfill SV đang active ở lớp học phần mà thiếu lớp nội dung tương ứng.
-- Rollback ở cuối file.

begin;

create or replace function public.sync_course_to_class_membership()
returns trigger
language plpgsql
security definer
set search_path to 'public'
as $$
declare
  v_class bigint;
begin
  if new.status <> 'active' or pg_trigger_depth() > 1 then
    return new;
  end if;

  select c.id into v_class
  from public.course_offerings co
  join public.subjects s on s.id = co.subject_id
  join public.classes c on c.slug = s.code
  where co.id = new.course_id;

  if v_class is null then
    return new;
  end if;

  insert into public.user_classes (user_id, class_id, status, requested_at, reviewed_at)
  values (new.student_id, v_class, 'active', now(), now())
  on conflict (user_id, class_id) do update
    set status = 'active',
        reviewed_at = coalesce(user_classes.reviewed_at, now())
    where user_classes.status not in ('active', 'rejected');

  return new;
end;
$$;

revoke all on function public.sync_course_to_class_membership() from public, anon, authenticated;

drop trigger if exists trg_sync_course_to_class on public.course_enrollments;
create trigger trg_sync_course_to_class
after insert or update of status on public.course_enrollments
for each row execute function public.sync_course_to_class_membership();

-- 2. Backfill
insert into public.user_classes (user_id, class_id, status, requested_at, reviewed_at)
select distinct e.student_id, c.id, 'active', now(), now()
from public.course_enrollments e
join public.course_offerings co on co.id = e.course_id
join public.subjects s on s.id = co.subject_id
join public.classes c on c.slug = s.code
where e.status = 'active'
  and not exists (select 1 from public.user_classes uc where uc.user_id = e.student_id and uc.class_id = c.id)
on conflict (user_id, class_id) do nothing;

commit;

-- Kiểm lại: SV active ở lớp học phần mà vẫn thiếu lớp nội dung (mong đợi 0, trừ dòng 'rejected' cố ý)
select co.name, c.slug, count(*) as thieu
from public.course_enrollments e
join public.course_offerings co on co.id = e.course_id
join public.subjects s on s.id = co.subject_id
join public.classes c on c.slug = s.code
left join public.user_classes uc on uc.user_id = e.student_id and uc.class_id = c.id and uc.status = 'active'
where e.status = 'active' and uc.user_id is null
group by 1, 2;

-- ROLLBACK (chạy tay khi cần):
-- begin;
-- drop trigger if exists trg_sync_course_to_class on public.course_enrollments;
-- drop function if exists public.sync_course_to_class_membership();
-- -- Dòng user_classes backfill có requested_at = reviewed_at = giờ chạy; xoá nếu thật sự cần:
-- -- delete from public.user_classes where requested_at = reviewed_at and requested_at >= '<giờ chạy>';
-- commit;
