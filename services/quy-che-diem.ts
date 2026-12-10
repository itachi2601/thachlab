// QUY CHẾ ĐÀO TẠO HỆ CHÍNH QUY TRÌNH ĐỘ CAO ĐẲNG — CĐ Kỹ thuật Cao Thắng (bản khoá 2025).
// Nguồn: /Users/MAC/Documents/CTTC/1 - Giảng dạy/quy-che-dao-tao-khoa-2025-a5cd0c8b.pdf
// Tóm tắt + quy tắc áp dụng: docs/QUY-CHE-CHAM-DIEM-CTTC.md.
//
// Mọi chỗ chấm điểm CTTC (thi thực hành CNC, ca thực hành tiện/phay, thuyết trình nhóm, tổng kết học phần)
// lấy hằng số và công thức từ file này — không viết lại con số quy chế ở nơi khác.

/** Làm tròn 1 chữ số thập phân (ĐHP, ĐHT, ĐHPTH, điểm đồ án đều "lấy đến 01 số thập phân"). */
export function lamTron1(x: number) {
  return Math.round((x + Number.EPSILON) * 10) / 10;
}

/** Điểm đạt học phần / bài: ≥ 5,0 (Điều 2.4, 4.2b). */
export const DIEM_DAT = 5;

// ---------------------------------------------------------------------------
// Điều 4.2b — Thành phần điểm một bài thực hành: Kỹ thuật 6 + Thành phần 4 = 10.
// ---------------------------------------------------------------------------
export const BAI_THUC_HANH = {
  kyThuat: 6,
  /** Thao tác 1 · An toàn 1 · 5S 1 · Thời gian 1. */
  thanhPhan: { thaoTac: 1, anToan: 1, nam_s: 1, thoiGian: 1 },
  thanhPhanTong: 4,
  /** Kỹ thuật < 3 → điểm thành phần không được tính, tổng = điểm kỹ thuật. */
  nguongKyThuat: 3,
} as const;

/** Tổng bài thực hành theo Điều 4.2b (đã làm tròn 1 chữ số). */
export function diemBaiThucHanh(kyThuat: number, thanhPhan: number) {
  const tinhThanhPhan = kyThuat >= BAI_THUC_HANH.nguongKyThuat;
  return { tong: lamTron1(kyThuat + (tinhThanhPhan ? thanhPhan : 0)), tinhThanhPhan };
}

/** Bốn tiêu chí thành phần cố định của mọi bài thực hành (Điều 4.2b), dùng cho rubric ca thực hành. */
export const TIEU_CHI_THANH_PHAN = [
  { id: "thao-tac", label: "Thao tác", max: 1 },
  { id: "an-toan", label: "An toàn", max: 1 },
  { id: "5s", label: "Sắp xếp nơi làm việc (5S)", max: 1 },
  { id: "thoi-gian", label: "Thời gian", max: 1 },
] as const;

// ---------------------------------------------------------------------------
// Điều 4.2a — Điểm học phần thực hành: trung bình có hệ số các bài; bài tổng hợp cuối học phần hệ số 3.
// Điều 4.4 — Học phần dạng mô-đun: (ĐLT + ĐTH)/2; ĐLT hoặc ĐTH < 5 thì ĐHP tối đa 4,9.
// ---------------------------------------------------------------------------
export const HE_SO_BAI_TONG_HOP = 3;

export function diemHocPhanThucHanh(bai: { diem: number; heSo: number }[]) {
  const tongHeSo = bai.reduce((s, b) => s + b.heSo, 0);
  if (!tongHeSo) return null;
  return lamTron1(bai.reduce((s, b) => s + b.diem * b.heSo, 0) / tongHeSo);
}

export function diemHocPhanModule(diemLyThuyet: number, diemThucHanh: number) {
  const tb = lamTron1((diemLyThuyet + diemThucHanh) / 2);
  return diemLyThuyet < DIEM_DAT || diemThucHanh < DIEM_DAT ? Math.min(tb, 4.9) : tb;
}

// ---------------------------------------------------------------------------
// Điều 4.1a — Học phần lý thuyết: ĐHP = (ĐHT + ĐTHP)/2; ĐHT = (4·ĐTBKT + ĐCC)/5 (ĐCC = 10% ĐHP).
// ĐTBKT: thường xuyên hệ số 1, định kỳ hệ số 2, thảo luận/bài tập nhóm theo hệ số đề cương.
// ---------------------------------------------------------------------------
export const HE_SO_KIEM_TRA = { thuongXuyen: 1, dinhKy: 2 } as const;

export function diemHocTap(dtbkt: number, dcc: number) {
  return lamTron1((4 * dtbkt + dcc) / 5);
}

export function diemHocPhanLyThuyet(dtbkt: number, dcc: number, dthp: number) {
  return lamTron1((diemHocTap(dtbkt, dcc) + dthp) / 2);
}

