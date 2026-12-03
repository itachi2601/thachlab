// Thay hình xấu (nhỏ/mờ/nền xám/nền tối) bằng hình VẼ LẠI bằng SVG (scripts/data/ve-lai-anh-xau/, xem HUONG-DAN.md). Nhân bản từ thay-anh-tu-mang.mts.
// Đầu vào: scripts/data/ve-lai-anh-xau/map.json = [{ src (ảnh cũ trên Storage), file ("svg/NN.svg", trong thư mục dữ liệu) }]
// Xử lý ảnh: SVG render 2× → nền trắng → cắt lề, đệm 16 px → rộng ≤ 1200 → webp ≤ 150 KB.
//   npx tsx scripts/thay-anh-ve-lai.mts            # DRY-RUN: ghi ảnh xử lý vào scripts/data/ve-lai-anh-xau/ra/, không ghi mạng
//   npx tsx scripts/thay-anh-ve-lai.mts --apply    # tải lên lesson-media/<thư mục cũ>/ve-<tên>.webp + sửa src (RPC bank_apply_question_fix → đề còn sót thay thẳng → lưu trữ câu trigger sinh lại)
//   npx tsx scripts/thay-anh-ve-lai.mts --rollback <file sao lưu>
// Vẽ lại lần 2 một ảnh đã thay: MAP=map-lan2.json PFX=ve2 npx tsx scripts/thay-anh-ve-lai.mts (tên mới khác tên cũ, không ghi đè file trên Storage)
import { createClient } from "@supabase/supabase-js";
import sharp from "sharp";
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
const rbI = process.argv.indexOf("--rollback");
if (rbI >= 0) {
  const bk = JSON.parse(fs.readFileSync(process.argv[rbI + 1], "utf8")) as { pairs: { old: unknown; new: unknown }[]; direct: { id: number; questions: unknown }[] };
  for (const p of bk.pairs) { const { data, error } = await sb.rpc("bank_apply_question_fix", { p_old: p.new, p_new: p.old }); console.log(error?.message ?? JSON.stringify(data)); }
  for (const r of bk.direct) { const { error } = await sb.from("exams").update({ questions: r.questions }).eq("id", r.id); console.log("đề", r.id, error?.message ?? "ok"); }
  process.exit(0);
}

const dataDir = path.join(scriptDir, "data", "ve-lai-anh-xau");
const items = JSON.parse(fs.readFileSync(path.join(dataDir, process.env.MAP ?? "map.json"), "utf8")) as { src: string; file: string; crop?: [number, number, number, number]; uses?: { nguon: string; id: number }[] }[];
const rep = JSON.parse(fs.readFileSync(path.join(scriptDir, "data", "kiem-ke-anh-ngan-hang", "anh-nen-xam.json"), "utf8")) as { hits: { src: string; uses: { nguon: string; id: number }[] }[] };
const outDir = path.join(dataDir, "ra"); fs.mkdirSync(outDir, { recursive: true });

async function prep(file: string, crop?: [number, number, number, number]): Promise<Buffer> {
  let img = sharp(fs.readFileSync(path.join(dataDir, file)), { density: 144 }).flatten({ background: "#ffffff" });
  if (crop) img = img.extract({ left: crop[0], top: crop[1], width: crop[2], height: crop[3] });
  const t = await img.png().toBuffer();
  const tr = await sharp(t).trim({ background: "#ffffff", threshold: 20 }).png().toBuffer().catch(() => t);
  const m = await sharp(tr).metadata();
  const W = Math.round(Math.min(1200, Math.max(m.width! + 32, Math.min(520, (m.width! + 32) * 3))));
  const padded = await sharp(tr).extend({ top: 16, bottom: 16, left: 16, right: 16, background: "#ffffff" }).png().toBuffer();
  for (const q of [92, 82, 72, 62]) {
    const b = await sharp(padded).resize({ width: W, kernel: "lanczos3", withoutEnlargement: false }).webp({ quality: q }).toBuffer();
    if (b.length <= 150 * 1024 || q === 62) return b;
  }
  throw new Error("không tới đây");
}

