/**
 * scripts/kiem-vietqr.mts — kiểm mã VietQR lương trợ giảng (lib/tro-giang/vietqr.ts) bằng cách
 * dựng ảnh từ đúng makeQrCode mà trang quản trị dùng rồi GIẢI MÃ lại bằng jsqr.
 * So thêm với chuỗi mẫu đã quét được bằng app ngân hàng (phiên 10/12/2026, qr.cjs).
 * Chạy: npx tsx scripts/kiem-vietqr.mts   (thoát 1 nếu sai)
 */
import jsQR from "jsqr";
import { makeQrCode, QR_QUIET_ZONE } from "../lib/qr";
import { crc16, findBank, payNote, vietQrPayload } from "../lib/tro-giang/vietqr";

const SCALE = 6;
function decode(text: string): string | null {
  const { count, isDark } = makeQrCode(text);
  const side = (count + QR_QUIET_ZONE * 2) * SCALE;
  const data = new Uint8ClampedArray(side * side * 4).fill(255);
  for (let r = 0; r < count; r += 1)
    for (let c = 0; c < count; c += 1) {
      if (!isDark(r, c)) continue;
      for (let y = 0; y < SCALE; y += 1)
        for (let x = 0; x < SCALE; x += 1) {
          const i = (((r + QR_QUIET_ZONE) * SCALE + y) * side + (c + QR_QUIET_ZONE) * SCALE + x) * 4;
          data[i] = data[i + 1] = data[i + 2] = 0;
        }
    }
  return jsQR(data, side, side)?.data ?? null;
}

// Chuỗi tham chiếu dựng độc lập theo qr.cjs (EMVCo) — xem field/crc ở đó.
const f = (id: string, v: string) => id + String(v.length).padStart(2, "0") + v;
function reference(bin: string, stk: string, tien: number, nd: string, them62 = "") {
  const acc = f("00", "A000000727") + f("01", f("00", bin) + f("01", stk)) + f("02", "QRIBFTTA");
  const body = f("00", "01") + f("01", "12") + f("38", acc) + f("53", "704") + f("54", String(tien)) + f("58", "VN") + f("62", them62 + f("08", nd)) + "6304";
  return body + crc16(body);
}

const CASES = [
  { ten: "Hoàng", bank: "BIDV", stk: "8852547173", tien: 2320125 },
  { ten: "Gia Bảo", bank: "MBBANK", stk: "0776643364", tien: 1836125 },
  { ten: "Mẫn", bank: "VIETCOMBANK", stk: "1060099754", tien: 1667000 },
  { ten: "Tân", bank: "TECHCOMBANK", stk: "19039817300019", tien: 1551958 },
  { ten: "Thiên Phúc", bank: "MBBANK", stk: "VQRQAKQFA7438", tien: 782500, extra: "0107NPS6869" },
  { ten: "Anh Khoa", bank: "MBBANK", stk: "0769938273", tien: 592500 },
  { ten: "Hiếu", bank: "OCB", stk: "0917447784", tien: 2976500 },
];

let ok = true;
for (const c of CASES) {
  const bank = findBank(c.bank)!;
  const note = payNote("2026-11-01", c.ten);
  const s = vietQrPayload({ bin: bank.bin, account: c.stk, amount: c.tien, note, extra62: c.extra });
  const ref = reference(bank.bin, c.stk, c.tien, note, c.extra ?? "");
  const dec = decode(s);
  const pass = s === ref && dec === s;
  ok &&= pass;
  console.log(pass ? "ĐẠT" : "LỖI", c.ten.padEnd(11), note.padEnd(22), s.length, "ký tự");
}
// crc16 phải ra đúng giá trị chuẩn của chuỗi "123456789" (CRC-16/CCITT-FALSE = 29B1).
if (crc16("123456789") !== "29B1") { ok = false; console.log("LỖI crc16"); }
console.log(ok ? "TẤT CẢ ĐẠT" : "CÓ LỖI");
process.exit(ok ? 0 : 1);
