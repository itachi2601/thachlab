// Đợt 2 (01/12/2026): trả lời các đề xuất tính năng. Chỉ UPDATE bug_reports theo id.
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
const env = (k: string) => fs.readFileSync(".env.local", "utf8").split("\n").find((l) => l.startsWith(k + "="))!.slice(k.length + 1).trim();
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"));
const D = "da_xu_ly";
const rows: [number, string][] = [
  [159, "Đã thêm ô 'Tìm tên em…' ở tab Phụ đạo (gõ không dấu cũng được). Trong form ghi buổi ở /tro-giang/ghi cũng có ô tìm tên."],
  [179, "Đã có: trang trợ giảng có link 'Làm thử đề có đáp án' (mọi tháng). Ngoài đề thầy gửi, con gõ tên đề ở mục 'Tìm đề khác của lớp' để làm thử mọi đề đã đăng của lớp, xem đáp án từng câu rồi sang chữa bài."],
  [131, "Đã có sẵn: ở trang /tro-giang, ô 'Tháng' trên cùng đổi được sang tháng trước; bên dưới liệt kê mọi buổi trên lớp và phụ đạo của tháng đó."],
  [122, "Đã sửa: ô tìm đề giờ gõ không dấu, nhiều từ không cần đúng thứ tự (ví dụ 'kiem tra chuong 2'), hoặc gõ mã số đề."],
  [146, "Đã làm: câu em bấm 'Đánh dấu' lúc làm bài sẽ hiện lại ở trang kết quả kèm đúng/sai, để em biết câu lụi nào trúng mà xem lại. Lưu ý: chỉ thấy trên đúng máy em đã làm bài."],
  [163, "Thầy giữ cách mở đáp án sau 2 lượt nộp (hoặc khi đạt điểm đạt) để em tự sửa trước. Nhưng thầy đã sửa: khi xem lại bài, câu trắc nghiệm em chọn sai giờ hiện ghi chú vì sao phương án đó sai."],
  [132, "Ý hay, thầy ghi nhận. Làm bài cùng lúc cả lớp kiểu Kahoot là việc lớn, thầy để vào kế hoạch sau."],
  [147, "Thầy ghi nhận ý bản audio. Hiện chưa làm được; bài lý thuyết có video và hình minh hoạ, em dùng tạm nhé."],
  [150, "Thầy ghi nhận. Bảng xếp hạng giữ tên thật để thầy và lớp nhận ra nhau; em có thể đeo danh hiệu để thể hiện cá tính."],
  [167, "Điểm từng bạn là thông tin riêng nên thầy không mở cho cả lớp xem. Em xem điểm của mình ở mục Kết quả, còn thứ hạng chung ở Xếp hạng."],
];
for (const [id, note] of rows) {
  const { error } = await sb.from("bug_reports").update({ status: D, admin_note: note, updated_at: new Date().toISOString() }).eq("id", id);
  console.log(id, error ? "LỖI " + error.message : "ok");
}
