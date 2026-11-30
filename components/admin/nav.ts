import {
  BookOpen,
  Bug,
  ClipboardList,
  Database,
  FileEdit,
  FileUp,
  Gauge,
  GraduationCap,
  LayoutDashboard,
  Map,
  Megaphone,
  MessageSquare,
  School,
  SquarePen,
  Tags,
  Trophy,
  UserCheck,
  UserCog,
  Users,
  Video,
  type LucideIcon,
} from "lucide-react";

export type AdminArea = "thpt" | "cttc";

export const AREA_LABEL: Record<AdminArea, string> = { thpt: "THPT – THCS", cttc: "CTTC" };
export const AREA_ENTRY: Record<AdminArea, string> = {
  thpt: "/quan-tri/bai-hoc",
  cttc: "/quan-tri/cnc-bai-hoc",
};

export interface AdminNavItem {
  href: string;
  label: string;
  /** Mô tả ngắn, dùng ở thẻ hành động nhanh trên trang Tổng quan. */
  desc?: string;
  icon: LucideIcon;
  /** Link rời khỏi khu quản trị (ví dụ /dashboard). */
  external?: boolean;
}

export const AREA_ITEMS: Record<AdminArea, AdminNavItem[]> = {
  thpt: [
    { href: "/dashboard-thpt", label: "Lớp đang dạy", desc: "Theo dõi học sinh, điểm danh, ghi danh theo lớp", icon: LayoutDashboard, external: true },
    { href: "/quan-tri/bai-hoc", label: "Bài học", desc: "Chương, bài và các mục trong bài", icon: BookOpen },
    { href: "/quan-tri/dang-de", label: "Đăng đề kiểm tra", desc: "Dán đề kiểu Azota rồi đăng thẳng vào bài", icon: SquarePen },
    { href: "/quan-tri/sua-de", label: "Sửa đề đã đăng", desc: "Tìm và chỉnh sửa nội dung, đáp án của đề đã có", icon: FileEdit },
    { href: "/quan-tri/nhap-bai", label: "Nhập bài (LaTeX)", desc: "Đăng trọn bài học từ gói JSON", icon: FileUp },
    { href: "/quan-tri/ngan-hang-cau-hoi", label: "Ngân hàng câu hỏi", desc: "Tra cứu và tái sử dụng câu hỏi", icon: Database },
    { href: "/quan-tri/chu-de", label: "Chủ đề câu hỏi", desc: "Yêu cầu cần đạt và nhãn phân loại", icon: Tags },
    { href: "/quan-tri/xep-hang", label: "Xếp hạng & danh hiệu", desc: "Mùa RP, ngưỡng bậc, bài tính RP, danh hiệu", icon: Trophy },
    { href: "/quan-tri/du-doan-clip", label: "Dự đoán ở khung video", desc: "Số lượt chọn A–D theo lớp, từng khung thí nghiệm", icon: Gauge },
    { href: "/quan-tri/lo-trinh", label: "Lộ trình học sinh", desc: "Chương – bài mỗi lớp: đã mở, đang ẩn, chưa soạn", icon: Map },
    { href: "/quan-tri/lop-hoc", label: "Lớp học", desc: "Mở lớp, duyệt yêu cầu vào lớp", icon: School },
    { href: "/quan-tri/hoc-sinh", label: "Học sinh", desc: "Tài khoản học sinh và lớp đang theo", icon: GraduationCap },
    { href: "/quan-tri/hsg-cham-bai", label: "Chấm nhanh HSG 9", desc: "Nhập đáp án pretest/kiểm tra giấy, AI chấm tự luận", icon: ClipboardList },
  ],
  cttc: [
    { href: "/quan-tri/cnc-bai-hoc", label: "Bài học", desc: "Nội dung, tài nguyên và điều kiện mở bài", icon: BookOpen },
    { href: "/quan-tri/cnc-video", label: "Video bài giảng", desc: "Đăng video YouTube cho từng bài", icon: Video },
    { href: "/quan-tri/cnc-dang-de", label: "Đăng đề kiểm tra", desc: "Dán đề kiểu Azota rồi đăng vào ngân hàng CNC", icon: SquarePen },
    { href: "/quan-tri/cnc-sua-de", label: "Sửa đề đã đăng", desc: "Sửa nội dung, đáp án, lời giải của đề CNC, AVCN, WorldSkills", icon: FileEdit },
    { href: "/quan-tri/cnc-mo-lop", label: "Mở lớp mới", desc: "Tạo lớp học phần (CNC, Anh văn CN…), xem mã vào lớp", icon: School },
    // Mở lớp học phần mới + nhập danh sách sinh viên nằm ở tab "Danh sách lớp" của dashboard.
    { href: "/dashboard", label: "Lớp học phần & sinh viên", desc: "Mở lớp, nhập danh sách sinh viên", icon: Users, external: true },
    { href: "/quan-tri/tinh-trang-may", label: "Tình trạng máy", desc: "Máy hư, người sửa, thời gian chờ", icon: Gauge },
    { href: "/quan-tri/abet", label: "ABET — dữ liệu PI", desc: "Link nộp cho chủ PI, tiến độ, % đạt theo PI/SO", icon: ClipboardList },
  ],
};

export const SHARED_ITEMS: AdminNavItem[] = [
  { href: "/quan-tri/tro-giang", label: "Trợ giảng", desc: "Duyệt buổi, chấm điểm & lương tháng, video, giờ cả đội", icon: UserCheck },
  { href: "/quan-tri/phan-cong-giang-vien", label: "Phân công giảng viên", desc: "Gán khu vực quản trị cho giảng viên", icon: UserCog },
  { href: "/quan-tri/tin-nhan", label: "Tin nhắn", desc: "Gửi và đọc tin nhắn với học sinh", icon: MessageSquare },
  { href: "/quan-tri/bai-dang", label: "Thông báo / học liệu", desc: "Bài đăng hiển thị cho học sinh", icon: Megaphone },
  { href: "/quan-tri/bao-loi", label: "Báo lỗi & góp ý", desc: "Lỗi và đề xuất tính năng gửi từ nút nổi trên web", icon: Bug },
];

export const OVERVIEW_ITEM: AdminNavItem = {
  href: "/quan-tri",
  label: "Tổng quan",
  icon: LayoutDashboard,
};

const ALL_ITEMS = [OVERVIEW_ITEM, ...AREA_ITEMS.thpt, ...AREA_ITEMS.cttc, ...SHARED_ITEMS];

/** Khu vực mà một đường dẫn thuộc về — quyết định tông màu của shell. */
export function areaOfPath(pathname: string): AdminArea | null {
  if (AREA_ITEMS.thpt.some((item) => pathname.startsWith(item.href) && item.href !== "/dashboard")) return "thpt";
  if (pathname.startsWith("/quan-tri/cnc-") || pathname.startsWith("/quan-tri/tinh-trang-may") || pathname.startsWith("/quan-tri/abet")) return "cttc";
  return null;
}

/** Tiêu đề hiện ở thanh trên — lấy mục khớp dài nhất để route con vẫn có tên. */
export function titleOfPath(pathname: string): string {
  const match = ALL_ITEMS.filter((item) => pathname === item.href || pathname.startsWith(`${item.href}/`)).sort(
    (a, b) => b.href.length - a.href.length,
  )[0];
  return match?.label ?? "Quản trị";
}
