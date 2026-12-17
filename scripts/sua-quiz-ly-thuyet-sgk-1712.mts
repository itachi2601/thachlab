// Đưa các câu "Kiểm tra nhanh" đã sửa theo SGK 17/12/2026 (commit "Đề Kiểm tra nhanh, bản chiếu, ruột tập khớp lý thuyết
// sửa theo SGK 17/12", scripts/data/theory-quiz/{17,24,25,46,48,56}.json) lên DB: question_bank + exams.questions.
//
//   npx tsx scripts/sua-quiz-ly-thuyet-sgk-1712.mts --offline   # không cần DB: in cặp cũ/mới (định dạng DB) theo từng trường
//   npx tsx scripts/sua-quiz-ly-thuyet-sgk-1712.mts             # DRY-RUN: tìm câu cũ trên DB, in bảng trạng thái, không ghi
//   npx tsx scripts/sua-quiz-ly-thuyet-sgk-1712.mts --apply     # sao lưu → ghi → đọc lại đếm
//   [--commit <sha>]  mặc định: commit mới nhất có tiêu đề trên.
//
// Cách ghi (AGENTS.md "Sửa hàng loạt câu trong đề/ngân hàng"):
//   * đổi nội dung tính hash (question/options/statements/answer…): RPC bank_apply_question_fix(p_old, p_new) — sửa dòng
//     ngân hàng + content_hash + mọi đề có câu cùng hash.
//   * chỉ đổi explanation/distractorNotes (ngoài hash): RPC bank_apply_explanation_fix(bank_id, {…}) — ngân hàng + mọi bản
//     sao trong đề, không kích trigger.
//   * câu không có trong ngân hàng: thay thẳng trong đề Kiểm tra nhanh của bài.
//   Cuối lượt: lưu trữ dòng question_bank mà trigger sync_exam_to_bank chép lại (source_exam_id thuộc đề vừa đụng,
//   created_at ≥ giờ bắt đầu). Mẫu: scripts/thay-anh-hong-tu-word.mts.
// Ca không khớp (đề/ngân hàng khác cả bản cũ lẫn bản mới, lệch vị trí, nhiều dòng ngân hàng, ngân hàng có lời giải riêng,
// bản mới xoá khoá) → bỏ qua và liệt kê, không đoán.
// Sao lưu: scripts/logs/sua-quiz-ly-thuyet-sgk-1712-<giờ>.json (exams.questions + dòng question_bank liên quan).
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

type Q = Record<string, unknown>;
const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(scriptDir, "..");
const argv = process.argv.slice(2);
const OFFLINE = argv.includes("--offline");
const APPLY = argv.includes("--apply");
const ci = argv.indexOf("--commit");
const git = (...a: string[]) => execFileSync("git", ["-C", root, ...a], { encoding: "utf8", maxBuffer: 64 << 20 });
const COMMIT = ci >= 0 ? argv[ci + 1] : git("log", "-1", "--format=%H", "--fixed-strings", "--grep=Đề Kiểm tra nhanh, bản chiếu, ruột tập khớp lý thuyết").trim();
if (!COMMIT) throw new Error("không tìm thấy commit — truyền --commit <sha>");
const QDIR = "scripts/data/theory-quiz";
const files = git("diff", "--name-only", `${COMMIT}~1`, COMMIT, "--", QDIR).split("\n").filter((f) => /\/\d+\.json$/.test(f));
console.log(`commit ${COMMIT.slice(0, 10)} · ${files.length} file: ${files.map((f) => path.basename(f)).join(", ")}`);

// ---------- định dạng + so sánh (khớp public.question_content_hash, migration 20261203100000) ----------
const HASH_EXCLUDE = ["topic", "form", "explanation", "bank_id", "difficulty", "difficultySource", "distractorNotes", "lint_ignored", "nhom", "noiCauTruoc"];
const EXPL = ["explanation", "distractorNotes"];
const toDb = (q: Q): Q => { const { kind: _k, ...rest } = q; return rest; }; // như stripKind ở publish-theory-quiz.mts
const canon = (v: unknown): string =>
  Array.isArray(v) ? `[${v.map(canon).join(",")}]`
  : v && typeof v === "object" ? `{${Object.keys(v as Q).sort().map((k) => JSON.stringify(k) + ":" + canon((v as Q)[k])).join(",")}}`
  : JSON.stringify(v ?? null);
