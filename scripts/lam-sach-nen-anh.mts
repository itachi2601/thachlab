// Làm sạch ảnh NỀN XÁM (scan/chụp) trong ngân hàng + kho đề cho đồng bộ với hình tự vẽ: nền trắng, nét đậm, cắt lề.
// Đầu vào: scripts/data/kiem-ke-anh-ngan-hang/anh-nen-xam.json (kiem-anh-nen-xam.mts), loại "xam", file trên Storage.
// Cách xử lý: nền tô phẳng một màu (hình vẽ máy, ≥30% điểm ảnh trùng màu nền) → "màu thành trong suốt" rồi đặt lên trắng
//   (giữ nguyên nét màu, viền khử răng cưa sạch). Ảnh scan nền loang: ước lượng nền cục bộ (max theo ô 32 px, làm mượt, nội suy) → chia cho nền (khử bóng/ánh sáng lệch)
//   → kéo mức đen/trắng → ảnh gần như không màu thì về xám → cắt lề, đệm 16 px, rộng ≤ 1200 → webp.
//   npx tsx scripts/lam-sach-nen-anh.mts              # DRY-RUN: ghi ảnh mới + tấm so sánh vào scripts/data/lam-sach-nen-anh/, không ghi mạng
//   npx tsx scripts/lam-sach-nen-anh.mts --apply      # tải lên lesson-media/<thư mục cũ>/sach-<tên>.webp + sửa src trong question_bank và exams
//   thêm --chi <file.txt> : CHỈ xử lý các src trong file (danh sách đã duyệt mắt: hình vẽ nét, không phải ảnh chụp)
//   thêm --bo <file.txt> : danh sách src (mỗi dòng một) KHÔNG xử lý (ca duyệt mắt thấy hỏng)
//   npx tsx scripts/lam-sach-nen-anh.mts --rollback <file sao lưu>
// Ghi DB như cat-anh-le-trang.mts: RPC bank_apply_question_fix → câu đề còn sót thay thẳng → lưu trữ câu trigger sinh lại. Ảnh cũ giữ nguyên.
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
const arg = (n: string) => { const i = process.argv.indexOf(n); return i >= 0 ? process.argv[i + 1] : undefined; };

const rb = arg("--rollback");
if (rb) {
  const bk = JSON.parse(fs.readFileSync(rb, "utf8")) as { pairs: { old: unknown; new: unknown }[]; direct: { id: number; questions: unknown }[] };
  for (const p of bk.pairs) { const { data, error } = await sb.rpc("bank_apply_question_fix", { p_old: p.new, p_new: p.old }); console.log(error?.message ?? JSON.stringify(data)); }
  for (const r of bk.direct) { const { error } = await sb.from("exams").update({ questions: r.questions }).eq("id", r.id); console.log("đề", r.id, error?.message ?? "ok"); }
  process.exit(0);
}

type Use = { nguon: "bank" | "de"; id: number; idx?: number };
type Hit = { src: string; loai: string; bg: number; color: number; uses: Use[] };
const rep = JSON.parse(fs.readFileSync(path.join(scriptDir, "data", "kiem-ke-anh-ngan-hang", "anh-nen-xam.json"), "utf8")) as { hits: Hit[] };
const bo = new Set(arg("--bo") ? fs.readFileSync(arg("--bo")!, "utf8").split("\n").map((s) => s.trim()).filter(Boolean) : []);
const chi = arg("--chi") ? new Set(fs.readFileSync(arg("--chi")!, "utf8").split("\n").map((s) => s.trim()).filter(Boolean)) : null;
const todo = rep.hits.filter((h) => h.loai === "xam" && h.src.startsWith(PUBLIC) && !bo.has(h.src) && (!chi || chi.has(h.src)));
console.log(`${todo.length} ảnh nền xám cần làm sạch (bỏ ${bo.size})`);
const outDir = path.join(scriptDir, "data", "lam-sach-nen-anh");
fs.mkdirSync(outDir, { recursive: true });

