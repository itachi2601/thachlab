// Sinh app/favicon.ico (16, 32, 48px) từ public/brand/logo-mark-nho.svg — bản biểu tượng cho cỡ ≤48px:
// bỏ cung chấm (biến mất dưới 48px), nét chữ T và quả nặng dày hơn. Bản đầy đủ: public/brand/logo-mark.svg.
// Chạy: node scripts/gen-favicon.mjs   (cần sharp trong node_modules)
import sharp from "sharp";
import { readFileSync, writeFileSync, statSync } from "node:fs";

const svg = readFileSync("public/brand/logo-mark-nho.svg");
const sizes = [16, 32, 48];
const pngs = await Promise.all(sizes.map((s) => sharp(svg, { density: 384 }).resize(s, s).png().toBuffer()));

// ICO: header 6 byte + 16 byte mỗi ảnh, dữ liệu PNG nối sau.
const header = Buffer.alloc(6 + 16 * sizes.length);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = header.length;
sizes.forEach((s, i) => {
  const e = 6 + 16 * i;
  header.writeUInt8(s, e);
  header.writeUInt8(s, e + 1);
  header.writeUInt8(0, e + 2);
  header.writeUInt8(0, e + 3);
  header.writeUInt16LE(1, e + 4);
  header.writeUInt16LE(32, e + 6);
  header.writeUInt32LE(pngs[i].length, e + 8);
  header.writeUInt32LE(offset, e + 12);
  offset += pngs[i].length;
});
writeFileSync("app/favicon.ico", Buffer.concat([header, ...pngs]));
console.log("app/favicon.ico", statSync("app/favicon.ico").size, "bytes");