const omit = (q: Q, keys: string[]) => Object.fromEntries(Object.entries(q).filter(([k]) => !keys.includes(k)));
const hashKey = (q: Q) => canon(omit(q, HASH_EXCLUDE)).replace(/\/[0-9]{10,}-/g, "/");
const same = (a: Q, b: Q, k: string) => canon(a[k]) === canon(b[k]);

interface Change {
  lesson: number; title: string; itemId: number; idx: number;
  old: Q; nw: Q; content: boolean; explKeys: string[]; otherKeys: string[]; removedKeys: string[];
  // điền khi đọc DB
  examId?: number; examSt?: string; bankSt?: string; bankRow?: { id: number; question: Q; content_hash: string; archived: boolean; source_exam_id: number | null };
  otherExams?: number[]; action?: string; result?: string;
}
const changes: Change[] = [];
const fileErr: string[] = [];
for (const f of files) {
  const a = JSON.parse(git("show", `${COMMIT}~1:${f}`)), b = JSON.parse(git("show", `${COMMIT}:${f}`));
  if (a.lesson_id !== b.lesson_id || a.item_id !== b.item_id || a.questions.length !== b.questions.length) {
    fileErr.push(`${path.basename(f)}: lesson/item/số câu đổi (${a.questions.length}→${b.questions.length}) — không ghép theo vị trí được, bỏ cả file`);
    continue;
  }
  a.questions.forEach((qa: Q, i: number) => {
    const old = toDb(qa), nw = toDb(b.questions[i]);
    if (canon(old) === canon(nw)) return;
    const keys = [...new Set([...Object.keys(old), ...Object.keys(nw)])].filter((k) => !same(old, nw, k));
    changes.push({
      lesson: b.lesson_id, title: b.lesson_title, itemId: b.item_id, idx: i, old, nw,
      content: hashKey(old) !== hashKey(nw),
      explKeys: keys.filter((k) => EXPL.includes(k)),
      otherKeys: keys.filter((k) => HASH_EXCLUDE.includes(k) && !EXPL.includes(k)),
      removedKeys: Object.keys(old).filter((k) => !(k in nw)),
    });
  });
}
fileErr.forEach((e) => console.log("✗ " + e));
const byLesson = new Map<number, Change[]>();
for (const c of changes) byLesson.set(c.lesson, [...(byLesson.get(c.lesson) ?? []), c]);
console.log(`${changes.length} câu khác nhau: ` + [...byLesson].map(([l, cs]) => `${l}.json ${cs.length} (nội dung ${cs.filter((c) => c.content).length}, chỉ lời giải ${cs.filter((c) => !c.content).length})`).join(" · "));
const tag = (c: Change) => `${c.lesson}#${c.idx + 1}`;
const kindOf = (c: Change) => (c.content ? "noi_dung" : "loi_giai") + (c.otherKeys.length ? `+${c.otherKeys.join("+")}` : "") + (c.removedKeys.length ? ` XOÁ:${c.removedKeys.join(",")}` : "");

// ---------- --offline: in cặp cũ/mới đã chuyển ----------
if (OFFLINE) {
  const show = (v: unknown) => (typeof v === "string" ? v : JSON.stringify(v));
  for (const c of changes) {
    console.log(`\n=== ${tag(c)} [${kindOf(c)}] ${String(c.nw.question).slice(0, 70)}`);
    for (const k of [...new Set([...Object.keys(c.old), ...Object.keys(c.nw)])]) {
      if (same(c.old, c.nw, k)) continue;
      const o = c.old[k], n = c.nw[k];
      if (Array.isArray(o) && Array.isArray(n) && o.length === n.length) {
        o.forEach((x, j) => { if (canon(x) !== canon(n[j])) console.log(`  ${k}[${j}]\n   - ${show(x)}\n   + ${show(n[j])}`); });
      } else if (o && n && typeof o === "object" && typeof n === "object" && !Array.isArray(o)) {
        for (const kk of [...new Set([...Object.keys(o as Q), ...Object.keys(n as Q)])]) {
          if (canon((o as Q)[kk]) !== canon((n as Q)[kk])) console.log(`  ${k}.${kk}\n   - ${show((o as Q)[kk])}\n   + ${show((n as Q)[kk])}`);
        }
      } else console.log(`  ${k}\n   - ${show(o)}\n   + ${show(n)}`);
    }
  }
  console.log(`\nOFFLINE: ${changes.length} câu, không đọc/ghi DB.`);
  process.exit(0);
}

