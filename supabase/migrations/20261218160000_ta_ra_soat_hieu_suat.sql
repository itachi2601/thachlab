-- Rà soát hiệu suất trợ giảng 2 lần/tháng (thầy yêu cầu 18/12/2026): em làm tốt thì khen, đề nghị phát huy;
-- em có vấn đề thì nhắc. Gửi qua thông báo trong web (notifications, kind 'ta_nhac_viec', đẩy lên điện thoại 6–22h).
--
-- Lịch (pg_cron 'ta-perf-review' phút 20 mỗi giờ, hàm tự xét giờ VN):
--   Ngày 15 và ngày cuối tháng, từ 8h: dựng BẢN NHÁP (ta_perf_reviews) + báo thầy vào /quan-tri/tro-giang/ra-soat.
--     Kỳ xét = từ ngày chạy kỳ trước đến hết hôm qua (ngày 15: ngày cuối tháng trước → 14; cuối tháng: 15 → ngày áp chót).
--   Chế độ ta_settings.perf_review_mode:
--     'off'   — không làm gì;
--     'draft' — (MẶC ĐỊNH) chỉ dựng nháp, thầy xem rồi bấm Gửi;
--     'auto'  — dựng nháp 8h, 17h tự gửi các tin còn ở trạng thái nháp (thầy bỏ tin nào thì tin đó không gửi).
--   Chống gửi trùng: mỗi trợ giảng một dòng/kỳ (unique period_key, assistant_id); tin đã gửi không bị dựng lại.
--
-- Tiêu chí (đề xuất, chờ thầy duyệt; số ngưỡng đổi trong ta_perf_review_compute):
--   Nhắc: em trùng khung giờ với trợ giảng khác (trừ đi cùng trợ giảng mới ≤60 ngày); ≥50% buổi phụ đạo chỉ 1–2 em
--         (không tính em mới vào ≤30 ngày, không tính buổi trợ giảng mới đi học việc); kèm 1 em ≥2,5 giờ;
--         giờ phụ đạo > 2 lần giờ lên lớp (và ≥10 giờ); ≥50% buổi không đánh dấu chủ đề đã dạy;
--         điểm chủ đề của em sau buổi phụ đạo không tăng (đo được ≥3 lượt, <1/3 lượt tăng);
--         kèm thêm "mở buổi trên lịch" khi ≥50% buổi ghi tay và đã có mục nhắc khác.
--   Khen: lên lớp ≥2 buổi và phụ đạo ≤1,5 lần giờ lớp; ≥75% buổi phụ đạo nhóm từ 3 em; đi cùng hướng dẫn trợ giảng mới;
--         ≥50% buổi mở trên lịch; điểm chủ đề của em tăng sau buổi (≥3 lượt đo, ≥60% lượt tăng).
--   Hiệu quả phụ đạo: mỗi cặp em × chủ đề (tutoring_session_topics) dạy trong 45 ngày trước cuối kỳ (trừ 3 ngày cuối),
--     so tỉ lệ đúng 12 câu kiểm tra gần nhất TRƯỚC ngày dạy với 12 câu đầu tiên SAU ngày dạy (chỉ đề kiểm tra/BTVN,
--     exam_is_assessment; cần ≥3 câu mỗi bên). "Tăng" = sau − trước ≥ 15 điểm % hoặc sau ≥ 75%.
--   Chỉ thầy thấy (flags): khai đúng 3:00 lặp lại, phụ đạo >15 giờ/kỳ, nhắc lặp lại kỳ trước, không có buổi, thiếu tài khoản.
--   Tin không nêu tên học sinh, tên trợ giảng khác, lương, điểm quy chế.
--
-- Xem thử KHÔNG ghi gì:  select ten, verdict, flags, title, body from public.ta_perf_review_preview('2026-12-01','2026-12-17');
-- Dựng nháp một kỳ tay:   select public.ta_perf_review_build('2026-12-01','2026-12-17');   -- xem ở /quan-tri/tro-giang/ra-soat
-- Chạy tay một bước lịch: select public.ta_perf_review_cycle();
-- Chạy lúc nào cũng được (chỉ thêm cột, bảng, hàm, lịch). Rollback cuối file.

begin;

alter table public.ta_settings add column if not exists perf_review_mode text not null default 'draft';
alter table public.ta_settings drop constraint if exists ta_settings_perf_review_mode_chk;
alter table public.ta_settings add constraint ta_settings_perf_review_mode_chk check (perf_review_mode in ('off', 'draft', 'auto'));

create table if not exists public.ta_perf_review_runs (
  period_key date primary key,           -- ngày chạy kỳ (15 hoặc ngày cuối tháng, giờ VN); kỳ dựng tay: ngày sau period_to
  period_from date not null,
  period_to date not null,
  built_at timestamptz not null default now(),
  admin_notified_at timestamptz,         -- lịch đã báo thầy (dựng tay thì null)
  auto_sent_at timestamptz               -- chế độ auto đã gửi lúc 17h
);
alter table public.ta_perf_review_runs enable row level security;
revoke all on public.ta_perf_review_runs from anon, authenticated;

