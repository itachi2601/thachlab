// Mùa thi theo năm học phổ thông (thầy chốt 14/12/2026): gần kỳ kiểm tra giữa kỳ / cuối kỳ / thi tốt nghiệp thì thẻ
// "Việc hôm nay" gợi LUYỆN ĐỀ và XOÁ BẪY CỦA LỚP trước, thay cho "Học tiếp"/"Ôn lại" một bài lẻ.
// Mốc theo khung kế hoạch năm học thường gặp của Sở GD&ĐT TP.HCM (giữa kỳ I cuối T10–đầu T11, cuối kỳ I giữa T12–đầu T1,
// giữa kỳ II giữa T3, cuối kỳ II cuối T4–đầu T5, TN THPT cuối T6). Trường lệch lịch thì sửa bảng SEASONS dưới đây.

export type ExamSeasonKey = "gk1" | "ck1" | "gk2" | "ck2" | "tn";

export interface ExamSeason {
  key: ExamSeasonKey;
  /** "cuối học kì I" — dùng giữa câu. */
  label: string;
  /** Dòng nhắc ngắn trên thẻ Việc hôm nay. */
  note: string;
}

/** [tháng bắt đầu, ngày bắt đầu, tháng kết thúc, ngày kết thúc] (tháng 1–12, tính cả hai đầu). Khoảng vắt qua năm mới được. */
const SEASONS: { key: ExamSeasonKey; from: [number, number]; to: [number, number]; label: string; onlyGrade12?: boolean }[] = [
  { key: "gk1", from: [10, 20], to: [11, 10], label: "giữa học kì I" },
  { key: "ck1", from: [12, 1], to: [1, 10], label: "cuối học kì I" },
  { key: "gk2", from: [3, 1], to: [3, 25], label: "giữa học kì II" },
  { key: "ck2", from: [4, 15], to: [5, 15], label: "cuối học kì II" },
  { key: "tn", from: [5, 16], to: [6, 30], label: "tốt nghiệp THPT", onlyGrade12: true },
];

const md = (m: number, d: number) => m * 100 + d;

/** Lớp 10/11/12 đọc từ tên lớp ("12A1", "Lớp 12", "Vật lí 12"); không đọc được → null. */
export function gradeFromClassName(name: string | null | undefined): number | null {
  const m = name?.match(/(?:^|\D)(1[0-2])(?:\D|$)/);
  return m ? Number(m[1]) : null;
}

export function currentExamSeason(now: Date = new Date(), grade: number | null = null): ExamSeason | null {
  const today = md(now.getMonth() + 1, now.getDate());
  for (const s of SEASONS) {
    if (s.onlyGrade12 && grade !== 12) continue;
    const a = md(...s.from);
    const b = md(...s.to);
    const inside = a <= b ? today >= a && today <= b : today >= a || today <= b;
    if (inside) {
      return {
        key: s.key,
        label: s.label,
        note: `Đang vào mùa thi ${s.label}: ưu tiên luyện đề và xoá bẫy, chưa cần học bài mới.`,
      };
    }
  }
  return null;
}
