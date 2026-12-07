// Tách phản hồi thầy của trang duyệt GOM (quyet-nhom-gom-duyet.mts) về từng đợt phong-cach-bo.
//   npx tsx scripts/quyet-nhom-tach-phan-hoi.mts _quyet-nhom-l12 [<file phan-hoi.json tải về>]   # DRY: thống kê
//   npx tsx scripts/quyet-nhom-tach-phan-hoi.mts _quyet-nhom-l12 [<file>] --ghi                   # chép vào <thư mục>/duyet/phan-hoi.json + <đợt>/duyet/phan-hoi.json
// Không đụng DB. Sau đó (22h–6h):
//   - "Bỏ": npx tsx scripts/ap-dung-duyet.mts scripts/data/phong-cach-bo/<thư mục>/duyet   (đọc items.json gom, ẩn một lượt)
//   - "Sửa theo đề xuất": mỗi đợt có câu → ap-dung-phong-cach-bo.mts <đợt> --apply --duyet
//   - Câu "Sửa theo đề xuất" thuộc nhóm máy chặn / RPC từ chối → script in danh sách: máy sẽ chặn lại, Claude sửa tay.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const d = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(d, "data", "phong-cach-bo");
const sub = process.argv[2];
const GHI = process.argv.includes("--ghi");
const qd = path.join(root, sub, "duyet");
const src = process.argv.slice(3).find((x) => !x.startsWith("--")) ?? path.join(qd, "phan-hoi.json");
const rd = (f: string) => JSON.parse(fs.readFileSync(f, "utf8"));
const NGAY = new Date().toISOString().slice(0, 10);
const items = rd(path.join(qd, "items.json")) as { id: number; dot: string; ghiChu: string }[];
const fb = rd(src).items as Record<string, { action?: string; note?: string }>;
const dem: Record<string, number> = {};
const theoDot = new Map<string, [number, { action: string; note?: string }][]>();
const tay: string[] = [];
for (const it of items) {
  const f = fb[it.id];
  const a = f?.action ?? "chưa quyết";
  const nhom = /^\[([^\]]+)\]/.exec(it.ghiChu)?.[1] ?? "?";
  dem[`${a} · ${nhom}`] = (dem[`${a} · ${nhom}`] ?? 0) + 1;
  if (!f?.action) continue;
  if (f.action === "de_xuat" && /máy chặn|RPC/.test(nhom)) tay.push(`#${it.id} ${it.dot} [${nhom}]`);
  if (f.action === "y_thay") tay.push(`#${it.id} ${it.dot} Ý THẦY: ${f.note ?? ""}`);
  theoDot.set(it.dot, [...(theoDot.get(it.dot) ?? []), [it.id, { action: f.action, note: `${NGAY} duyệt gom${f.note ? ": " + f.note : ""}` }]]);
}
console.log(Object.entries(dem).sort().map(([k, v]) => `  ${k}: ${v}`).join("\n"));
console.log(`Đợt có phản hồi: ${theoDot.size}. Câu "Sửa theo đề xuất" ở đợt: ${[...theoDot].filter(([, a]) => a.some(([, x]) => x.action === "de_xuat")).map(([k]) => k).join(" ")}`);
if (tay.length) console.log(`Claude xử lý tay (${tay.length}):\n  ` + tay.join("\n  "));
if (!GHI) process.exit(0);
if (path.resolve(src) !== path.resolve(qd, "phan-hoi.json")) fs.copyFileSync(src, path.join(qd, "phan-hoi.json"));
for (const [dot, arr] of theoDot) {
  const fp = path.join(root, dot, "duyet", "phan-hoi.json");
  const pf = fs.existsSync(fp) ? rd(fp) : { batch: "duyet", items: {} };
  for (const [id, v] of arr) pf.items[id] = v;
  pf.savedAt = new Date().toISOString();
  fs.writeFileSync(fp, JSON.stringify(pf, null, 1));
}
console.log(`Đã ghi phan-hoi.json cho ${theoDot.size} đợt.`);