create table if not exists public.ta_perf_reviews (
  id bigint generated always as identity primary key,
  period_key date not null references public.ta_perf_review_runs (period_key) on delete cascade,
  assistant_id uuid not null references public.ta_assistants (id) on delete cascade,
  verdict text not null check (verdict in ('khen', 'khen_nhac', 'nhac', 'bo_qua')),
  metrics jsonb not null default '{}'::jsonb,
  praises jsonb not null default '[]'::jsonb,  -- [{code, text}] điểm khen
  items jsonb not null default '[]'::jsonb,    -- [{code, text}] mục nhắc
  flags jsonb not null default '[]'::jsonb,    -- [{code, text}] chỉ thầy xem
  title text not null,
  body text not null,
  status text not null default 'draft' check (status in ('draft', 'skipped', 'sent')),
  notification_id bigint references public.notifications (id) on delete set null,
  created_at timestamptz not null default now(),
  sent_at timestamptz,
  unique (period_key, assistant_id)
);
create index if not exists ta_perf_reviews_assistant_idx on public.ta_perf_reviews (assistant_id, period_key desc);
alter table public.ta_perf_reviews enable row level security;
revoke all on public.ta_perf_reviews from anon, authenticated;

-- 34.25 → '34,3'; 39.0 → '39'
create or replace function public.ta_perf_fmt(x numeric)
returns text
language sql
immutable
as $$
  select replace(regexp_replace(to_char(round(coalesce(x, 0), 1), 'FM99990.0'), '\.0$', ''), '.', ',');
$$;

create or replace function public.ta_perf_review_compute(p_from date, p_to date)
returns table (
  assistant_id uuid, user_id uuid, ten text, verdict text,
  metrics jsonb, praises jsonb, items jsonb, flags jsonb, title text, body text
)
language plpgsql
stable
security definer
set search_path = public
as $$
#variable_conflict use_column
declare
  a record;
  new_ids uuid[];
  me_new boolean;
  lop_n int; lop_h numeric;
  pd_n int; pd_h numeric; v_nho int; v_nhom int; v_dai int; v_trung int; v_kem int; v_hoc int; v_lich int; v_tron3 int; v_tick int;
  e_cap int; e_do int; e_tang int; e_tb numeric;
  pr jsonb; it jsonb; fl jsonb; nx text[];
  prev_codes text[]; cur_codes text[]; lap boolean;
  v text; nd text; stats text; b text; x jsonb; s text;
  ky text := to_char(p_from, 'DD/MM') || ' – ' || to_char(p_to, 'DD/MM/YYYY');
  e_from date := p_to - 45;
  e_to date := p_to - 3;
  hdr text;
  qd text := E'\n\nQuy định chung áp dụng cho toàn bộ trợ giảng:'
    || E'\n1. Giờ phụ đạo theo giờ của học sinh, không theo giờ trợ giảng rảnh. Học sinh đã hẹn mà tới trễ quá 15 phút thì hủy buổi.'
    || E'\n2. Khai đúng giờ bắt đầu và kết thúc thật.'
    || E'\n3. Hạn chế kèm 1 em liên tục 3 tiếng. Chỉ em mới vào cần bổ túc kiến thức được kèm 1–1.'
    || E'\n4. Mỗi em chỉ ghi ở một trợ giảng trong cùng khung giờ, trừ khi đi cùng để hướng dẫn trợ giảng mới.'
    || E'\n5. Hiệu quả phụ đạo được đo bằng điểm của em trên ThachLab trước và sau buổi phụ đạo.'
    || E'\n6. Hệ thống rà soát 2 lần mỗi tháng: ngày 15 và ngày cuối tháng.'
    || E'\n\nThắc mắc về thông báo này, em trả lời trực tiếp thầy Thạch.';
