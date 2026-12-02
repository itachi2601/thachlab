// Cắt lề trắng của ảnh nguyên trang A4 trong ngân hàng câu hỏi + các đề đã tạo, rồi trỏ câu sang ảnh mới.
// Đầu vào: scripts/data/kiem-ke-anh-ngan-hang/anh-le-trang.json (--bank) + anh-le-trang-de.json (--exams) do kiem-anh-le-trang.mts sinh ra.
// Chọn ảnh: trên Storage, khung ≥ 150.000 px, nét vẽ < 15% khung (bỏ ảnh trống: hộp nét vẽ < 5% cả hai chiều).
// Ghi DB qua RPC bank_apply_question_fix (sửa câu ngân hàng + content_hash + mọi đề dùng câu đó, trigger không sinh câu trùng).
//   npx tsx scripts/cat-anh-le-trang.mts            # DRY-RUN: cắt thử, ghi xem-thu vào scripts/data/cat-anh-le-trang/, KHÔNG ghi gì lên mạng
//   npx tsx scripts/cat-anh-le-trang.mts --apply    # tải ảnh mới lên Storage (lesson-media/<thư mục cũ>/cat-<tên>.webp) + sửa src trong question_bank và exams
//   thêm --exam-only <id> để chỉ sửa một đề (bỏ qua duyệt cả bảng exams)
//   npx tsx scripts/cat-anh-le-trang.mts --rollback <file sao lưu>   # trả question/questions về bản cũ
// An toàn: ảnh cũ KHÔNG bị xoá/ghi đè (file mới tên khác); trước khi sửa DB ghi sao lưu nguyên jsonb cũ ra scripts/logs/.
import { createClient } from "@supabase/supabase-js";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
function readEnvLocal(key: string): string | undefined {
  const p = path.resolve(scriptDir, "..", ".env.local");
  if (!fs.existsSync(p)) return undefined;
  const line = fs.readFileSync(p, "utf8").split("\n").find((l) => l.startsWith(`${key}=`));
  return line ? line.slice(key.length + 1).trim() : undefined;
}
const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? readEnvLocal("NEXT_PUBLIC_SUPABASE_URL");
const key = process.env.SUPABASE_SERVICE_ROLE_KEY ?? readEnvLocal("SUPABASE_SERVICE_ROLE_KEY");
if (!url || !key) { console.error("thiếu NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY"); process.exit(1); }
const supabase = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
const BUCKET = "lesson-media";
const PUBLIC = `${url}/storage/v1/object/public/${BUCKET}/`;
const APPLY = process.argv.includes("--apply");
const PAD = 16;

// ---------- hoàn tác ----------
const rbIdx = process.argv.indexOf("--rollback");
if (rbIdx >= 0) {
  const bk = JSON.parse(fs.readFileSync(process.argv[rbIdx + 1], "utf8")) as { pairs?: { old: unknown; new: unknown }[]; bank: { id: number; question: unknown }[]; exams: { id: number; questions: unknown }[] };
  if (bk.pairs) { // bản mới (RPC): đảo cặp cũ ↔ mới
    for (const pr of bk.pairs) { const { data, error } = await supabase.rpc("bank_apply_question_fix", { p_old: pr.new, p_new: pr.old }); if (error) console.error(error.message); else console.log(data); }
    for (const r of bk.exams) { const { error } = await supabase.from("exams").update({ questions: r.questions }).eq("id", r.id); if (error) console.error("exam", r.id, error.message); }
    console.log(`đã đảo ${bk.pairs.length} cặp, trả ${bk.exams.length} đề`);
    process.exit(0);
  }
  for (const r of bk.bank) { const { error } = await supabase.from("question_bank").update({ question: r.question }).eq("id", r.id); if (error) console.error("bank", r.id, error.message); }
  for (const r of bk.exams) { const { error } = await supabase.from("exams").update({ questions: r.questions }).eq("id", r.id); if (error) console.error("exam", r.id, error.message); }
  console.log(`đã trả ${bk.bank.length} câu ngân hàng, ${bk.exams.length} đề về bản cũ`);
  process.exit(0);
}

