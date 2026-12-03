# Vẽ lại hình xấu ngân hàng câu hỏi bằng SVG (thachlab, 3/12/2026)

Thư mục: `scripts/data/ve-lai-anh-xau/` (gọi là D). Ảnh gốc `D/goc/NN.png`, nội dung câu `D/targets.json` (trường `n`, `cau`, `phuong_an`, `w`,`h`).
Ảnh gốc nhỏ/mờ/nền xám hoặc nền tối → vẽ lại thành SVG sạch, sau đó script chuyển SVG → webp nền trắng để thay ảnh cũ trong đề.

## Yêu cầu bắt buộc
- Giữ ĐÚNG mọi nhãn, số, đơn vị, tên trục, vạch chia, vị trí tương đối, hình dạng đường như ảnh gốc. Không thêm số liệu đề không có, không bỏ bớt, không sửa "cho đúng vật lí". Không vẽ thêm thứ lộ đáp án.
- Ảnh gốc mờ không đọc được chữ/số → đối chiếu với nội dung câu trong targets.json; vẫn không chắc thì ghi rõ trong báo cáo (đừng đoán thầm).
- Nét đen (#111) trên nền trắng; màu chỉ khi ảnh gốc dùng màu để phân biệt (đỏ #c0392b, xanh #1f5fa8…). Nét chính 2px, trục 1.6px, lưới/đường gióng nét đứt xám 1px. Mũi tên trục: đầu tam giác nhỏ đặc.
- Chữ `font-family="Arial, Helvetica, sans-serif"`, cỡ ≥ 15 (theo đơn vị viewBox khi viewBox rộng ~500–700). Biến số in nghiêng (`font-style="italic"`), chỉ số dưới dùng `<tspan baseline-shift="sub" font-size="…">` hoặc dy. Số thập phân dùng dấu phẩy nếu ảnh gốc dùng dấu phẩy.
- viewBox tỉ lệ gần ảnh gốc; đặt `width` = rộng viewBox (500–800). Không dùng font ngoài, không `<image>`, không script, không `currentColor` (sẽ thành ảnh nền trắng). File ≤ 30 KB.
- Hình có nhiều hình con (Hình 1…4) thì vẽ đủ trong một file, giữ nhãn "Hình 1"… như gốc.

## Cách làm từng hình
1. `Read` ảnh `D/goc/NN.png` (phóng to vùng nhỏ nếu cần: `node -e` với sharp `extract`+`resize` ra scratchpad rồi Read).
2. Viết `D/svg/NN.svg` bằng tay (hoặc script Python/Node nhỏ để tính toạ độ đường cong — script tạm để trong scratchpad của bạn, không trong D).
3. `node D/render.mjs NN` → `D/xem/NN-ss.png` (trái: gốc, phải: mới). `Read` ảnh đó, so từng nhãn/số/đường; sửa tới khi khớp. Chữ không được đè nét.

## Không vẽ lại (đề xuất cho thầy quyết)
Ảnh chụp/tranh minh hoạ thuần trang trí (người, thiết bị đời sống, biển báo dạng ảnh chụp, đồng hồ…) mà lời giải KHÔNG cần dữ kiện trong hình → không vẽ; ghi đề xuất "bỏ" (xoá ảnh khỏi câu) hoặc "giữ" (ảnh chấp nhận được) + lý do 1 dòng. Nếu hình là phương án trả lời hoặc mang số liệu cần cho lời giải thì phải vẽ (hoặc báo không vẽ được + lý do).

## Báo cáo trả về (ngắn)
Mỗi mục một dòng: `NN · đã vẽ | đề xuất bỏ | đề xuất giữ | không vẽ được · ghi chú (chỗ đọc không chắc, chỗ cố ý khác gốc)`.
Không commit, không chạm DB/mạng, chỉ ghi trong D/svg và D/xem.
