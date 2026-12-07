// Gửi lại thông báo "lịch dạy dự kiến" cho trợ giảng — viết lại 07/12/2026.
// Bản 02/12 (scripts/gui-thong-bao-lich-moi.mts) trợ giảng báo đọc không hiểu: viết tắt (T2, 120′, ·),
// dồn nhiều ý một dòng, trang /thong-bao gộp hết xuống dòng thành một đoạn, link artifact riêng tư không mở được.
// Bản này: 2 câu hỏi đánh số, lịch ghi đủ ngay trong tin, không link ngoài.
// Cách gửi: SỬA dòng cũ (kind lich_tro_giang_du_kien) — đổi tiêu đề/nội dung, đánh dấu chưa đọc, đưa lên đầu,
// pushed_at = null để đẩy thông báo điện thoại lại. Trợ giảng chưa có dòng cũ thì thêm mới.
// Mặc định chỉ in bản nháp + người nhận. Thêm --yes để ghi thật.
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";

const env = (k: string) => readFileSync(".env.local", "utf8").match(new RegExp(`^${k}=(.*)$`, "m"))?.[1]?.trim().replace(/^"|"$/g, "");
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL")!, env("SUPABASE_SERVICE_ROLE_KEY")!);
const YES = process.argv.includes("--yes");
const HAN = "thứ Tư 09/12";
const KIND = "lich_tro_giang_du_kien";
const TITLE = `Lịch dạy mới: thầy cần con trả lời 2 câu trước ${HAN}`;

const body = (ten: string) => [
  `${ten} ơi, thầy định đổi lịch dạy Vật lí (ngày bắt đầu thầy sẽ báo sau). Con đọc rồi trả lời thầy 2 câu bên dưới, nhắn Zalo cho thầy trước ${HAN}.`,
  ``,
  `CÂU 1. Con dạy được những buổi nào?`,
  `Thứ Bảy:`,
  `– 8:00 – 10:00 sáng: lớp 10L3`,
  `– 10:00 – 12:00 trưa: lớp 11L4`,
  `– 14:00 – 16:00 chiều: lớp 12L1 (nhóm học tối thứ Tư)`,
  `– 16:00 – 18:00 chiều: phụ đạo`,
  `Chủ nhật:`,
  `– 8:00 – 10:00 sáng: lớp 10L4`,
  `– 10:00 – 12:00 trưa: lớp 11L5`,
  `– 14:00 – 16:00 chiều: lớp 12L1 (nhóm học tối thứ Năm)`,
  `– 16:00 – 18:00 chiều: phụ đạo`,
  `Con trả lời kiểu: "Con nhận sáng thứ Bảy và chiều Chủ nhật."`,
  ``,
  `CÂU 2. Học sinh lớp con phụ trách có đi học được giờ mới không?`,
  `Con hỏi các em (trên lớp hoặc nhóm Zalo lớp). Em nào bị trùng lịch học khác, không đi được cuối tuần, hoặc không tới kịp 17:30 buổi tối thì con ghi tên em và lý do, gửi thầy.`,
  ``,
  `Lịch mới chia như sau:`,
  `– Thứ Hai đến thứ Sáu: thầy dạy bài mới, 17:30 – 19:30 (lớp 12: 19:30 – 21:30).`,
  `– Thứ Bảy, Chủ nhật: con dạy, mỗi buổi 2 tiếng: 30 phút gọi học sinh trả bài, 60 phút sửa bài tập về nhà, 30 phút cho các em làm lại dạng còn sai.`,
  `– Phụ đạo: mỗi nhóm tối đa 4 em do con mời, cuối buổi cho các em làm bài 10 câu.`,
].join("\n");

const { data: tg, error: e1 } = await sb.from("ta_assistants").select("id,user_id,full_name,short_name").eq("active", true);
if (e1) throw e1;
const troGiang = (tg ?? []).filter((t) => t.user_id && !/test/i.test(t.full_name ?? ""));
const thieu = (tg ?? []).filter((t) => !t.user_id).map((t) => t.full_name);
const { data: cu, error: e2 } = await sb.from("notifications").select("id,user_id").eq("kind", KIND).in("user_id", troGiang.map((t) => t.user_id));
if (e2) throw e2;
const cuTheoNguoi = new Map((cu ?? []).map((n) => [n.user_id, n.id]));

console.log("Trợ giảng:", troGiang.map((t) => `${t.short_name || t.full_name}${cuTheoNguoi.has(t.user_id) ? " (sửa tin cũ)" : " (gửi mới)"}`).join(", "));
if (thieu.length) console.log("THIẾU tài khoản (không gửi được):", thieu.join(", "));
console.log(`\nTiêu đề: ${TITLE}\n── Nội dung mẫu ──\n${body(troGiang[0]?.short_name || "Tên")}`);
if (!YES) { console.log("\n(Chạy thử — chưa ghi. Thêm --yes để gửi thật.)"); process.exit(0); }

const now = new Date().toISOString();
let n = 0;
for (const t of troGiang) {
  const ten = t.short_name || t.full_name;
  const row = { title: TITLE, body: body(ten), href: "/thong-bao", read_at: null, pushed_at: null, created_at: now };
  const id = cuTheoNguoi.get(t.user_id);
  const { error } = id
    ? await sb.from("notifications").update(row).eq("id", id)
    : await sb.from("notifications").insert({ ...row, user_id: t.user_id, kind: KIND });
  if (error) { console.log(`✗ ${ten}: ${error.message}`); continue; }
  n++;
}
console.log(`\n✓ Đã gửi ${n}/${troGiang.length} trợ giảng.`);