// ---------- chọn ảnh cần cắt ----------
type Hit = { src: string; w: number; h: number; frac: number; wFrac: number; hFrac: number; label: string; id: number };
const readRep = (f: string): Hit[] => { const p = path.join(scriptDir, "data", "kiem-ke-anh-ngan-hang", f); return fs.existsSync(p) ? (JSON.parse(fs.readFileSync(p, "utf8")).hits as Hit[]) : []; };
const bankHits = readRep("anh-le-trang.json"), examHits = readRep("anh-le-trang-de.json");
const pick = (x: Hit) => x.src.startsWith(PUBLIC) && x.w * x.h >= 150000 && x.frac < 0.15 && (x.wFrac >= 0.05 || x.hFrac >= 0.05);
const todo = [...new Map([...bankHits, ...examHits].filter(pick).map((x) => [x.src, x])).values()];
console.log(`${todo.length} ảnh A4 cần cắt`);

const outDir = path.join(scriptDir, "data", "cat-anh-le-trang");
fs.mkdirSync(outDir, { recursive: true });

// ---------- cắt ----------
async function crop(src: string): Promise<{ buf: Buffer; w: number; h: number; before: [number, number] } | null> {
  const orig = Buffer.from(await (await fetch(src, { signal: AbortSignal.timeout(30000) })).arrayBuffer());
  const { data, info } = await sharp(orig).flatten({ background: "#ffffff" }).greyscale().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const cnt = new Map<number, number>();
  const at = (x: number, y: number) => data[y * w + x];
  for (let x = 0; x < w; x++) for (const y of [0, h - 1]) cnt.set(at(x, y) >> 3, (cnt.get(at(x, y) >> 3) ?? 0) + 1);
  for (let y = 0; y < h; y++) for (const x of [0, w - 1]) cnt.set(at(x, y) >> 3, (cnt.get(at(x, y) >> 3) ?? 0) + 1);
  const bg = ([...cnt.entries()].sort((a, b) => b[1] - a[1])[0][0] << 3) + 4;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (Math.abs(at(x, y) - bg) > 20) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  if (x1 < 0) return null;
  x0 = Math.max(0, x0 - PAD); y0 = Math.max(0, y0 - PAD); x1 = Math.min(w - 1, x1 + PAD); y1 = Math.min(h - 1, y1 + PAD);
  const cw = x1 - x0 + 1, ch = y1 - y0 + 1;
  const scale = Math.min(3, Math.max(1, 520 / cw)); // hình nhỏ phóng lên cho nét mịn, tối đa 3×, rộng ≤ ~1200
  const buf = await sharp(orig).flatten({ background: "#ffffff" })
    .extract({ left: x0, top: y0, width: cw, height: ch })
    .resize({ width: Math.round(Math.min(1200, cw * scale)), kernel: "lanczos3" })
    .webp({ quality: 92 }).toBuffer();
  const m = await sharp(buf).metadata();
  return { buf, w: m.width!, h: m.height!, before: [w, h] };
}

const map = new Map<string, string>(); // src cũ -> src mới
const rows: string[] = ["# Xem thử: ảnh cắt lề", "", "| Cũ | Mới | KB |", "|---|---|---|"];
let cursor = 0, fail = 0;
async function worker() {
  for (;;) {
    const s = todo[cursor++];
    if (!s) return;
    try {
      const r = await crop(s.src);
      if (!r) { fail++; console.log("trống:", s.src); continue; }
      const rel = s.src.slice(PUBLIC.length); // 132/1791045252641-hinh-3.png
      const dir = path.dirname(rel), base = path.basename(rel).replace(/\.[a-z]+$/i, "");
      const newRel = `${dir}/cat-${base}.webp`;
      const local = path.join(outDir, `${dir}-cat-${base}.webp`);
      fs.writeFileSync(local, r.buf);
      if (APPLY) {
        const { error } = await supabase.storage.from(BUCKET).upload(newRel, r.buf, { contentType: "image/webp", upsert: false });
        if (error && !/already exists|Duplicate/i.test(error.message)) throw new Error(error.message);
      }
      map.set(s.src, PUBLIC + newRel);
      rows.push(`| ![](${s.src}) | ![](${path.basename(local)}) | ${(r.buf.length / 1024).toFixed(0)} (${r.w}×${r.h}) |`);
    } catch (e) { fail++; console.error("lỗi", s.src, (e as Error).message); }
  }
}
await Promise.all(Array.from({ length: 8 }, worker));
fs.writeFileSync(path.join(outDir, "xem-thu.md"), rows.join("\n") + "\n");
const sizes = fs.readdirSync(outDir).filter((f) => f.endsWith(".webp")).map((f) => fs.statSync(path.join(outDir, f)).size);
console.log(`cắt xong ${map.size}/${todo.length} (lỗi ${fail}); ảnh mới lớn nhất ${(Math.max(...sizes) / 1024).toFixed(0)} KB, trung bình ${(sizes.reduce((a, b) => a + b, 0) / sizes.length / 1024).toFixed(0)} KB`);
if (!APPLY) { console.log("DRY-RUN: chưa tải lên, chưa sửa DB. Xem scripts/data/cat-anh-le-trang/"); process.exit(0); }

