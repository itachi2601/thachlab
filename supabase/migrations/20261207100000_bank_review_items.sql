-- Trợ giảng duyệt câu ngân hàng trên web (/tro-giang/duyet-cau) — thầy chốt 7/12/2026.
-- Lô đầu: 512 câu L12 còn treo sau "quyết theo nhóm" phong cách đề Bộ (scripts/data/phong-cach-bo/_quyet-nhom-l12).
-- Bảng giữ BẢN CHỤP câu lúc nạp (cu) + bản viết lại đề xuất (de_xuat) để trợ giảng không cần quyền đọc question_bank.
-- Ghi DB thật (ẩn/sửa câu) vẫn do script ở Mac đọc quyết định rồi chạy ap-dung-* — bảng này chỉ lưu lựa chọn.
-- Chỉ tạo bảng + hàm mới; rollback cuối file.

begin;

create table if not exists public.bank_review_items (
  id bigint generated always as identity primary key,
  batch text not null,
  question_id bigint not null references public.question_bank(id) on delete cascade,
  dot text not null,
  chuong text not null,
  nhom text not null,
  ghi_chu text,
  cu jsonb not null,
  de_xuat jsonb,
  action text check (action in ('giu', 'bo', 'de_xuat', 'y_thay')),
  note text,
  decided_by uuid references public.profiles(id) on delete set null,
  decided_at timestamptz,
  applied_at timestamptz,
  created_at timestamptz not null default now(),
  unique (batch, question_id)
);
create index if not exists bank_review_items_batch_chuong on public.bank_review_items (batch, chuong, id);

alter table public.bank_review_items enable row level security;
revoke all on public.bank_review_items from anon, authenticated;
grant select on public.bank_review_items to authenticated;

drop policy if exists bank_review_items_staff_read on public.bank_review_items;
create policy bank_review_items_staff_read on public.bank_review_items
  for select to authenticated using ((select public.is_staff()));

-- Lưu một lựa chọn. Câu đã áp dụng vào ngân hàng thì khoá. "Sửa theo ý thầy" bắt buộc ghi chú.
create or replace function public.bank_review_decide(p_id bigint, p_action text, p_note text default null)
returns void
language plpgsql security definer set search_path = public
as $$
begin
  if not public.is_staff() then
    raise exception 'Không có quyền duyệt câu hỏi.';
  end if;
  if p_action is not null and p_action not in ('giu', 'bo', 'de_xuat', 'y_thay') then
    raise exception 'Lựa chọn không hợp lệ.';
  end if;
  if p_action = 'y_thay' and coalesce(btrim(p_note), '') = '' then
    raise exception 'Vui lòng ghi cách sửa.';
  end if;
  update public.bank_review_items
     set action = p_action,
         note = nullif(btrim(coalesce(p_note, '')), ''),
         decided_by = case when p_action is null then null else (select auth.uid()) end,
         decided_at = case when p_action is null then null else now() end
   where id = p_id and applied_at is null;
  if not found then
    raise exception 'Câu này đã được áp dụng hoặc không còn.';
  end if;
end;
$$;
revoke all on function public.bank_review_decide(bigint, text, text) from public, anon;
grant execute on function public.bank_review_decide(bigint, text, text) to authenticated;

commit;

-- ROLLBACK:
-- begin;
-- drop function if exists public.bank_review_decide(bigint, text, text);
-- drop table if exists public.bank_review_items;
-- commit;
