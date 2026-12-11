-- Khoản cộng thêm vào tiền chuyển tháng của trợ giảng (11/12/2026): hoàn chi phí, thưởng ngoài quy chế…
-- Không đụng ta_monthly_policy: điểm và lương theo quy chế giữ nguyên; trang Chuyển lương cộng khoản này
-- vào số tiền chuyển (mã QR, đánh dấu đã chuyển). Mỗi (trợ giảng, tháng) một khoản, có ghi chú.
-- Chạy lúc nào cũng được (chỉ tạo bảng mới). Rollback ở cuối file.
begin;

create table if not exists public.ta_month_extras (
  assistant_id uuid not null references public.ta_assistants(id) on delete cascade,
  month date not null check (month = date_trunc('month', month)::date),
  amount bigint not null check (amount > 0),
  note text not null default '',
  updated_by uuid references auth.users(id),
  updated_at timestamptz not null default now(),
  primary key (assistant_id, month)
);
alter table public.ta_month_extras enable row level security;
revoke all on public.ta_month_extras from anon, authenticated;

create or replace function public.ta_extras_for_month(p_month date)
returns table (assistant_id uuid, amount bigint, note text, updated_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'Chỉ quản trị viên được xem'; end if;
  return query select e.assistant_id, e.amount, e.note, e.updated_at
    from public.ta_month_extras e where e.month = date_trunc('month', p_month)::date;
end $$;

-- p_amount = 0 hoặc null → xoá khoản cộng thêm.
create or replace function public.ta_set_extra(p_assistant_id uuid, p_month date, p_amount bigint, p_note text default '')
returns void language plpgsql security definer set search_path = public as $$
declare m date := date_trunc('month', p_month)::date;
begin
  if not public.is_admin() then raise exception 'Chỉ quản trị viên được sửa khoản cộng thêm'; end if;
  if p_amount is not null and p_amount < 0 then raise exception 'Khoản cộng thêm không được âm'; end if;
  if coalesce(p_amount, 0) = 0 then
    delete from public.ta_month_extras where assistant_id = p_assistant_id and month = m;
    return;
  end if;
  if not exists (select 1 from public.ta_assistants where id = p_assistant_id) then raise exception 'Không tìm thấy trợ giảng'; end if;
  insert into public.ta_month_extras (assistant_id, month, amount, note, updated_by, updated_at)
  values (p_assistant_id, m, p_amount, coalesce(btrim(p_note), ''), auth.uid(), now())
  on conflict (assistant_id, month) do update
    set amount = excluded.amount, note = excluded.note, updated_by = excluded.updated_by, updated_at = excluded.updated_at;
end $$;

revoke all on function public.ta_extras_for_month(date) from public, anon;
revoke all on function public.ta_set_extra(uuid, date, bigint, text) from public, anon;
grant execute on function public.ta_extras_for_month(date) to authenticated;
grant execute on function public.ta_set_extra(uuid, date, bigint, text) to authenticated;

commit;

-- ROLLBACK (chạy tay khi cần):
-- begin;
-- drop function if exists public.ta_extras_for_month(date), public.ta_set_extra(uuid, date, bigint, text);
-- drop table if exists public.ta_month_extras;
-- commit;
