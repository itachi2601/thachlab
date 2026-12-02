-- Bật hiện 35 câu tự soạn Ch.4 VL12 (02/12/2026) sau khi thầy duyệt. Ẩn lại: đổi false -> true.
update public.question_bank set archived = false where note = 'web-vl12-c4-20261202';
select count(*) filter (where not archived) as dang_hien, count(*) as tong from public.question_bank where note = 'web-vl12-c4-20261202';