async function clean(orig: Buffer, colorFrac: number): Promise<Buffer> {
  const { data, info } = await sharp(orig).flatten({ background: "#ffffff" }).removeAlpha().toColourspace("srgb").raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const n = w * h;
  // nền phẳng: màu phổ biến nhất (lượng tử 4 bit/kênh), đếm điểm ảnh lệch ≤ 6 mỗi kênh
  {
    const cnt = new Map<number, number>();
    for (let i = 0; i < n; i++) { const q = ((data[i * 3] >> 4) << 8) | ((data[i * 3 + 1] >> 4) << 4) | (data[i * 3 + 2] >> 4); cnt.set(q, (cnt.get(q) ?? 0) + 1); }
    const q = [...cnt.entries()].sort((a, b) => b[1] - a[1])[0][0];
    const sum = [0, 0, 0]; let c = 0;
    for (let i = 0; i < n; i++) if ((((data[i * 3] >> 4) << 8) | ((data[i * 3 + 1] >> 4) << 4) | (data[i * 3 + 2] >> 4)) === q) { sum[0] += data[i * 3]; sum[1] += data[i * 3 + 1]; sum[2] += data[i * 3 + 2]; c++; }
    const bgc = sum.map((v) => v / c);
    let near = 0;
    for (let i = 0; i < n; i++) if (Math.abs(data[i * 3] - bgc[0]) <= 6 && Math.abs(data[i * 3 + 1] - bgc[1]) <= 6 && Math.abs(data[i * 3 + 2] - bgc[2]) <= 6) near++;
    if (near / n >= 0.3 && Math.min(...bgc) < 235) {
      const out = Buffer.alloc(n * 3);
      for (let i = 0; i < n; i++) {
        let a = 0;
        for (let ch = 0; ch < 3; ch++) { const p = data[i * 3 + ch], b = bgc[ch]; const t = p > b ? (p - b) / Math.max(1, 255 - b) : (b - p) / Math.max(1, b); if (t > a) a = t; }
        if (a < 0.1) a = 0; // nhiễu sát màu nền → trắng hẳn
        const lighter = data[i * 3] >= bgc[0] && data[i * 3 + 1] >= bgc[1] && data[i * 3 + 2] >= bgc[2];
        if (a > 0 && lighter) { for (let ch = 0; ch < 3; ch++) out[i * 3 + ch] = data[i * 3 + ch]; continue; } // chi tiết sáng hơn nền (ảnh nhỏ chèn trong hình, ô nhãn trắng) giữ nguyên
        for (let ch = 0; ch < 3; ch++) out[i * 3 + ch] = a === 0 ? 255 : Math.max(0, Math.min(255, Math.round(data[i * 3 + ch] + (1 - a) * (255 - bgc[ch]))));
      }
      // khung nền xám thường có viền trắng mỏng bao ngoài → mép chuyển màu thành một đường khung xám: cắt vào trong khung nền 2 px
      const isBg = (i: number) => Math.abs(data[i * 3] - bgc[0]) <= 6 && Math.abs(data[i * 3 + 1] - bgc[1]) <= 6 && Math.abs(data[i * 3 + 2] - bgc[2]) <= 6;
      const rows: number[] = [], cols: number[] = [];
      for (let y = 0; y < h; y++) { let c2 = 0; for (let x = 0; x < w; x++) if (isBg(y * w + x)) c2++; if (c2 / w >= 0.2) rows.push(y); }
      for (let x = 0; x < w; x++) { let c2 = 0; for (let y = 0; y < h; y++) if (isBg(y * w + x)) c2++; if (c2 / h >= 0.2) cols.push(x); }
      const X0 = Math.min(w - 1, cols[0] + 2), X1 = Math.max(X0, cols[cols.length - 1] - 2), Y0 = Math.min(h - 1, rows[0] + 2), Y1 = Math.max(Y0, rows[rows.length - 1] - 2);
      const box = { left: X0, top: Y0, width: X1 - X0 + 1, height: Y1 - Y0 + 1 };
      const cut = await sharp(out, { raw: { width: w, height: h, channels: 3 } }).extract(box).raw().toBuffer();
      return finish(sharp(cut, { raw: { width: box.width, height: box.height, channels: 3 } }), box.width);
    }
  }
  const L = new Float32Array(n);
  for (let i = 0; i < n; i++) L[i] = (data[i * 3] * 299 + data[i * 3 + 1] * 587 + data[i * 3 + 2] * 114) / 1000;
  // nền toàn cục = mode luma
  const hist = new Array(256).fill(0); for (let i = 0; i < n; i++) hist[L[i] | 0]++;
  let gbg = 0; for (let v = 0; v < 256; v++) if (hist[v] > hist[gbg]) gbg = v;
  // nền cục bộ: max theo ô B×B (bỏ nét), kẹp ≥ gbg−40 (vùng tô đậm lớn không bị coi là nền), làm mượt 3×3, nội suy song tuyến
  const B = 32, gw = Math.ceil(w / B), gh = Math.ceil(h / B);
  const grid = new Float32Array(gw * gh);
  for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
    let m = 0;
    for (let y = gy * B; y < Math.min(h, gy * B + B); y++) for (let x = gx * B; x < Math.min(w, gx * B + B); x++) if (L[y * w + x] > m) m = L[y * w + x];
    grid[gy * gw + gx] = Math.max(gbg - 40, Math.min(255, m));
  }
  const sm = new Float32Array(gw * gh);
  for (let gy = 0; gy < gh; gy++) for (let gx = 0; gx < gw; gx++) {
    let s = 0, c = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const yy = gy + dy, xx = gx + dx; if (yy >= 0 && yy < gh && xx >= 0 && xx < gw) { s += grid[yy * gw + xx]; c++; } }
    sm[gy * gw + gx] = s / c;
  }
  const bgAt = (x: number, y: number) => {
    const fx = Math.min(gw - 1, Math.max(0, x / B - 0.5)), fy = Math.min(gh - 1, Math.max(0, y / B - 0.5));
    const x0 = Math.floor(fx), y0 = Math.floor(fy), x1 = Math.min(gw - 1, x0 + 1), y1 = Math.min(gh - 1, y0 + 1), ax = fx - x0, ay = fy - y0;
    return (sm[y0 * gw + x0] * (1 - ax) + sm[y0 * gw + x1] * ax) * (1 - ay) + (sm[y1 * gw + x0] * (1 - ax) + sm[y1 * gw + x1] * ax) * ay;
  };
  // chuẩn hoá: chia cho nền → nền ≈ 255
  const F = new Float32Array(n);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; F[i] = Math.min(255, (L[i] * 255) / Math.max(1, bgAt(x, y))); }
  // mức đen = phân vị 0,5% của điểm ảnh có nét (F<200), tối đa 90; mức trắng 225 (nhiễu nền → trắng)
  const dark: number[] = []; for (let i = 0; i < n; i += 3) if (F[i] < 200) dark.push(F[i]);
  dark.sort((a, b) => a - b);
  const blk = Math.min(90, dark.length ? dark[Math.floor(dark.length * 0.005)] : 0), wp = 225;
  const lv = (v: number) => { const t = Math.min(1, Math.max(0, (v - blk) / (wp - blk))); return 255 * Math.pow(t, 1.25); }; // gamma >1: nét đậm hơn
  const gray = colorFrac < 0.005;
  const out = Buffer.alloc(n * (gray ? 1 : 3));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x;
    if (gray) { out[i] = Math.round(lv(F[i])); continue; }
    const k = 255 / Math.max(1, bgAt(x, y));
    for (let ch = 0; ch < 3; ch++) out[i * 3 + ch] = Math.round(lv(Math.min(255, data[i * 3 + ch] * k)));
  }
  return finish(sharp(out, { raw: { width: w, height: h, channels: gray ? 1 : 3 } }), w);
}
async function finish(img: sharp.Sharp, w: number): Promise<Buffer> {
  // cắt lề trắng rồi đệm 16 px
  const tb = await img.clone().trim({ background: "#ffffff", threshold: 30 }).toBuffer({ resolveWithObject: true }).catch(() => null);
  const base = tb ? sharp(tb.data, { raw: { width: tb.info.width, height: tb.info.height, channels: tb.info.channels } }) : img;
  const cw = tb?.info.width ?? w;
  const scale = Math.min(3, Math.max(1, 520 / cw));
  img = base.extend({ top: 16, bottom: 16, left: 16, right: 16, background: "#ffffff" });
  const padded = await img.png().toBuffer();
  const W = Math.round(Math.min(1200, (cw + 32) * scale));
  for (const q of [90, 80, 70, 60]) { // ảnh đăng DB ≤ 150 KB
    const b = await sharp(padded).resize({ width: W, kernel: "lanczos3" }).webp({ quality: q }).toBuffer();
    if (b.length <= 150 * 1024 || q === 60) return b;
  }
  throw new Error("không tới đây");
}