begin
  if auth.uid() is not null and not public.is_admin() then raise exception 'Chỉ giáo viên xem rà soát trợ giảng'; end if;
  if p_from is null or p_to is null or p_to < p_from then raise exception 'Khoảng ngày không hợp lệ'; end if;
  hdr := 'Tin nhắn này do AI quản lý hiệu suất tự tạo từ dữ liệu khai giờ và điểm của học sinh trên ThachLab. Kỳ rà soát: '
         || ky || E'.\n\n';

  -- Trợ giảng mới: vào làm (hoặc buổi đầu tiên) trong 60 ngày tính tới cuối kỳ.
  select coalesce(array_agg(z.id), '{}'::uuid[]) into new_ids
    from public.ta_assistants z
   where coalesce(z.started_at, (select min(s2.work_date) from public.ta_sessions s2 where s2.assistant_id = z.id)) > p_to - 60;

  for a in
    select z.id, z.user_id, coalesce(nullif(trim(z.short_name), ''), z.full_name) as ten
      from public.ta_assistants z
     where z.active and coalesce(z.started_at, date '1970-01-01') <= p_to
     order by 3
  loop
    me_new := a.id = any (new_ids);
    pr := '[]'::jsonb; it := '[]'::jsonb; fl := '[]'::jsonb; nx := '{}'::text[];

    select count(*)::int, coalesce(sum(s.hours), 0) into lop_n, lop_h
      from public.ta_sessions s
     where s.assistant_id = a.id and s.session_type = 'lop' and s.status <> 'rejected'
       and s.work_date between p_from and p_to
       and coalesce(s.policy ->> 'attendance', '') not in ('excused_absence', 'unexcused_absence');

    with pd as (
      select s.id, s.work_date, s.start_time, s.end_time, coalesce(s.hours, 0) as hours, s.slot_id,
             cardinality(s.phudao_students) as n,
             array(select lower(trim(z)) from unnest(s.phudao_students) z) as nm,
             coalesce(s.phudao_student_ids, '{}'::uuid[]) as ids
        from public.ta_sessions s
       where s.assistant_id = a.id and s.session_type = 'phudao' and s.status <> 'rejected'
         and s.work_date between p_from and p_to
    ), d as (
      select pd.*,
        exists (select 1 from public.ta_sessions o
                 where o.assistant_id <> a.id and o.session_type = 'phudao' and o.status <> 'rejected'
                   and o.work_date = pd.work_date and o.start_time < pd.end_time and pd.start_time < o.end_time
                   and (array(select lower(trim(z)) from unnest(o.phudao_students) z) && pd.nm
                        or coalesce(o.phudao_student_ids, '{}'::uuid[]) && pd.ids)
                   and not (me_new or o.assistant_id = any (new_ids))) as trung,
        exists (select 1 from public.ta_sessions o
                 where o.assistant_id <> a.id and o.session_type = 'phudao' and o.status <> 'rejected'
                   and o.work_date = pd.work_date and o.start_time < pd.end_time and pd.start_time < o.end_time
                   and (array(select lower(trim(z)) from unnest(o.phudao_students) z) && pd.nm
                        or coalesce(o.phudao_student_ids, '{}'::uuid[]) && pd.ids)
                   and (me_new or o.assistant_id = any (new_ids))) as di_kem,
        (pd.n <= 2 and cardinality(pd.ids) = pd.n
          and not exists (select 1 from unnest(pd.ids) i join public.profiles p on p.id = i
                           where p.created_at < (pd.work_date - 30))) as em_moi,
        exists (select 1 from public.tutoring_session_topics t where t.session_id = pd.id) as co_tick
      from pd
    )
    select count(*)::int, coalesce(sum(hours), 0),
           (count(*) filter (where n <= 2 and not em_moi and not (me_new and di_kem)))::int,
           (count(*) filter (where n >= 3))::int,
           (count(*) filter (where n = 1 and hours >= 2.5))::int,
           (count(*) filter (where trung))::int,
           (count(*) filter (where di_kem and not me_new))::int,
           (count(*) filter (where di_kem and me_new))::int,
           (count(*) filter (where slot_id is not null))::int,
           (count(*) filter (where hours = 3))::int,
           (count(*) filter (where co_tick))::int
      into pd_n, pd_h, v_nho, v_nhom, v_dai, v_trung, v_kem, v_hoc, v_lich, v_tron3, v_tick
      from d;

    -- Hiệu quả: mỗi em × chủ đề đã dạy (lần đầu trong cửa sổ), điểm trước và sau ngày dạy.
    with tp as (
      select distinct on (t.student_id, t.topic_id) s.work_date, t.student_id, t.topic_id
        from public.tutoring_session_topics t
        join public.ta_sessions s on s.id = t.session_id
       where s.assistant_id = a.id and s.session_type = 'phudao' and s.status <> 'rejected'
         and s.work_date between e_from and e_to and t.student_id is not null and t.topic_id is not null
       order by t.student_id, t.topic_id, s.work_date
    ), m as (
      select tp.*, bf.n as b_n, bf.pct as b_pct, af.n as f_n, af.pct as f_pct
        from tp
        cross join lateral (
          select count(*)::int as n, avg(case when y.ok then 100.0 else 0 end) as pct
            from (select q.is_correct as ok
                    from public.exam_question_results q
                    join public.question_topics qt on qt.id = q.topic_id
                   where q.student_id = tp.student_id and coalesce(qt.parent_id, q.topic_id) = tp.topic_id
                     and q.is_correct is not null
                     and q.created_at < (tp.work_date::timestamp at time zone 'Asia/Ho_Chi_Minh')
                     and public.exam_is_assessment(q.exam_id)
                   order by q.created_at desc
                   limit 12) y
        ) bf
        cross join lateral (
          select count(*)::int as n, avg(case when y.ok then 100.0 else 0 end) as pct
            from (select q.is_correct as ok
                    from public.exam_question_results q
                    join public.question_topics qt on qt.id = q.topic_id
                   where q.student_id = tp.student_id and coalesce(qt.parent_id, q.topic_id) = tp.topic_id
                     and q.is_correct is not null
                     and q.created_at >= ((tp.work_date + 1)::timestamp at time zone 'Asia/Ho_Chi_Minh')
                     and q.created_at < ((p_to + 1)::timestamp at time zone 'Asia/Ho_Chi_Minh')
                     and public.exam_is_assessment(q.exam_id)
                   order by q.created_at
                   limit 12) y
        ) af
    )
    select count(*)::int,
           (count(*) filter (where b_n >= 3 and f_n >= 3))::int,
           (count(*) filter (where b_n >= 3 and f_n >= 3 and (f_pct - b_pct >= 15 or f_pct >= 75)))::int,
           avg(f_pct - b_pct) filter (where b_n >= 3 and f_n >= 3)
      into e_cap, e_do, e_tang, e_tb
      from m;

    -- ---------- điểm khen ----------
    if lop_n >= 2 and pd_h <= 1.5 * lop_h then
      pr := pr || jsonb_build_object('code', 'can_doi', 'text', 'Giờ lên lớp và giờ phụ đạo cân đối.');
    end if;
    if pd_n >= 2 and v_nhom * 4 >= pd_n * 3 then
      pr := pr || jsonb_build_object('code', 'theo_nhom', 'text', case when v_nhom = pd_n
        then 'Tất cả buổi phụ đạo đều theo nhóm từ 3 em trở lên.'
        else v_nhom || '/' || pd_n || ' buổi phụ đạo theo nhóm từ 3 em trở lên.' end);
    end if;
    if v_kem >= 1 then
      pr := pr || jsonb_build_object('code', 'huong_dan_moi', 'text', 'Có đi cùng hướng dẫn trợ giảng mới (' || v_kem || ' buổi).');
    end if;
    if me_new and v_hoc >= 1 then
      pr := pr || jsonb_build_object('code', 'hoc_viec', 'text', 'Đi cùng trợ giảng cũ để học việc (' || v_hoc || ' buổi), hợp lý ở giai đoạn đầu.');
    end if;
    if pd_n >= 2 and v_lich * 2 >= pd_n then
      pr := pr || jsonb_build_object('code', 'mo_lich', 'text', 'Mở buổi phụ đạo trên lịch cho học sinh đăng ký (' || v_lich || '/' || pd_n || ' buổi).');
    end if;
    if e_do >= 3 and e_tang * 5 >= e_do * 3 then
      pr := pr || jsonb_build_object('code', 'hieu_qua', 'text', 'Hiệu quả phụ đạo: ' || e_tang || '/' || e_do
        || ' lượt em được kèm có điểm chủ đề tăng sau buổi (trung bình '
        || case when e_tb >= 0 then '+' else '' end || public.ta_perf_fmt(e_tb) || ' điểm phần trăm).');
    end if;

    -- ---------- mục nhắc ----------
    if v_trung >= 1 then
      it := it || jsonb_build_object('code', 'trung_khung', 'text', v_trung || '/' || pd_n
        || ' buổi phụ đạo có em cũng được trợ giảng khác ghi trong cùng khung giờ.');
      nx := array_append(nx, 'Mỗi em chỉ ghi ở một trợ giảng trong cùng khung giờ; thống nhất ai phụ trách trước khi ghi phiếu.'::text);
    end if;
    if pd_n >= 2 and v_nho * 2 >= pd_n then
      it := it || jsonb_build_object('code', 'nhom_nho', 'text', v_nho || '/' || pd_n || ' buổi phụ đạo chỉ có 1–2 em.');
      nx := array_append(nx, 'Gom các em có cùng nội dung thành nhóm từ 3 em trở lên; kèm 1–1 chỉ dành cho em mới vào cần bổ túc.'::text);
    end if;
    if v_dai >= 1 then
      it := it || jsonb_build_object('code', 'mot_em_dai', 'text', v_dai || ' buổi kèm 1 em liên tục từ 2,5 giờ trở lên.');
      nx := array_append(nx, 'Không kèm 1 em liên tục 3 tiếng; chia thành buổi ngắn hoặc gom thêm em.'::text);
    end if;
    if lop_h > 0 and pd_h > 2 * lop_h and pd_h >= 10 then
      it := it || jsonb_build_object('code', 'pd_gap_doi', 'text', 'Giờ phụ đạo (' || public.ta_perf_fmt(pd_h)
        || ' giờ) nhiều hơn gấp đôi giờ lên lớp (' || public.ta_perf_fmt(lop_h) || ' giờ).');
      nx := array_append(nx, 'Mở buổi phụ đạo theo giờ học sinh hẹn, không theo giờ trợ giảng rảnh.'::text);
    end if;
    if pd_n >= 3 and v_tick * 2 < pd_n then
      it := it || jsonb_build_object('code', 'khong_tick', 'text', (pd_n - v_tick) || '/' || pd_n
        || ' buổi phụ đạo chưa đánh dấu chủ đề đã dạy cho từng em, nên hệ thống không đo được em có tiến bộ hay không.');
      nx := array_append(nx, 'Ở phiếu phụ đạo, đánh dấu đúng phần đã dạy cho từng em.'::text);
    end if;
    if e_do >= 3 and e_tang * 3 < e_do then
      it := it || jsonb_build_object('code', 'chua_hieu_qua', 'text', 'Hiệu quả phụ đạo chưa rõ: chỉ ' || e_tang || '/' || e_do
        || ' lượt em được kèm có điểm chủ đề tăng sau buổi.');
      nx := array_append(nx, 'Trước buổi, xem phần em đang hổng trên ThachLab; cuối buổi mở bài kiểm tra cuối buổi để biết em đã hiểu chưa.'::text);
    end if;
    if jsonb_array_length(it) > 0 and pd_n >= 2 and v_lich * 2 < pd_n then
      it := it || jsonb_build_object('code', 'khong_mo_lich', 'text', (pd_n - v_lich) || '/' || pd_n
        || ' buổi phụ đạo ghi tay, không mở trên lịch nên học sinh không đăng ký và điểm danh được.');
      nx := array_append(nx, 'Mở buổi phụ đạo trên lịch để học sinh đăng ký; điểm danh đúng giờ em tới.'::text);
    end if;
    if me_new and pd_n >= 2 and v_hoc * 2 >= pd_n then
      nx := array_append(nx, 'Bắt đầu tự mở buổi trên lịch và tự phụ trách nhóm phụ đạo riêng.'::text);
    end if;

    -- ---------- chỉ thầy xem ----------
    if pd_n >= 4 and v_tron3 * 4 >= pd_n * 3 then
      fl := fl || jsonb_build_object('code', 'tron_3h', 'text', v_tron3 || '/' || pd_n || ' buổi phụ đạo khai đúng 3:00, nên đối chiếu giờ thật.');
    end if;
    if pd_h > 15 then
      fl := fl || jsonb_build_object('code', 'nhieu_pd', 'text', 'Phụ đạo ' || public.ta_perf_fmt(pd_h) || ' giờ trong kỳ.');
    end if;
    if pd_n >= 3 and e_do = 0 then
      fl := fl || jsonb_build_object('code', 'chua_do_duoc', 'text', 'Chưa đo được hiệu quả: ' || e_cap
        || ' lượt em × chủ đề có đánh dấu trong 45 ngày, chưa lượt nào đủ 3 câu kiểm tra trước và sau buổi.');
    end if;
    if a.user_id is null then
      fl := fl || jsonb_build_object('code', 'thieu_tai_khoan', 'text', 'Chưa gắn tài khoản, không gửi được.');
    end if;

    prev_codes := null;
    select array(select e ->> 'code' from jsonb_array_elements(r.items) e) into prev_codes
      from public.ta_perf_reviews r
     where r.assistant_id = a.id and r.status = 'sent' and r.period_key <= p_from
     order by r.period_key desc
     limit 1;
    cur_codes := array(select e ->> 'code' from jsonb_array_elements(it) e);
    lap := coalesce(prev_codes, '{}'::text[]) && cur_codes;
    if lap then
      fl := fl || jsonb_build_object('code', 'lap_lai', 'text', 'Kỳ trước đã nhắc cùng nội dung, nên trao đổi trực tiếp.');
    end if;

    -- ---------- kết luận + soạn tin ----------
    if lop_n + pd_n = 0 then
      v := 'bo_qua';
      fl := fl || jsonb_build_object('code', 'khong_buoi', 'text', 'Không có buổi lên lớp hay phụ đạo nào trong kỳ.');
    elsif jsonb_array_length(it) = 0 and lop_n + pd_n < 3 then
      v := 'bo_qua';
      fl := fl || jsonb_build_object('code', 'it_du_lieu', 'text', 'Chỉ có ' || (lop_n + pd_n) || ' buổi trong kỳ, chưa đủ để nhận xét.');
    elsif jsonb_array_length(it) = 0 then
      v := 'khen';
    elsif jsonb_array_length(pr) > 0 then
      v := 'khen_nhac';
    else
      v := 'nhac';
    end if;

    stats := case
      when lop_n > 0 and pd_n > 0 then 'Lên lớp ' || lop_n || ' buổi (' || public.ta_perf_fmt(lop_h) || ' giờ), phụ đạo '
                                     || pd_n || ' buổi (' || public.ta_perf_fmt(pd_h) || ' giờ).'
      when pd_n > 0 then 'Phụ đạo ' || pd_n || ' buổi (' || public.ta_perf_fmt(pd_h) || ' giờ).'
      when lop_n > 0 then 'Lên lớp ' || lop_n || ' buổi (' || public.ta_perf_fmt(lop_h) || ' giờ).'
      else 'Chưa có buổi lên lớp hay phụ đạo nào được ghi.' end;

    nd := case v
      when 'khen' then 'em đang làm tốt. Hệ thống ghi nhận và đề nghị em tiếp tục phát huy.'
      when 'khen_nhac' then 'em có những điểm tốt được ghi nhận; các điểm cần lưu ý ở trên cần điều chỉnh trong kỳ tới.'
      when 'nhac' then 'các điểm cần lưu ý ở trên cần điều chỉnh trong kỳ tới.'
      else 'kỳ này có ít buổi được ghi, hệ thống chưa đủ dữ liệu để nhận xét.' end;
    if lap then nd := nd || ' Nội dung này đã được nhắc ở kỳ trước; thầy Thạch sẽ trao đổi trực tiếp với em.'; end if;

    b := hdr || E'Kết quả rà soát:\n- ' || stats;
    for x in select * from jsonb_array_elements(pr) loop b := b || E'\n- ' || (x ->> 'text'); end loop;
    for x in select * from jsonb_array_elements(it) loop b := b || E'\n- Cần lưu ý: ' || (x ->> 'text'); end loop;
    b := b || E'\nNhận định: ' || nd;
    if cardinality(nx) > 0 then
      b := b || E'\nViệc tiếp theo:';
      foreach s in array nx loop b := b || E'\n- ' || s; end loop;
    end if;
    b := b || qd;

    assistant_id := a.id;
    user_id := a.user_id;
    ten := a.ten;
    verdict := v;
    metrics := jsonb_build_object(
      'lop_buoi', lop_n, 'lop_gio', round(lop_h, 2), 'pd_buoi', pd_n, 'pd_gio', round(pd_h, 2),
      'pd_1_2_em', v_nho, 'pd_nhom_3_em', v_nhom, 'pd_1_em_dai', v_dai, 'pd_trung_khung', v_trung, 'pd_huong_dan_moi', v_kem,
      'pd_hoc_viec', v_hoc, 'pd_mo_lich', v_lich, 'pd_dung_3h', v_tron3, 'pd_co_chu_de', v_tick,
      'tro_giang_moi', me_new, 'hq_cap', e_cap, 'hq_do_duoc', e_do, 'hq_tang', e_tang,
      'hq_tb_diem', round(e_tb, 1), 'hq_tu', e_from, 'hq_den', e_to);
    praises := pr;
    items := it;
    flags := fl;
    title := case v
      when 'khen' then 'Ghi nhận tốt: rà soát trợ giảng kỳ ' || ky
      when 'khen_nhac' then 'Rà soát trợ giảng kỳ ' || ky || ': ghi nhận và lưu ý'
      when 'nhac' then 'Rà soát trợ giảng kỳ ' || ky || ': cần điều chỉnh'
      else 'Rà soát trợ giảng kỳ ' || ky end;
    body := b;
    return next;
  end loop;
