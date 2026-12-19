-- FILE SINH TỰ ĐỘNG từ gop-tai-khoan-trung-2026-12-19.than.sql (bash scripts/sql/gop-tai-khoan-trung-2026-12-19.sh). Bản CHẠY THỬ: không ghi gì.
-- Gộp tài khoản học sinh trùng (thầy Thạch duyệt 19/12/2026): 18 nhóm, 20 tài khoản phụ → tài khoản chính.
-- Chạy THẬT sau 22h từ checkout chính:
--   supabase db query --linked -f scripts/sql/gop-tai-khoan-trung-2026-12-19.sql
-- Chạy THỬ (không ghi gì, kết thúc bằng raise exception chứa số liệu):
--   supabase db query --linked -f scripts/sql/gop-tai-khoan-trung-2026-12-19-thu.sql
-- Hai file dùng chung thân; file -thu sinh bằng: bash scripts/sql/gop-tai-khoan-trung-2026-12-19.sh
-- Khôi phục: perf/rollback/gop-tai-khoan-trung-2026-12-19.down.sql (đọc giới hạn ở đầu file đó).
--
-- Quyết định:
-- * Trigger: KHÔNG dùng session_replication_role=replica (tắt luôn trigger khoá ngoại → xoá profiles không cascade,
--   không báo lỗi tham chiếu sót). Chỉ tắt tạm 4 trigger UPDATE có tác dụng phụ khi đổi student_id:
--   student_mistakes.trg_mistake_lich_137 (tính lại next_review_at), student_alerts.trg_touch_student_alert,
--   tutoring_needs.trg_touch_tutoring_need (đổi updated_at), thpt_registrations.trg_notify_registration (gửi tin).
--   Các trigger cộng RP / chấm / đồng bộ ngân hàng trên exam_results, exam_question_results, practice_*,
--   rank_rp_ledger, rank_title_awards chỉ bắt INSERT → UPDATE student_id không kích hoạt. Trigger "UPDATE OF status"
--   (user_classes, course_enrollments) không chạy vì không đổi status.
-- * Cột tham chiếu lấy động từ pg_constraint (mọi FK schema public tới profiles(id)/auth.users(id)),
--   cộng 2 cột mảng uuid không có FK: ta_sessions.phudao_student_ids, tutoring_exit_windows.student_ids.
-- * Ràng buộc UNIQUE/PK chứa cột học sinh: lấy động từ pg_index. Gặp trùng thì giữ một dòng theo bảng quy_tac
--   (dòng phụ thắng → xoá dòng chính rồi chuyển dòng phụ sang; ngược lại xoá dòng phụ). Mặc định giữ dòng của
--   tài khoản chính. Dòng bị xoá đều đã sao lưu. Xử lý từng tài khoản phụ một (nhóm có 2 tài khoản phụ
--   không đụng nhau).
-- * RP: rank_rp_awards khoá (season, student, kind, ref) → trùng thì giữ award lớn hơn (thưởng lớp class_goal,
--   chuỗi ngày… của hai tài khoản cùng lớp chỉ tính một lần); sổ rank_rp_ledger của award thua cũng xoá.
--   Sau đó gọi rank_refresh_student(mùa, chính) cho mọi mùa tài khoản chính có mặt (RP = tổng award, bậc theo
--   cổng/sàn). Không gọi rank_recompute_student (cần JWT staff, chỉ mùa active, chạy lại rank_on_result).
-- * Bảng sao lưu public.bk_gop_tk_20261219 (jsonb), có RLS + revoke anon/authenticated. Tạo bằng
--   "create table" (không if not exists) → chạy lần 2 sẽ dừng ngay, không ghi đè bản sao lưu.

begin;
set local statement_timeout = '300s';
set local lock_timeout = '10s';

