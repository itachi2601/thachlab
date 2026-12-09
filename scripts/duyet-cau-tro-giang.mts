// Trợ giảng duyệt câu ngân hàng trên web (/tro-giang/duyet-cau, bảng bank_review_items).
//   npx tsx scripts/duyet-cau-tro-giang.mts nap _quyet-nhom-l12            # nạp <thư mục>/duyet/items.json (chụp câu hiện tại), không ghi đè lựa chọn đã có
//   npx tsx scripts/duyet-cau-tro-giang.mts bao _quyet-nhom-l12            # gửi thông báo trong web cho trợ giảng đang hoạt động
//   npx tsx scripts/duyet-cau-tro-giang.mts lay _quyet-nhom-l12            # lấy lựa chọn về <thư mục>/duyet/phan-hoi.json + thống kê theo người duyệt
// Sau "lay": quyet-nhom-tach-phan-hoi.mts <thư mục> --ghi → ap-dung-duyet.mts (Bỏ) + ap-dung-phong-cach-bo.mts <đợt> --apply --duyet;
// rồi "xong <thư mục>" đánh dấu applied_at cho câu đã áp dụng (khoá sửa).
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const d = path.dirname(fileURLToPath(import.meta.url));
const env = (k: string) =>
  process.env[k] ?? fs.readFileSync(path.resolve(d, "..", ".env.local"), "utf8").split("\n").find((l) => l.startsWith(`${k}=`))?.slice(k.length + 1).trim();
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL")!, env("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const [cmd, batch] = process.argv.slice(2);
if (!cmd || !batch) { console.error("Cần <nap|bao|lay|xong> <thư mục _quyet-nhom-…>"); process.exit(1); }
const qd = path.join(d, "data", "phong-cach-bo", batch, "duyet");
// Tiền tố đợt → chương SGK (đợt l12-c2 = chương 1 …).
const CHUONG: Record<string, string> = {
  "l12-c2": "Ch.1 Vật lí nhiệt",
  "l12-c3": "Ch.2 Khí lí tưởng",
  "l12-c4": "Ch.3 Từ trường",
  "l12-c5": "Ch.4 Vật lí hạt nhân",
};

if (cmd === "nap") {
  const items = JSON.parse(fs.readFileSync(path.join(qd, "items.json"), "utf8")) as { id: number; dot: string; ghiChu: string; deXuatQ?: unknown }[];
  const cu = new Map<number, unknown>();
  const ids = items.map((x) => x.id);
  for (let i = 0; i < ids.length; i += 200) {
    const { data, error } = await sb.from("question_bank").select("id, question, archived").in("id", ids.slice(i, i + 200));
    if (error) throw error;
    for (const r of data!) if (!r.archived) cu.set(r.id, r.question);
  }
  const rows = items
    .filter((x) => cu.has(x.id))
    .map((x) => ({
      batch,
      question_id: x.id,
      dot: x.dot,
      chuong: CHUONG[x.dot.slice(0, 6)] ?? x.dot,
      nhom: /^\[([^\]]+)\]/.exec(x.ghiChu)?.[1] ?? "khác",
      ghi_chu: x.ghiChu,
      cu: cu.get(x.id),
      de_xuat: x.deXuatQ ?? null,
    }));
  for (let i = 0; i < rows.length; i += 100) {
    const { error } = await sb.from("bank_review_items").upsert(rows.slice(i, i + 100), { onConflict: "batch,question_id", ignoreDuplicates: true });
    if (error) throw error;
  }
  const { count } = await sb.from("bank_review_items").select("id", { count: "exact", head: true }).eq("batch", batch);
  console.log(`Nạp ${rows.length}/${items.length} câu (bỏ ${items.length - rows.length} câu đã lưu trữ). Trong bảng: ${count}.`);
} else if (cmd === "bao") {
  const { data: tas, error } = await sb.from("ta_assistants").select("user_id, short_name").eq("active", true).not("user_id", "is", null);
  if (error) throw error;
  const { count } = await sb.from("bank_review_items").select("id", { count: "exact", head: true }).eq("batch", batch).is("action", null);
  const rows = tas!.map((t) => ({
    user_id: t.user_id,
    kind: "ta_duyet_cau",
    title: "Duyệt câu hỏi ngân hàng Vật lí 12",
    body: `Có ${count} câu cần trợ giảng giải lại và chọn cách xử lý, chia theo chương. Lựa chọn lưu ngay trên web.`,
    href: "/tro-giang/duyet-cau",
  }));
  const { error: e2 } = await sb.from("notifications").insert(rows);
  if (e2) throw e2;
  console.log(`Đã gửi thông báo cho ${rows.length} trợ giảng: ${tas!.map((t) => t.short_name).join(", ")}`);
} else if (cmd === "lay") {
  const all: { question_id: number; action: string | null; note: string | null; decided_by: string | null }[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await sb.from("bank_review_items").select("question_id, action, note, decided_by").eq("batch", batch).is("applied_at", null).range(from, from + 999);
    if (error) throw error;
    all.push(...data!);
    if (data!.length < 1000) break;
  }
  const items: Record<number, { action: string; note?: string }> = {};
  const nguoi: Record<string, number> = {};
  for (const r of all) {
    if (!r.action) continue;
    items[r.question_id] = { action: r.action, ...(r.note ? { note: r.note } : {}) };
    nguoi[r.decided_by ?? "?"] = (nguoi[r.decided_by ?? "?"] ?? 0) + 1;
  }
  const { data: ps } = await sb.from("profiles").select("id, full_name").in("id", Object.keys(nguoi).filter((x) => x !== "?"));
  const ten = new Map((ps ?? []).map((p) => [p.id, p.full_name]));
  fs.writeFileSync(path.join(qd, "phan-hoi.json"), JSON.stringify({ batch: "duyet", nguon: "tro-giang/duyet-cau", savedAt: new Date().toISOString(), items }, null, 1));
  console.log(`Đã quyết ${Object.keys(items).length}/${all.length} câu → ${path.relative(process.cwd(), qd)}/phan-hoi.json`);
  console.log(Object.entries(nguoi).map(([k, v]) => `  ${ten.get(k) ?? k}: ${v}`).join("\n"));
} else if (cmd === "xong") {
  const pf = JSON.parse(fs.readFileSync(path.join(qd, "phan-hoi.json"), "utf8"));
  const ids = Object.keys(pf.items).map(Number);
  for (let i = 0; i < ids.length; i += 200) {
    const { error } = await sb.from("bank_review_items").update({ applied_at: new Date().toISOString() }).eq("batch", batch).in("question_id", ids.slice(i, i + 200)).is("applied_at", null);
    if (error) throw error;
  }
  console.log(`Đánh dấu đã áp dụng ${ids.length} câu.`);
}
