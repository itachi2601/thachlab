// Ghi admin_note + đổi trạng thái báo lỗi 01/12/2026. Chỉ UPDATE bug_reports theo id.
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
const env = (k: string) => fs.readFileSync(".env.local", "utf8").split("\n").find((l) => l.startsWith(k + "="))!.slice(k.length + 1).trim();
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"));
const D = "da_xu_ly", W = "dang_xu_ly";
const SACH = "Thầy đã nhận góp ý về Sách tập 3 lớp 11 (chỗ ghi chép, cỡ chữ, in đậm, mục lục, tổng hợp kiến thức). Thầy sẽ gom ý của cả lớp để chỉnh bản in sau. Cảm ơn em.";
const rows: [number, string, string][] = [
  [182, D, "Đúng rồi em, câu 28 thiếu dữ kiện 'vật bắt đầu trượt không vận tốc đầu'. Thầy đã bổ sung vào đề. Cảm ơn em."],
  [180, D, "Em nói đúng: 16 câu của bài 14 (giao thoa, sóng điện từ, khe Young…) bị gắn nhầm vào bài Sóng dừng. Thầy đã chuyển về đúng bài; mục Luyện tập Sóng dừng giờ chỉ còn câu sóng dừng."],
  [178, D, "Lúc em báo, đề vừa được đăng nên máy chưa tải kịp. Vài phút sau em đã vào làm được. Nếu còn gặp lại, em tải lại trang giúp thầy."],
  [181, D, "Không phải tội đâu em 😄. Điểm vẫn tính bình thường; chỉ RP (điểm thăng hạng) chưa cộng khi em trả lời nhanh hơn thời gian đọc đề, để tránh bấm đoán. Lần sau em đọc kỹ từng câu là có RP."],
  [139, W, "Em cho thầy biết: lag ở chỗ nào (mở đề, chuyển câu hay nộp bài), em dùng điện thoại gì, wifi hay 4G?"],
  [143, W, "Em chụp giúp thầy màn hình chỗ đáp án đúng/sai khó nhìn (máy em đang để nền sáng hay tối?) để thầy chỉnh đúng chỗ."],
  [183, W, SACH], [184, W, SACH], [185, W, SACH], [186, W, SACH], [187, W, SACH], [188, W, SACH], [189, W, SACH],
];
for (const [id, status, note] of rows) {
  const { error } = await sb.from("bug_reports").update({ status, admin_note: note, updated_at: new Date().toISOString() }).eq("id", id);
  console.log(id, status, error ? "LỖI " + error.message : "ok");
}
