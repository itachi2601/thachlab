/**
 * lib/tro-giang/vietqr.ts — chuỗi VietQR (chuẩn EMVCo của NAPAS) tạo ngay tại trình duyệt,
 * không gửi số tài khoản ra dịch vụ ngoài. Kiểm bằng giải mã lại: `npx tsx scripts/kiem-vietqr.mts`.
 */

/** Mã BIN NAPAS theo tên ngân hàng đang lưu ở `ta_assistants.bank_name`. */
export const BANKS: { code: string; label: string; bin: string }[] = [
  { code: "BIDV", label: "BIDV", bin: "970418" },
  { code: "VIETCOMBANK", label: "Vietcombank", bin: "970436" },
  { code: "TECHCOMBANK", label: "Techcombank", bin: "970407" },
  { code: "MBBANK", label: "MB Bank", bin: "970422" },
  { code: "OCB", label: "OCB", bin: "970448" },
  { code: "VIETINBANK", label: "VietinBank", bin: "970415" },
  { code: "AGRIBANK", label: "Agribank", bin: "970405" },
  { code: "ACB", label: "ACB", bin: "970416" },
  { code: "VPBANK", label: "VPBank", bin: "970432" },
  { code: "TPBANK", label: "TPBank", bin: "970423" },
  { code: "SACOMBANK", label: "Sacombank", bin: "970403" },
  { code: "VIB", label: "VIB", bin: "970441" },
  { code: "HDBANK", label: "HDBank", bin: "970437" },
];

export function findBank(name: string | null | undefined) {
  const key = (name ?? "").toUpperCase().replace(/[^A-Z]/g, "");
  return BANKS.find((b) => b.code === key || b.label.toUpperCase().replace(/[^A-Z]/g, "") === key) ?? null;
}

/** Bỏ dấu, viết hoa, chỉ giữ chữ-số-khoảng trắng (nội dung chuyển khoản an toàn cho mọi ngân hàng). */
export function plainUpper(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toUpperCase()
    .replace(/[^A-Z0-9 ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** Nội dung chuyển khoản: "LUONG T11 GIA BAO" (month dạng yyyy-mm-01). */
export function payNote(month: string, name: string): string {
  return `LUONG T${Number(month.slice(5, 7))} ${plainUpper(name)}`.slice(0, 50);
}

const field = (id: string, v: string) => id + String(v.length).padStart(2, "0") + v;

/** CRC16-CCITT (poly 0x1021, init 0xFFFF) trên byte UTF-8 — trường 63 của EMVCo. */
export function crc16(s: string): string {
  let c = 0xffff;
  for (const ch of new TextEncoder().encode(s)) {
    c ^= ch << 8;
    for (let i = 0; i < 8; i += 1) c = c & 0x8000 ? ((c << 1) ^ 0x1021) & 0xffff : (c << 1) & 0xffff;
  }
  return c.toString(16).toUpperCase().padStart(4, "0");
}

export interface VietQrInput {
  bin: string;
  /** Số tài khoản hoặc bí danh ghi trong mã. */
  account: string;
  amount: number;
  note: string;
  /** Trường con thêm vào đầu tag 62 (đã mã hoá sẵn dạng id+độ dài+giá trị), ví dụ "0107NPS6869". */
  extra62?: string | null;
}

/** Chuỗi VietQR động (01=12): có số tiền, nội dung; chuyển nhanh 24/7 tới tài khoản (QRIBFTTA). */
export function vietQrPayload({ bin, account, amount, note, extra62 }: VietQrInput): string {
  const acc = field("00", "A000000727") + field("01", field("00", bin) + field("01", account)) + field("02", "QRIBFTTA");
  const body =
    field("00", "01") +
    field("01", "12") +
    field("38", acc) +
    field("53", "704") +
    field("54", String(Math.round(amount))) +
    field("58", "VN") +
    field("62", (extra62 ?? "") + field("08", note)) +
    "6304";
  return body + crc16(body);
}
