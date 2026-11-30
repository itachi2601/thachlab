-- Vá riêng tư đơn học thử (30/11/2026), bù cho 20261024160000_tuyen_sinh_trial_and_stats.
-- (a) trial_request_notify: thông báo chỉ còn "Có đăng ký học thử mới – khối N" (không tên, không SĐT);
--     người nhận (admin, instructor), kind 'trial_request' giữ nguyên; href đổi sang '/dashboard-thpt?tab=trials' (mở thẳng tab Học thử).
--     Làm sạch thông báo CŨ của chính trigger này: kind = 'trial_request' and href = '/dashboard-thpt'
--     (kind này chỉ trigger này sinh; ước lượng = số đơn × số admin/instructor, vài chục dòng).
-- (b) Policy trial_requests + referrals: bỏ is_staff() (có tro_giang), chỉ admin + instructor,
--     kiểu kiểm role như 20261011100000_exam_ta_preview.
-- KHÔNG đổi submit_trial_request, get_public_stats, bảng, khối 9. Chạy lúc nào cũng được.
-- Rollback: cuối file (khôi phục nguyên văn hàm/policy của 20261024160000; thông báo đã làm sạch không khôi phục).
begin;

-- ───────── (a) Thông báo không chứa thông tin định danh ─────────
create or replace function public.trial_request_notify()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.notifications (user_id, kind, title, body, href)
  select p.id, 'trial_request',
         'Có đăng ký học thử mới – khối ' || new.grade,
         '',
         '/dashboard-thpt?tab=trials'
    from public.profiles p where p.role in ('admin', 'instructor');
  return new;
end; $$;

update public.notifications
   set title = 'Có đăng ký học thử mới – khối ' || coalesce(substring(title from '([0-9]+)\s*$'), '?'),
       body = '',
       href = '/dashboard-thpt?tab=trials'
 where kind = 'trial_request'
   and href in ('/dashboard-thpt', '/dashboard-thpt?tab=trials')
   and (body <> '' or href = '/dashboard-thpt' or title not like 'Có đăng ký học thử mới – khối %');

-- ───────── (b) Chỉ admin + instructor đọc/sửa ─────────
drop policy if exists trial_requests_staff_select on public.trial_requests;
create policy trial_requests_staff_select on public.trial_requests
  for select to authenticated
  using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role in ('admin', 'instructor')));
drop policy if exists trial_requests_staff_update on public.trial_requests;
create policy trial_requests_staff_update on public.trial_requests
  for update to authenticated
  using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role in ('admin', 'instructor')))
  with check (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role in ('admin', 'instructor')));

drop policy if exists referrals_staff_all on public.referrals;
create policy referrals_staff_all on public.referrals
  for all to authenticated
  using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role in ('admin', 'instructor')))
  with check (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role in ('admin', 'instructor')));

commit;

-- ═════════ Ai đọc/ghi được gì (sau migration) ═════════
-- | Bảng           | anon                         | student | tro_giang | instructor/admin |
-- | trial_requests | chỉ ghi qua submit_trial_request | không   | KHÔNG (trước: đọc+sửa) | đọc + sửa |
-- | referrals      | không                        | không   | KHÔNG (trước: mọi quyền) | mọi quyền theo grant (select, update) |
-- | notifications 'trial_request' | — | — | không nhận | nhận, không còn tên/SĐT |
--
-- ═════════ Kiểm sau khi chạy ═════════
-- select prosrc from pg_proc where proname = 'trial_request_notify';            -- không còn parent_name/phone
-- select policyname, cmd, qual, with_check from pg_policies
--  where tablename in ('trial_requests', 'referrals');                           -- không còn is_staff
-- select count(*) from public.notifications where kind = 'trial_request'
--    and (body ~ '[0-9]{9}' or title ~ '[0-9]{9}');                              -- phải = 0
-- Thử theo vai (trong giao dịch, rollback cuối):
-- begin; set local role authenticated;
--   select set_config('request.jwt.claims', json_build_object('sub', '<uuid trợ giảng>', 'role', 'authenticated')::text, true);
--   select count(*) from public.trial_requests;   -- trợ giảng: 0
--   select set_config('request.jwt.claims', json_build_object('sub', '<uuid học sinh>', 'role', 'authenticated')::text, true);
--   select count(*) from public.trial_requests;   -- học sinh: 0
--   select set_config('request.jwt.claims', json_build_object('sub', '<uuid admin>', 'role', 'authenticated')::text, true);
--   select count(*) from public.trial_requests;   -- admin: = tổng số đơn
-- rollback;
--
-- ═════════ ROLLBACK (chép chạy tay nếu cần) ═════════
-- begin;
-- create or replace function public.trial_request_notify()
-- returns trigger language plpgsql security definer set search_path = public
-- as $$
-- begin
--   insert into public.notifications (user_id, kind, title, body, href)
--   select p.id, 'trial_request',
--          'Đăng ký học thử mới: lớp ' || new.grade,
--          new.parent_name || ' · ' || new.phone,
--          '/dashboard-thpt'
--     from public.profiles p where p.role in ('admin', 'instructor');
--   return new;
-- end; $$;
-- drop policy if exists trial_requests_staff_select on public.trial_requests;
-- create policy trial_requests_staff_select on public.trial_requests
--   for select to authenticated using ((select public.is_staff()));
-- drop policy if exists trial_requests_staff_update on public.trial_requests;
-- create policy trial_requests_staff_update on public.trial_requests
--   for update to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));
-- drop policy if exists referrals_staff_all on public.referrals;
-- create policy referrals_staff_all on public.referrals
--   for all to authenticated using ((select public.is_staff())) with check ((select public.is_staff()));
-- commit;
