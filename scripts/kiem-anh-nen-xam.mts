// Quét MỌI ảnh trong ngân hàng (archived=false) + kho đề (exams.questions): tìm ảnh TRẮNG (không có nét) và ảnh NỀN XÁM/ngả màu
// (ảnh scan/chụp, nền không trắng như hình tự vẽ). CHỈ ĐỌC, KHÔNG GHI DB.
//   npx tsx scripts/kiem-anh-nen-xam.mts
// Ra: scripts/data/kiem-ke-anh-ngan-hang/anh-nen-xam.{json,md}
//   loai "trang"  : điểm ảnh khác nền < 0,05% → không có hình
//   loai "xam"    : nền (màu phổ biến nhất trên viền) sáng 100–235, ≥ 35% điểm ảnh sát màu nền (nền phẳng, không phải ảnh chụp nhiều tông)
//   loai "toi"    : nền < 100 (nền đen/tối) — chỉ báo, không tự xử lý
import { createClient } from "@supabase/supabase-js";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const env = (k: string) => process.env[k] ?? fs.readFileSync(path.resolve(scriptDir, "..", ".env.local"), "utf8").split("\n").find((l) => l.startsWith(k + "="))?.slice(k.length + 1).trim();
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL")!, env("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const SITE = "https://thachlab.id.vn";
const IMG_RE = /<img\b[^>]*?src="([^"]+)"/gi;
type Q = Record<string, unknown>;
function srcsOf(q: Q): string[] {
  const parts: string[] = [];
  if (typeof q.question === "string") parts.push(q.question);
  if (Array.isArray(q.options)) parts.push(...(q.options as string[]));
  if (Array.isArray(q.statements)) parts.push(...(q.statements as { text?: string }[]).map((s) => s.text ?? ""));
  return parts.flatMap((p) => [...p.matchAll(IMG_RE)].map((m) => m[1])).filter((s) => !s.startsWith("data:"));
}

type Use = { nguon: "bank" | "de"; id: number; idx?: number };
const uses = new Map<string, Use[]>();
const add = (src: string, u: Use) => { const a = uses.get(src) ?? []; a.push(u); uses.set(src, a); };
for (let from = 0; ; from += 1000) {
  const { data, error } = await sb.from("question_bank").select("id, question").eq("archived", false)
    .or("question->>question.imatch.<img,question->>options.imatch.<img,question->>statements.imatch.<img")
    .order("id").range(from, from + 999);
  if (error) { console.error(error.message); process.exit(1); }
  for (const r of data ?? []) srcsOf(r.question as Q).forEach((s) => add(s, { nguon: "bank", id: r.id }));
  process.stderr.write(`\rngân hàng: ${uses.size} ảnh`);
  if (!data || data.length < 1000) break;
}
process.stderr.write("\n");
const ids: number[] = [];
for (let from = 0; ; from += 1000) {
  const { data, error } = await sb.from("exams").select("id").order("id").range(from, from + 999);
  if (error) { console.error(error.message); process.exit(1); }
  ids.push(...(data ?? []).map((r) => r.id));
  if (!data || data.length < 1000) break;
}
let k = 0;
await Promise.all(Array.from({ length: 6 }, async () => {
  for (;;) {
    const id = ids[k++]; if (id === undefined) return;
    for (let t = 0; t < 3; t++) {
      const { data, error } = await sb.from("exams").select("questions").eq("id", id).single();
      if (error) { await new Promise((r) => setTimeout(r, 1000)); continue; }
      ((data?.questions ?? []) as Q[]).forEach((q, i) => srcsOf(q).forEach((s) => add(s, { nguon: "de", id, idx: i + 1 })));
      break;
    }
    process.stderr.write(`\rđề ${k}/${ids.length}, ${uses.size} ảnh`);
  }
}));
process.stderr.write("\n");

