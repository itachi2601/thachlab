// Thay ảnh hình vẽ bị TRẮNG trong ngân hàng + đề bằng hình khôi phục từ file Word gốc (scripts/data/thay-anh-hong-tu-word/map.json).
//   npx tsx scripts/thay-anh-hong-tu-word.mts            # DRY-RUN: in câu sẽ đổi, không tải lên, không ghi DB
//   npx tsx scripts/thay-anh-hong-tu-word.mts --apply    # tải ảnh lên lesson-media/<thư mục cũ>/goc-<tên>.webp + ghi DB
//   npx tsx scripts/thay-anh-hong-tu-word.mts --rollback <file sao lưu>
// Ghi qua RPC bank_apply_question_fix (sửa câu ngân hàng + content_hash + mọi đề dùng câu đó). Câu trong đề không khớp hash
// ngân hàng thì thay thẳng trong đề; câu do trigger sync_exam_to_bank sinh lại trong lúc chạy được lưu trữ ngay.
// Ảnh cũ trên Storage giữ nguyên. Sao lưu: scripts/logs/thay-anh-hong-tu-word-<giờ>.backup.json
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const env = (k: string) => process.env[k] ?? fs.readFileSync(path.resolve(scriptDir, "..", ".env.local"), "utf8").split("\n").find((l) => l.startsWith(k + "="))?.slice(k.length + 1).trim();
const url = env("NEXT_PUBLIC_SUPABASE_URL")!;
const sb = createClient(url, env("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const BUCKET = "lesson-media";
const PUBLIC = `${url}/storage/v1/object/public/${BUCKET}/`;
const APPLY = process.argv.includes("--apply");
const dataDir = path.join(scriptDir, "data", "thay-anh-hong-tu-word");

const rb = process.argv.indexOf("--rollback");
if (rb >= 0) {
  const bk = JSON.parse(fs.readFileSync(process.argv[rb + 1], "utf8")) as { pairs: { old: unknown; new: unknown }[]; direct: { id: number; questions: unknown }[] };
  for (const p of bk.pairs) { const { data, error } = await sb.rpc("bank_apply_question_fix", { p_old: p.new, p_new: p.old }); console.log(error?.message ?? data); }
  for (const r of bk.direct) { const { error } = await sb.from("exams").update({ questions: r.questions }).eq("id", r.id); console.log("đề", r.id, error?.message ?? "ok"); }
  process.exit(0);
}

type Item = { file: string; width: number; nguon: string } | null;
const map = JSON.parse(fs.readFileSync(path.join(dataDir, "map.json"), "utf8")).thay as Record<string, Item>;
const newSrc = (rel: string, it: NonNullable<Item>) => `${PUBLIC}${path.dirname(rel)}/goc-${path.basename(rel).replace(/\.\w+$/, "")}.webp`;
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// đổi một chuỗi HTML
function fixHtml(h: string): string {
  // câu 4 đồ thị (đề 390): nhãn "Hình 1..4" dồn một chỗ → đặt nhãn ngay trên từng hình
  if (h.includes("1791224496503-hinh-5.png")) {
    h = h.replace(/<br>Hình 1<br>Hình 2<br>Hình 3<br>Hình 4/, "");
    ["1791224496503-hinh-5", "1791224496656-hinh-6", "1791224496893-hinh-7", "1791224497068-hinh-8"].forEach((n, i) => {
      h = h.replace(new RegExp(`<br>(<img [^>]*${esc(n)}\\.png)`), `<br>Hình ${i + 1}<br>$1`);
    });
  }
  for (const [rel, it] of Object.entries(map)) {
    const re = new RegExp(`<img [^>]*src="${esc(PUBLIC + rel)}"[^>]*/?>`, "g");
    h = h.replace(re, (tag) => it === null ? "" : tag.replace(PUBLIC + rel, newSrc(rel, it)).replace(/style="width:[\d.]+px;height:auto"/, `style="width:${it.width}px;height:auto"`));
  }
  return h.replace(/\s+$/, "");
}
function fixQ(q: Record<string, unknown>): Record<string, unknown> {
  const o = structuredClone(q);
  if (typeof o.question === "string") o.question = fixHtml(o.question);
  if (Array.isArray(o.options)) {
    o.options = (o.options as string[]).map(fixHtml);
    const opts = o.options as string[];
    if (opts.length === 4 && opts[0] === "Hình 1" && opts[2] === "Hình") opts[2] = "Hình 3";
  }
  if (Array.isArray(o.statements)) o.statements = (o.statements as { text?: string }[]).map((s) => ({ ...s, text: typeof s.text === "string" ? fixHtml(s.text) : s.text }));
  return o;
}
const touches = (q: unknown) => Object.keys(map).some((rel) => JSON.stringify(q).includes(rel));

// tìm câu ngân hàng + đề dùng các ảnh này
const bankRows = new Map<number, Record<string, unknown>>();
const examIds = new Set<number>();
for (const rel of Object.keys(map)) {
  const name = path.basename(rel);
  for (const col of ["question->>question", "question->>options", "question->>statements"]) {
    const { data, error } = await sb.from("question_bank").select("id, question, source_exam_id").ilike(col, `%${name}%`);
    if (error) { console.error(error.message); process.exit(1); }
    for (const r of data ?? []) { bankRows.set(r.id, r.question as Record<string, unknown>); if (r.source_exam_id) examIds.add(r.source_exam_id); }
  }
}
// thêm đề từ báo cáo quét kho đề (kiem-anh-le-trang.mts --exams)
const repDe = path.join(scriptDir, "data", "kiem-ke-anh-ngan-hang", "anh-le-trang-de.json");
if (fs.existsSync(repDe)) for (const h of JSON.parse(fs.readFileSync(repDe, "utf8")).hits as { id: number; src: string }[]) if (Object.keys(map).some((rel) => h.src.endsWith(rel))) examIds.add(h.id);
console.log(`${bankRows.size} câu ngân hàng, đề: ${[...examIds].join(", ")}`);
for (const [id, q] of bankRows) {
  const n = fixQ(q);
  console.log(`\n# ngân hàng ${id}\n- ${String(q.question).slice(-260)}\n+ ${String(n.question).slice(-260)}`);
  if (JSON.stringify(n.options) !== JSON.stringify(q.options)) console.log("  options:", JSON.stringify(n.options));
}
if (!APPLY) { console.log("\nDRY-RUN: chưa tải lên, chưa ghi DB."); process.exit(0); }

// tải ảnh
for (const [rel, it] of Object.entries(map)) {
  if (!it) continue;
  const key = newSrc(rel, it).slice(PUBLIC.length);
  const { error } = await sb.storage.from(BUCKET).upload(key, fs.readFileSync(path.join(dataDir, it.file)), { contentType: "image/webp", upsert: false });
  if (error && !/exists|Duplicate/i.test(error.message)) { console.error("tải lên", key, error.message); process.exit(1); }
  const r = await fetch(PUBLIC + key, { method: "HEAD" });
  console.log("ảnh", key, r.status);
  if (!r.ok) process.exit(1);
}

const logDir = path.join(scriptDir, "logs"); fs.mkdirSync(logDir, { recursive: true });
const bkFile = path.join(logDir, `thay-anh-hong-tu-word-${new Date().toISOString().replace(/[:.]/g, "-")}.backup.json`);
const backup = { pairs: [] as { old: unknown; new: unknown }[], direct: [] as { id: number; questions: unknown }[], examsBefore: [] as { id: number; questions: unknown }[] };
for (const id of examIds) { const { data } = await sb.from("exams").select("id, questions").eq("id", id).single(); if (data) backup.examsBefore.push(data); }
const save = () => fs.writeFileSync(bkFile, JSON.stringify(backup));
save();
const runStart = new Date().toISOString();
async function fix(old: Record<string, unknown>) {
  const nw = fixQ(old);
  const { data, error } = await sb.rpc("bank_apply_question_fix", { p_old: old, p_new: nw });
  if (error) { console.error("RPC:", error.message); return "loi"; }
  const st = (data as { status: string }).status;
  if (st === "fixed") { backup.pairs.push({ old, new: nw }); save(); }
  console.log(st, JSON.stringify(data));
  return st;
}
for (const q of bankRows.values()) await fix(q);
for (const id of examIds) {
  const { data } = await sb.from("exams").select("id, questions").eq("id", id).single();
  for (const q of (data?.questions ?? []) as Record<string, unknown>[]) if (touches(q)) await fix(q);
}
for (const id of examIds) {
  const { data } = await sb.from("exams").select("id, questions").eq("id", id).single();
  const qs = (data?.questions ?? []) as Record<string, unknown>[];
  if (!qs.some(touches)) continue;
  backup.direct.push({ id, questions: qs }); save();
  const u = await sb.from("exams").update({ questions: qs.map((q) => (touches(q) ? fixQ(q) : q)) }).eq("id", id);
  console.log(`đề ${id}: thay thẳng`, u.error?.message ?? "ok");
}
const { data: reborn } = await sb.from("question_bank").update({ archived: true, note: `${runStart.slice(0, 10)} thay-anh-hong-tu-word: trigger sync sinh lại câu đã dọn → lưu trữ` })
  .in("source_exam_id", [...examIds]).gte("created_at", runStart).select("id");
console.log(`lưu trữ ${reborn?.length ?? 0} câu trigger sinh lại`, (reborn ?? []).map((r) => r.id).join(", "));
console.log(`Sao lưu: ${bkFile}`);
