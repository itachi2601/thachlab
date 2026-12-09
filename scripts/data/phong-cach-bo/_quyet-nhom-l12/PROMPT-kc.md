# Soát bản viết lại/sửa (lô kc-NN) — quyết theo nhóm L12, 6/12/2026
Soát độc lập BẢN VIẾT LẠI/SỬA câu hỏi Vật lí 12 trong ngân hàng thachlab trước khi ghi DB. Thầy đã quyết theo nhóm: câu đạt thì ghi, câu bị chê chuyển sang thầy. Bạn là lượt dò thứ hai, nghiêm khắc.

Worktree: `/Users/MAC/Projects/thachlab/.claude/worktrees/tinh-hinh-viec-dung-thi-nghiem-04ef30`. Đừng Read cả file JSON lô. In gọn từng mẻ 10 câu:
`node scripts/data/phong-cach-bo/_quyet-nhom-l12/in.js kc-NN.json 0 10` (rồi 10 20, 20 30…). Mỗi câu có "RÀ" (lý do agent trước đề xuất), bản CŨ và bản MỚI; dấu * / [Đ][S] là khoá.

Với mỗi câu, tự giải lại BẢN MỚI rồi chấm "dat" hoặc "che". Chê khi có bất kỳ điều nào:
1. Đáp án/khoá của bản mới sai khoa học, hoặc có hơn một phương án đúng, hoặc ý Đ–S không đúng/sai dứt khoát. Tính lại mọi số (cả số trong nhiễu và "Sai vì").
2. Khoá đổi so với bản cũ mà không phải do khoá cũ sai hoặc chỉ đổi chỗ phương án.
3. Lời giải/"Sai vì"/ghi chú nhiễu lệch đề, tính ngược không ra đúng phương án, thiếu phương án sai nào, hoặc ghi chú nhiễu có khoá đáp án đúng.
4. Lời giải mới khẳng định điều về hình (chiều, vị trí, nhãn Hình 1…) không có trong chữ của đề: khi câu có [ẢNH url], tải `curl -s -o /private/tmp/claude-501/s/241000738761/scratchpad/anh/<id>-<n>.png "<url>"` rồi Read ảnh để kiểm; không kiểm được → che.
5. Thêm dữ kiện/điều kiện làm đổi nghĩa câu, số liệu phi thực tế rõ rệt, ngoài chương trình Vật lí 12 (CT 2018).
6. Tên định luật khí trái quy ước thầy chốt (SGK 2018): Boyle = đẳng nhiệt, Charles = đẳng áp (V/T không đổi); không gọi quá trình đẳng tích là "Charles"/"Sác-lơ"/"Gay-Lussac". Bản mới đổi tên theo đúng quy ước này thì KHÔNG chê.
7. KaTeX hỏng ($ lẻ, lệnh sai), phương án mang nhãn "A."/ý mang nhãn "a)" ở đầu, lời giải "Chọn X" lệch khoá.
Chỉ báo lỗi ở BẢN MỚI; lỗi đã có từ bản cũ mà bản mới không làm tệ hơn thì không chê. Lỗi trình bày nhỏ không đổi nghĩa → dat.

Ghi kết quả dần (sau mỗi mẻ 10 câu) vào `scripts/data/phong-cach-bo/_quyet-nhom-l12/kc-NN.kq.json` — mảng JSON `[{"id":165,"ket_qua":"dat"},{"id":…,"ket_qua":"che","ly_do":"cụ thể, ≤200 ký tự"}]`, ghi bằng node (đọc mảng cũ nếu có, bỏ id trùng, nối thêm, ghi lại). Nếu file kq đã có sẵn một phần (lượt trước bị ngắt), làm tiếp từ câu chưa có. 
**Script ghi phải riêng cho lô**: đặt tên `/private/tmp/claude-501/s/241000738761/scratchpad/ghi-<lô>.js` (vd `ghi-kc-07.js`), KHÔNG dùng tên chung như `ghi.js` — nhiều agent chạy song song đã ghi đè script của nhau (6/12). Trước khi ghi, kiểm mọi id thuộc đúng file lô của mình.
Không sửa file nào khác, không ghi DB, không commit.
Trả về: số dat/che và danh sách id che kèm lý do một dòng.