end;
$$;

-- Xem thử, không ghi gì.
create or replace function public.ta_perf_review_preview(p_from date, p_to date)
returns table (
  assistant_id uuid, user_id uuid, ten text, verdict text,
  metrics jsonb, praises jsonb, items jsonb, flags jsonb, title text, body text
)
language sql
stable
security definer
set search_path = public
as $$
  select * from public.ta_perf_review_compute(p_from, p_to);
$$;

-- Dựng (lại) bản nháp một kỳ. Tin đã gửi giữ nguyên; tin nháp/bỏ được tính lại.
create or replace function public.ta_perf_review_build(p_from date, p_to date, p_key date default null)
returns int
language plpgsql
security definer
set search_path = public
as $$
declare k date := coalesce(p_key, p_to + 1); n int;
begin
  if auth.uid() is not null and not public.is_admin() then raise exception 'Chỉ giáo viên dựng rà soát trợ giảng'; end if;
  insert into public.ta_perf_review_runs (period_key, period_from, period_to) values (k, p_from, p_to)
  on conflict (period_key) do update set period_from = excluded.period_from, period_to = excluded.period_to, built_at = now();

  insert into public.ta_perf_reviews (period_key, assistant_id, verdict, metrics, praises, items, flags, title, body, status)
  select k, c.assistant_id, c.verdict, c.metrics, c.praises, c.items, c.flags, c.title, c.body,
         case when c.verdict = 'bo_qua' or c.user_id is null then 'skipped' else 'draft' end
    from public.ta_perf_review_compute(p_from, p_to) c
  on conflict (period_key, assistant_id) do update
     set verdict = excluded.verdict, metrics = excluded.metrics, praises = excluded.praises, items = excluded.items,
         flags = excluded.flags, title = excluded.title, body = excluded.body, status = excluded.status, created_at = now()
   where public.ta_perf_reviews.status <> 'sent';
  get diagnostics n = row_count;
  return n;
