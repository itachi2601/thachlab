-- Chốt tiền lương trợ giảng theo tháng (11/12/2026).
-- 1) ta_assistants: thêm qr_account (tài khoản/bí danh ghi trong mã VietQR khi khác số hiển thị,
--    ví dụ bí danh MB "VQRQAKQFA7438") và qr_extra (trường con thêm vào tag 62 của mã, ví dụ "0107NPS6869").
-- 2) Bảng ta_month_payouts: mỗi (trợ giảng, tháng) một dòng "đã chuyển" — số tiền, ai, lúc nào,
--    closed_at của tháng lúc chuyển (để báo lệch khi tháng mở lại / đổi số).
-- 3) RPC chỉ admin: ta_payouts_for_month, ta_mark_paid, ta_unmark_paid, ta_set_bank.
-- Không đụng ta_monthly_policy / ta_month_reviews. Chạy lúc nào cũng được (chỉ thêm cột + bảng mới).
-- Rollback ở cuối file.
begin;

alter table public.ta_assistants
  add column if not exists qr_account text,
  add column if not exists qr_extra text;

create table if not exists public.ta_month_payouts (
  assistant_id uuid not null references public.ta_assistants(id) on delete cascade,
  month date not null check (month = date_trunc('month', month)::date),
  amount bigint not null check (amount > 0),
  review_closed_at timestamptz,
  note text not null default '',
  paid_at timestamptz not null default now(),
  paid_by uuid references auth.users(id),
  primary key (assistant_id, month)
);
alter table public.ta_month_payouts enable row level security;
revoke all on public.ta_month_payouts from anon, authenticated;

-- Danh sách đã chuyển của một tháng.
create or replace function public.ta_payouts_for_month(p_month date)
returns table (assistant_id uuid, month date, amount bigint, review_closed_at timestamptz, note text,
               paid_at timestamptz, paid_by uuid, paid_by_name text)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Chỉ quản trị viên được xem'; end if;
  return query
    select p.assistant_id, p.month, p.amount, p.review_closed_at, p.note, p.paid_at, p.paid_by,
           coalesce(pr.full_name, '')::text
    from public.ta_month_payouts p
    left join public.profiles pr on pr.id = p.paid_by
    where p.month = date_trunc('month', p_month)::date;
end $$;

-- Đánh dấu đã chuyển. p_amount là số web đang hiện (đã qua applyFlatPay ở tháng 10/2026);
-- tháng phải đã có số (ta_monthly_policy trả total_pay khác null).
create or replace function public.ta_mark_paid(p_assistant_id uuid, p_month date, p_amount bigint, p_note text default '')
returns void language plpgsql security definer set search_path = public as $$
declare
  m date := date_trunc('month', p_month)::date;
  pol jsonb;
  closed timestamptz;
begin
  if not public.is_admin() then raise exception 'Chỉ quản trị viên được đánh dấu đã chuyển'; end if;
  if p_amount is null or p_amount <= 0 then raise exception 'Số tiền phải lớn hơn 0'; end if;
  pol := public.ta_monthly_policy(p_assistant_id, m);
  if pol->>'total_pay' is null then raise exception 'Tháng này chưa có số tiền — chưa đánh dấu được'; end if;
  select r.closed_at into closed from public.ta_month_reviews r where r.assistant_id = p_assistant_id and r.month = m;
  insert into public.ta_month_payouts (assistant_id, month, amount, review_closed_at, note, paid_at, paid_by)
  values (p_assistant_id, m, p_amount, closed, coalesce(p_note, ''), now(), auth.uid())
  on conflict (assistant_id, month) do update
    set amount = excluded.amount, review_closed_at = excluded.review_closed_at, note = excluded.note,
        paid_at = excluded.paid_at, paid_by = excluded.paid_by;
end $$;

create or replace function public.ta_unmark_paid(p_assistant_id uuid, p_month date)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Chỉ quản trị viên được bỏ đánh dấu'; end if;
  delete from public.ta_month_payouts where assistant_id = p_assistant_id and month = date_trunc('month', p_month)::date;
end $$;

-- Thông tin ngân hàng. Chuỗi rỗng → null.
create or replace function public.ta_set_bank(p_assistant_id uuid, p_bank_name text, p_bank_account text,
                                              p_qr_account text default null, p_qr_extra text default null)
returns void language plpgsql security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Chỉ quản trị viên được sửa thông tin ngân hàng'; end if;
  update public.ta_assistants
     set bank_name = nullif(btrim(p_bank_name), ''),
         bank_account = nullif(regexp_replace(coalesce(p_bank_account, ''), '\s', '', 'g'), ''),
         qr_account = nullif(regexp_replace(coalesce(p_qr_account, ''), '\s', '', 'g'), ''),
         qr_extra = nullif(btrim(p_qr_extra), '')
   where id = p_assistant_id;
  if not found then raise exception 'Không tìm thấy trợ giảng'; end if;
end $$;

-- Danh sách ngân hàng của đội (admin), không lộ qua bảng cho trợ giảng khác.
create or replace function public.ta_bank_list()
returns table (assistant_id uuid, bank_name text, bank_account text, qr_account text, qr_extra text)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Chỉ quản trị viên được xem'; end if;
  return query select a.id, a.bank_name, a.bank_account, a.qr_account, a.qr_extra from public.ta_assistants a;
end $$;

do $$
declare f text;
begin
  foreach f in array array[
    'ta_payouts_for_month(date)', 'ta_mark_paid(uuid, date, bigint, text)', 'ta_unmark_paid(uuid, date)',
    'ta_set_bank(uuid, text, text, text, text)', 'ta_bank_list()'
  ] loop
    execute format('revoke all on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;

-- Thiên Phúc: mã QR của bạn trỏ tới bí danh MB, kèm tag 62.01 NPS6869 (nguồn: ảnh mã trong Sheet "Working Schedule").
update public.ta_assistants
   set qr_account = 'VQRQAKQFA7438', qr_extra = '0107NPS6869'
 where bank_account = '0906858499' and qr_account is null;

commit;

-- ROLLBACK (chạy tay khi cần):
-- begin;
-- drop function if exists public.ta_payouts_for_month(date), public.ta_mark_paid(uuid, date, bigint, text),
--   public.ta_unmark_paid(uuid, date), public.ta_set_bank(uuid, text, text, text, text), public.ta_bank_list();
-- drop table if exists public.ta_month_payouts;
-- alter table public.ta_assistants drop column if exists qr_account, drop column if exists qr_extra;
-- commit;
