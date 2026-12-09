// 09/12/2026: ghi admin_note + trạng thái cho báo lỗi #190–#216. Chỉ UPDATE bug_reports theo id.
// Chạy từ worktree có .env.local: npx tsx scripts/tra-loi-bao-loi-20261209.mts
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
const env = (k: string) => fs.readFileSync(".env.local", "utf8").split("\n").find((l) => l.startsWith(k + "="))!.slice(k.length + 1).trim().replace(/^"|"$/g, "");
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"));

const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const plan: { ids: number[]; status: string; note: string }[] = [
  {
    ids: range(195, 211),
    status: "da_xu_ly",
    note: "Đã sửa (9/12/2026): tài khoản ghi danh lớp học phần bằng mã CNCTM-25C chưa được thêm vào lớp nội dung Công nghệ chế tạo máy 1 nên đề bị chặn. Hệ thống nay tự thêm lớp khi ghi danh; tài khoản này đã vào lớp. Vui lòng mở lại đề để làm bài.",
  },
  {
    ids: [193, 194],
    status: "da_xu_ly",
    note: "Đã chuyển tài khoản sang lớp Các phương pháp gia công phi truyền thống (CĐ CK 25B) và bỏ lớp 12. Vui lòng đăng xuất rồi đăng nhập lại.",
  },
  {
    ids: [216],
    status: "da_xu_ly",
    note: "Cảm ơn báo lỗi. Câu khối lượng riêng chất khí: phương án B gõ sai (mẫu lặp p1), đã sửa thành p2.T2/(p1.T1) và thêm lời giải. Đáp án đúng vẫn là C, điểm bài làm không đổi.",
  },
  {
    ids: [212, 213],
    status: "dang_xu_ly",
    note: "Đã ẩn 4 câu mất hình khỏi Luyện tập bài 6 (Boyle, Charles). Còn 2 câu đọc đồ thị trong đề luyện tập đang chờ bổ sung hình.",
  },
  {
    ids: [215],
    status: "dang_xu_ly",
    note: "Đã thêm mục \"Xem lời giải\" cho từng câu ở khối Câu sai nhiều nhất (tab Phân tích). Bản sửa có hiệu lực sau lần cập nhật web tới.",
  },
  {
    ids: [190, 191],
    status: "dang_xu_ly",
    note: "Đã ghi nhận. Giáo viên sẽ xem lại phạm vi kiến thức của Đề nhanh lớp 10 ngày 29/11.",
  },
  {
    ids: [192],
    status: "dang_xu_ly",
    note: "Tài khoản đang ở lớp Học sinh giỏi & Chuyên Vật lý 9 (mở tại mục Lớp học → HSG & Chuyên Vật lý 9). Nếu vẫn chưa vào được nội dung cần học, vui lòng gửi lại báo lỗi kèm ảnh chụp màn hình.",
  },
  { ids: [214], status: "da_xu_ly", note: "Cảm ơn lời nhắn. Mục này không có lỗi cần xử lý." },
];
for (const p of plan) {
  const { error } = await sb.from("bug_reports").update({ status: p.status, admin_note: p.note, updated_at: new Date().toISOString() }).in("id", p.ids);
  console.log(p.ids.join(","), error ? "LỖI " + error.message : "ok");
}
const { data } = await sb.from("bug_reports").select("id,status").gte("id", 190).lte("id", 216).order("id");
console.log("kiểm lại:", (data ?? []).map((r) => `${r.id}:${r.status}`).join(" "));
