// Gom các câu L12 còn phải thầy quyết sau "quyết theo nhóm" thành MỘT lô duyệt (dùng lap-duyet-html.mts).
//   npx tsx scripts/quyet-nhom-gom-duyet.mts _quyet-nhom-l12      # chạy SAU khi đã ghi DB + dry-run lại từng đợt (items.json mỗi đợt = câu còn treo)
// Lấy mọi id trong <đợt>/duyet/items.json chưa có action "bo"/"de_xuat" (hoặc "de_xuat" mà máy chặn) → <thư mục>/duyet/items.json,
// ghi chú = lý do kiem-code chê / agent giải lại + ghi chú máy. Có thêm trường "dot" để chia phản hồi về đúng đợt.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const d = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(d, "data", "phong-cach-bo");
const sub = process.argv[2];
const qd = path.join(root, sub);
const pre = sub.replace("_quyet-nhom-", "") + "-";
const rd = (f: string) => JSON.parse(fs.readFileSync(f, "utf8"));
const chan = new Map<number, { nguon: string; ly_do: string }>((fs.existsSync(path.join(qd, "chan.json")) ? rd(path.join(qd, "chan.json")) : []).map((x: { id: number }) => [x.id, x]));
// rpc-tu-choi.json: [{id, ly_do}] câu đã duyệt nhưng RPC không nhận (trùng/not_in_bank) — lấy từ log ghi-db.
const rpc = new Map<number, string>((fs.existsSync(path.join(qd, "rpc-tu-choi.json")) ? rd(path.join(qd, "rpc-tu-choi.json")) : []).map((x: { id: number; ly_do: string }) => [x.id, x.ly_do]));
const out: Record<string, unknown>[] = [];
const dem: Record<string, number> = {};
for (const dot of fs.readdirSync(root).filter((x) => x.startsWith(pre)).sort()) {
  const fi = path.join(root, dot, "duyet", "items.json");
  if (!fs.existsSync(fi)) continue;
  const fp = path.join(root, dot, "duyet", "phan-hoi.json");
  const pf = fs.existsSync(fp) ? rd(fp).items : {};
  for (const it of rd(fi)) {
    const a = pf[it.id]?.action;
    const may = /MÁY BÁO: (.*)$/.exec(it.ghiChu ?? "")?.[1] ?? "";
    const chanMay = a === "de_xuat" && may.split("; ").some((x: string) => !x.startsWith("'sua'"));
    const r = rpc.get(it.id);
    if (a === "bo" || (a === "de_xuat" && !chanMay && !r)) continue;
    // Thầy chốt 6/12 "chỉ ẩn câu trùng": đề nghị ẩn vì lý do khác để lại (không đưa vào trang duyệt này).
    if (!r && !chanMay && !chan.has(it.id) && String(it.ghiChu).startsWith("ĐỀ NGHỊ BỎ")) { dem["đề nghị ẩn không trùng (để sau)"] = (dem["đề nghị ẩn không trùng (để sau)"] ?? 0) + 1; continue; }
    const c = r ? { nguon: "RPC từ chối", ly_do: r } : chan.get(it.id);
    const nhom = r ? "RPC từ chối" : chanMay ? "máy chặn bản đề xuất" : c?.nguon ?? "chưa quyết";
    dem[nhom] = (dem[nhom] ?? 0) + 1;
    out.push({ ...it, dot, ghiChu: `[${nhom}] ${c?.ly_do ? c.ly_do + " · " : ""}${it.ghiChu}` });
  }
}
const od = path.join(qd, "duyet");
fs.mkdirSync(od, { recursive: true });
fs.writeFileSync(path.join(od, "items.json"), JSON.stringify(out, null, 1));
console.log(`Gom ${out.length} câu → ${path.relative(process.cwd(), od)}/items.json`, dem);