const map = new Map<string, string>();
for (const it of items) {
  const buf = await prep(it.file, it.crop);
  const rel = it.src.slice(PUBLIC.length), dir = path.dirname(rel), base = path.basename(rel).replace(/\.\w+$/, "").replace(/^(cat|sach|mang|ve\d*)-/, "");
  const newRel = `${dir}/${process.env.PFX ?? "ve"}-${base}.webp`;
  fs.writeFileSync(path.join(outDir, `${dir.replace(/\//g, "_")}-${base}.webp`), buf);
  const m = await sharp(buf).metadata();
  console.log(`${path.basename(it.src)} → ${process.env.PFX ?? "ve"}-${base}.webp ${m.width}×${m.height} ${(buf.length / 1024).toFixed(0)} KB · ${it.file}`);
  if (APPLY) {
    const { error } = await sb.storage.from(BUCKET).upload(newRel, buf, { contentType: "image/webp", upsert: false });
    if (error && !/exists|Duplicate/i.test(error.message)) { console.error(error.message); process.exit(1); }
    const hd = await fetch(PUBLIC + newRel, { method: "HEAD" }); if (!hd.ok) { console.error("HEAD", hd.status); process.exit(1); }
  }
  map.set(it.src, PUBLIC + newRel);
}
if (!APPLY) { console.log(`DRY-RUN: ${map.size} ảnh, xem scripts/data/ve-lai-anh-xau/ra/`); process.exit(0); }

const swapQ = (q: unknown) => { let s = JSON.stringify(q), k = 0; for (const [o, nw] of map) if (s.includes(o)) { s = s.split(o).join(nw); k++; } return { out: JSON.parse(s), k }; };
const uses = items.flatMap((it) => it.uses ?? rep.hits.find((h) => h.src === it.src)?.uses ?? []);
const bankIds = [...new Set(uses.filter((u) => u.nguon === "bank").map((u) => u.id))];
const examIds = [...new Set(uses.filter((u) => u.nguon === "de").map((u) => u.id))];
const logDir = path.join(scriptDir, "logs"); fs.mkdirSync(logDir, { recursive: true });
const bkFile = path.join(logDir, `thay-anh-ve-lai-${new Date().toISOString().replace(/[:.]/g, "-")}.backup.json`);
const backup = { pairs: [] as { old: unknown; new: unknown }[], direct: [] as { id: number; questions: unknown }[], examsBefore: [] as unknown[] };
const save = () => fs.writeFileSync(bkFile, JSON.stringify(backup));
for (const id of examIds) { const { data } = await sb.from("exams").select("id, questions").eq("id", id).single(); if (data) backup.examsBefore.push(data); }
save();
const runStart = new Date().toISOString();
const stat: Record<string, number> = {};
async function fix(old: unknown, tag: string) {
  const { out, k } = swapQ(old); if (!k) return;
  const { data, error } = await sb.rpc("bank_apply_question_fix", { p_old: old, p_new: out });
  const st = error ? "loi" : (data as { status: string }).status;
  if (error) console.error("RPC", error.message);
  if (st === "fixed") { backup.pairs.push({ old, new: out }); save(); }
  stat[`${tag}:${st}`] = (stat[`${tag}:${st}`] ?? 0) + 1;
}
{ const { data } = await sb.from("question_bank").select("id, question").in("id", bankIds); for (const r of data ?? []) await fix(r.question, "bank"); }
for (const id of examIds) { const { data } = await sb.from("exams").select("questions").eq("id", id).single(); for (const q of (data?.questions ?? []) as unknown[]) await fix(q, "de"); }
for (const id of examIds) {
  const { data } = await sb.from("exams").select("questions").eq("id", id).single();
  const { out, k } = swapQ(data?.questions); if (!k) continue;
  backup.direct.push({ id, questions: data!.questions }); save();
  const u = await sb.from("exams").update({ questions: out }).eq("id", id);
  stat[`de:thay-thang${u.error ? "-loi" : ""}`] = (stat[`de:thay-thang${u.error ? "-loi" : ""}`] ?? 0) + 1;
}
const { data: reborn } = examIds.length ? await sb.from("question_bank").update({ archived: true, note: `${runStart.slice(0, 10)} thay-anh-ve-lai: trigger sync sinh lại câu đã dọn → lưu trữ` })
  .in("source_exam_id", examIds).gte("created_at", runStart).select("id") : { data: [] };
// kiểm lại: không còn src cũ ở câu Hiện / đề
let left = 0;
{ const { data } = await sb.from("question_bank").select("id, archived, question").in("id", bankIds); for (const r of data ?? []) if (!r.archived && swapQ(r.question).k) left++; }
for (const id of examIds) { const { data } = await sb.from("exams").select("questions").eq("id", id).single(); if (swapQ(data?.questions).k) left++; }
console.log(stat, `\nlưu trữ ${reborn?.length ?? 0} câu trigger sinh lại: ${(reborn ?? []).map((r) => r.id).join(", ")}\ncòn src cũ: ${left}\nSao lưu: ${bkFile}`);
