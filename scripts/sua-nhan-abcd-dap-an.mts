// Gỡ nhãn A./B./C./D. (Phần I) và A./a)/a. (Phần II) còn dính ở đầu phương án/mệnh đề — CHẠY THỬ, không ghi DB.
// Đầu vào: ket-qua.json của quet-nhan-abcd-dap-an.mts. Sửa CẢ question_bank LẪN bản trong exams.questions (cùng một hàm),
// tính lại content_hash, tắt trg_exams_sync_bank trong giao dịch. Chỉ gỡ khi CẢ BỘ phương án/mệnh đề đều có nhãn đúng thứ tự.
//   npx tsx scripts/sua-nhan-abcd-dap-an.mts scripts/data/quet-nhan-abcd/<ts>
// Ghi <ts>/sua/{truoc-sau.txt, bank.json, exams.json, apply-00.sql (sao lưu), apply-01.sql (sửa), apply-02.sql (đếm)}.
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const d = path.dirname(fileURLToPath(import.meta.url));
const env = (k: string) =>
  fs.readFileSync(path.resolve(d, "..", ".env.local"), "utf8").split("\n").find((l) => l.startsWith(`${k}=`))?.slice(k.length + 1).trim();
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL")!, env("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const dir = path.resolve(process.argv[2] ?? "");
const out = path.join(dir, "sua");
fs.mkdirSync(out, { recursive: true });

const hits: { id: number; code: string }[] = JSON.parse(fs.readFileSync(path.join(dir, "ket-qua.json"), "utf8"));
const ids = [...new Set(hits.filter((h) => h.code === "phuongAnConNhan" || h.code === "phanIINhan").map((h) => h.id))];

