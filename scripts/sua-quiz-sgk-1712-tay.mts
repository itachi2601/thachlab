// Sửa tay 6 câu "Kiểm tra nhanh" mà scripts/sua-quiz-ly-thuyet-sgk-1712.mts bỏ qua (DB đã có lời giải viết lại riêng):
// chỉ thay đúng chuỗi sai trên bản DB hiện tại, giữ nguyên lời giải đã viết lại.
//   npx tsx scripts/sua-quiz-sgk-1712-tay.mts           # DRY-RUN: kiểm mỗi chuỗi cũ xuất hiện đúng 1 lần, in kế hoạch
//   npx tsx scripts/sua-quiz-sgk-1712-tay.mts --apply   # sao lưu → RPC → lưu trữ câu trigger sinh lại → đọc lại
// 17#4 (đề 1193): nhiệt độ nhiệt hạch 10^8–10^9 K → cỡ 10^7–10^8 K (SGK VL12 KNTT) — đổi phương án D → bank_apply_question_fix.
// 24#12 (đề 1200): E_t → W_t ở đề bài → bank_apply_question_fix. 24#7, 24#8, 24#13: E_d/E_t → W_đ/W_t trong distractorNotes →
// bank_apply_explanation_fix. 24#4: bản DB đã dùng W_đ/W_t, không cần sửa.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createClient } from "@supabase/supabase-js";
import { readEnvLocal } from "../.claude/skills/soan-quiz-ly-thuyet/scripts/fetch-lessons.mts";