-- a. Ánh xạ tài khoản phụ → chính (chỉ uuid).
create temp table m (phu uuid primary key, chinh uuid not null) on commit drop;
insert into m (phu, chinh) values
  ('0de74415-4bf7-4155-8113-0a5e1aed270e'::uuid, '1c4e7dec-4bcc-4d6a-901b-32c4598e7327'::uuid),
  ('df8cdf4d-2893-4a9f-89fd-b30446bb052d'::uuid, '4b618179-971e-4652-994d-4f7f4080a2b6'::uuid),
  ('b496c9cc-06a5-43bb-878f-0e70e943f0b9'::uuid, 'aa90a1e1-20a3-4af8-951e-1a3c65021d84'::uuid),
  ('a39b5656-f203-47fa-b50f-f7208cbce464'::uuid, '3d73ea24-d3e8-452b-826a-c4640d52ca7d'::uuid),
  ('36a91c49-97ee-46e1-81b0-6eb9db7d8df5'::uuid, 'ace8af73-aa3d-4d61-a665-8d5987ca6b8d'::uuid),
  ('df2a3b1d-44fc-476e-b809-3999c44312e0'::uuid, '29482dae-b6b1-4907-9d05-0bf0ee16146a'::uuid),
  ('1e549fa3-7b5e-414f-9bbf-53788b3cb301'::uuid, '0aa2f81d-dbca-491c-9c27-bfa9718bfee9'::uuid),
  ('cc08c123-c097-4650-9c79-8f4c8e31fb8c'::uuid, '3eda5fa5-8dd2-4dc9-b4d0-ca709b4a19b5'::uuid),
  ('ec53fb29-1112-46ca-9447-5766c960ac75'::uuid, '3b13c7c8-4001-4836-8428-e4c410083b2d'::uuid),
  ('e68a5b40-336f-47c5-b08c-43f84adb3356'::uuid, '60ae3ba8-157f-4610-9c35-48faa708e132'::uuid),
  ('fcf4cb27-7e3d-4b28-bf45-b7977f0160ad'::uuid, '2e153f41-363d-44e1-81bf-e03aeeb143b5'::uuid),
  ('4430829d-4cff-4a20-b372-999187dec7f8'::uuid, '58e43d8b-8032-4c36-bd0a-3ea8cc74cc18'::uuid),
  ('fe51335a-1c48-4971-96a6-821a4f92485e'::uuid, '97c95e23-b64b-47ff-b915-dabc0b0f4b59'::uuid),
  ('497b38a6-2531-4f8c-9054-ea6247205c93'::uuid, '33b4e43e-8c3d-4c26-abb7-42d3e2c0b838'::uuid),
  ('f6645391-6784-4d21-9982-8252230813d1'::uuid, '33b4e43e-8c3d-4c26-abb7-42d3e2c0b838'::uuid),
  ('19519ef8-923a-40e0-9036-55a6f3f17a22'::uuid, '8895bec3-46e3-4d99-ac32-3dcff04a1453'::uuid),
  ('71336cd4-288e-426d-9ee6-c2f70316d6a5'::uuid, '8895bec3-46e3-4d99-ac32-3dcff04a1453'::uuid),
  ('aea3826f-9728-46ee-b63e-f27fa277bba1'::uuid, 'e581dfd0-d14a-49be-8396-da110d02ce92'::uuid),
  ('26e99112-d6ec-434a-9398-33dc91ed0b6f'::uuid, '86637708-613c-4cd8-9160-3956c291eb28'::uuid),
  ('441acd06-b4ad-4b6c-b1f9-48e6397e5924'::uuid, '844afe5d-7a3d-494c-a095-c7f0ff9fd887'::uuid);

do $$
begin
  if (select count(*) from m) <> 20 or (select count(distinct chinh) from m) <> 18 then
    raise exception 'Ánh xạ sai: cần 20 phụ / 18 chính';
  end if;
  if exists (select 1 from m where chinh in (select phu from m)) then
    raise exception 'Ánh xạ sai: tài khoản chính lại là tài khoản phụ';
  end if;
  if (select count(*) from auth.users where id in (select phu from m)) <> 20
     or (select count(*) from auth.users where id in (select chinh from m)) <> 18 then
    raise exception 'Thiếu tài khoản trong auth.users (đã gộp rồi?)';
  end if;
  if exists (select 1 from public.profiles where id in (select phu from m union select chinh from m) and role <> 'student') then
    raise exception 'Có tài khoản không phải học sinh trong ánh xạ';
  end if;
