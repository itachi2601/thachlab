#!/usr/bin/env node
// Gộp file chấm từng SV (JSON) thành bảng điểm Excel 3 sheet, cùng khuôn đợt chấm CNCTM2 trước.
// Dùng: node .claude/skills/cham-cnctm2/xuat-bang-diem.mjs <thư mục json> <file .xlsx ra> [--tron 0.1|0.5]
// Mặc định làm tròn 1 chữ số (QC 4.1a, lamTron1 trong services/quy-che-diem.ts).
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

function loadXlsx() {
  for (const base of [process.cwd(), path.join(os.homedir(), "Projects/thachlab")]) {
    try {
      return createRequire(path.join(base, "package.json"))("xlsx");
    } catch {}
  }
  throw new Error("Không tìm thấy gói xlsx (chạy từ checkout có node_modules).");
}
const X = loadXlsx();

const [dir, out, ...rest] = process.argv.slice(2);
if (!dir || !out) {
  console.error("Dùng: xuat-bang-diem.mjs <thư mục json> <file .xlsx>");
  process.exit(1);
}
const iTron = rest.indexOf("--tron");
const buoc = iTron >= 0 ? Number(rest[iTron + 1]) : 0.1;
const tron = (x) => (buoc === 0.5 ? Math.ceil(x * 2 - 1e-9) / 2 : Math.round(x * 10 + 1e-9) / 10);

const MUC = [
  ["d1", "(1) Thứ tự /1", 1],
  ["d2", "(2) Nội dung /4", 4],
  ["d3", "(3) Chuẩn /1", 1],
  ["d4", "(4) Sơ đồ /3", 3],
  ["d5", "(5) Máy /1", 1],
];

const ds = fs
  .readdirSync(dir)
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")))
  .sort((a, b) => String(a.stt ?? a.ho_ten).localeCompare(String(b.stt ?? b.ho_ten), "vi", { numeric: true }));

const loi = [];
const bang = [["STT", "Họ tên", "MSSV", "Đề", ...MUC.map((m) => m[1]), "Tổng thô", "ĐIỂM", "Xếp loại", "Nhận xét", "Cờ thầy xem lại", "Mã lỗi", "Cảnh báo", "Ảnh"]];
const lyDo = [["STT", "Họ tên", "MSSV", "Bài làm tóm tắt", ...MUC.map((m) => m[1])]];
const xepLoai = (d) => (d >= 9 ? "Xuất sắc" : d >= 8 ? "Giỏi" : d >= 7 ? "Khá" : d >= 5 ? "Trung bình" : "Kém"); // QC 8.4

for (const s of ds) {
  for (const [k, , max] of MUC) {
    if (typeof s[k] !== "number" || s[k] < 0 || s[k] > max) loi.push(`${s.ho_ten}: ${k}=${s[k]} ngoài 0..${max}`);
  }
  const tho = MUC.reduce((t, [k]) => t + (s[k] || 0), 0);
  const diem = tron(tho);
  bang.push([s.stt ?? "", s.ho_ten, s.mssv ?? "", s.de, ...MUC.map(([k]) => s[k]), Math.round(tho * 100) / 100, diem, xepLoai(diem), s.nhan_xet ?? "", s.co ?? "", (s.ma_loi ?? []).join(", "), s.canh_bao ?? "", (s.anh ?? []).join(" ")]);
  lyDo.push([s.stt ?? "", s.ho_ten, s.mssv ?? "", s.tom_tat ?? "", ...MUC.map(([k]) => s.ly_do?.[k] ?? "")]);
}

const wb = X.utils.book_new();
const ws1 = X.utils.aoa_to_sheet(bang);
ws1["!cols"] = [5, 24, 12, 18, 9, 9, 9, 9, 9, 8, 7, 10, 45, 14, 18, 30, 30].map((w) => ({ wch: w }));
X.utils.book_append_sheet(wb, ws1, "Bảng điểm");
const ws2 = X.utils.aoa_to_sheet(lyDo);
ws2["!cols"] = [5, 24, 12, 70, 40, 50, 40, 50, 30].map((w) => ({ wch: w }));
X.utils.book_append_sheet(wb, ws2, "Lý do chi tiết");
X.writeFile(wb, out);

console.log(`${ds.length} SV → ${out} (làm tròn ${buoc === 0.5 ? "lên mốc 0,5" : "1 chữ số"})`);
if (loi.length) {
  console.error("LỖI ĐIỂM:\n" + loi.join("\n"));
  process.exit(2);
}
