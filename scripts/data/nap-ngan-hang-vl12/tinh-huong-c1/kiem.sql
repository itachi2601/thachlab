select count(*) tong, count(*) filter (where archived) an, count(*) filter (where question ? 'dan') co_dan, count(distinct question->>'nhom') so_chum, string_agg(distinct qtype, ',') loai
from public.question_bank where note = 'tinh-huong-vl12-c1-20261216';