// ---------- đọc DB ----------
const { createClient } = await import("@supabase/supabase-js");
const { readEnvLocal } = await import("../.claude/skills/soan-quiz-ly-thuyet/scripts/fetch-lessons.mts");
const url = readEnvLocal("NEXT_PUBLIC_SUPABASE_URL"), key = readEnvLocal("SUPABASE_SERVICE_ROLE_KEY");
if (!url || !key) throw new Error("thiếu NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY trong .env.local");
const sb = createClient(url, key, { auth: { persistSession: false } });
const must = <T,>(r: { data: T | null; error: { message: string } | null }, what: string): T => { if (r.error) throw new Error(`${what}: ${r.error.message}`); return r.data as T; };

type BankRow = NonNullable<Change["bankRow"]>;
async function bankByText(text: unknown): Promise<BankRow[]> {
  return must(await sb.from("question_bank").select("id, question, content_hash, archived, source_exam_id").eq("question->>question", String(text)), "đọc question_bank") as BankRow[];
}
async function examsContaining(text: unknown): Promise<number[]> {
  const rows = must(await sb.from("exams").select("id").filter("questions", "cs", JSON.stringify([{ question: String(text) }])), "tìm đề chứa câu") as { id: number }[];
  return rows.map((r) => r.id);
}
// db khớp bản ref (cũ/mới) ở mọi trường có đổi
const matches = (db: Q, ref: Q, c: Change) => hashKey(db) === hashKey(ref) && [...c.explKeys, ...c.otherKeys].every((k) => same(db, ref, k));

const examQs = new Map<number, Q[]>();
const examOf = new Map<number, number>(); // lesson → exam id
for (const lesson of byLesson.keys()) {
  const items = must(await sb.from("lesson_items").select("id, exam_ids").eq("lesson_id", lesson).eq("kind", "ly_thuyet"), "đọc lesson_items") as { id: number; exam_ids: number[] | null }[];
  const cs = byLesson.get(lesson)!;
  if (items.length !== 1 || items[0].id !== cs[0].itemId || !(items[0].exam_ids ?? []).length) {
    cs.forEach((c) => (c.examSt = `muc_ly_thuyet_lech (${items.map((i) => `${i.id}:[${i.exam_ids ?? ""}]`).join(" ")})`));
    continue;
  }
  const eid = items[0].exam_ids!.slice(-1)[0];
  examOf.set(lesson, eid);
  const ex = must(await sb.from("exams").select("questions").eq("id", eid).single(), `đọc đề ${eid}`) as { questions: Q[] };
  examQs.set(eid, ex.questions ?? []);
}

for (const c of changes) {
  const eid = examOf.get(c.lesson);
  if (eid != null) {
    c.examId = eid;
    const qs = examQs.get(eid)!, db = qs[c.idx];
    if (db && matches(db, c.nw, c)) c.examSt = "da_sua";
    else if (db && matches(db, c.old, c)) c.examSt = "khop";
    else {
      const j = qs.findIndex((q) => matches(q, c.old, c) || matches(q, c.nw, c));
      c.examSt = j >= 0 ? `lech_vi_tri (câu ${j + 1})` : "khac_db";
    }
  }
  // ngân hàng: dòng trùng hash bản cũ / bản mới (lọc theo đề bài cũ + mới rồi so trong JS)
  const rows = [...(await bankByText(c.old.question)), ...(c.nw.question !== c.old.question ? await bankByText(c.nw.question) : [])];
  const oldRows = rows.filter((r) => hashKey(r.question) === hashKey(c.old));
  const newRows = c.content ? rows.filter((r) => hashKey(r.question) === hashKey(c.nw)) : [];
  if (oldRows.length > 1) c.bankSt = `nhieu_dong (${oldRows.map((r) => r.id).join(",")})`;
  else if (oldRows.length === 1) {
    c.bankRow = oldRows[0];
    const q = c.bankRow.question;
    if (!c.content && c.explKeys.every((k) => same(q, c.nw, k))) c.bankSt = `da_sua #${c.bankRow.id}`;
    else if (!c.explKeys.every((k) => same(q, c.old, k))) c.bankSt = `loi_giai_rieng #${c.bankRow.id}`; // ngân hàng có lời giải khác bản cũ → không đè
    else c.bankSt = `bank #${c.bankRow.id}${c.bankRow.archived ? " (archived)" : ""}`;
    if (newRows.length) c.bankSt = `trung_ban_moi #${c.bankRow.id}→${newRows.map((r) => r.id).join(",")}`;
  } else c.bankSt = newRows.length ? `da_sua #${newRows.map((r) => r.id).join(",")}` : "not_in_bank";
  c.otherExams = (await examsContaining(c.old.question)).filter((id) => id !== eid);

  // quyết định
  const skip = (why: string) => (c.action = "BO_QUA: " + why);
  if (c.removedKeys.length && !c.removedKeys.every((k) => k === "distractorNotes")) skip(`bản mới xoá khoá ${c.removedKeys.join(",")}`);
  else if (c.otherKeys.length) skip(`đổi trường ngoài hash ${c.otherKeys.join(",")} — chưa hỗ trợ`);
  else if (!c.examSt || !["khop", "da_sua"].includes(c.examSt)) skip(`đề: ${c.examSt}`);
  else if (/^(nhieu_dong|loi_giai_rieng|trung_ban_moi)/.test(c.bankSt ?? "")) skip(`ngân hàng: ${c.bankSt}`);
  else if (c.examSt === "da_sua" && !c.bankRow) c.action = "DA_XONG";
  else if (c.bankRow) c.action = c.content ? "rpc_question_fix" : "rpc_explanation_fix";
  else c.action = "thay_thang_de";
}

