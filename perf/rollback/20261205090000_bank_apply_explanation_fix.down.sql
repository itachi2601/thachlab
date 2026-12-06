-- Hoàn tác 20261205090000_bank_apply_explanation_fix: bỏ hàm mới, trả trigger về thân cũ (không có lối bỏ qua).
drop function if exists public.bank_apply_explanation_fix(bigint, jsonb);

create or replace function public.trg_exams_sync_bank()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  if tg_op = 'INSERT' or new.questions is distinct from old.questions then
    perform public.sync_exam_to_bank(new.id);
  end if;
  return null;
end; $$;
