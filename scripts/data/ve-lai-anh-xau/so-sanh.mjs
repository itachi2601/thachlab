// node so-sanh.mjs → so-sanh-truoc-sau.webp (trái gốc | phải vẽ lại), 2 cột
import sharp from "sharp"; import fs from "node:fs";
const ns = ["01","03","04","05","06","09","10","11","12","13","14","15","19","20","25","26","30","31","32","34","36"];
const dup = { "15": " (= 16)", "25": " (= 27)", "32": " (= 35)" };
const H = 300, CW = 1000, LH = 34, cells = [];
for (const n of ns) {
  const img = await sharp(`xem/${n}-ss.png`).resize({ height: H, width: CW, fit: "inside" }).png().toBuffer();
  const lab = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${CW}" height="${LH}"><text x="6" y="24" font-family="Arial" font-size="22" font-weight="bold">#${n}${dup[n] ?? ""}  · trái: ảnh cũ · phải: vẽ lại</text></svg>`);
  cells.push([{ input: lab, top: 0, left: 0 }, { input: img, top: LH, left: 0 }]);
}
const rows = Math.ceil(cells.length / 2), RH = H + LH + 24;
const comp = [];
cells.forEach((c, i) => { const L = (i % 2) * (CW + 30), T = Math.floor(i / 2) * RH + 10; for (const x of c) comp.push({ ...x, left: x.left + L + 10, top: x.top + T }); });
await sharp({ create: { width: 2 * CW + 50, height: rows * RH + 20, channels: 3, background: "#fff" } }).composite(comp).webp({ quality: 80 }).toFile("so-sanh-truoc-sau.webp");
console.log("ok", rows * RH);