// nhãn đầu chuỗi: "A. ", "a) ", "# " (rác), chỉ ở phần chữ thuần đầu (HTML <p>… giữ nguyên)
const NHAN = /^(\s*(?:#\s*)?)([A-Da-d])\s*[.)]\s*(?:#\s*)?/;
const TUONG = ["a", "b", "c", "d"];
function goNhan(arr: unknown[]): unknown[] | null {
  if (arr.length < 2 || !arr.every((x) => typeof x === "string")) return null;
  const tail = /\s*<br\s*\/?>\s*[a-d]\)\s*$/; // "…0 cm/s<br>d)" nhãn mệnh đề kế tiếp dính cuối (#681604)
  const ms = (arr as string[]).map((s) => s.match(NHAN));
  const ch = ms.filter((m) => m).map((m) => m![2].toLowerCase());
  if (!ch.length) {
    return (arr as string[]).some((s) => tail.test(s)) ? (arr as string[]).map((s) => s.replace(tail, "")) : null;
  }
  // mệnh đề không nhãn chỉ được là ảnh; nhãn phải tăng dần, không lặp; ≥ 2 mệnh đề có nhãn (tránh "C." đơn vị)
  if (ch.length < 2 || ms.some((m, i) => !m && !/^\s*<img/.test((arr as string[])[i]))) return null;
  if (ch.some((c, i) => i && c <= ch[i - 1])) return null;
  return (arr as string[]).map((s) => s.replace(NHAN, "").replace(tail, ""));
}
function suaCau(q: any): { q: any; mo_ta: string } | null {
  if (!q || typeof q !== "object") return null;
  const key = Array.isArray(q.options) ? "options" : Array.isArray(q.statements) ? "statements" : Array.isArray(q.items) ? "items" : null;
  if (!key) return null;
  const mang = q[key];
  // mệnh đề dạng chuỗi hoặc {text}
  if (mang.every((x: unknown) => typeof x === "string")) {
    const r = goNhan(mang);
    return r ? { q: { ...q, [key]: r }, mo_ta: key } : null;
  }
  if (mang.every((x: any) => x && typeof x.text === "string")) {
    const r = goNhan(mang.map((x: any) => x.text));
    return r ? { q: { ...q, [key]: mang.map((x: any, i: number) => ({ ...x, text: r[i] })) }, mo_ta: key } : null;
  }
  return null;
}

const bank: { id: number; question: any; source_exam_id: number | null; source_index: number | null }[] = [];
for (let i = 0; i < ids.length; i += 100) {
  const { data, error } = await sb.from("question_bank").select("id, question, source_exam_id, source_index").in("id", ids.slice(i, i + 100));
  if (error) throw error;
  bank.push(...data!);
}
const bankOut: { id: number; question: unknown; truoc: unknown }[] = [];
const khong: number[] = [];
for (const r of bank) {
  const s = suaCau(r.question);
  if (s) bankOut.push({ id: r.id, question: s.q, truoc: r.question });
  else khong.push(r.id);
}

// Đề chứa các câu này (và mọi câu khác trong đề cùng lỗi — cùng hàm → hai bản không lệch nhau)
const examIds = [...new Set(bank.map((r) => r.source_exam_id).filter((x): x is number => x != null))];
const examOut: { id: number; questions: unknown[]; dem: number }[] = [];
for (let i = 0; i < examIds.length; i += 20) {
  const { data, error } = await sb.from("exams").select("id, questions").in("id", examIds.slice(i, i + 20));
  if (error) throw error;
  for (const e of data!) {
    let dem = 0;
    const qs = (e.questions ?? []).map((q: unknown) => {
      const s = suaCau(q);
      if (!s) return q;
      dem++;
      return s.q;
    });
    if (dem) examOut.push({ id: e.id, questions: qs, dem });
  }
}

const ngan = (v: any) => JSON.stringify(v.options ?? v.statements ?? v.items ?? v).slice(0, 220);
fs.writeFileSync(
  path.join(out, "truoc-sau.txt"),
  bankOut.map((r) => `#${r.id}\n  trước: ${ngan(r.truoc)}\n  sau:   ${ngan(r.question)}`).join("\n") +
    `\n\nKHÔNG tự sửa được (cần xem tay): ${khong.join(", ")}\n`,
);
fs.writeFileSync(path.join(out, "bank.json"), JSON.stringify(bankOut));
fs.writeFileSync(path.join(out, "exams.json"), JSON.stringify(examOut));

const ts = path.basename(dir).replace(/-/g, "");
const bk = `public.bk_sua_nhan_abcd_${ts}`;
const q = (v: unknown) => `'${JSON.stringify(v).replace(/'/g, "''")}'::jsonb`;
const sao = [
  "begin;",
  `create table ${bk}_bank as select * from public.question_bank where id in (${bankOut.map((r) => r.id).join(",") || "0"});`,
  `create table ${bk}_exams as select id, questions from public.exams where id in (${examOut.map((r) => r.id).join(",") || "0"});`,
  `alter table ${bk}_bank enable row level security; revoke all on ${bk}_bank from anon, authenticated;`,
  `alter table ${bk}_exams enable row level security; revoke all on ${bk}_exams from anon, authenticated;`,
  `select (select count(*) from ${bk}_bank) as bank_sao_luu, (select count(*) from ${bk}_exams) as de_sao_luu;`,
  "commit;",
].join("\n");
const sua = [
  "begin;",
  "alter table public.exams disable trigger trg_exams_sync_bank;",
  ...bankOut.map(
    (r) =>
      `update public.question_bank b set question = v.q, updated_at = now(), content_hash = case when exists (select 1 from public.question_bank x where x.content_hash = public.question_content_hash(v.q)) then b.content_hash else public.question_content_hash(v.q) end from (select ${q(r.question)} as q) v where b.id = ${r.id};`,
  ),
  ...examOut.map((r) => `update public.exams set questions = ${q(r.questions)} where id = ${r.id};`),
  "alter table public.exams enable row level security;".replace("row level security", "trigger trg_exams_sync_bank"),
  "commit;",
].join("\n");
const dem =
  `select (select count(*) from public.question_bank b join ${bk}_bank k using (id) where b.question is distinct from k.question) as bank_da_doi, ` +
  `(select count(*) from public.exams e join ${bk}_exams k using (id) where e.questions is distinct from k.questions) as de_da_doi;`;
[sao, sua, dem].forEach((p, i) => fs.writeFileSync(path.join(out, `apply-${String(i).padStart(2, "0")}.sql`), p));
console.log(`ngân hàng sửa được ${bankOut.length}/${ids.length} · đề sửa ${examOut.length} · không tự sửa: ${khong.join(", ") || "không"}\n→ ${out}`);
