-- Điểm thuyết trình nhóm làm tròn 1 chữ số thập phân theo Quy chế đào tạo Cao Thắng (docs/QUY-CHE-CHAM-DIEM-CTTC.md).
-- Trước: nhom_tt_gv_cham làm tròn 2 chữ số; điểm cá nhân ghi đè nhận số tuỳ ý (numeric(4,2)).
-- Chỉ thay 2 hàm (giữ nguyên chữ ký nên quyền execute giữ nguyên). 11/12/2026 chưa có buổi nào được chấm, không cần tính lại.
begin;

create or replace function public.nhom_tt_gv_cham(p_id bigint, p_scores jsonb, p_comment text)
returns numeric language plpgsql security definer set search_path = public as $$
declare c bigint; r jsonb; x jsonb; sc jsonb := '{}'::jsonb; d numeric; tong numeric := 0; du boolean := true;
begin
  select g.course_id into c from public.course_group_presentations pr join public.course_groups g on g.id = pr.group_id where pr.id = p_id;
  if c is null or not public.can_manage_course(c) then raise exception 'Không có quyền chấm buổi trình bày này.'; end if;
  p_scores := coalesce(p_scores, '{}'::jsonb);
  if jsonb_typeof(p_scores) <> 'object' then raise exception 'Điểm không hợp lệ.'; end if;
  if length(coalesce(p_comment, '')) > 2000 then raise exception 'Nhận xét dài tối đa 2.000 ký tự.'; end if;
  r := (public.nhom_tt_cai_dat(c)).rubric;
  for x in select * from jsonb_array_elements(r) loop
    if p_scores ? (x->>'key') and jsonb_typeof(p_scores->(x->>'key')) = 'number' then
      d := (p_scores->>(x->>'key'))::numeric;
      if d < 0 or d > 10 then raise exception 'Điểm từng tiêu chí từ 0 đến 10.'; end if;
      sc := sc || jsonb_build_object(x->>'key', d);
      tong := tong + d * (x->>'weight')::numeric / 100;
    else
      du := false;
    end if;
  end loop;
  update public.course_group_presentations
  set scores = sc, total = case when du then round(tong, 1) else null end, comment = coalesce(p_comment, ''),
      graded_by = (select auth.uid()), graded_at = case when sc = '{}'::jsonb then null else now() end
  where id = p_id;
  return case when du then round(tong, 1) else null end;
end $$;

create or replace function public.nhom_tt_gv_diem_ca_nhan(p_course bigint, p_student uuid, p_score numeric)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.can_manage_course(p_course) then raise exception 'Không có quyền quản lý lớp học phần này.'; end if;
  if p_score is not null and (p_score < 0 or p_score > 10) then raise exception 'Điểm từ 0 đến 10.'; end if;
  update public.course_group_members set score_override = round(p_score, 1) where course_id = p_course and student_id = p_student;
  if not found then raise exception 'Sinh viên chưa có nhóm.'; end if;
end $$;

commit;

-- ROLLBACK (chạy tay khi cần): chạy lại 2 hàm nhom_tt_gv_cham và nhom_tt_gv_diem_ca_nhan trong
-- supabase/migrations/20261204150000_nhom_thuyet_trinh.sql (bản làm tròn 2 chữ số, ghi đè không làm tròn).
