// Gỡ ảnh minh hoạ (thầy duyệt bỏ) khỏi câu ngân hàng + đề: xoá thẻ <img> có src trong danh sách (và khung <p>/<figure>/<div> chỉ chứa ảnh đó).
//   npx tsx scripts/go-anh-minh-hoa.mts            # DRY-RUN: in đoạn trước/sau
//   npx tsx scripts/go-anh-minh-hoa.mts --apply    # RPC bank_apply_question_fix → đề còn sót thay thẳng → lưu trữ câu trigger sinh lại
//   npx tsx scripts/go-anh-minh-hoa.mts --rollback <file sao lưu>
// 3/12/2026: bỏ #21 đồng hồ (AI), #22 quang phổ khối (AI), #29 bộ TN (AI, chữ sai), #33 logo FM90 — scripts/data/ve-lai-anh-xau/de-xuat-bo-giu.webp
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const env = (k: string) => process.env[k] ?? fs.readFileSync(path.resolve(scriptDir, "..", ".env.local"), "utf8").split("\n").find((l) => l.startsWith(k + "="))?.slice(k.length + 1).trim();
const url = env("NEXT_PUBLIC_SUPABASE_URL")!;
const sb = createClient(url, env("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const APPLY = process.argv.includes("--apply");
const rbI = process.argv.indexOf("--rollback");
if (rbI >= 0) {
  const bk = JSON.parse(fs.readFileSync(process.argv[rbI + 1], "utf8")) as { pairs: { old: unknown; new: unknown }[]; direct: { id: number; questions: unknown }[] };
  for (const p of bk.pairs) { const { data, error } = await sb.rpc("bank_apply_question_fix", { p_old: p.new, p_new: p.old }); console.log(error?.message ?? JSON.stringify(data)); }
  for (const r of bk.direct) { const { error } = await sb.from("exams").update({ questions: r.questions }).eq("id", r.id); console.log("đề", r.id, error?.message ?? "ok"); }
  process.exit(0);
}

const P = `${url}/storage/v1/object/public/lesson-media/`;
const SRCS = ["114/1791097459947-hinh-4.webp", "132/1791046909091-hinh-9.webp", "132/1791046909434-hinh-10.webp", "132/1791046167080-hinh-1.jpg"].map((s) => P + s);
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
function strip(h: string): string {
  for (const s of SRCS) {
    const img = `<img\\b[^>]*src="${esc(s)}"[^>]*>`;
    h = h.replace(new RegExp(`<(p|figure|div)\\b[^>]*>\\s*${img}\\s*</\\1>`, "g"), "").replace(new RegExp(`(<br\\s*/?>\\s*)?${img}`, "g"), "");
  }
  return h.replace(/\s+$/, "");
}
const fixQ = (q: unknown) => JSON.parse(JSON.stringify(q), (_k, v) => (typeof v === "string" && SRCS.some((s) => v.includes(s)) ? strip(v) : v));
const has = (q: unknown) => SRCS.some((s) => JSON.stringify(q).includes(s));

const rep = JSON.parse(fs.readFileSync(path.join(scriptDir, "data", "kiem-ke-anh-ngan-hang", "anh-nen-xam.json"), "utf8")) as { hits: { src: string; uses: { nguon: string; id: number }[] }[] };
const uses = SRCS.flatMap((s) => rep.hits.find((h) => h.src === s)?.uses ?? []);
const bankIds = [...new Set(uses.filter((u) => u.nguon === "bank").map((u) => u.id))];
const examIds = [...new Set(uses.filter((u) => u.nguon === "de").map((u) => u.id))];
// bắt thêm câu ngân hàng dùng ảnh mà bản kiểm kê chưa có
for (const s of SRCS) { const { data } = await sb.from("question_bank").select("id").eq("archived", false).ilike("question->>question", `%${s}%`); for (const r of data ?? []) if (!bankIds.includes(r.id)) bankIds.push(r.id); }
console.log("ngân hàng:", bankIds.join(", "), "| đề:", examIds.join(", "));
{ const { data } = await sb.from("question_bank").select("id, question").in("id", bankIds);
  for (const r of data ?? []) { const q = r.question as { question: string }; console.log(`\nNH ${r.id}\n TRƯỚC: …${q.question.slice(-260)}\n SAU:   …${fixQ(q).question.slice(-200)}`); } }
for (const id of examIds) { const { data } = await sb.from("exams").select("questions").eq("id", id).single();
  ((data?.questions ?? []) as { question: string }[]).forEach((q, i) => { if (has(q)) console.log(`\nđề ${id} c${i + 1}\n SAU: …${fixQ(q).question.slice(-200)}`); }); }
if (!APPLY) { console.log("\nDRY-RUN"); process.exit(0); }

const logDir = path.join(scriptDir, "logs"); fs.mkdirSync(logDir, { recursive: true });
const bkFile = path.join(logDir, `go-anh-minh-hoa-${new Date().toISOString().replace(/[:.]/g, "-")}.backup.json`);
const backup = { pairs: [] as { old: unknown; new: unknown }[], direct: [] as { id: number; questions: unknown }[], examsBefore: [] as unknown[] };
const save = () => fs.writeFileSync(bkFile, JSON.stringify(backup));
for (const id of examIds) { const { data } = await sb.from("exams").select("id, questions").eq("id", id).single(); if (data) backup.examsBefore.push(data); }
save();
const runStart = new Date().toISOString();
const stat: Record<string, number> = {};
async function fix(old: unknown, tag: string) {
  if (!has(old)) return;
  const nw = fixQ(old);
  const { data, error } = await sb.rpc("bank_apply_question_fix", { p_old: old, p_new: nw });
  const st = error ? "loi" : (data as { status: string }).status;
  if (error) console.error("RPC", error.message);
  if (st === "fixed") { backup.pairs.push({ old, new: nw }); save(); }
  stat[`${tag}:${st}`] = (stat[`${tag}:${st}`] ?? 0) + 1;
}
{ const { data } = await sb.from("question_bank").select("id, question").in("id", bankIds); for (const r of data ?? []) await fix(r.question, "bank"); }
for (const id of examIds) { const { data } = await sb.from("exams").select("questions").eq("id", id).single(); for (const q of (data?.questions ?? []) as unknown[]) await fix(q, "de"); }
for (const id of examIds) {
  const { data } = await sb.from("exams").select("questions").eq("id", id).single();
  if (!has(data?.questions)) continue;
  backup.direct.push({ id, questions: data!.questions }); save();
  const u = await sb.from("exams").update({ questions: fixQ(data!.questions) }).eq("id", id);
  stat[`de:thay-thang${u.error ? "-loi" : ""}`] = (stat[`de:thay-thang${u.error ? "-loi" : ""}`] ?? 0) + 1;
}
const { data: reborn } = examIds.length ? await sb.from("question_bank").update({ archived: true, note: `${runStart.slice(0, 10)} go-anh-minh-hoa: trigger sync sinh lại câu đã dọn → lưu trữ` })
  .in("source_exam_id", examIds).gte("created_at", runStart).select("id") : { data: [] };
let left = 0;
{ const { data } = await sb.from("question_bank").select("id, archived, question").in("id", bankIds); for (const r of data ?? []) if (!r.archived && has(r.question)) left++; }
for (const id of examIds) { const { data } = await sb.from("exams").select("questions").eq("id", id).single(); if (has(data?.questions)) left++; }
console.log(stat, `\nlưu trữ ${reborn?.length ?? 0} câu trigger sinh lại: ${(reborn ?? []).map((r) => r.id).join(", ")}\ncòn ảnh: ${left}\nSao lưu: ${bkFile}`);
