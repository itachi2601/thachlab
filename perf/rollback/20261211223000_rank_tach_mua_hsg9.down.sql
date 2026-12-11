-- Hoàn tác 20261211223000_rank_tach_mua_hsg9: gộp mùa "Mùa 1 · Đội Tuyển Vật Lí 9" trở lại mùa 29.
begin;
do $$
declare v_new bigint; v_old bigint := 29;
begin
  select id into v_new from public.rank_seasons where name = 'Mùa 1 · Đội Tuyển Vật Lí 9';
  if v_new is null then return; end if;
  update public.rank_student_seasons set season_id = v_old where season_id = v_new;
  update public.rank_rp_awards       set season_id = v_old where season_id = v_new;
  update public.rank_rp_ledger       set season_id = v_old where season_id = v_new;
  update public.rank_gate_passes     set season_id = v_old where season_id = v_new;
  update public.rank_gate_attempts   set season_id = v_old where season_id = v_new;
  update public.rank_fix_attempts    set season_id = v_old where season_id = v_new;
  update public.rank_tier_floor      set season_id = v_old where season_id = v_new;
  update public.rank_title_awards    set season_id = v_old where season_id = v_new;
  update public.student_mistake_review_attempts set season_id = v_old where season_id = v_new;
  delete from public.rank_seasons where id = v_new;  -- cascade tiers + sources
  update public.rank_seasons set class_ids = array[15, 19]::bigint[] where id = v_old;
end $$;
commit;