end;
$$;

-- Gửi các tin đang ở trạng thái nháp của một kỳ (p_ids: chỉ gửi các dòng này). Trả về số tin đã gửi.
create or replace function public.ta_perf_review_send(p_key date, p_ids bigint[] default null)
returns int
language plpgsql
security definer
set search_path = public
as $$
declare r record; nid bigint; n int := 0;
begin
  if auth.uid() is not null and not public.is_admin() then raise exception 'Chỉ giáo viên gửi rà soát trợ giảng'; end if;
  for r in
    select v.id, a.user_id, v.title, v.body
      from public.ta_perf_reviews v
      join public.ta_assistants a on a.id = v.assistant_id
     where v.period_key = p_key and v.status = 'draft' and a.user_id is not null
       and (p_ids is null or v.id = any (p_ids))
     for update of v
  loop
    insert into public.notifications (user_id, kind, title, body, href)
    values (r.user_id, 'ta_nhac_viec', r.title, r.body, '/tro-giang')
    returning id into nid;
    update public.ta_perf_reviews set status = 'sent', sent_at = now(), notification_id = nid where id = r.id;
    n := n + 1;
  end loop;
  return n;
end;
$$;

-- Thầy bỏ / đưa lại vào nháp / sửa lời một tin chưa gửi.
create or replace function public.ta_perf_review_update(p_id bigint, p_status text default null, p_title text default null, p_body text default null)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then raise exception 'Chỉ giáo viên sửa rà soát trợ giảng'; end if;
  if p_status is not null and p_status not in ('draft', 'skipped') then raise exception 'Trạng thái không hợp lệ'; end if;
  update public.ta_perf_reviews
     set status = coalesce(p_status, status),
         title = coalesce(nullif(trim(p_title), ''), title),
         body = coalesce(nullif(trim(p_body), ''), body)
   where id = p_id and status <> 'sent';
  if not found then raise exception 'Tin đã gửi hoặc không tồn tại'; end if;
