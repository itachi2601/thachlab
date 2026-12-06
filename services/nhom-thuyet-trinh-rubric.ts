/**
 * Mô tả mức cho rubric chấm thuyết trình nhóm (thang 0–10 mỗi tiêu chí), theo khoá tiêu chí trong
 * course_group_settings.rubric. Nguồn: cột "Để đủ điểm" của bảng Rubric trong bài "Hướng dẫn thuyết trình nhóm"
 * (content/lesson-samples/gcpt-thuyet-trinh/theory.src.html mục VII) và "Phiếu kiểm trước giờ lên" cùng bài;
 * yêu cầu tối thiểu từ docs/MON-GCPT-QUY-CACH.md. Tiêu chí không có mô tả ở đây vẫn chấm được bằng số.
 */
export interface RubricLevel { id: "tot" | "kha" | "dat" | "chua"; label: string; min: number; pick: number }

export const RUBRIC_LEVELS: RubricLevel[] = [
  { id: "tot", label: "Tốt", min: 9, pick: 9.5 },
  { id: "kha", label: "Khá", min: 7, pick: 8 },
  { id: "dat", label: "Đạt", min: 5, pick: 6 },
  { id: "chua", label: "Chưa đạt", min: 0, pick: 4 },
];

export const RUBRIC_DESCRIPTORS: Record<string, Record<RubricLevel["id"], string>> = {
  nguyen_ly: {
    tot: "Sơ đồ nguyên lý có tên đủ bộ phận; giải thích đúng vì sao vật liệu bị bóc; dùng đúng thuật ngữ (tiếng Việt kèm viết tắt); trả lời được câu hỏi về nguyên lý.",
    kha: "Sơ đồ đúng nhưng thiếu tên vài bộ phận; giải thích cơ chế bóc vật liệu đúng nhưng chưa đủ ý; đôi chỗ dùng sai thuật ngữ.",
    dat: "Nêu được nguyên lý nhưng chủ yếu đọc lại tài liệu; sơ đồ thiếu chú thích; chưa giải thích được vì sao vật liệu bị bóc.",
    chua: "Nguyên lý sai hoặc nhầm với phương pháp khác; không có sơ đồ nguyên lý.",
  },
  ung_dung: {
    tot: "Có chi tiết thật (ảnh hoặc clip có nguồn): nêu tên chi tiết, vật liệu và lý do chọn công nghệ này thay vì gia công cắt gọt.",
    kha: "Có chi tiết thật, nêu tên và vật liệu; lý do chọn công nghệ còn chung chung.",
    dat: "Chỉ nêu lĩnh vực ứng dụng (khuôn mẫu, hàng không…), không có chi tiết cụ thể.",
    chua: "Không có ví dụ, hoặc ví dụ không dùng công nghệ đang trình bày.",
  },
  so_sanh: {
    tot: "Nêu tên phương pháp so sánh; bảng ít nhất 3 tiêu chí (vật liệu, độ chính xác hoặc độ nhám, năng suất hoặc chi phí…); rút ra khi nào chọn, khi nào không chọn.",
    kha: "Có bảng ít nhất 3 tiêu chí nhưng chưa rút ra khi nào chọn, khi nào không chọn.",
    dat: "So sánh 1–2 tiêu chí, hoặc chỉ liệt kê ưu nhược điểm riêng lẻ.",
    chua: "Không so sánh với phương pháp nào.",
  },
  trinh_bay: {
    tot: "Nói không đọc slide; trong 12 phút; nêu câu chốt ở đầu và cuối; các thành viên đều tham gia; trả lời hỏi đáp có lý do.",
    kha: "Lệch giờ không quá 1 phút; đôi chỗ đọc slide; trả lời được phần lớn câu hỏi.",
    dat: "Đọc slide nhiều hoặc lệch giờ 2–3 phút; trả lời hỏi đáp còn lúng túng.",
    chua: "Đọc slide toàn bộ, lệch giờ quá 3 phút, hoặc không trả lời được câu hỏi.",
  },
};

/** Yêu cầu tối thiểu mỗi nhóm (docs/MON-GCPT-QUY-CACH.md, phiếu kiểm trong bài Hướng dẫn thuyết trình). */
export const MIN_REQUIREMENTS = [
  "1 sơ đồ nguyên lý tự vẽ hoặc trích có nguồn",
  "1 clip ≤ 2 phút hoặc ảnh sản phẩm thật",
  "1 chi tiết thật, có vật liệu và lý do chọn công nghệ",
  "Thời lượng: 12 phút trình bày + 3 phút hỏi đáp",
];

export function levelOf(score: number | null | undefined): RubricLevel | null {
  if (typeof score !== "number" || Number.isNaN(score)) return null;
  return RUBRIC_LEVELS.find((l) => score >= l.min) ?? null;
}

export function levelRange(l: RubricLevel) {
  return l.id === "tot" ? "9–10 điểm" : l.id === "kha" ? "7 đến dưới 9" : l.id === "dat" ? "5 đến dưới 7" : "dưới 5";
}