// ---------------------------------------------------------------------------
// Điều 4.1a — Điểm chuyên cần theo bảng mức. Máy tính TRẦN (mức cao nhất số buổi nghỉ/muộn cho phép);
// giảng viên hạ xuống theo tinh thần, thái độ, kết quả học tập — quy chế yêu cầu các tiêu chí này
// "tương xứng với điểm chuyên cần". Nghỉ > 20% số tiết → ĐCC = 0 và không được dự thi (Điều 5.1).
// ---------------------------------------------------------------------------
export interface ThongTinChuyenCan {
  /** Số buổi đã điểm danh của học phần. */
  soBuoi: number;
  vangKhongPhep: number;
  vangCoPhep: number;
  diMuon: number;
  /** Số tiết mỗi buổi (tiết 45 phút). Mặc định 5 tiết/buổi thực hành — sửa theo thời khoá biểu thật. */
  tietMoiBuoi?: number;
  /** Số ĐVHT của học phần (≤ 3 hay ≥ 4 đổi ngưỡng nghỉ). Mặc định 3. */
  dvht?: number;
}

export interface KetQuaChuyenCan {
  tran: number;
  duDieuKienThi: boolean;
  lyDo: string;
}

export function tranDiemChuyenCan(t: ThongTinChuyenCan): KetQuaChuyenCan {
  const tietMoiBuoi = t.tietMoiBuoi ?? 5;
  const dvht = t.dvht ?? 3;
  if (!t.soBuoi) return { tran: 10, duDieuKienThi: true, lyDo: "Chưa có buổi điểm danh" };
  const tongTiet = t.soBuoi * tietMoiBuoi;
  const tietNghi = (t.vangKhongPhep + t.vangCoPhep) * tietMoiBuoi;
  const nguongA = dvht <= 3 ? 3 : 4;
  const nguongB = dvht <= 3 ? 6 : 8;
  if (tietNghi > 0.2 * tongTiet) {
    return { tran: 0, duDieuKienThi: false, lyDo: `Nghỉ ${tietNghi}/${tongTiet} tiết (> 20%): ĐCC = 0, không được dự thi` };
  }
  if (tietNghi <= nguongA) {
    if (t.vangKhongPhep === 0 && tietNghi === 0) {
      if (t.diMuon === 0) return { tran: 10, duDieuKienThi: true, lyDo: "Không nghỉ, không trễ" };
      if (t.diMuon <= 2) return { tran: 9, duDieuKienThi: true, lyDo: `Trễ ${t.diMuon} lần` };
      return { tran: 7, duDieuKienThi: true, lyDo: `Trễ ${t.diMuon} lần` };
    }
    return { tran: t.diMuon <= 2 ? 8 : 7, duDieuKienThi: true, lyDo: `Nghỉ ${tietNghi} tiết, trễ ${t.diMuon} lần` };
  }
  if (tietNghi <= nguongB) return { tran: 5, duDieuKienThi: true, lyDo: `Nghỉ ${tietNghi} tiết` };
  return { tran: 4, duDieuKienThi: true, lyDo: `Nghỉ ${tietNghi} tiết (≤ 20%)` };
}

// ---------------------------------------------------------------------------
// Điều 14.2 — Vi phạm trong giờ kiểm tra/thi: khiển trách trừ 25%, cảnh cáo trừ 50%, đình chỉ → 0.
// (Thi hộ/nhờ thi hộ: Điều 14.1, xử lý kỷ luật, không phải việc của phiếu chấm.)
// ---------------------------------------------------------------------------
export type MucViPhamThi = "khien-trach" | "canh-cao" | "dinh-chi";

export const VI_PHAM_THI: Record<MucViPhamThi, { heSo: number; nhan: string }> = {
  "khien-trach": { heSo: 0.75, nhan: "Khiển trách, trừ 25% (nhìn bài, trao đổi một lần)" },
  "canh-cao": { heSo: 0.5, nhan: "Cảnh cáo, trừ 50% (tái phạm sau khiển trách, trao đổi bài, chép bài)" },
  "dinh-chi": { heSo: 0, nhan: "Đình chỉ, điểm 0 (tài liệu cấm, gian dối kết quả, dùng bài người khác…)" },
};

export function apDungViPhamThi(diem: number, muc: MucViPhamThi | null | undefined) {
  return muc ? lamTron1(diem * VI_PHAM_THI[muc].heSo) : diem;
}

// ---------------------------------------------------------------------------
// Điều 8.4 — Thang xếp loại (từ khoá 2022). Dưới 5 với một bài/học phần là "Không đạt" (phải học lại).
// ---------------------------------------------------------------------------
export const XEP_LOAI = [
  { nhan: "Xuất sắc", min: 9 },
  { nhan: "Giỏi", min: 8 },
  { nhan: "Khá", min: 7 },
  { nhan: "Trung bình", min: 5 },
  { nhan: "Không đạt", min: 0 },
] as const;

export function xepLoai(diem: number) {
  return XEP_LOAI.find((b) => diem >= b.min - 1e-9)?.nhan ?? "Không đạt";
}

/** Chuỗi mô tả thang xếp loại, dùng trong chữ hướng dẫn trên màn chấm. */
export const XEP_LOAI_MO_TA = "≥9 Xuất sắc · ≥8 Giỏi · ≥7 Khá · ≥5 Trung bình · <5 Không đạt";

/** Thời gian bài thực hành tổng hợp (kiểm tra kết thúc học phần thực hành): 4–8 giờ (Điều 7.3). */
export const THOI_GIAN_THI_THUC_HANH_GIO = { min: 4, max: 8 } as const;