type M = { src: string; w: number; h: number; bg: number; flat: number; ink: number; color: number; loai: string };
async function measure(src: string): Promise<M | { src: string; loi: string }> {
  for (let t = 0; ; t++) {
    try {
      const full = src.startsWith("http") ? src : SITE + src;
      const res = await fetch(full, { signal: AbortSignal.timeout(30000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      const img = sharp(buf).flatten({ background: "#ffffff" });
      const meta = await sharp(buf).metadata();
      const { data, info } = await img.resize({ width: 1600, withoutEnlargement: true }).removeAlpha().toColourspace("srgb").raw().toBuffer({ resolveWithObject: true });
      const { width: w, height: h, channels: c } = info;
      const g = (i: number) => (data[i * c] * 299 + data[i * c + 1] * 587 + data[i * c + 2] * 114) / 1000;
      const cnt = new Map<number, number>();
      const bump = (i: number) => { const b = g(i) >> 3; cnt.set(b, (cnt.get(b) ?? 0) + 1); };
      for (let x = 0; x < w; x++) { bump(x); bump((h - 1) * w + x); }
      for (let y = 0; y < h; y++) { bump(y * w); bump(y * w + w - 1); }
      const bg = ([...cnt.entries()].sort((a, b) => b[1] - a[1])[0][0] << 3) + 4;
      let flat = 0, ink = 0, color = 0;
      for (let i = 0; i < w * h; i++) {
        const d = Math.abs(g(i) - bg);
        if (d <= 16) flat++;
        if (d > 40) ink++;
        const r = data[i * c], gg = data[i * c + 1], b = data[i * c + 2];
        if (Math.max(r, gg, b) - Math.min(r, gg, b) > 50) color++;
      }
      const n = w * h;
      const loai = ink / n < 0.0005 ? "trang" : bg < 100 ? "toi" : bg <= 235 && flat / n >= 0.35 ? "xam" : "ok";
      return { src, w: meta.width ?? w, h: meta.height ?? h, bg, flat: flat / n, ink: ink / n, color: color / n, loai };
    } catch (e) {
      if (t >= 2) return { src, loi: (e as Error).message };
      await new Promise((r) => setTimeout(r, 1500));
    }
  }
}
const srcs = [...uses.keys()];
const out: M[] = [], errs: { src: string; loi: string }[] = [];
let p = 0, done = 0;
await Promise.all(Array.from({ length: 32 }, async () => {
  for (;;) {
    const s = srcs[p++]; if (!s) return;
    const r = await measure(s);
    if ("loi" in r) errs.push(r); else out.push(r);
    if (++done % 50 === 0) process.stderr.write(`\rđo ${done}/${srcs.length}`);
  }
}));
process.stderr.write("\n");

const dir = path.join(scriptDir, "data", "kiem-ke-anh-ngan-hang");
const hits = out.filter((m) => m.loai !== "ok").sort((a, b) => a.loai.localeCompare(b.loai) || a.bg - b.bg)
  .map((m) => ({ ...m, uses: uses.get(m.src)! }));
fs.writeFileSync(path.join(dir, "anh-nen-xam.json"), JSON.stringify({ tong: srcs.length, hits, errs: errs.map((e) => ({ ...e, uses: uses.get(e.src) })) }, null, 1));
const by = (l: string) => hits.filter((h) => h.loai === l);
const where = (u: Use[]) => u.slice(0, 4).map((x) => (x.nguon === "bank" ? `NH ${x.id}` : `đề ${x.id} c${x.idx}`)).join(", ") + (u.length > 4 ? ` …(+${u.length - 4})` : "");
const md = [`# Ảnh trắng / nền xám`, "", `Quét ${srcs.length} file ảnh. Trắng ${by("trang").length}, nền xám ${by("xam").length}, nền tối ${by("toi").length}, lỗi tải ${errs.length}.`, "",
  "| Loại | Nền | Phẳng | Nét | Màu | Khung | Dùng ở | Ảnh |", "|---|---|---|---|---|---|---|---|",
  ...hits.map((h) => `| ${h.loai} | ${h.bg} | ${Math.round(h.flat * 100)}% | ${(h.ink * 100).toFixed(2)}% | ${(h.color * 100).toFixed(1)}% | ${h.w}×${h.h} | ${where(h.uses)} | ${h.src} |`),
  "", "## Lỗi tải", ...errs.map((e) => `- ${e.loi} · ${where(uses.get(e.src)!)} · ${e.src}`)].join("\n");
fs.writeFileSync(path.join(dir, "anh-nen-xam.md"), md + "\n");
console.log(md.split("\n").slice(0, 3).join("\n"));