end $$;

-- Danh sách cột tham chiếu tài khoản (FK schema public tới profiles/auth.users), trừ profiles.id.
create temp table fkcol on commit drop as
select c.conrelid::regclass as bang, a.attname::text as cot, c.conrelid as rel, a.attnum as attnum
from pg_constraint c
join pg_attribute a on a.attrelid = c.conrelid and a.attnum = c.conkey[1]
where c.contype = 'f' and c.connamespace = 'public'::regnamespace
  and c.confrelid in ('public.profiles'::regclass, 'auth.users'::regclass)
  and array_length(c.conkey, 1) = 1
  and c.conrelid <> 'public.profiles'::regclass;

-- Số liệu cho bước h (giữ sau commit để select ở cuối bản chạy thật).
create temp table ket_qua (buoc text, bang text, so bigint);
create temp table rp_kq (chinh uuid, season_id bigint, rp_chinh_truoc int, rp_phu_truoc int, rp_sau int);

-- Định danh đăng nhập để hiện trong thông báo (lấy trước khi xoá auth.users).
-- Trang đăng nhập: gõ không có "@" → resolve_login_email theo raw_user_meta_data.username, không khớp thì
-- <gõ>@thachlab.local; có "@" → đăng nhập bằng email. Tài khoản phụ trùng username với tài khoản chính
-- (2 nhóm) → hiện email của tài khoản phụ để phân biệt.
create temp table dinh_danh on commit drop as
select m.phu, m.chinh,
  case
    when nullif(btrim(cu.raw_user_meta_data->>'username'), '') is not null then btrim(cu.raw_user_meta_data->>'username')
    when cu.email like '%@thachlab.local' then split_part(cu.email, '@', 1)
    else cu.email
  end as ten_chinh,
  pu.email as email_phu,
  nullif(btrim(pu.raw_user_meta_data->>'username'), '') as un_phu
from m join auth.users cu on cu.id = m.chinh join auth.users pu on pu.id = m.phu;

alter table dinh_danh add column ten_phu text;
update dinh_danh set ten_phu = case
  when un_phu is not null and lower(un_phu) <> lower(ten_chinh) then un_phu
  when email_phu like '%@thachlab.local' and lower(split_part(email_phu, '@', 1)) <> lower(ten_chinh) then split_part(email_phu, '@', 1)
  else email_phu
end;

-- RP trước khi gộp, theo mùa.
insert into rp_kq (chinh, season_id, rp_chinh_truoc, rp_phu_truoc)
select x.chinh, x.season_id,
  coalesce(sum(s.rp) filter (where s.student_id = x.chinh), 0),
  coalesce(sum(s.rp) filter (where s.student_id <> x.chinh), 0)
from (select distinct m2.chinh, s2.season_id
      from m m2 join public.rank_student_seasons s2 on s2.student_id in (m2.chinh, m2.phu)) x
join public.rank_student_seasons s on s.season_id = x.season_id
  and s.student_id in (select x.chinh union select phu from m where m.chinh = x.chinh)
group by x.chinh, x.season_id;

-- b. SAO LƯU.
create table public.bk_gop_tk_20261219 (
  id bigserial primary key,
  vai text not null,          -- 'phu' dòng trỏ tới tài khoản phụ | 'chinh' dòng của tài khoản chính có thể bị sửa/xoá | 'auth'
  bang text not null,
  cot text,
  phu_id uuid,
  chinh_id uuid,
  row jsonb not null,
  saved_at timestamptz not null default now()
);
alter table public.bk_gop_tk_20261219 enable row level security;
revoke all on table public.bk_gop_tk_20261219 from anon, authenticated;
revoke all on sequence public.bk_gop_tk_20261219_id_seq from anon, authenticated;
comment on table public.bk_gop_tk_20261219 is 'Sao lưu gộp tài khoản HS trùng 19/12/2026 (scripts/sql/gop-tai-khoan-trung-2026-12-19.sql). Khôi phục: perf/rollback/gop-tai-khoan-trung-2026-12-19.down.sql';