end;
$$;

create or replace function public.ta_perf_review_runs_list()
returns setof public.ta_perf_review_runs
language sql
stable
security definer
set search_path = public
as $$
  select * from public.ta_perf_review_runs where public.is_admin() order by period_key desc limit 24;
$$;

create or replace function public.ta_perf_review_list(p_key date)
returns table (
  id bigint, assistant_id uuid, ten text, co_tai_khoan boolean, verdict text, metrics jsonb, praises jsonb,
  items jsonb, flags jsonb, title text, body text, status text, sent_at timestamptz
)
language sql
stable
security definer
set search_path = public
as $$
  select v.id, v.assistant_id, coalesce(nullif(trim(a.short_name), ''), a.full_name), a.user_id is not null,
         v.verdict, v.metrics, v.praises, v.items, v.flags, v.title, v.body, v.status, v.sent_at
    from public.ta_perf_reviews v
    join public.ta_assistants a on a.id = v.assistant_id
   where public.is_admin() and v.period_key = p_key
   order by case v.verdict when 'nhac' then 0 when 'khen_nhac' then 1 when 'khen' then 2 else 3 end, 3;
$$;

create or replace function public.ta_perf_review_get_mode()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select s.perf_review_mode from public.ta_settings s where s.id and public.is_admin();
$$;