const pad = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1) + "…" : s.padEnd(n));
console.log("\n" + ["câu", "đề", "loại", "trạng thái đề", "ngân hàng", "đề khác cùng câu", "việc"].join(" | "));
for (const c of changes) {
  console.log([pad(tag(c), 6), pad(String(c.examId ?? "-"), 5), pad(kindOf(c), 10), pad(c.examSt ?? "-", 22), pad(c.bankSt ?? "-", 24), pad((c.otherExams ?? []).join(",") || "-", 16), c.action].join(" | "));
}
const todo = changes.filter((c) => ["rpc_question_fix", "rpc_explanation_fix", "thay_thang_de"].includes(c.action!));
const skipped = changes.filter((c) => c.action!.startsWith("BO_QUA"));
console.log(`\nSẽ ghi ${todo.length} · đã xong ${changes.filter((c) => c.action === "DA_XONG").length} · bỏ qua ${skipped.length}`);
skipped.forEach((c) => console.log(`  - ${tag(c)} ${c.action}`));
if (!APPLY) { console.log("\nDRY-RUN: chưa ghi gì. Thêm --apply để ghi."); process.exit(0); }
if (!todo.length) { console.log("Không có gì để ghi."); process.exit(0); }

// ---------- sao lưu ----------
const touchedExams = new Set<number>(todo.flatMap((c) => [c.examId!, ...(c.otherExams ?? [])]));
const logDir = path.join(scriptDir, "logs"); fs.mkdirSync(logDir, { recursive: true });
const bkFile = path.join(logDir, `sua-quiz-ly-thuyet-sgk-1712-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
const examsBefore = must(await sb.from("exams").select("id, questions").in("id", [...touchedExams]), "sao lưu đề") as { id: number; questions: Q[] }[];
const bankIds = todo.flatMap((c) => (c.bankRow ? [c.bankRow.id] : []));
const bankBefore = bankIds.length ? (must(await sb.from("question_bank").select("*").in("id", bankIds), "sao lưu ngân hàng") as Q[]) : [];
const backup = { commit: COMMIT, at: new Date().toISOString(), exams: examsBefore, question_bank: bankBefore, plan: todo.map((c) => ({ cau: tag(c), exam: c.examId, bank: c.bankRow?.id, action: c.action, old: c.old, new: c.nw })), log: [] as unknown[] };
const save = () => fs.writeFileSync(bkFile, JSON.stringify(backup, null, 1));
save();
console.log(`Sao lưu ${examsBefore.length} đề + ${bankBefore.length} dòng ngân hàng: ${path.relative(root, bkFile)}`);
const runStart = new Date(Date.now() - 5000).toISOString();

// ---------- ghi ----------
for (const c of todo.filter((c) => c.action!.startsWith("rpc_"))) {
  if (c.action === "rpc_question_fix") {
    // p_old = câu đang nằm trong ngân hàng (hash khớp bản cũ); p_new = bản mới (ghi đè các khoá có trong p_new)
    const r = await sb.rpc("bank_apply_question_fix", { p_old: c.bankRow!.question, p_new: c.nw });
    c.result = r.error ? "lỗi " + r.error.message : JSON.stringify(r.data);
    if (!r.error && (r.data as { status: string }).status === "not_in_bank" && c.examSt === "khop") c.action = "thay_thang_de";
  } else {
    const patch: Q = {};
    for (const k of c.explKeys) patch[k] = k in c.nw ? c.nw[k] : null; // distractorNotes null = xoá khoá
    const r = await sb.rpc("bank_apply_explanation_fix", { p_bank_id: c.bankRow!.id, p_new: patch });
    c.result = r.error ? "lỗi " + r.error.message : JSON.stringify(r.data);
  }
  backup.log.push({ cau: tag(c), action: c.action, result: c.result }); save();
  console.log(`${tag(c)} ${c.action}: ${c.result}`);
}
// thay thẳng trong đề (câu không có trong ngân hàng): đọc lại đề ngay trước khi ghi, chỉ thay khi vị trí vẫn khớp bản cũ
for (const eid of new Set(todo.filter((c) => c.action === "thay_thang_de").map((c) => c.examId!))) {
  const qs = (must(await sb.from("exams").select("questions").eq("id", eid).single(), `đọc đề ${eid}`) as { questions: Q[] }).questions;
  let n = 0;
  for (const c of todo.filter((c) => c.action === "thay_thang_de" && c.examId === eid)) {
    if (!qs[c.idx] || !matches(qs[c.idx], c.old, c)) { c.result = "BO_QUA: đề đã đổi trong lúc chạy"; continue; }
    const merged: Q = { ...qs[c.idx], ...c.nw };
    if (!("distractorNotes" in c.nw)) delete merged.distractorNotes;
    qs[c.idx] = merged; n++; c.result = "thay thẳng";
  }
  if (n) {
    const r = await sb.from("exams").update({ questions: qs }).eq("id", eid);
    console.log(`đề ${eid}: thay thẳng ${n} câu —`, r.error?.message ?? "ok");
    backup.log.push({ exam: eid, direct: n, error: r.error?.message ?? null }); save();
  }
}
// trigger sync_exam_to_bank chép lại câu đã dọn khỏi ngân hàng → lưu trữ
const reborn = must(await sb.from("question_bank").update({ archived: true, note: `${runStart.slice(0, 10)} sua-quiz-ly-thuyet-sgk-1712: trigger sync sinh lại → lưu trữ` })
  .in("source_exam_id", [...touchedExams]).gte("created_at", runStart).select("id, question"), "lưu trữ câu trigger sinh lại") as { id: number; question: Q }[];
console.log(`lưu trữ ${reborn.length} câu trigger sinh lại: ${reborn.map((r) => r.id).join(", ") || "-"}`);
backup.log.push({ reborn_archived: reborn.map((r) => r.id) }); save();

// ---------- đọc lại, đếm ----------
const after = new Map((must(await sb.from("exams").select("id, questions").in("id", [...touchedExams]), "đọc lại đề") as { id: number; questions: Q[] }[]).map((e) => [e.id, e.questions]));
const bankAfter = new Map(bankIds.length ? (must(await sb.from("question_bank").select("id, question").in("id", bankIds), "đọc lại ngân hàng") as { id: number; question: Q }[]).map((r) => [r.id, r.question]) : []);
let okExam = 0, okBank = 0, needBank = 0;
const bad: string[] = [];
for (const c of todo) {
  const q = after.get(c.examId!)?.[c.idx];
  if (q && matches(q, c.nw, c)) okExam++; else bad.push(`${tag(c)} đề ${c.examId} chưa đổi (${c.result ?? c.action})`);
  if (c.bankRow) { needBank++; const b = bankAfter.get(c.bankRow.id); if (b && matches(b, c.nw, c)) okBank++; else bad.push(`${tag(c)} ngân hàng #${c.bankRow.id} chưa đổi`); }
}
for (const e of examsBefore) {
  const a = after.get(e.id) ?? [];
  const diff = a.filter((q, i) => canon(q) !== canon(e.questions[i])).length;
  const plan = todo.filter((c) => c.examId === e.id).length;
  console.log(`đề ${e.id}: ${a.length}/${e.questions.length} câu, ${diff} câu khác bản sao lưu${plan ? ` (kế hoạch ${plan})` : " (đề khác dùng chung câu)"}${a.length !== e.questions.length || (plan && diff !== plan) ? " ← LỆCH" : ""}`);
}
console.log(`\nKết quả: đề ${okExam}/${todo.length} câu, ngân hàng ${okBank}/${needBank} dòng đã mang bản mới.`);
bad.forEach((b) => console.log("  ✗ " + b));
skipped.forEach((c) => console.log(`  bỏ qua ${tag(c)}: ${c.action}`));
console.log(`Sao lưu: ${path.relative(root, bkFile)}`);