do $$
declare r record; n bigint;
begin
  for r in select * from fkcol loop
    execute format(
      'insert into public.bk_gop_tk_20261219 (vai, bang, cot, phu_id, chinh_id, row)
       select ''phu'', %L, %L, m.phu, m.chinh, to_jsonb(t) from %s t join m on t.%I = m.phu',
      r.bang::text, r.cot, r.bang, r.cot);
    get diagnostics n = row_count;
    if n > 0 then insert into ket_qua values ('sao_luu_phu', r.bang::text || '.' || r.cot, n); end if;
    -- Dòng của tài khoản chính ở bảng có UNIQUE chứa cột này (có thể bị xoá khi dòng phụ "tốt hơn").
    if exists (select 1 from pg_index i where i.indrelid = r.rel and i.indisunique and r.attnum = any (i.indkey::int2[]))
       and n > 0 then
      execute format(
        'insert into public.bk_gop_tk_20261219 (vai, bang, cot, phu_id, chinh_id, row)
         select ''chinh'', %L, %L, null, t.%I, to_jsonb(t) from %s t where t.%I in (select chinh from m)',
        r.bang::text, r.cot, r.cot, r.bang, r.cot);
    end if;
  end loop;
end $$;

-- Sổ RP của tài khoản chính (dòng trùng nguồn có thể bị xoá). rank_student_seasons của chính đã nằm trong vòng trên.
insert into public.bk_gop_tk_20261219 (vai, bang, cot, chinh_id, row)
select 'chinh', 'rank_rp_ledger', 'student_id', t.student_id, to_jsonb(t) from public.rank_rp_ledger t
where t.student_id in (select chinh from m);

-- Cột mảng uuid không có FK.
insert into public.bk_gop_tk_20261219 (vai, bang, cot, row)
select 'phu', 'ta_sessions', 'phudao_student_ids', to_jsonb(t) from public.ta_sessions t
where t.phudao_student_ids && (select array_agg(phu) from m);
insert into public.bk_gop_tk_20261219 (vai, bang, cot, row)
select 'phu', 'tutoring_exit_windows', 'student_ids', to_jsonb(t) from public.tutoring_exit_windows t
where t.student_ids && (select array_agg(phu) from m);

-- Hồ sơ + auth của tài khoản phụ.
insert into public.bk_gop_tk_20261219 (vai, bang, cot, phu_id, chinh_id, row)
select 'phu', 'profiles', 'id', m.phu, m.chinh, to_jsonb(p) from public.profiles p join m on m.phu = p.id;
insert into public.bk_gop_tk_20261219 (vai, bang, cot, phu_id, chinh_id, row)
select 'auth', 'auth.users', 'id', m.phu, m.chinh, to_jsonb(u) from auth.users u join m on m.phu = u.id;
insert into public.bk_gop_tk_20261219 (vai, bang, cot, phu_id, chinh_id, row)
select 'auth', 'auth.identities', 'user_id', m.phu, m.chinh, to_jsonb(i) from auth.identities i join m on m.phu = i.user_id;

insert into ket_qua select 'sao_luu_tong', vai || ':' || bang, count(*) from public.bk_gop_tk_20261219 group by vai, bang;

-- c+d. Chuyển dữ liệu. Tắt tạm 4 trigger UPDATE có tác dụng phụ (xem đầu file).
alter table public.student_mistakes disable trigger trg_mistake_lich_137;
alter table public.student_alerts disable trigger trg_touch_student_alert;
alter table public.tutoring_needs disable trigger trg_touch_tutoring_need;
alter table public.thpt_registrations disable trigger trg_notify_registration;

