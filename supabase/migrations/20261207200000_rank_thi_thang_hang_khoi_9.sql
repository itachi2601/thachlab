-- Thi thăng hạng thích ứng cho khối 9 (lớp KHTN 9 id 15, HSG & Chuyên Vật lý 9 id 19 — mùa 29).
-- Trước: rank_gate_grade chỉ nhận lớp tên '10','11','12' → HS lớp 9 đủ RP bấm thi gặp
-- "Chưa xác định được khối lớp" (7/12/2026: 2 em lớp 19 kẹt Chiến Binh dù 409 và 368 RP ≥ 360).
-- Sau: lớp có tên kết thúc bằng " 9" (hoặc đúng '9') thuộc mùa → khối '9', bốc câu question_bank grade='9'
-- (cùng điều kiện chủ đề danh hiệu như khối 10–12). Chỉ đổi một hàm; rank_gate_start và rank_status_of
-- gọi lại hàm này nên tự áp dụng.
-- Bước B (sau): pool riêng lớp HSG 19 (từ mức TB, câu luyện tập HSG, thêm câu Khó).
-- Chạy lúc nào cũng được (chỉ thay định nghĩa hàm).

create or replace function public.rank_gate_grade(p_season bigint, p_student uuid)
returns text language sql stable set search_path = public
as $$
  select g.grade
  from (
    select case
             when c.name in ('10', '11', '12') then c.name
             when c.name ~ '(^|\s)9$' then '9'
           end as grade
    from public.user_classes uc
    join public.classes c on c.id = uc.class_id
    join public.rank_seasons s on s.id = p_season
    where uc.user_id = p_student and uc.status = 'active'
      and (cardinality(s.class_ids) = 0 or uc.class_id = any (s.class_ids))
  ) g
  where g.grade is not null
  order by g.grade::int desc
  limit 1;
$$;

-- ROLLBACK (bản cũ, chép từ 20261003100000_rank_gate_adaptive.sql):
-- create or replace function public.rank_gate_grade(p_season bigint, p_student uuid)
-- returns text language sql stable set search_path = public
-- as $$
--   select c.name
--   from public.user_classes uc
--   join public.classes c on c.id = uc.class_id
--   join public.rank_seasons s on s.id = p_season
--   where uc.user_id = p_student and uc.status = 'active'
--     and c.name in ('10', '11', '12')
--     and (cardinality(s.class_ids) = 0 or uc.class_id = any (s.class_ids))
--   order by c.name::int desc
--   limit 1;
-- $$;
