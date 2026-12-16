-- Bật hiện 24 câu tình huống thực tế VL12 Ch.3 lô B (câu chùm, 16/12/2026) sau khi thầy duyệt. Ẩn lại: đổi false -> true.
update public.question_bank set archived = false where note = 'tinh-huong-vl12-c3b-20261216';
select count(*) filter (where not archived) as dang_hien, count(*) as tong from public.question_bank where note = 'tinh-huong-vl12-c3b-20261216';
