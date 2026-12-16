-- Thầy chọn 16/12/2026: Ch.3 Từ trường = lô A (24 câu) + 3 chùm riêng của lô B (loa điện động, bếp từ, MRI — 9 câu).
-- 15 câu còn lại của lô B (trùng bối cảnh lô A) giữ ẨN. Ẩn lại: đổi false -> true.
begin;
update public.question_bank set archived = false where note = 'tinh-huong-vl12-c3-20261216';
update public.question_bank set archived = false where note = 'tinh-huong-vl12-c3b-20261216' and question->>'nhom' in ('th12c3b-02', 'th12c3b-04', 'th12c3b-08');
select note, count(*) filter (where not archived) as dang_hien, count(*) as tong, count(distinct question->>'nhom') filter (where not archived) as chum_hien
from public.question_bank where note in ('tinh-huong-vl12-c3-20261216', 'tinh-huong-vl12-c3b-20261216') group by 1;
commit;