-- Quy tắc chọn dòng khi trùng UNIQUE: phu_hon = biểu thức trên a (dòng phụ), b (dòng chính); true → giữ dòng phụ.
-- Bảng không có trong danh sách: giữ dòng của tài khoản chính (ta_homework_assignments, student_alerts,
-- tutoring_needs, student_mistakes, tutoring_session_topics, lesson_clip_choices, parent_links, rank_student_seasons…).
create temp table quy_tac (bang text primary key, phu_hon text not null, ghi_chu text) on commit drop;
insert into quy_tac values
  ('lesson_progress',      'a.done_at < b.done_at', 'giữ lần hoàn thành sớm nhất'),
  ('lesson_read_depth',    '(coalesce(a.h3_max,0) + coalesce(a.quiz_done,0)) > (coalesce(b.h3_max,0) + coalesce(b.quiz_done,0))', 'giữ dòng đọc sâu hơn'),
  ('rank_rp_awards',       'a.awarded > b.awarded', 'cùng nguồn thưởng: giữ RP lớn hơn, không cộng hai lần'),
  ('rank_season_results',  'a.rp > b.rp', 'kết quả mùa đã đóng: giữ dòng RP cao hơn'),
  ('rank_title_awards',    'a.awarded_at < b.awarded_at', 'cùng danh hiệu + cấp: giữ lần đạt sớm nhất'),
  ('rank_gate_passes',     'a.passed_at < b.passed_at', 'giữ lần qua cổng sớm nhất'),
  ('rank_tier_floor',      'a.tier_sort > b.tier_sort', 'giữ sàn bậc cao hơn'),
  ('theory_sessions',      '(a.submitted_at is not null and b.submitted_at is null) or (a.submitted_at is not null and coalesce(a.correct,0) > coalesce(b.correct,0))', 'giữ lượt đã nộp, đúng nhiều hơn'),
  ('user_classes',         '(a.status = ''active'' and b.status is distinct from ''active'')', 'giữ ghi danh đang active'),
  ('lesson_read_depth_rollups', 'false', 'giữ dòng chính'),
  ('student_mistakes',     'false', 'giữ lịch ôn của tài khoản chính'),
  ('tutoring_needs',       'false', 'giữ trạng thái phụ đạo GV/TA đã xử lý trên tài khoản chính; bảng con trỏ sang need của chính');

do $$
declare
  p record; r record; ix record;
  v_cond text; v_pred text; v_rule text; v_eq text;
  n1 bigint; n2 bigint;
