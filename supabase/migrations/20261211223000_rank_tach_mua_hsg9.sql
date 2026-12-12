-- ============================================================================
-- feat(rank): tách lớp HSG & Chuyên Vật lý 9 (class 19) ra BẢNG XẾP HẠNG RIÊNG (thầy yêu cầu 11/12/2026)
--
-- Trước: mùa 29 "Mùa 1 · Bẻ Cong Ánh Sáng" gom KHTN 9 (15) + HSG 9 (19) → 11 em đội tuyển đua chung bậc,
--        chung mục tiêu/vinh danh với 13 em KHTN 9 đại trà.
-- Sau:   mùa 29 chỉ còn class 15; mùa mới "Mùa 1 · Đội Tuyển Vật Lí 9" chỉ class 19, cùng ngày 02/11 → 17/01,
--        cùng config + 7 bậc + ngưỡng RP như mùa 29 (không đổi luật giữa mùa).
-- RP KHÔNG tính lại: chuyển nguyên các dòng của em lớp 19 từ mùa 29 sang mùa mới (ledger, awards, bậc, cửa thi,
-- danh hiệu, ôn lỗi, sửa sai) → bậc và RP từng em giữ đúng như trước.
-- 11 em lớp 19 không học lớp nào khác (kiểm 11/12) nên không có ca một em thuộc cả hai mùa.
-- Nguồn RP: chép toàn bộ rank_sources mùa 29 sang mùa mới (đề + mục Luyện tập HSG; nguồn KHTN 9 thừa vô hại vì
-- em lớp 19 không vào được bài KHTN 9). Mùa 29 giữ nguyên nguồn.
--
-- Chạy: ngoài giờ HS làm bài (nhỏ: ~11 em). Rollback: perf/rollback/20261211223000_rank_tach_mua_hsg9.down.sql
-- ============================================================================

begin;

do $$
declare
  v_old bigint := 29;
  v_new bigint;
  v_name text := 'Mùa 1 · Đội Tuyển Vật Lí 9';
  s public.rank_seasons%rowtype;
  v_rp_before bigint;
  v_rp_after bigint;
  v_n int;
begin
  select * into s from public.rank_seasons where id = v_old;
  if s.id is null or s.status <> 'active' or not (s.class_ids @> array[15, 19]::bigint[]) then
    if exists (select 1 from public.rank_seasons where name = v_name) then
      raise notice 'Đã tách trước đó — bỏ qua';
      return;
    end if;
    raise exception 'Mùa 29 không còn là mùa active gồm lớp 15 + 19 — dừng';
  end if;
  if exists (
    select 1 from public.user_classes a join public.user_classes b on b.user_id = a.user_id
     where a.class_id = 19 and a.status = 'active' and b.class_id = 15 and b.status = 'active'
  ) then
    raise exception 'Có em học cả lớp 15 và 19 — cần quyết định em đó thuộc mùa nào, dừng';
  end if;

  create temp table _hsg on commit drop as
    select distinct user_id from public.user_classes where class_id = 19 and status = 'active';

  select coalesce(sum(rp), 0) into v_rp_before from public.rank_student_seasons
   where season_id = v_old and student_id in (select user_id from _hsg);

  -- 1. Bỏ lớp 19 khỏi mùa 29 trước (trigger chặn hai mùa active chung lớp).
  update public.rank_seasons set class_ids = array[15]::bigint[] where id = v_old;

  -- 2. Mùa mới, cùng ngày + config.
  insert into public.rank_seasons (name, starts_on, ends_on, class_ids, status, config, created_by,
                                   boss_exam_id, boss_pass_score)
  values (v_name, s.starts_on, s.ends_on, array[19]::bigint[], 'active', s.config, s.created_by,
          s.boss_exam_id, s.boss_pass_score)
  returning id into v_new;

  -- 3. Bậc y như mùa 29.
  insert into public.rank_tiers (season_id, code, sort, name, min_rp, has_divisions,
    required_title_count, required_title_level, challenge_exam_id, challenge_pass_score,
    gate_pass_pct, gate_min_hard_correct, gate_min_level_held)
  select v_new, t.code, t.sort, t.name, t.min_rp, t.has_divisions,
         t.required_title_count, t.required_title_level, t.challenge_exam_id, t.challenge_pass_score,
         t.gate_pass_pct, t.gate_min_hard_correct, t.gate_min_level_held
    from public.rank_tiers t where t.season_id = v_old;

  -- 4. Nguồn RP.
  insert into public.rank_sources (season_id, source_kind, source_id, max_rp, enabled)
  select v_new, source_kind, source_id, max_rp, enabled from public.rank_sources where season_id = v_old;

  -- 5. Chuyển dữ liệu của em lớp 19.
  update public.rank_student_seasons set season_id = v_new where season_id = v_old and student_id in (select user_id from _hsg);
  update public.rank_rp_awards       set season_id = v_new where season_id = v_old and student_id in (select user_id from _hsg);
  update public.rank_rp_ledger       set season_id = v_new where season_id = v_old and student_id in (select user_id from _hsg);
  update public.rank_gate_passes     set season_id = v_new where season_id = v_old and student_id in (select user_id from _hsg);
  update public.rank_gate_attempts   set season_id = v_new where season_id = v_old and student_id in (select user_id from _hsg);
  update public.rank_fix_attempts    set season_id = v_new where season_id = v_old and student_id in (select user_id from _hsg);
  update public.rank_tier_floor      set season_id = v_new where season_id = v_old and student_id in (select user_id from _hsg);
  update public.rank_title_awards    set season_id = v_new where season_id = v_old and student_id in (select user_id from _hsg);
  update public.student_mistake_review_attempts set season_id = v_new where season_id = v_old and student_id in (select user_id from _hsg);

  select coalesce(sum(rp), 0), count(*) into v_rp_after, v_n from public.rank_student_seasons where season_id = v_new;
  if v_rp_after <> v_rp_before then
    raise exception 'Tổng RP lệch: trước % sau %', v_rp_before, v_rp_after;
  end if;
  if exists (select 1 from public.rank_student_seasons where season_id = v_old and student_id in (select user_id from _hsg)) then
    raise exception 'Còn dòng lớp 19 ở mùa 29';
  end if;
  raise notice 'Mùa mới id % · % em · tổng RP %', v_new, v_n, v_rp_after;
end $$;

commit;
