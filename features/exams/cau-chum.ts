/**
 * Câu chùm kiểu đề Bộ: một phần thông tin chung (`dan`) cho 2–3 câu liền nhau cùng `nhom`.
 * Dữ liệu: mỗi câu mang bản sao `dan` (câu rút lẻ vẫn tự đủ) — xem `QuestionTags` ở ./types.ts.
 * Hiển thị: QuestionCard vẽ khung thông tin chung phía trên câu; nhãn "Câu 1 và Câu 2" lấy theo vị trí
 * hiện tại trong đề (đề đã xáo vẫn đúng số). Migration: 20261203100000_cau_chum_dan_nhom.
 */

type Chumable = { dan?: string | null; nhom?: string | null };

export interface ChumInfo {
  /** Chỉ số (0-based) các câu cùng chùm, liền nhau. */
  indices: number[];
  /** Câu đang xét là câu đầu của chùm. */
  isFirst: boolean;
  /** "Sử dụng thông tin sau cho Câu 1 và Câu 2" */
  label: string;
}

/** Hai câu liền nhau thuộc cùng chùm: cùng `nhom` (khác rỗng). */
function sameChum(a: Chumable | undefined, b: Chumable | undefined): boolean {
  return !!a?.nhom && !!b?.nhom && a.nhom === b.nhom;
}

/** Ghép số câu thành chữ: [1,2] → "Câu 1 và Câu 2"; [5,6,7] → "Câu 5, Câu 6 và Câu 7". */
export function chumNumbersText(nums: number[]): string {
  const parts = nums.map((n) => `Câu ${n}`);
  if (parts.length <= 1) return parts[0] ?? "";
  return `${parts.slice(0, -1).join(", ")} và ${parts[parts.length - 1]}`;
}

/** Thông tin chùm của câu `i` (null nếu câu không có `dan`). Câu có `dan` mà không có `nhom` = chùm một câu. */
export function chumOf(questions: Chumable[], i: number): ChumInfo | null {
  const q = questions[i];
  if (!q?.dan) return null;
  let start = i;
  while (start > 0 && sameChum(questions[start - 1], q)) start -= 1;
  let end = i;
  while (end < questions.length - 1 && sameChum(questions[end + 1], q)) end += 1;
  const indices = Array.from({ length: end - start + 1 }, (_, k) => start + k);
  const nums = indices.map((k) => k + 1);
  return {
    indices,
    isFirst: i === start,
    label: indices.length > 1 ? `Sử dụng thông tin sau cho ${chumNumbersText(nums)}` : "Sử dụng thông tin sau",
  };
}

/** Chia dãy chỉ số (đã sắp) thành các đoạn: câu cùng chùm liền nhau gộp một đoạn — dùng cho bảng câu. */
export function runsByChum(questions: Chumable[], indices: number[]): number[][] {
  const runs: number[][] = [];
  for (const i of indices) {
    const last = runs[runs.length - 1];
    const prev = last?.[last.length - 1];
    if (last && prev === i - 1 && sameChum(questions[prev], questions[i])) last.push(i);
    else runs.push([i]);
  }
  return runs;
}

/** Props cho QuestionCard ở màn DANH SÁCH nhiều câu: câu sau của chùm thu gọn thông tin chung (đã hiện ở câu đầu). */
export function chumListProps(questions: Chumable[], i: number): { chum: ChumInfo | null; danCollapsed: boolean } {
  const chum = chumOf(questions, i);
  return { chum, danCollapsed: !!chum && !chum.isFirst };
}