// ---------- sửa DB (có sao lưu) ----------
const swapQ = (q: unknown): { out: unknown; n: number } => {
  let s = JSON.stringify(q), n = 0;
  for (const [o, nw] of map) if (s.includes(o)) { s = s.split(o).join(nw); n++; }
  return { out: JSON.parse(s), n };
};
const backup = { pairs: [] as { old: unknown; new: unknown }[], bank: [] as { id: number; question: unknown }[], exams: [] as { id: number; questions: unknown }[] };
const logDir = path.join(scriptDir, "logs"); fs.mkdirSync(logDir, { recursive: true });
const stamp = new Date().toISOString().replace(/[:.]/g, "-");
const bkFile = path.join(logDir, `cat-anh-le-trang-${stamp}.backup.json`);
const save = () => fs.writeFileSync(bkFile, JSON.stringify(backup));
const runStart = new Date().toISOString();
const examIds = [...new Set(examHits.filter(pick).map((h) => h.id))];
// sao lưu nguyên jsonb các đề + câu ngân hàng trước khi sửa
for (const id of examIds) { const { data } = await supabase.from("exams").select("id, questions").eq("id", id).single(); if (data) backup.exams.push({ id: data.id, questions: data.questions }); }
const bankIds = [...new Set(bankHits.filter(pick).map((h) => h.id))];
if (bankIds.length) { const { data } = await supabase.from("question_bank").select("id, question").in("id", bankIds); backup.bank.push(...(data ?? []).map((r) => ({ id: r.id, question: r.question }))); }
save();
const stat: Record<string, number> = {};
async function fix(old: unknown): Promise<string> {
  const { out, n } = swapQ(old);
  if (!n) return "khong-doi";
  const { data, error } = await supabase.rpc("bank_apply_question_fix", { p_old: old, p_new: out });
  if (error) { console.error("RPC lỗi:", error.message); return "loi"; }
  const st = (data as { status: string }).status;
  if (st === "fixed") { backup.pairs.push({ old, new: out }); save(); }
  console.log(st, JSON.stringify(data));
  return st;
}
// 1) câu ngân hàng
for (const r of backup.bank) { const st = await fix(r.question); stat[`bank:${st}`] = (stat[`bank:${st}`] ?? 0) + 1; }
// 2) câu trong đề còn ảnh cũ (câu có trong ngân hàng dạng lưu trữ / hash khác)
for (const id of examIds) {
  const { data } = await supabase.from("exams").select("id, questions").eq("id", id).single();
  for (const q of (data?.questions ?? []) as unknown[]) {
    if (!swapQ(q).n) continue;
    const st = await fix(q); stat[`de:${st}`] = (stat[`de:${st}`] ?? 0) + 1;
  }
}
// 3) còn sót (not_in_bank / duplicate): thay thẳng trong đề
for (const id of examIds) {
  const { data } = await supabase.from("exams").select("id, questions").eq("id", id).single();
  const { out, n } = swapQ(data?.questions);
  if (!n) continue;
  const u = await supabase.from("exams").update({ questions: out }).eq("id", id);
  console.log(`đề ${id}: thay thẳng ${n} ảnh`, u.error?.message ?? "ok"); stat["de:thay-thang"] = (stat["de:thay-thang"] ?? 0) + 1;
}
// 4) cập nhật đề làm trigger sync_exam_to_bank chép lại các câu KHÁC của đề đã bị dọn khỏi ngân hàng (2/12/2026: 4 câu) → lưu trữ ngay
const { data: reborn } = await supabase.from("question_bank").update({ archived: true, note: `${runStart.slice(0, 10)} cat-anh-le-trang: trigger sync sinh lại câu đã dọn → lưu trữ` })
  .in("source_exam_id", examIds).gte("created_at", runStart).select("id");
console.log(`lưu trữ ${reborn?.length ?? 0} câu do trigger sinh lại:`, (reborn ?? []).map((r) => r.id).join(", "));
save();
console.log(stat);
console.log(`Sao lưu: ${bkFile}`);