create or replace function public.ta_perf_review_set_mode(p_mode text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_admin() then raise exception 'Chỉ giáo viên đổi chế độ rà soát'; end if;
  if p_mode not in ('off', 'draft', 'auto') then raise exception 'Chế độ không hợp lệ'; end if;
  update public.ta_settings set perf_review_mode = p_mode, updated_at = now() where id;
end;
$$;

-- Lịch: gọi mỗi giờ; mỗi bước chỉ làm một lần nhờ ta_perf_review_runs.
create or replace function public.ta_perf_review_cycle()
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  local_now timestamp := now() at time zone 'Asia/Ho_Chi_Minh';
  today date := local_now::date;
  hr int := extract(hour from local_now);
  last_day date := (date_trunc('month', today) + interval '1 month - 1 day')::date;
  mode text; f date; t date; r public.ta_perf_review_runs; n_draft int; n_khen int; n_nhac int; n_sent int;
  done text := '';
begin
  select s.perf_review_mode into mode from public.ta_settings s where s.id;
  if coalesce(mode, 'off') = 'off' then return 'đang tắt'; end if;
  if not (extract(day from today) = 15 or today = last_day) then return 'không phải ngày rà soát'; end if;

  f := case when extract(day from today) = 15 then (date_trunc('month', today) - interval '1 day')::date
            else (date_trunc('month', today) + interval '14 days')::date end;
  t := today - 1;
  select * into r from public.ta_perf_review_runs where period_key = today;

  -- 1) Từ 8h: dựng nháp + báo thầy.
  if hr >= 8 and hr < 22 and (r.period_key is null or r.admin_notified_at is null) then
    perform public.ta_perf_review_build(f, t, today);
    select count(*) filter (where status = 'draft'),
           count(*) filter (where status = 'draft' and verdict = 'khen'),
           count(*) filter (where status = 'draft' and verdict in ('nhac', 'khen_nhac'))
      into n_draft, n_khen, n_nhac
      from public.ta_perf_reviews where period_key = today;
    insert into public.notifications (user_id, kind, title, body, href)
    select p.id, 'ta_perf_review', 'Bản nháp rà soát trợ giảng kỳ ' || to_char(f, 'DD/MM') || ' – ' || to_char(t, 'DD/MM'),
           n_draft || ' tin chờ duyệt: ' || n_khen || ' khen, ' || n_nhac || ' có nhắc. '
           || case when mode = 'auto' then 'Hệ thống tự gửi lúc 17h hôm nay; tin nào bị bỏ thì không gửi.'
                   else 'Vui lòng xem và bấm Gửi.' end,
           '/quan-tri/tro-giang/ra-soat'
      from public.profiles p where p.role = 'admin';
    update public.ta_perf_review_runs set admin_notified_at = now() where period_key = today;
    done := done || 'build ';
    select * into r from public.ta_perf_review_runs where period_key = today;
  end if;

  -- 2) Chế độ auto, từ 17h: gửi các tin còn nháp.
  if mode = 'auto' and hr >= 17 and hr < 22 and r.period_key is not null and r.auto_sent_at is null then
    n_sent := public.ta_perf_review_send(today);
    update public.ta_perf_review_runs set auto_sent_at = now() where period_key = today;
    done := done || 'send:' || n_sent || ' ';
  end if;

  return coalesce(nullif(trim(done), ''), 'không có bước nào');