begin
  for p in select * from m order by chinh, phu loop

    -- Sổ RP: award trùng → xoá sổ của bên thua (trước khi xoá award).
    with cap as (
      select a.season_id, a.source_kind, a.source_ref, (a.awarded > b.awarded) as phu_hon
      from public.rank_rp_awards a
      join public.rank_rp_awards b on b.student_id = p.chinh and b.season_id = a.season_id
        and b.source_kind = a.source_kind and b.source_ref = a.source_ref
      where a.student_id = p.phu)
    delete from public.rank_rp_ledger l using cap
    where l.season_id = cap.season_id and l.source_kind = cap.source_kind and l.source_ref = cap.source_ref
      and l.student_id = case when cap.phu_hon then p.chinh else p.phu end;
    get diagnostics n1 = row_count;
    if n1 > 0 then insert into ket_qua values ('xoa_so_rp_trung', 'rank_rp_ledger', n1); end if;

    -- Nhu cầu phụ đạo trùng (giữ của chính): bảng con trỏ sang id của chính trước khi xoá.
    update public.tutoring_exit_attempts x set tutoring_need_id = b.id
      from public.tutoring_needs a join public.tutoring_needs b
        on b.student_id = p.chinh and b.topic_id = a.topic_id and b.form = a.form
      where a.student_id = p.phu and x.tutoring_need_id = a.id;
    update public.tutoring_session_topics x set need_id = b.id
      from public.tutoring_needs a join public.tutoring_needs b
        on b.student_id = p.chinh and b.topic_id = a.topic_id and b.form = a.form
      where a.student_id = p.phu and x.need_id = a.id;
    update public.tutoring_theory_reviews x set tutoring_need_id = b.id
      from public.tutoring_needs a join public.tutoring_needs b
        on b.student_id = p.chinh and b.topic_id = a.topic_id and b.form = a.form
      where a.student_id = p.phu and x.tutoring_need_id = a.id;

    for r in select * from fkcol loop
      -- Trùng UNIQUE/PK (không biểu thức) chứa cột này.
      for ix in
        select i.indexrelid, ic.relname as ten, i.indkey::int2[] as k, i.indnullsnotdistinct as nnd,
               pg_get_expr(i.indpred, i.indrelid) as pred
        from pg_index i join pg_class ic on ic.oid = i.indexrelid
        where i.indrelid = r.rel and i.indisunique and i.indexprs is null and r.attnum = any (i.indkey::int2[])
      loop
        v_eq := case when ix.nnd then ' is not distinct from ' else ' = ' end;
        select string_agg(format('b.%I', at.attname) || v_eq || format('a.%I', at.attname), ' and ')
          into v_cond
        from pg_attribute at where at.attrelid = r.rel and at.attnum = any (ix.k) and at.attnum <> r.attnum;
        v_pred := case when ix.pred is null then '' else
          format(' and (select %s from %s x where x.ctid = a.ctid) and (select %s from %s x where x.ctid = b.ctid)',
                 ix.pred, r.bang, ix.pred, r.bang) end;
        select coalesce((select q.phu_hon from quy_tac q where q.bang = r.bang::text), 'false') into v_rule;
        execute format(
          'with cap as (
             select a.ctid as actid, b.ctid as bctid, coalesce((%s), false) as phu_hon
             from %s a join %s b on b.%I = $2 %s
             where a.%I = $1 %s),
           d_chinh as (delete from %s t using cap where cap.phu_hon and t.ctid = cap.bctid returning 1),
           d_phu as (delete from %s t using cap where not cap.phu_hon and t.ctid = cap.actid returning 1)
           select (select count(*) from d_chinh), (select count(*) from d_phu)',
          v_rule, r.bang, r.bang, r.cot, coalesce(' and ' || v_cond, ''), r.cot, v_pred, r.bang, r.bang)
        into n1, n2 using p.phu, p.chinh;
        if n1 + n2 > 0 then
          insert into ket_qua values ('trung_xoa_dong_chinh', r.bang::text || ' (' || ix.ten || ')', n1);
          insert into ket_qua values ('trung_xoa_dong_phu', r.bang::text || ' (' || ix.ten || ')', n2);
        end if;
      end loop;

      execute format('update %s set %I = $2 where %I = $1', r.bang, r.cot, r.cot) using p.phu, p.chinh;
      get diagnostics n1 = row_count;
      if n1 > 0 then insert into ket_qua values ('chuyen', r.bang::text || '.' || r.cot, n1); end if;
    end loop;

    -- Cột mảng uuid (giữ thứ tự, bỏ phần tử lặp).
    update public.ta_sessions t set phudao_student_ids = (
        select array_agg(x order by o) from (
          select x, min(o) as o from unnest(array_replace(t.phudao_student_ids, p.phu, p.chinh)) with ordinality u(x, o) group by x) s)
      where p.phu = any (t.phudao_student_ids);
    get diagnostics n1 = row_count;
    if n1 > 0 then insert into ket_qua values ('chuyen', 'ta_sessions.phudao_student_ids', n1); end if;
    update public.tutoring_exit_windows t set student_ids = (
        select array_agg(x order by o) from (
          select x, min(o) as o from unnest(array_replace(t.student_ids, p.phu, p.chinh)) with ordinality u(x, o) group by x) s)
      where p.phu = any (t.student_ids);
    get diagnostics n1 = row_count;
    if n1 > 0 then insert into ket_qua values ('chuyen', 'tutoring_exit_windows.student_ids', n1); end if;
  end loop;
