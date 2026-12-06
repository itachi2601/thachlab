// Thầy "quyết theo nhóm" cho các đợt rà phong cách đề Bộ (skill cap-nhat-ngan-hang-phong-cach-bo) thay vì duyệt từng câu.
//   npx tsx scripts/quyet-nhom-phong-cach-bo.mts <tiền tố đợt, vd l12-> --an-trung            # DRY: liệt kê câu trùng sẽ ẩn
//   npx tsx scripts/quyet-nhom-phong-cach-bo.mts <tiền tố> --an-trung --apply                # ẩn (archived) + ghi phan-hoi.json từng đợt
// --an-trung: chỉ câu agent đề nghị ẩn VÌ TRÙNG Ý và nêu id câu giữ lại. Bảo đảm câu giữ lại không bị ẩn theo:
//   theo chuỗi giữ (A giữ B, B giữ C → ẩn A, B nếu C còn); vòng (A giữ B, B giữ A) → không ẩn ai; câu giữ đã lưu trữ → không ẩn.
// Đợt đã có phan-hoi.json do thầy duyệt tay (không có "nguon") thì bỏ qua. Sao lưu scripts/logs/quyet-nhom-<giờ>.backup.json.
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const d = path.dirname(fileURLToPath(import.meta.url));
const env = (k: string) =>
  process.env[k] ?? fs.readFileSync(path.resolve(d, "..", ".env.local"), "utf8").split("\n").find((l) => l.startsWith(`${k}=`))?.slice(k.length + 1).trim();
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL")!, env("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const prefix = process.argv[2] ?? "";
const APPLY = process.argv.includes("--apply");
if (!prefix || !process.argv.includes("--an-trung")) { console.error("Cần <tiền tố> --an-trung"); process.exit(1); }
const h = new Date().getHours();
if (APPLY && h >= 6 && h < 22 && !process.argv.includes("--ngay")) { console.error("--apply chỉ chạy 22h–6h (thêm --ngay nếu thầy cho phép)"); process.exit(1); }

const root = path.join(d, "data", "phong-cach-bo");
const NGAY = new Date().toISOString().slice(0, 10);
type It = { id: number; ghiChu?: string };
// Id câu giữ: ưu tiên "giữ (lại) (câu) #id"; không có thì "trùng … với (câu) id". Bỏ số kèm đơn vị (15 dm³, 100 J…).
const DV = String.raw`(?![\d,.]*\s*(?:°|J\b|K\b|g\b|kg|m\b|m³|W\b|s\b|%|dm|kJ|cm|N\b|Pa|lần|mol|V\b|A\b|Hz|T\b))`;
function idGiu(r: string): number | null {
  const g = r.match(new RegExp(String.raw`giữ(?: lại)?:?(?: câu)?(?: id)?\s*#?(\d{2,8})` + DV, "i"));
  if (g) return Number(g[1]);
  const t = r.match(new RegExp(String.raw`trùng[^.;]{0,40}?(?:với|id)(?: câu)?\s*#?(\d{2,8})` + DV, "i"));
  return t ? Number(t[1]) : null;
}
const keep = new Map<number, number>(); // id ẩn → id giữ
const dotOf = new Map<number, string>();
const lyDo = new Map<number, string>();
for (const dot of fs.readdirSync(root).filter((x) => x.startsWith(prefix)).sort()) {
  const fi = path.join(root, dot, "duyet", "items.json");
  if (!fs.existsSync(fi)) continue;
  const fp = path.join(root, dot, "duyet", "phan-hoi.json");
  const old = fs.existsSync(fp) ? JSON.parse(fs.readFileSync(fp, "utf8")) : null;
  if (old && !old.nguon) { console.log(`${dot}: có phan-hoi.json thầy duyệt tay → bỏ qua`); continue; }
  for (const it of JSON.parse(fs.readFileSync(fi, "utf8")) as It[]) {
    const g = it.ghiChu ?? "";
    if (!g.startsWith("ĐỀ NGHỊ BỎ")) continue;
    const r = g.split(" · ").slice(2).join(" · ");
    if (!/trùng/i.test(r)) continue;
    const k = idGiu(r);
    if (!k || k === it.id) continue;
    keep.set(it.id, k);
    dotOf.set(it.id, dot);
    lyDo.set(it.id, r);
  }
}
// Giải chuỗi giữ, bỏ vòng.
const hide = new Set(keep.keys());
const vong: number[] = [];
let doi = true;
while (doi) {
  doi = false;
  for (const id of [...hide]) {
    const seen = new Set<number>([id]);
    let k = keep.get(id)!;
    while (hide.has(k) && !seen.has(k)) { seen.add(k); k = keep.get(k)!; }
    if (hide.has(k)) { for (const s of seen) if (hide.delete(s)) vong.push(s); doi = true; break; }
  }
}
const cuoi = (id: number) => { let k = keep.get(id)!; while (hide.has(k)) k = keep.get(k)!; return k; };
// Kiểm DB: câu giữ còn sống, câu ẩn chưa lưu trữ.
const ids = [...new Set([...hide, ...[...hide].map(cuoi)])];
const st = new Map<number, boolean>();
for (let i = 0; i < ids.length; i += 300) {
  const { data, error } = await sb.from("question_bank").select("id, archived").in("id", ids.slice(i, i + 300));
  if (error) { console.error(error.message); process.exit(1); }
  for (const r of data!) st.set(r.id, r.archived);
}
const giuChet: number[] = [], daAn: number[] = [];
for (const id of [...hide]) {
  const k = cuoi(id);
  if (st.get(k) !== false) { hide.delete(id); giuChet.push(id); continue; }
  if (st.get(id) !== false) { hide.delete(id); daAn.push(id); }
}
const theoDot: Record<string, number> = {};
for (const id of hide) theoDot[dotOf.get(id)!] = (theoDot[dotOf.get(id)!] ?? 0) + 1;
console.log(`Đề nghị ẩn vì trùng có id giữ: ${keep.size} · SẼ ẨN ${hide.size} · vòng (giữ cả) ${vong.length} · câu giữ đã lưu trữ/không còn ${giuChet.length} · đã ẩn sẵn ${daAn.length}`);
console.log(Object.entries(theoDot).map(([a, b]) => `${a} ${b}`).join(" · "));
if (vong.length) console.log("Vòng:", vong.join(", "));
if (giuChet.length) console.log("Câu giữ không còn:", giuChet.map((i) => `${i}→${cuoi(i)}`).join(", "));
if (!APPLY) process.exit(0);