const map = new Map<string, string>();
const pairsLocal: { before: string; after: string; src: string }[] = [];
let cur = 0, fail = 0;
await Promise.all(Array.from({ length: 6 }, async () => {
  for (;;) {
    const s = todo[cur++]; if (!s) return;
    try {
      const orig = Buffer.from(await (await fetch(s.src, { signal: AbortSignal.timeout(30000) })).arrayBuffer());
      const buf = await clean(orig, s.color);
      const rel = s.src.slice(PUBLIC.length), dir = path.dirname(rel), base = path.basename(rel).replace(/\.\w+$/, "").replace(/^(cat|sach)-/, "");
      const newRel = `${dir}/sach-${base}.webp`;
      const tag = `${dir.replace(/\//g, "_")}-${base}`;
      fs.writeFileSync(path.join(outDir, `${tag}.webp`), buf);
      fs.writeFileSync(path.join(outDir, `${tag}.goc.png`), await sharp(orig).flatten({ background: "#ffffff" }).png().toBuffer());
      pairsLocal.push({ before: `${tag}.goc.png`, after: `${tag}.webp`, src: s.src });
      if (APPLY) {
        const { error } = await sb.storage.from(BUCKET).upload(newRel, buf, { contentType: "image/webp", upsert: false });
        if (error && !/exists|Duplicate/i.test(error.message)) throw new Error(error.message);
        const hd = await fetch(PUBLIC + newRel, { method: "HEAD" }); if (!hd.ok) throw new Error(`HEAD ${hd.status}`);
      }
      map.set(s.src, PUBLIC + newRel);
      process.stderr.write(`\r${map.size}/${todo.length}`);
    } catch (e) { fail++; console.error("\nlỗi", s.src, (e as Error).message); }
  }
}));
process.stderr.write("\n");
fs.writeFileSync(path.join(outDir, "cap.json"), JSON.stringify(pairsLocal, null, 1));
// tấm so sánh: mỗi hàng [gốc | mới], 6 cặp một tấm, rộng 1000
async function sheets() {
  const fit = async (f: string) => sharp(path.join(outDir, f)).flatten({ background: "#fff" }).resize({ width: 480, height: 300, fit: "contain", background: "#fff" }).png().toBuffer();
  for (let s = 0; s * 6 < pairsLocal.length; s++) {
    const part = pairsLocal.slice(s * 6, s * 6 + 6);
    const comp: sharp.OverlayOptions[] = [];
    for (let i = 0; i < part.length; i++) {
      comp.push({ input: await fit(part[i].before), left: 10, top: 10 + i * 310 }, { input: await fit(part[i].after), left: 510, top: 10 + i * 310 });
      comp.push({ input: Buffer.from(`<svg width="60" height="24"><text x="2" y="18" font-size="18" fill="red">${s * 6 + i + 1}</text></svg>`), left: 10, top: 10 + i * 310 });
    }
    await sharp({ create: { width: 1000, height: 20 + part.length * 310, channels: 3, background: "#9ab" } }).composite(comp).webp({ quality: 80 }).toFile(path.join(outDir, `so-sanh-${String(s + 1).padStart(2, "0")}.webp`));
  }
}
await sheets();
const sizes = pairsLocal.map((p) => fs.statSync(path.join(outDir, p.after)).size);
console.log(`xong ${map.size}/${todo.length} (lỗi ${fail}); lớn nhất ${(Math.max(...sizes) / 1024).toFixed(0)} KB, TB ${(sizes.reduce((a, b) => a + b, 0) / Math.max(1, sizes.length) / 1024).toFixed(0)} KB`);
if (!APPLY) { console.log("DRY-RUN: xem scripts/data/lam-sach-nen-anh/so-sanh-*.webp"); process.exit(0); }

