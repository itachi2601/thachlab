// Chuyển câu trong kq-*.json của một đợt phong-cach-bo sang hoi_thay (ca kiem-code chê).
// Dùng: node scripts/chuyen-hoi-thay-pcb.mjs <đợt> <id>:"<lý do>" [...]
import fs from "node:fs";
const [dot, ...args] = process.argv.slice(2);
const dir = `scripts/data/phong-cach-bo/${dot}`;
const want = new Map(args.map((a) => { const i = a.indexOf(":"); return [Number(a.slice(0, i)), a.slice(i + 1)]; }));
for (const f of fs.readdirSync(dir).filter((f) => /^kq-\d+\.json$/.test(f))) {
  const kq = JSON.parse(fs.readFileSync(`${dir}/${f}`, "utf8"));
  let n = 0;
  for (const x of kq) if (want.has(x.id)) { x.ket_luan = "hoi_thay"; x.ly_do = `[kiem-code] ${want.get(x.id)} | ${x.ly_do || ""}`; want.delete(x.id); n++; }
  if (n) { fs.writeFileSync(`${dir}/${f}`, JSON.stringify(kq, null, 1) + "\n"); console.log(`${f}: ${n}`); }
}
if (want.size) { console.error("Không thấy id:", [...want.keys()].join(", ")); process.exit(1); }
