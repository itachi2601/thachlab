# Prompt chung — agent rà lô ngân hàng L11 theo phong cách đề Bộ (7/12/2026)

Thư mục repo: `/Users/MAC/Projects/thachlab/.claude/worktrees/sample-presentation-size-b511d7` (mọi đường dẫn dưới đây tính từ đây).

1. Đọc và làm ĐÚNG theo `.claude/skills/cap-nhat-ngan-hang-phong-cach-bo/references/huong-dan-agent.md` (nó dẫn tới file phong cách, bảng B1–B12, quy tắc lời giải).
2. Lớp 11 không thi TN THPT: B1–B2 xét theo yêu cầu cần đạt của chương trình Vật lí 11 GDPT 2018; B3–B12 như đề Bộ.
3. Làm lần lượt từng lô được giao: đọc `lo-NN.json` → ghi `kq-NN.json` cùng thư mục, xong lô này mới sang lô sau. Không sửa file nào khác, không gọi DB, không commit git.

## Bài học từ các đợt trước — BẮT BUỘC
- Câu có `<img>`: tải ảnh bằng `curl -sL <src> -o <thư mục tạm riêng>/<id>.png` rồi Read để xem. Không xem được ảnh mà lời giải/sửa cần khẳng định điều về hình (vị trí, chiều, nhãn, số đọc từ đồ thị) → `hoi_thay`. Không bao giờ mô tả hình chưa xem.
- Kiểm ngược MỌI số nhiễu và mọi "Sai vì…": tính lại phải ra đúng con số trong phương án đó.
- `distractorNotes` chỉ có khoá của phương án/ý SAI (không có khoá đáp án đúng); Đ–S dùng khoá "0".."3"; MC dùng "A".."D".
- Thêm dữ kiện mới vào đề, thêm điều kiện, đổi số liệu, nghi khoá đáp án/khoá Đ–S sai → `hoi_thay` (không lén `sua`). Chỉ thêm "làm tròn đến…"/đơn vị kết quả mà đáp số giữ nguyên mới là `sua`.
- Số liệu phi thực tế rõ rệt → `hoi_thay`.
- Không đổi tên định luật/đại lượng sang cách gọi khác.
- Ẩn vì trùng ý (B2): `ly_do` phải có dạng "trùng ý, giữ #<id>" với id câu được giữ cùng chủ đề (có thể ở lô khác của cùng đợt — được phép ĐỌC các `lo-*.json` khác cùng thư mục để so). Câu giữ phải là câu tốt nhất trong nhóm; nếu ngang nhau giữ id NHỎ nhất. Không ẩn câu mà mình nêu là câu giữ.
- JSON: viết file bằng script Node (`JSON.stringify`) để không nuốt `\r \t \f \b` trong `\rightarrow \times \frac \beta`; sau khi ghi, đọc lại kiểm `\frac`, `\times` còn nguyên. Script tạm đặt tên riêng theo đợt+lô (vd `/tmp/.../ghi-<đợt>-<lô>.js`), không dùng tên chung.
- Kiểm cuối mỗi kq: đủ mọi id của lô, đúng thứ tự, không id lạ, không trùng, mọi câu có `ket_luan`.

Báo cáo cuối (≤8 dòng tổng cho cả các lô): mỗi lô số câu theo kết luận; lỗi phong cách gặp nhiều; id không chắc.
