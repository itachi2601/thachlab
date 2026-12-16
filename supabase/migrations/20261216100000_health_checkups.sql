-- Mục Sức khỏe › Khám sức khoẻ: kết quả khám định kỳ của chính người dùng (chỉ chủ sở hữu đọc/ghi).
-- labs: [{key,value}] — tên, đơn vị, khoảng tham chiếu nằm trong code (lib/suc-khoe/kham.ts);
-- ref: khoảng tham chiếu in trên phiếu nếu khác mặc định {key:[lo,hi]}.
create table if not exists public.health_checkups (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  checked_on date not null,
  facility text,
  classification text check (classification in ('I', 'II', 'III', 'IV', 'V')),
  conclusion text,
  vitals jsonb not null default '{}'::jsonb,
  labs jsonb not null default '[]'::jsonb,
  ref jsonb not null default '{}'::jsonb,
  imaging jsonb not null default '[]'::jsonb,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, checked_on)
);

alter table public.health_checkups enable row level security;
revoke all on public.health_checkups from anon, authenticated;
grant select, insert, update, delete on public.health_checkups to authenticated;

drop policy if exists health_checkups_own on public.health_checkups;
create policy health_checkups_own on public.health_checkups
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- ROLLBACK: perf/rollback/20261216100000_health_checkups.down.sql