const list = [...hide];
const backup = path.join(d, "logs", `quyet-nhom-${prefix.replace(/\W/g, "")}-an-trung-${new Date().toISOString().replace(/[:.]/g, "-")}.backup.json`);
fs.mkdirSync(path.dirname(backup), { recursive: true });
fs.writeFileSync(backup, JSON.stringify(list.map((id) => ({ id, giu: cuoi(id), dot: dotOf.get(id), archived_truoc: false }))));
for (let i = 0; i < list.length; i += 200) {
  const lo = list.slice(i, i + 200);
  const { error } = await sb.from("question_bank").update({ archived: true, note: `${NGAY} phong-cach-bo quyết theo nhóm: trùng ý` }).in("id", lo).eq("archived", false);
  if (error) { console.error(`Lô ${i}: ${error.message}`); process.exit(1); }
  await new Promise((r) => setTimeout(r, 1500));
}
for (const [dot, n] of Object.entries(theoDot)) {
  const fp = path.join(root, dot, "duyet", "phan-hoi.json");
  const pf = fs.existsSync(fp) ? JSON.parse(fs.readFileSync(fp, "utf8")) : { batch: "duyet", items: {} };
  pf.nguon = `Thầy quyết theo nhóm ${NGAY}: chỉ ẩn câu trùng ý; viết lại/sửa qua kiem-code rồi ghi; hỏi thầy → agent xem hình giải lại; tên định luật khí theo SGK 2018`;
  pf.savedAt = new Date().toISOString();
  for (const id of list.filter((x) => dotOf.get(x) === dot)) pf.items[id] = { action: "bo", note: `${NGAY}: quyết theo nhóm — trùng ý, giữ #${cuoi(id)}` };
  fs.writeFileSync(fp, JSON.stringify(pf, null, 1));
  console.log(`${dot}: ghi phan-hoi.json (+${n} bo)`);
}
const { count } = await sb.from("question_bank").select("id", { count: "exact", head: true }).in("id", list.slice(0, 300)).eq("archived", true);
console.log(`Đã ẩn ${list.length} câu. Kiểm lại 300 câu đầu: ${count} archived. Sao lưu ${path.relative(process.cwd(), backup)}`);
