-- KHÔI PHỤC sau scripts/sql/gop-tai-khoan-trung-2026-12-19.sql (gộp 20 tài khoản HS phụ vào 18 tài khoản chính).
-- Nguồn: bảng sao lưu public.bk_gop_tk_20261219 (jsonb). Chạy từ checkout chính:
--   supabase db query --linked -f perf/rollback/gop-tai-khoan-trung-2026-12-19.down.sql
--
-- Làm gì:
--   1. Bật session_replication_role = replica trong giao dịch: tắt mọi trigger người dùng khi chèn lại
--      (nếu không: on_auth_user_created tạo profiles trùng, trigger chấm/RP/thông báo trên exam_results,
--      exam_question_results, rank_rp_ledger… chạy lại). Kéo theo: không kiểm khoá ngoại, không cascade —
--      thứ tự khôi phục tự đảm bảo nhất quán.
--   2. Chèn lại auth.users (kèm mật khẩu đã băm — học sinh đăng nhập lại bằng mật khẩu cũ), auth.identities, profiles.
--   3. Với mọi bảng public trong bản sao lưu: xoá dòng hiện có theo khoá chính (cả khoá gốc lẫn khoá sau khi
--      cột học sinh đã đổi sang tài khoản chính), rồi chèn lại nguyên dòng sao lưu (vai 'phu' và 'chinh').
--   4. Xoá thông báo kind = 'gop_tai_khoan' đã gửi cho tài khoản chính.
--   5. Tắt replica, rank_refresh_student cho cả tài khoản chính lẫn phụ ở mọi mùa có mặt.
--
-- GIỚI HẠN (đọc trước khi chạy):
--   * auth.sessions / refresh token / mfa của tài khoản phụ KHÔNG được sao lưu → phải đăng nhập lại.
--     Cột sinh tự động (vd. auth.users.confirmed_at) được bỏ qua khi chèn, Postgres tự tính lại.
--   * Dữ liệu tài khoản chính tạo SAU khi gộp vẫn giữ, nhưng dòng cùng khoá (vd. rank_rp_awards cùng nguồn,
--     lesson_progress cùng mục, user_classes cùng lớp) bị ghi đè bằng bản trước khi gộp. Chạy càng sớm càng ít lệch.
--   * Bài tài khoản chính làm sau khi gộp không tự chia lại cho tài khoản phụ (không biết bài đó "của" ai).
--   * Học sinh đã đọc tin "gop_tai_khoan" thì tin bị xoá — không gửi tin đính chính tự động.
--   * Bảng sao lưu giữ nguyên sau khi khôi phục; xoá tay khi chắc chắn: drop table public.bk_gop_tk_20261219;

begin;
set local statement_timeout = '300s';
set local lock_timeout = '10s';

do $$
begin
  if to_regclass('public.bk_gop_tk_20261219') is null then
    raise exception 'Không có bảng sao lưu public.bk_gop_tk_20261219';
  end if;
  if exists (select 1 from auth.users u join public.bk_gop_tk_20261219 b
             on b.bang = 'auth.users' and (b.row->>'id')::uuid = u.id) then
    raise exception 'Tài khoản phụ đã có lại trong auth.users (đã khôi phục rồi?)';
  end if;
end $$;

set local session_replication_role = replica;

do $$
declare
  t record; rel regclass; v_pk text[]; v_pk_list text; v_cols text; v_match text; n bigint; v_ts timestamptz;
begin
  select min(saved_at) into v_ts from public.bk_gop_tk_20261219;

  -- Thứ tự: auth.users → auth.identities → profiles → các bảng còn lại.
  for t in
    select bang, min(case bang when 'auth.users' then 0 when 'auth.identities' then 1 when 'profiles' then 2 else 3 end) as thu_tu
    from public.bk_gop_tk_20261219 group by bang order by 2, 1
  loop
    rel := case when t.bang like '%.%' then t.bang::regclass else ('public.' || t.bang)::regclass end;

    select array_agg(a.attname::text order by k.ord) into v_pk
    from pg_constraint c cross join unnest(c.conkey) with ordinality k(attnum, ord)
    join pg_attribute a on a.attrelid = c.conrelid and a.attnum = k.attnum
    where c.conrelid = rel and c.contype = 'p';
    if v_pk is null then raise exception 'Bảng % không có khoá chính, khôi phục tay', t.bang; end if;

    select string_agg(format('%I', x), ', ') into v_pk_list from unnest(v_pk) x;
    select string_agg(format('t.%I is not distinct from s.%I', x, x), ' and ') into v_match from unnest(v_pk) x;
    select string_agg(format('%I', a.attname), ', ' order by a.attnum) into v_cols
    from pg_attribute a where a.attrelid = rel and a.attnum > 0 and not a.attisdropped and a.attgenerated = '';

    -- Xoá theo khoá gốc trong bản sao lưu.
    execute format(
      'delete from %s t using (select r.* from public.bk_gop_tk_20261219 b
         cross join lateral jsonb_populate_record(null::%s, b.row) r where b.bang = %L) s where %s',
      rel, rel, t.bang, v_match);
    -- Xoá dòng đã bị đổi cột học sinh sang tài khoản chính (khoá chứa cột đó). Bỏ qua profiles/auth.
    if t.thu_tu = 3 then
      execute format(
        'delete from %s t using (select r.* from public.bk_gop_tk_20261219 b
           cross join lateral jsonb_populate_record(null::%s, b.row || jsonb_build_object(b.cot, b.chinh_id)) r
           where b.bang = %L and b.vai = ''phu'' and b.chinh_id is not null and b.cot is not null) s where %s',
        rel, rel, t.bang, v_match);
    end if;

    execute format(
      'insert into %s (%s) overriding system value select distinct on (%s) %s from (select r.* from public.bk_gop_tk_20261219 b
         cross join lateral jsonb_populate_record(null::%s, b.row) r where b.bang = %L) s',
      rel, v_cols, v_pk_list, v_cols, rel, t.bang);
    get diagnostics n = row_count;
    raise notice 'Khôi phục % dòng %', n, t.bang;
  end loop;

  delete from public.notifications
  where kind = 'gop_tai_khoan' and created_at >= v_ts
    and user_id in (select chinh_id from public.bk_gop_tk_20261219 where bang = 'auth.users');
end $$;

set local session_replication_role = origin;

-- Tính lại RP/bậc cho cả hai phía ở mọi mùa có mặt.
do $$
declare r record;
begin
  for r in
    select distinct s.season_id, s.student_id from public.rank_student_seasons s
    where s.student_id in (select (row->>'id')::uuid from public.bk_gop_tk_20261219 where bang = 'auth.users'
                           union select chinh_id from public.bk_gop_tk_20261219 where bang = 'auth.users')
  loop
    perform public.rank_refresh_student(r.season_id, r.student_id);
  end loop;
end $$;

-- Kiểm: đủ 20 tài khoản phụ trở lại.
do $$
declare n int;
begin
  select count(*) into n from auth.users u
  where u.id in (select (row->>'id')::uuid from public.bk_gop_tk_20261219 where bang = 'auth.users');
  if n <> 20 then raise exception 'Khôi phục auth.users được % / 20', n; end if;
  select count(*) into n from public.profiles p
  where p.id in (select (row->>'id')::uuid from public.bk_gop_tk_20261219 where bang = 'auth.users');
  if n <> 20 then raise exception 'Khôi phục profiles được % / 20', n; end if;
end $$;

commit;
