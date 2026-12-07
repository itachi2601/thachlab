# Dò lần 2 (kiem-code) nhóm CHẮC L11 — phong cách đề Bộ

Repo: `/Users/MAC/Projects/thachlab/.claude/worktrees/sample-presentation-size-b511d7`.
Mỗi đợt được giao có `scripts/data/phong-cach-bo/<đợt>/ke-hoach.json` → mảng `chac`: mỗi mục có `id`, `ly_do`, `old` (câu gốc) và bản mới (trường `moi`/`new` — đọc cấu trúc file). Đây là các câu sẽ ghi THẲNG vào ngân hàng mà thầy không duyệt, nên soát kỹ từng câu:
1. Đáp án đúng còn đúng; không nhiễu nào vô tình thành đúng; khoá Đ–S từng ý đúng.
2. Bản mới không thêm dữ kiện/điều kiện/đổi số liệu, không đổi tên định luật; không mô tả hình mà câu có `<img>` (nếu lời giải mới khẳng định điều về hình mà không kiểm được → chê "không kiểm được hình").
3. "Sai vì…"/`distractorNotes` tính ngược ra đúng số của phương án; `distractorNotes` không có khoá của đáp án đúng.
4. KaTeX: `\frac`, `\times`, `\rightarrow` còn nguyên (không mất `\`, không ký tự điều khiển), `<` `>` trần trong `$…$`.
5. Không lộ đáp án trong đề.
CHỈ báo lỗi do bản mới gây ra; lỗi đã có ở bản cũ mà bản mới không đụng thì bỏ qua.

Ghi kết quả bằng script Node vào `scripts/data/phong-cach-bo/_kiem-code-l11/<tên phần>.kq.json`: mảng `{dot, id, kq: "dat"|"che", ly_do}` (ly_do chỉ cần với "che"), đủ MỌI id của mọi đợt được giao. Không sửa file nào khác, không gọi DB, không commit.
Báo cáo cuối ≤5 dòng: số đạt/chê từng đợt, id chê kèm lý do ngắn.
