import { SITE_URL } from "@/lib/site";

/**
 * lib/exam-link.ts — một chỗ duy nhất quyết định "link mở một đề" là gì, dùng chung cho:
 *  - mã QR in/chiếu ở trang soạn đề (`components/admin/ExamQrPanel.tsx`),
 *  - mục quét mã của học sinh (`app/quet-ma`).
 *
 * Giữ chung một chỗ vì nếu `/kiem-tra/lam` đổi cách nhận mã đề mà hai nơi lệch nhau thì mã QR
 * in ra sẽ chết im lặng — không có lỗi build nào báo.
 */

/** Đường dẫn làm đề trong app (giữ đúng tham số `?id=` mà `/kiem-tra/lam` đang đọc). */
export function examTakePath(examId: number, itemId?: number | null): string {
  return itemId ? `/kiem-tra/lam/?id=${examId}&item=${itemId}` : `/kiem-tra/lam/?id=${examId}`;
}

/** Link đầy đủ để in vào mã QR — điện thoại quét là mở thẳng trình duyệt, không cần cài app. */
export function examQrUrl(examId: number, itemId?: number | null): string {
  return `${SITE_URL}${examTakePath(examId, itemId)}`;
}

/**
 * Đọc mã đề từ nội dung mã QR (hoặc từ ô nhập tay của học sinh).
 *
 * Nhận 3 kiểu, theo thứ tự:
 *  1. chỉ là số — `770`, `#770` (nhập tay, hoặc mã in trên bảng);
 *  2. đường dẫn — `/kiem-tra/lam/770`;
 *  3. link có tham số — `https://thachlab.id.vn/kiem-tra/lam/?id=770`, `?id=770&item=123`, hoặc
 *     query trần `?id=770`.
 *
 * Cố ý KHÔNG nhận `?id=` của trang khác: `/lop-hoc/bai/?id=9` (id bài học) mà lọt vào đây sẽ mở
 * nhầm thành đề số 9. Và cũng KHÔNG bao giờ điều hướng theo nội dung quét được — chỉ lấy con số
 * rồi tự dựng đường dẫn nội bộ, nên mã QR giả trỏ ra trang ngoài không dụ được học sinh đi đâu.
 *
 * Trả `null` khi không nhận ra — nơi gọi phải báo lỗi rõ ràng, không im lặng bỏ qua.
 */
export function examIdFromScan(raw: string): number | null {
  const text = raw.trim();
  if (!text) return null;

  const bare = text.match(/^#?\s*(\d{1,7})$/);
  if (bare) return Number(bare[1]);

  const questionAt = text.indexOf("?");
  const hashAt = text.indexOf("#");
  const cutAt = [questionAt, hashAt].filter((i) => i >= 0);
  const path = (cutAt.length ? text.slice(0, Math.min(...cutAt)) : text).replace(/\/+$/, "");
  const query = questionAt >= 0 ? text.slice(questionAt + 1, hashAt > questionAt ? hashAt : undefined) : "";

  const byPath = path.match(/\/kiem-tra\/lam\/(\d{1,7})$/);
  if (byPath) return Number(byPath[1]);

  // `path` rỗng = mã chỉ chứa query (`?id=770`); còn lại phải đúng trang làm đề.
  if (path === "" || /(^|\/)kiem-tra\/lam$/.test(path)) {
    const id = new URLSearchParams(query).get("id")?.trim();
    if (id && /^\d{1,7}$/.test(id)) return Number(id);
  }

  return null;
}

/**
 * Mã làm bài KHÔNG cần tài khoản (`guest_exam_links.code`, trang `/thi/?ma=`) từ nội dung quét/nhập tay.
 *  - link `…/thi/?ma=ABC123` (QR in ở /quan-tri/bang-diem-ma);
 *  - mã số trần 6–8 chữ số (gõ ở ô "Gõ số đề"). Số đề thật hiện chỉ 4 chữ số, nên số ≥6 chữ số là mã.
 * Chỉ lấy mã rồi tự dựng đường dẫn nội bộ (như `examIdFromScan`), không điều hướng theo URL quét được.
 */
export function guestCodeFromScan(raw: string): string | null {
  const text = raw.trim();
  const bare = text.replace(/\s+/g, "").match(/^#?(\d{6,8})$/);
  if (bare) return bare[1];
  const q = text.indexOf("?");
  if (q < 0) return null;
  const hash = text.indexOf("#");
  const path = text.slice(0, q).replace(/\/+$/, "");
  if (!/(^|\/)thi$/.test(path)) return null;
  const ma = new URLSearchParams(text.slice(q + 1, hash > q ? hash : undefined)).get("ma")?.trim().toUpperCase();
  return ma && /^[A-Z0-9]{4,12}$/.test(ma) ? ma : null;
}

export function guestExamPath(code: string): string {
  return `/thi/?ma=${encodeURIComponent(code)}`;
}

/**
 * Nhóm đề (`exam_groups`, thầy chốt 10/12/2026): MỘT mã QR cho cả bộ đề, mỗi học sinh được chia một đề
 * lần lượt theo thứ tự quét (RPC `exam_group_take`). Mã nhóm: chữ cái đầu + chữ/số, 3–12 ký tự (vd `AVCN13`)
 * — không trùng số đề (toàn số) hay mã làm bài khách (6–8 chữ số).
 */
export const EXAM_GROUP_CODE_RE = /^[A-Z][A-Z0-9]{2,11}$/;

export function examGroupPath(code: string): string {
  return `/kiem-tra/nhom/?ma=${encodeURIComponent(code)}`;
}

export function examGroupQrUrl(code: string): string {
  return `${SITE_URL}${examGroupPath(code)}`;
}

/** Mã nhóm từ nội dung quét (`…/kiem-tra/nhom/?ma=AVCN13`) hoặc gõ tay (`avcn13`). Chỉ lấy mã, tự dựng đường dẫn. */
export function examGroupCodeFromScan(raw: string): string | null {
  const text = raw.trim();
  const bare = text.replace(/\s+/g, "").toUpperCase();
  if (EXAM_GROUP_CODE_RE.test(bare)) return bare;
  const q = text.indexOf("?");
  if (q < 0) return null;
  const hash = text.indexOf("#");
  const path = text.slice(0, q).replace(/\/+$/, "");
  if (!/(^|\/)kiem-tra\/nhom$/.test(path)) return null;
  const ma = new URLSearchParams(text.slice(q + 1, hash > q ? hash : undefined)).get("ma")?.trim().toUpperCase();
  return ma && EXAM_GROUP_CODE_RE.test(ma) ? ma : null;
}