// ---------- ghi DB ----------
const swapQ = (q: unknown) => { let s = JSON.stringify(q), k = 0; for (const [o, nw] of map) if (s.includes(o)) { s = s.split(o).join(nw); k++; } return { out: JSON.parse(s), k }; };
const logDir = path.join(scriptDir, "logs"); fs.mkdirSync(logDir, { recursive: true });
const bkFile = path.join(logDir, `lam-sach-nen-anh-${new Date().toISOString().replace(/[:.]/g, "-")}.backup.json`);
const backup = { pairs: [] as { old: unknown; new: unknown }[], direct: [] as { id: number; questions: unknown }[], examsBefore: [] as { id: number; questions: unknown }[] };
const save = () => fs.writeFileSync(bkFile, JSON.stringify(backup));
const done = todo.filter((t) => map.has(t.src));
const bankIds = [...new Set(done.flatMap((t) => t.uses.filter((u) => u.nguon === "bank").map((u) => u.id)))];
const examIds = [...new Set(done.flatMap((t) => t.uses.filter((u) => u.nguon === "de").map((u) => u.id)))];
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
for (let i = 0; i < bankIds.length; i += 200) {
  const { data } = await sb.from("question_bank").select("id, question").in("id", bankIds.slice(i, i + 200));
  for (const r of data ?? []) await fix(r.question, "bank");
}
for (const id of examIds) { const { data } = await sb.from("exams").select("questions").eq("id", id).single(); for (const q of (data?.questions ?? []) as unknown[]) await fix(q, "de"); }
for (const id of examIds) {
  const { data } = await sb.from("exams").select("id, questions").eq("id", id).single();
  const { out, k } = swapQ(data?.questions); if (!k) continue;
  backup.direct.push({ id, questions: data!.questions }); save();
  const u = await sb.from("exams").update({ questions: out }).eq("id", id);
  stat[`de:thay-thang${u.error ? "-loi" : ""}`] = (stat[`de:thay-thang${u.error ? "-loi" : ""}`] ?? 0) + 1;
}
const reborn: number[] = [];
for (let i = 0; i < examIds.length; i += 200) {
  const { data } = await sb.from("question_bank").update({ archived: true, note: `${runStart.slice(0, 10)} lam-sach-nen-anh: trigger sync sinh lại câu đã dọn → lưu trữ` })
    .in("source_exam_id", examIds.slice(i, i + 200)).gte("created_at", runStart).select("id");
  reborn.push(...(data ?? []).map((r) => r.id));
}
console.log(stat);
console.log(`lưu trữ ${reborn.length} câu trigger sinh lại: ${reborn.join(", ")}`);
console.log(`Sao lưu: ${bkFile}`);