end;
$$;

revoke all on function public.ta_perf_review_compute(date, date), public.ta_perf_review_preview(date, date),
  public.ta_perf_review_build(date, date, date), public.ta_perf_review_send(date, bigint[]),
  public.ta_perf_review_update(bigint, text, text, text), public.ta_perf_review_runs_list(),
  public.ta_perf_review_list(date), public.ta_perf_review_get_mode(), public.ta_perf_review_set_mode(text),
  public.ta_perf_review_cycle()
  from public, anon;
grant execute on function public.ta_perf_review_compute(date, date), public.ta_perf_review_preview(date, date),
  public.ta_perf_review_build(date, date, date), public.ta_perf_review_send(date, bigint[]),
  public.ta_perf_review_update(bigint, text, text, text), public.ta_perf_review_runs_list(),
  public.ta_perf_review_list(date), public.ta_perf_review_get_mode(), public.ta_perf_review_set_mode(text)
  to authenticated, service_role;
revoke all on function public.ta_perf_review_cycle() from authenticated;

commit;

do $$
begin
  begin
    create extension if not exists pg_cron;
  exception when others then
    raise notice 'pg_cron không bật được (%): gọi tay select public.ta_perf_review_cycle(); mỗi giờ', sqlerrm;
  end;
  if exists (select 1 from pg_extension where extname = 'pg_cron') then
    perform cron.unschedule(jobid) from cron.job where jobname = 'ta-perf-review';
    perform cron.schedule('ta-perf-review', '20 * * * *', 'select public.ta_perf_review_cycle();');
    raise notice 'Đã đặt lịch pg_cron ta-perf-review (phút 20 mỗi giờ; chế độ mặc định draft = chỉ dựng nháp)';
  end if;
end $$;

-- ROLLBACK:
--   select cron.unschedule(jobid) from cron.job where jobname = 'ta-perf-review';
--   drop function if exists public.ta_perf_review_cycle(), public.ta_perf_review_set_mode(text),
--     public.ta_perf_review_get_mode(), public.ta_perf_review_list(date), public.ta_perf_review_runs_list(),
--     public.ta_perf_review_update(bigint, text, text, text), public.ta_perf_review_send(date, bigint[]),
--     public.ta_perf_review_build(date, date, date), public.ta_perf_review_preview(date, date),
--     public.ta_perf_review_compute(date, date), public.ta_perf_fmt(numeric);
--   drop table if exists public.ta_perf_reviews, public.ta_perf_review_runs;
--   alter table public.ta_settings drop constraint if exists ta_settings_perf_review_mode_chk;
--   alter table public.ta_settings drop column if exists perf_review_mode;
--   (tin đã gửi vẫn nằm trong notifications, kind 'ta_nhac_viec'; thông báo cho thầy kind 'ta_perf_review')
