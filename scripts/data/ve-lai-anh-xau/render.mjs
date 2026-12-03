// node scripts/data/ve-lai-anh-xau/render.mjs 01 [03 ...]  → xem/NN.png (SVG render bằng sharp, như bản sẽ đăng) + xem/NN-ss.png (gốc | mới)
import sharp from "sharp"; import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url";
const dir = path.dirname(fileURLToPath(import.meta.url));
for (const n of process.argv.slice(2)) {
  const svg = fs.readFileSync(path.join(dir, "svg", `${n}.svg`));
  const out = await sharp(svg, { density: 144 }).flatten({ background: "#fff" }).png().toBuffer();
  fs.writeFileSync(path.join(dir, "xem", `${n}.png`), out);
  const a = await sharp(path.join(dir, "goc", `${n}.png`)).flatten({ background: "#fff" }).resize({ height: 500, fit: "inside" }).png().toBuffer();
  const b = await sharp(out).resize({ height: 500, fit: "inside" }).png().toBuffer();
  const ma = await sharp(a).metadata(), mb = await sharp(b).metadata();
  const cmp = await sharp({ create: { width: ma.width + mb.width + 30, height: 500, channels: 3, background: "#ddd" } })
    .composite([{ input: a, left: 0, top: 0 }, { input: b, left: ma.width + 30, top: 0 }]).png().toBuffer();
  fs.writeFileSync(path.join(dir, "xem", `${n}-ss.png`), cmp);
  const m = await sharp(out).metadata(); console.log(n, `${m.width}×${m.height}`, `${(svg.length/1024).toFixed(1)} KB svg`);
}