type Q = Record<string, unknown>;
const APPLY = process.argv.includes("--apply");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sb = createClient(readEnvLocal("NEXT_PUBLIC_SUPABASE_URL")!, readEnvLocal("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });

// [nhãn, đề, vị trí (0-based), bank id, loại, [trường, chuỗi cũ, chuỗi mới][]]  — trường "distractorNotes.X" = khoá con
type Fix = [string, number, number, number, "question" | "explanation", [string, string, string][]];
const FIXES: Fix[] = [
  ["17#4", 1193, 3, 1550734, "question", [
    ["options.3", "nhiệt độ $10^8$–$10^9$ K, mật độ đủ lớn, đủ lâu", "nhiệt độ $10^7$–$10^8$ K, mật độ đủ lớn, đủ lâu"],
    ["explanation", "Vì vậy cần đồng thời: nhiệt độ $10^8$–$10^9$ K,", "Vì vậy cần đồng thời: nhiệt độ cỡ $10^7$–$10^8$ K,"],
  ]],
  ["24#7", 1200, 6, 1550874, "explanation", [["distractorNotes.D", "hai lần liên tiếp $E_d=E_t$", "hai lần liên tiếp $W_đ=W_t$"]]],
  ["24#8", 1200, 7, 1550875, "explanation", [["distractorNotes.A", "thì $E_d=3E_t$.", "thì $W_đ=3W_t$."]]],
  ["24#12", 1200, 11, 1550879, "question", [
    ["question", "Đồ thị thế năng $E_t$", "Đồ thị thế năng $W_t$"],
    ["explanation", "cân bằng: $E_t=\\dfrac12kx^2$", "cân bằng: $W_t=\\dfrac12kx^2$"],
    ["distractorNotes.A", "trong khi $E_t=\\frac{1}{2}kx^2$", "trong khi $W_t=\\frac{1}{2}kx^2$"],
  ]],
  ["24#13", 1200, 12, 1550880, "explanation", [["distractorNotes.B", "quên $E_t$ tỉ lệ $x^2$", "quên $W_t$ tỉ lệ $x^2$"]]],
];

const must = <T,>(r: { data: T | null; error: { message: string } | null }, w: string): T => { if (r.error) throw new Error(`${w}: ${r.error.message}`); return r.data as T; };
const get = (q: Q, f: string): unknown => f.split(".").reduce<unknown>((o, k) => (o as Q)?.[k], q);
const edit = (q: Q, f: string, from: string, to: string): Q => {
  const c = structuredClone(q); const ks = f.split("."); const last = ks.pop()!;
  const parent = ks.reduce<Q>((o, k) => o[k] as Q, c);
  parent[last] = String(parent[last]).replace(from, to); return c;
};
const canon = (v: unknown): string =>
  Array.isArray(v) ? `[${v.map(canon).join(",")}]`
  : v && typeof v === "object" ? `{${Object.keys(v as Q).sort().map((k) => JSON.stringify(k) + ":" + canon((v as Q)[k])).join(",")}}`
  : JSON.stringify(v ?? null);
const count = (s: unknown, sub: string) => String(s ?? "").split(sub).length - 1;

const exams = new Map<number, Q[]>();
for (const eid of new Set(FIXES.map((f) => f[1]))) exams.set(eid, (must(await sb.from("exams").select("questions").eq("id", eid).single(), `đọc đề ${eid}`) as { questions: Q[] }).questions);
const bank = new Map((must(await sb.from("question_bank").select("*").in("id", FIXES.map((f) => f[3])), "đọc ngân hàng") as Q[]).map((r) => [r.id as number, r]));

const plan: { tag: string; eid: number; idx: number; bid: number; kind: string; old: Q; nw: Q }[] = [];
let bad = 0;
for (const [tag, eid, idx, bid, kind, reps] of FIXES) {
  const bq = bank.get(bid)?.question as Q | undefined, eq = exams.get(eid)?.[idx];
  if (!bq || !eq || canon(bq) !== canon(eq)) { console.log(`✗ ${tag}: ngân hàng #${bid} khác câu ${idx + 1} đề ${eid} — bỏ`); bad++; continue; }
  let nw = bq, ok = true;
  for (const [f, from, to] of reps) {
    const n = count(get(nw, f), from);
    if (n !== 1) { console.log(`✗ ${tag} ${f}: chuỗi cũ xuất hiện ${n} lần — bỏ`); ok = false; break; }
    nw = edit(nw, f, from, to);
    console.log(`${tag} ${f}: «${from}» → «${to}»`);
  }
  if (!ok) { bad++; continue; }
  plan.push({ tag, eid, idx, bid, kind, old: bq, nw });
}
console.log(`\nSẽ ghi ${plan.length}/${FIXES.length} câu${bad ? ` · ${bad} câu lỗi` : ""}`);
if (!APPLY) { console.log("DRY-RUN: chưa ghi gì. Thêm --apply để ghi."); process.exit(0); }
if (bad) { console.log("Có câu lỗi → không ghi."); process.exit(1); }

const otherExams = new Set<number>(exams.keys());
for (const p of plan) for (const r of must(await sb.from("exams").select("id").filter("questions", "cs", JSON.stringify([{ question: String(p.old.question) }])), "tìm đề chứa câu") as { id: number }[]) otherExams.add(r.id);
const examsBefore = must(await sb.from("exams").select("id, questions").in("id", [...otherExams]), "sao lưu đề") as { id: number; questions: Q[] }[];
const bkFile = path.join(root, "scripts/logs", `sua-quiz-sgk-1712-tay-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
fs.mkdirSync(path.dirname(bkFile), { recursive: true });
fs.writeFileSync(bkFile, JSON.stringify({ at: new Date().toISOString(), exams: examsBefore, question_bank: [...bank.values()], plan }, null, 1));
console.log(`Sao lưu ${examsBefore.length} đề (${[...otherExams].join(", ")}) + ${bank.size} dòng ngân hàng: ${path.relative(root, bkFile)}`);
const runStart = new Date(Date.now() - 5000).toISOString();

for (const p of plan) {
  const r = p.kind === "question"
    ? await sb.rpc("bank_apply_question_fix", { p_old: p.old, p_new: p.nw })
    : await sb.rpc("bank_apply_explanation_fix", { p_bank_id: p.bid, p_new: { distractorNotes: p.nw.distractorNotes, explanation: p.nw.explanation } });
  console.log(`${p.tag} ${p.kind === "question" ? "bank_apply_question_fix" : "bank_apply_explanation_fix"}:`, r.error ? "lỗi " + r.error.message : JSON.stringify(r.data));
}
const reborn = must(await sb.from("question_bank").update({ archived: true, note: `${runStart.slice(0, 10)} sua-quiz-sgk-1712-tay: trigger sync sinh lại → lưu trữ` })
  .in("source_exam_id", [...otherExams]).gte("created_at", runStart).select("id"), "lưu trữ câu trigger sinh lại") as { id: number }[];
console.log(`lưu trữ ${reborn.length} câu trigger sinh lại: ${reborn.map((r) => r.id).join(", ") || "-"}`);

const after = new Map((must(await sb.from("exams").select("id, questions").in("id", [...otherExams]), "đọc lại đề") as { id: number; questions: Q[] }[]).map((e) => [e.id, e.questions]));
const bankAfter = new Map((must(await sb.from("question_bank").select("id, question").in("id", plan.map((p) => p.bid)), "đọc lại ngân hàng") as { id: number; question: Q }[]).map((r) => [r.id, r.question]));
let ok = 0;
for (const p of plan) {
  const e = canon(after.get(p.eid)?.[p.idx]) === canon(p.nw), b = canon(bankAfter.get(p.bid)) === canon(p.nw);
  if (e && b) ok++; else console.log(`  ✗ ${p.tag}: đề ${e ? "ok" : "CHƯA ĐỔI"}, ngân hàng ${b ? "ok" : "CHƯA ĐỔI"}`);
}
for (const e of examsBefore) {
  const a = after.get(e.id) ?? [];
  const diff = a.filter((q, i) => canon(q) !== canon(e.questions[i])).length;
  console.log(`đề ${e.id}: ${a.length}/${e.questions.length} câu, ${diff} câu đổi`);
}
console.log(`\nKết quả: ${ok}/${plan.length} câu mang bản mới ở cả đề lẫn ngân hàng.`);
