/**
 * Lịch trang trí theo mùa/lễ hội.
 *
 * Quy tắc (docs/QUY-TAC-THIET-KE.md): G2 (cái mới kéo chú ý — chỉ 1 điểm nhấn tĩnh mỗi dịp), M6 (trang trí chỉ ở
 * trang chủ, không ở vùng đọc/làm bài), M3 (dùng token màu nhấn ấm có sẵn, không thêm sắc độ bão hoà), B4 (không
 * chuyển động). Mỗi dịp gắn một câu hỏi Vật lí ngắn để trang trí cũng là nội dung.
 *
 * Site xuất tĩnh (output: export) nên ngày phải tính ở trình duyệt — xem `dipLeHomNay`.
 * Dịp theo âm lịch (Tết, Trung thu) ghi `nam` cụ thể: mỗi năm thêm một dòng mới.
 * Mùa thi TN THPT cố ý KHÔNG có dịp nào (không tạo áp lực đếm ngược).
 */

export type BieuTuongLe = "tuyet" | "lich" | "mai" | "pi" | "trang" | "sach" | "hoa";

export type DipLe = {
  id: string;
  /** "MM-DD", tính theo giờ Việt Nam; `tu` > `den` nghĩa là vắt qua năm mới. */
  tu: string;
  den: string;
  /** Chỉ áp cho năm này (dịp theo âm lịch). Bỏ trống = lặp hằng năm. */
  nam?: number;
  bieuTuong: BieuTuongLe;
  /** Nhãn ngắn: chú thích icon cạnh logo + tiêu đề dải trang chủ. */
  nhan: string;
  /** Câu hỏi Vật lí (tuỳ chọn). */
  hoi?: string;
  /** Giải thích 2–4 câu, hiện khi bấm "Xem giải thích". */
  dap?: string;
  /** Link tuỳ chọn ở cuối dải. */
  link?: { href: string; nhan: string };
};

export const DIP_LE: DipLe[] = [
  {
    id: "giang-sinh-newton",
    tu: "12-20",
    den: "12-26",
    bieuTuong: "tuyet",
    nhan: "Giáng sinh · Sinh nhật Newton",
    hoi: "Isaac Newton sinh ngày 25/12/1642 (theo lịch Julius dùng ở Anh khi đó). Vì sao bông tuyết luôn có 6 cánh?",
    dap:
      "Khi nước đông đặc, các phân tử H₂O liên kết với nhau thành mạng tinh thể hình lục giác, nên tinh thể băng có 6 góc. " +
      "Hơi nước trong không khí bám vào các góc nhô ra nhanh hơn, cánh mọc dài từ 6 góc đó. " +
      "Sáu cánh cùng rơi qua một vùng nhiệt độ và độ ẩm như nhau nên mọc gần giống nhau.",
  },
  {
    id: "tet-duong-lich",
    tu: "12-30",
    den: "01-02",
    bieuTuong: "lich",
    nhan: "Chúc mừng năm mới",
    hoi: "Vì sao cứ 4 năm lại có một năm nhuận?",
    dap:
      "Trái Đất quay hết một vòng quanh Mặt Trời mất khoảng 365,2422 ngày, dư gần 1/4 ngày so với 365 ngày. " +
      "Cứ 4 năm thêm ngày 29/2 để bù phần dư. Vì 1/4 ngày hơi nhiều hơn phần dư thật, năm chia hết cho 100 mà không chia hết cho 400 thì không nhuận.",
  },
  {
    id: "tet-nguyen-dan-2027",
    nam: 2027,
    tu: "01-30",
    den: "02-14",
    bieuTuong: "mai",
    nhan: "Chúc mừng năm mới Đinh Mùi",
    hoi: "Pháo hoa có màu đỏ, xanh, vàng nhờ đâu?",
    dap:
      "Trong thuốc pháo có muối của các kim loại khác nhau. Khi bị đốt nóng, electron trong nguyên tử kim loại nhận năng lượng rồi phát ra ánh sáng có bước sóng đặc trưng: " +
      "stronti cho màu đỏ, bari màu lục, natri màu vàng, đồng màu lam.",
  },
  {
    id: "ngay-pi",
    tu: "03-14",
    den: "03-14",
    bieuTuong: "pi",
    nhan: "Ngày số π · Sinh nhật Einstein",
    hoi: "Albert Einstein sinh ngày 14/3/1879. Số π xuất hiện ở đâu trong công thức Vật lí lớp 11?",
    dap:
      "Chu kì con lắc đơn dao động nhỏ: T = 2π√(ℓ/g). Số π xuất hiện vì dao động điều hoà là hình chiếu của chuyển động tròn đều, mỗi chu kì ứng với một vòng 2π rad.",
  },
  {
    id: "khai-giang",
    tu: "09-01",
    den: "09-07",
    bieuTuong: "sach",
    nhan: "Chào năm học mới",
    link: { href: "/lop-hoc", nhan: "Vào Lớp học" },
  },
  {
    id: "trung-thu-2027",
    nam: 2027,
    tu: "09-10",
    den: "09-16",
    bieuTuong: "trang",
    nhan: "Tết Trung thu",
    hoi: "Mặt Trăng không tự phát sáng. Vì sao đêm rằm Trăng tròn còn đầu tháng chỉ là lưỡi liềm?",
    dap:
      "Mặt Trăng phản xạ ánh sáng Mặt Trời, nửa hướng về Mặt Trời luôn sáng. Khi Mặt Trăng quay quanh Trái Đất, phần nửa sáng mà ta nhìn thấy thay đổi. " +
      "Đêm rằm, Mặt Trăng ở phía đối diện Mặt Trời so với Trái Đất nên ta thấy trọn nửa sáng.",
  },
  {
    id: "nha-giao-20-11",
    tu: "11-15",
    den: "11-20",
    bieuTuong: "hoa",
    nhan: "Chào mừng Ngày Nhà giáo Việt Nam 20/11",
  },
];

/** Ngày hôm nay theo giờ Việt Nam: { nam, mmdd: "MM-DD" }. */
export function ngayVietNam(now: Date = new Date()): { nam: number; mmdd: string } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Ho_Chi_Minh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return { nam: Number(get("year")), mmdd: `${get("month")}-${get("day")}` };
}

function trongKhoang(mmdd: string, tu: string, den: string): boolean {
  return tu <= den ? mmdd >= tu && mmdd <= den : mmdd >= tu || mmdd <= den;
}

/** Dịp lễ đang diễn ra (dịp đứng trước trong DIP_LE thắng nếu trùng). `?le=<id>` ép một dịp để xem thử. */
export function dipLeHomNay(now: Date = new Date(), epId?: string | null): DipLe | null {
  if (epId) return DIP_LE.find((d) => d.id === epId) ?? null;
  const { nam, mmdd } = ngayVietNam(now);
  return DIP_LE.find((d) => (d.nam === undefined || d.nam === nam) && trongKhoang(mmdd, d.tu, d.den)) ?? null;
}