end $$;

alter table public.student_mistakes enable trigger trg_mistake_lich_137;
alter table public.student_alerts enable trigger trg_touch_student_alert;
alter table public.tutoring_needs enable trigger trg_touch_tutoring_need;
alter table public.thpt_registrations enable trigger trg_notify_registration;

-- e. Tính lại RP + bậc của tài khoản chính ở mọi mùa có mặt.
do $$
declare r record;
begin
  for r in select distinct s.season_id, s.student_id from public.rank_student_seasons s
           where s.student_id in (select chinh from m) loop
    perform public.rank_refresh_student(r.season_id, r.student_id);
  end loop;
end $$;
update rp_kq k set rp_sau = s.rp from public.rank_student_seasons s
where s.season_id = k.season_id and s.student_id = k.chinh;

-- f. Không còn dòng nào trỏ tới tài khoản phụ → xoá hồ sơ + auth.users.
do $$
declare r record; n bigint; v_con text := '';
begin
  for r in select * from fkcol loop
    execute format('select count(*) from %s where %I in (select phu from m)', r.bang, r.cot) into n;
    if n > 0 then v_con := v_con || r.bang::text || '.' || r.cot || '=' || n || ' '; end if;
  end loop;
  if exists (select 1 from public.ta_sessions where phudao_student_ids && (select array_agg(phu) from m))
     or exists (select 1 from public.tutoring_exit_windows where student_ids && (select array_agg(phu) from m)) then
    v_con := v_con || 'mang_uuid ';
  end if;
  if v_con <> '' then raise exception 'Còn dòng trỏ tới tài khoản phụ: %', v_con; end if;

  delete from public.profiles where id in (select phu from m);
  get diagnostics n = row_count;
  insert into ket_qua values ('xoa_tai_khoan', 'profiles', n);
  if n <> 20 then raise exception 'Xoá profiles % dòng, cần 20', n; end if;
  delete from auth.users where id in (select phu from m);
  get diagnostics n = row_count;
  insert into ket_qua values ('xoa_tai_khoan', 'auth.users', n);
  if n <> 20 then raise exception 'Xoá auth.users % dòng, cần 20', n; end if;
end $$;

-- g. Thông báo trong web cho tài khoản chính (một tin cho mỗi tài khoản phụ đã gộp).
insert into public.notifications (user_id, kind, title, body)
select d.chinh, 'gop_tai_khoan', 'Tài khoản đã được gộp',
  'Tài khoản ' || d.ten_phu || ' đã được gộp vào tài khoản này. Kết quả làm bài đã được chuyển sang. '
  || 'Vui lòng chỉ đăng nhập bằng tài khoản ' || d.ten_chinh || '. '
  || 'Quên mật khẩu: vào mục Quên mật khẩu (/quen-mat-khau) và liên hệ giáo viên để nhận mã.'
from dinh_danh d order by d.chinh, d.phu;
insert into ket_qua select 'thong_bao', 'notifications', count(*) from dinh_danh;

-- h. Kiểm tra cuối.
insert into ket_qua select 'con_lai_auth_phu', 'auth.users', count(*) from auth.users where id in (select phu from m);
insert into ket_qua select 'con_lai_auth_chinh', 'auth.users', count(*) from auth.users where id in (select chinh from m);

do $$ begin raise exception 'CHAY_THU_KHONG_GHI %', json_build_object(
  'ket_qua', (select json_agg(json_build_object('buoc', buoc, 'bang', bang, 'so', so) order by buoc, bang)
              from (select buoc, bang, sum(so) so from ket_qua group by buoc, bang) k),
  'rp', (select json_agg(json_build_object('chinh', left(chinh::text, 8), 'mua', season_id,
              'chinh_truoc', rp_chinh_truoc, 'phu_truoc', rp_phu_truoc, 'sau', rp_sau) order by chinh, season_id) from rp_kq)); end $$;
rollback;
