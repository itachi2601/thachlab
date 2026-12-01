// Câu em bấm "Đánh dấu" lúc làm bài — lưu ở máy theo id bài nộp để xem lại ở trang kết quả (báo lỗi #146:
// "để lỡ con lụi đúng con nhớ con lụi câu nào"). Chỉ trên đúng máy đã làm bài; không gửi server.
const KEY = (resultId: number) => `thachlab:co-danh-dau:${resultId}`;

export function saveExamFlags(resultId: number, flags: Iterable<number>): void {
  const list = [...flags].sort((a, b) => a - b);
  try {
    if (list.length) localStorage.setItem(KEY(resultId), JSON.stringify(list));
    else localStorage.removeItem(KEY(resultId));
  } catch {
    /* trình duyệt chặn lưu — bỏ qua */
  }
}

export function loadExamFlags(resultId: number): number[] {
  try {
    const raw = localStorage.getItem(KEY(resultId));
    const list = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(list) ? list.filter((x): x is number => Number.isInteger(x) && x >= 0) : [];
  } catch {
    return [];
  }
}
