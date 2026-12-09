/**
 * 💡 Mẹo nhìn hiện ở câu SAI khi chữa bài (bản thử 9/12/2026).
 *
 * Vì sao: đo 3/12 — từ 5/11 chỉ 35 lượt "Làm bài tương tự" (11 HS), 0 lượt chạm tới dạng có mẹo: mẹo nằm cuối phễu
 * Bài tập mẫu, gần như không HS nào tới. Chữa bài là chỗ HS thật sự có mặt, và lúc vừa sai là lúc phản hồi bám nhất (L4, N6).
 *
 * Dữ liệu tĩnh, không thêm round-trip: câu ngân hàng gán dạng có mẹo (question_dang, bài 153 d1–d2) → đề gốc
 * (question_bank.source_exam_id/source_index, 0-based). Dẫn tới bài L12 (lesson 5) vì 9 câu đều nằm ở đề lớp 12 / TN THPT,
 * và lesson 5 có cùng hai mẹo (d3 Đòn bẩy nhiệt, d4 Quỹ nhiệt) — tên mẹo dùng y hệt ở mọi lớp (BANG-MEO-GIAI).
 * `dau` = đầu câu (đã bỏ thẻ HTML) để chặn trường hợp đề bị sửa làm lệch số thứ tự câu: lệch thì không hiện.
 * Câu đánh dấu `chua_chac` là dòng question_dang.unsure = true (đã đọc đầu câu, hợp dạng).
 */

type MeoTen = "Đòn bẩy nhiệt" | "Quỹ nhiệt";

const DICH: Record<MeoTen, { lessonId: number; dang: number }> = {
  "Đòn bẩy nhiệt": { lessonId: 5, dang: 3 },
  "Quỹ nhiệt": { lessonId: 5, dang: 4 },
};

const CAU: Record<number, { qi: number; dau: string; meo: MeoTen; chua_chac?: true }[]> = {
  56: [{ qi: 16, dau: "Một vật được làm bằng kim loại A", meo: "Đòn bẩy nhiệt" }],
  388: [{ qi: 19, dau: "Một người thợ xác định nhiệt độ", meo: "Đòn bẩy nhiệt" }],
  443: [{ qi: 19, dau: "Đổ 600 g nước vào một bình", meo: "Đòn bẩy nhiệt", chua_chac: true }],
  14: [{ qi: 25, dau: "Cần cho tối thiểu bao nhiêu gam nước đá", meo: "Quỹ nhiệt" }],
  98: [
    { qi: 49, dau: "Đổ 100 g nước ở", meo: "Quỹ nhiệt" },
    { qi: 51, dau: "Người ta thả một cục nước đá", meo: "Quỹ nhiệt", chua_chac: true },
  ],
  126: [{ qi: 26, dau: "Vào mùa hè, một số người thường", meo: "Quỹ nhiệt", chua_chac: true }],
  330: [{ qi: 6, dau: "Đổ $m$ (g) nước ở", meo: "Quỹ nhiệt" }],
  450: [{ qi: 21, dau: "Vào mùa hè, học sinh thường", meo: "Quỹ nhiệt", chua_chac: true }],
};

function plain(html: string): string {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;| /g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .normalize("NFC");
}

export interface MeoCauSai {
  ten: MeoTen;
  href: string;
}

/** Câu thứ `qi` (0-based) của đề `examId` có mẹo nhìn không — chỉ gọi cho câu đã sai. */
export function meoChoCauSai(examId: number | null | undefined, qi: number, questionHtml: string): MeoCauSai | null {
  if (!examId) return null;
  const hit = CAU[examId]?.find((c) => c.qi === qi);
  if (!hit || !plain(questionHtml).startsWith(hit.dau.normalize("NFC"))) return null;
  const d = DICH[hit.meo];
  return { ten: hit.meo, href: `/lop-hoc/bai/?id=${d.lessonId}#muc=bai-tap-mau&dang=${d.dang}&meo=1` };
}
