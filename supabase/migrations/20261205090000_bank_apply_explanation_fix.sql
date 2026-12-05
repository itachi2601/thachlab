-- Sửa LỜI GIẢI / ghi chú phương án nhiễu của một câu ngân hàng mà KHÔNG bị đề chép đè lại (5/12/2026).
--
-- Vì sao: explanation và distractorNotes không nằm trong content_hash. bank_apply_question_fix trả 'unchanged'
-- khi chỉ đổi hai trường này, nên script phải ghi riêng question_bank. Bản sao trong exams.questions vẫn giữ lời
-- giải cũ; lần lưu đề kế tiếp trigger trg_exams_sync_bank → sync_exam_to_bank chép bản cũ đè lên ngân hàng
-- (đợt phong-cach-bo l12-c5-cd73, 3–4/12/2026: #736028 và 2 câu khác bị đè lại ngay trong lượt ghi).
--
-- Làm gì:
--   1. bank_apply_explanation_fix(p_bank_id, p_new): ghi explanation / distractorNotes vào dòng ngân hàng VÀ mọi
--      bản sao cùng content_hash trong exams.questions, trong một giao dịch. Không đụng trường nào khác.
--      Dòng ngân hàng đã đúng mà đề còn cũ thì vẫn sửa đề (chữa các câu đã ghi riêng ngân hàng trước đây).
--   2. trg_exams_sync_bank(): bỏ qua khi biến giao dịch app.skip_bank_sync = '1'. Hàm (1) bật biến này quanh các
--      lệnh update exams của nó: nội dung câu không đổi (hash giữ nguyên) nên không cần đồng bộ ngược, và tránh
--      tác dụng phụ của sync (chép đè câu KHÁC cùng đề, sinh lại dòng đã dọn khỏi ngân hàng).
--      Biến chỉ sống trong giao dịch (set_config(..., true)); client PostgREST không đặt được biến này.
--
-- Không đổi schema, không đổi dữ liệu khi chạy file. Chạy lúc nào cũng được.
-- Hoàn tác: perf/rollback/20261205090000_bank_apply_explanation_fix.down.sql

-- ---------- 1. Trigger đề → ngân hàng: cho phép bỏ qua trong giao dịch ----------
create or replace function public.trg_exams_sync_bank()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  if coalesce(current_setting('app.skip_bank_sync', true), '') = '1' then
    return null;
  end if;
  if tg_op = 'INSERT' or new.questions is distinct from old.questions then
    perform public.sync_exam_to_bank(new.id);
  end if;
  return null;
end; $$;

-- ---------- 2. Ghi lời giải / ghi chú nhiễu vào ngân hàng + mọi bản sao trong đề ----------
-- p_new: cả câu mới hoặc chỉ một mảnh {explanation?, distractorNotes?}.
--   explanation: chuỗi → ghi; distractorNotes: object → ghi (thay cả object), null → xoá khoá.
--   Khoá khác trong p_new bị bỏ qua; nếu p_new là cả câu (có 'question') mà nội dung tính hash khác dòng
--   ngân hàng thì trả 'content_changed' (dùng bank_apply_question_fix cho trường hợp đó).
-- Trả {status: 'fixed' | 'unchanged' | 'not_in_bank' | 'content_changed' | 'empty', bank_id, exams, bank}.
--   exams = số bản sao trong đề đã sửa; bank = dòng ngân hàng có đổi hay không.
create or replace function public.bank_apply_explanation_fix(p_bank_id bigint, p_new jsonb)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  b public.question_bank%rowtype;
  v_patch jsonb := '{}'::jsonb;
  v_bo text[] := '{}';
  v_q jsonb;
  e record;
  v_exams int := 0;
  v_bank boolean := false;
begin
  if not (public.rank_is_staff() or coalesce(auth.role(), '') = 'service_role') then
    raise exception 'Không có quyền sửa lời giải trong ngân hàng câu hỏi';
  end if;
  if p_new is null or jsonb_typeof(p_new) <> 'object' then
    raise exception 'Dữ liệu câu hỏi không hợp lệ';
  end if;

  select * into b from public.question_bank where id = p_bank_id for update;
  if not found then
    return jsonb_build_object('status', 'not_in_bank', 'bank_id', p_bank_id, 'exams', 0, 'bank', false);
  end if;

  if p_new ? 'question' and public.question_content_hash(p_new) <> b.content_hash then
    return jsonb_build_object('status', 'content_changed', 'bank_id', p_bank_id, 'exams', 0, 'bank', false);
  end if;

  if jsonb_typeof(p_new -> 'explanation') = 'string' then
    v_patch := v_patch || jsonb_build_object('explanation', p_new -> 'explanation');
  end if;
  if jsonb_typeof(p_new -> 'distractorNotes') = 'object' then
    v_patch := v_patch || jsonb_build_object('distractorNotes', p_new -> 'distractorNotes');
  elsif p_new ? 'distractorNotes' and jsonb_typeof(p_new -> 'distractorNotes') = 'null' then
    v_bo := array['distractorNotes'];
  end if;
  if v_patch = '{}'::jsonb and v_bo = '{}' then
    return jsonb_build_object('status', 'empty', 'bank_id', p_bank_id, 'exams', 0, 'bank', false);
  end if;

  -- Bản sao trong đề: lọc nhanh bằng containment theo đề bài, rồi so hash từng câu; chỉ sửa bản còn khác.
  perform set_config('app.skip_bank_sync', '1', true);
  for e in
    select ex.id, (q.ordinality - 1)::int as idx
    from public.exams ex,
         jsonb_array_elements(ex.questions) with ordinality as q (value, ordinality)
    where jsonb_typeof(ex.questions) = 'array'
      and ex.questions @> jsonb_build_array(jsonb_build_object('question', b.question ->> 'question'))
      and jsonb_typeof(q.value) = 'object'
      and public.question_content_hash(q.value) = b.content_hash
      and ((q.value || v_patch) - v_bo) is distinct from q.value
  loop
    update public.exams
      set questions = jsonb_set(questions, array[e.idx::text], ((questions -> e.idx) || v_patch) - v_bo)
    where id = e.id;
    v_exams := v_exams + 1;
  end loop;
  perform set_config('app.skip_bank_sync', '', true);

  v_q := (b.question || v_patch) - v_bo;
  if v_q is distinct from b.question then
    update public.question_bank set question = v_q where id = p_bank_id;
    v_bank := true;
  end if;

  return jsonb_build_object(
    'status', case when v_bank or v_exams > 0 then 'fixed' else 'unchanged' end,
    'bank_id', p_bank_id, 'exams', v_exams, 'bank', v_bank);
end; $$;

revoke all on function public.bank_apply_explanation_fix(bigint, jsonb) from public, anon;
grant execute on function public.bank_apply_explanation_fix(bigint, jsonb) to authenticated, service_role;
