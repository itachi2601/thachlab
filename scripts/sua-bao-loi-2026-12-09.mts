// Báo lỗi #216 (9/12/2026): đề 1500 câu 7 — phương án B gõ sai mẫu "p_1.T_1" lặp p_1 (học sinh nghi sai đề). Sửa B thành nhiễu hợp lý, thêm lời giải; giữ đáp án C.
// CHẠY THỬ, không ghi DB: npx tsx scripts/sua-bao-loi-2026-12-09.mts
// Ghi scripts/logs/sua-bao-loi-1209/{diff.txt, apply-00-saoluu.sql, apply-01-sua.sql, apply-02-kiemtra.sql}.
// Mỗi chỗ sửa áp cho CẢ exams.questions LẪN question_bank (nhận theo content_hash cũ), tính lại content_hash.
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";

for (const l of fs.readFileSync(".env.local", "utf8").split("\n")) { const m = l.match(/^([A-Z_]+)=(.*)$/); if (m) process.env[m[1]] ??= m[2].trim().replace(/^"|"$/g, ""); }
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!, { auth: { persistSession: false } });

type Q = Record<string, unknown>;
const SAI = "$\\rho_2 = \\dfrac{p_1.T_2}{p_1.T_1}\\rho_1$.";
const DUNG_B = "$\\rho_2 = \\dfrac{p_2.T_2}{p_1.T_1}\\rho_1$.";
const LOI_GIAI = "Từ $pV = \\dfrac{m}{M}RT$ suy ra $\\rho = \\dfrac{m}{V} = \\dfrac{pM}{RT}$.<br>Lập tỉ số: $\\dfrac{\\rho_2}{\\rho_1} = \\dfrac{p_2}{p_1}\\cdot\\dfrac{T_1}{T_2}$.<br>Vậy $\\rho_2 = \\dfrac{p_2.T_1}{p_1.T_2}\\rho_1$. Chọn C.";
const suaRho = (q: Q): Q => {
  const o = q.options as string[];
  if (q.answer !== 2 || o[1] !== SAI) throw new Error("câu khối lượng riêng không khớp");
  return { ...q, options: [o[0], DUNG_B, o[2], o[3]], explanation: q.explanation ? q.explanation : LOI_GIAI };
};

// Đề cùng mục Kiểm tra L12 (item 61) có thể chép trùng câu này → dò trước, sửa hết chỗ trùng.
const CAC_DE = [910, 933, 1295, 1438, 1439, 1440, 1441, 1500, 1501, 1502, 1503, 1504];
const { data: ds } = await sb.from("exams").select("id,questions").in("id", CAC_DE);
const edits: { exam: number; idx: number; mo_ta: string; f: (q: Q) => Q }[] = [];
for (const e of ds ?? []) (e.questions as Q[]).forEach((q, i) => {
  if (Array.isArray(q.options) && (q.options as string[])[1] === SAI) edits.push({ exam: e.id, idx: i, mo_ta: "#216: phương án B gõ sai → p2.T2/(p1.T1); thêm lời giải", f: suaRho });
});
if (!edits.some((e) => e.exam === 1500 && e.idx === 6)) throw new Error("không thấy câu đề 1500 idx 6");

const out = "scripts/logs/sua-bao-loi-1209";
fs.mkdirSync(out, { recursive: true });
const lit = (v: unknown) => `'${JSON.stringify(v).replace(/'/g, "''")}'::jsonb`;
const ids = [...new Set(edits.map((e) => e.exam))];
const { data: exams, error } = await sb.from("exams").select("id,questions").in("id", ids);
if (error) throw error;

const diff: string[] = [];
const upd: string[] = [];
const bank: string[] = [];
const moi: Record<number, Q[]> = {};
for (const e of exams!) moi[e.id] = (e.questions as Q[]).map((q) => ({ ...q }));
for (const ed of edits) {
  const cu = (exams!.find((x) => x.id === ed.exam)!.questions as Q[])[ed.idx];
  const nw = ed.f(cu);
  moi[ed.exam][ed.idx] = nw;
  diff.push(`## đề ${ed.exam} câu ${ed.idx + 1}: ${ed.mo_ta}\n- trước: ${JSON.stringify({ q: cu.question, o: cu.options })}\n- sau:   ${JSON.stringify({ q: nw.question, o: nw.options })}\n`);
  bank.push(
    `update public.question_bank b set question = v.q, updated_at = now(), content_hash = case when exists (select 1 from public.question_bank x where x.content_hash = public.question_content_hash(v.q)) then b.content_hash else public.question_content_hash(v.q) end ` +
      `from (select ${lit(nw)} as q) v where b.content_hash = public.question_content_hash(${lit(cu)}) and b.archived = false;`,
  );
}
for (const id of ids) upd.push(`update public.exams set questions = ${lit(moi[id])} where id = ${id};`);

const bk = "public.bk_sua_bao_loi_20261209";
fs.writeFileSync(`${out}/diff.txt`, diff.join("\n"));
fs.writeFileSync(
  `${out}/apply-00-saoluu.sql`,
  [
    "begin;",
    `create table ${bk}_exams as select id, questions from public.exams where id in (${ids.join(",")});`,
    `alter table ${bk}_exams enable row level security; revoke all on ${bk}_exams from anon, authenticated;`,
    `create table ${bk}_bank as select * from public.question_bank where content_hash in (${edits.map((e) => `public.question_content_hash(${lit((exams!.find((x) => x.id === e.exam)!.questions as Q[])[e.idx])})`).join(",")});`,
    `alter table ${bk}_bank enable row level security; revoke all on ${bk}_bank from anon, authenticated;`,
    `select (select count(*) from ${bk}_exams) as de_sao_luu, (select count(*) from ${bk}_bank) as bank_sao_luu;`,
    "commit;",
  ].join("\n"),
);
fs.writeFileSync(
  `${out}/apply-01-sua.sql`,
  ["begin;", "alter table public.exams disable trigger trg_exams_sync_bank;", ...upd, ...bank, "alter table public.exams enable trigger trg_exams_sync_bank;", "commit;"].join("\n"),
);
fs.writeFileSync(
  `${out}/apply-02-kiemtra.sql`,
  `select (select count(*) from public.exams e join ${bk}_exams k using (id) where e.questions is distinct from k.questions) as de_da_doi, (select count(*) from public.question_bank b join ${bk}_bank k using (id) where b.question is distinct from k.question) as bank_da_doi;`,
);
console.log(diff.join("\n"));
console.log(`\nĐã ghi ${out}/ (CHƯA ghi DB). Sửa ${edits.length} câu; bản đề: ${ids.join(", ")}`);
