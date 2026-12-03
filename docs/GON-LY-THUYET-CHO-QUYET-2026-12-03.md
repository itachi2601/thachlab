# Gọn lý thuyết 84 bài L9–L12 — điểm chờ thầy quyết (3/12/2026)

Đã làm gọn + HS ảo học thử + sửa ca chắc, tất cả đã vào `main` (868e429f0f). **Chưa ghi DB.**
Mỗi dòng: `bài · vấn đề · đề xuất`. Chưa sửa vì đụng một trong ba thứ cấm tự đổi:
số liệu bài toán mẫu, số câu / phương án quiz, dòng ✍️ Tập (đã in giấy).

## Cách sửa đã chốt (thầy: "chờ sửa xong" rồi đăng, 3/12/2026)
- **A1 🔑/Bẫy:** giữ "dạy rồi hỏi lại". Chỉ sửa khi dòng 🔑/Bẫy/chú thích đứng NGAY trên câu hỏi và nêu đúng phương án đúng của câu đó → đổi thành câu hỏi trung tính (kiểu L11) hoặc dời ý xuống phản hồi.
- **A2 bảng bài mẫu:** giữ (bài mẫu là để dạy cách giải); chỉ sửa khi bảng chứa đáp số của một câu quiz/⭐ phía sau.
- **A3 gia_thuyet clip:** sửa trong `content/thi-nghiem/*.json` thành dự đoán chưa kết luận (giả thuyết, không phải kết quả). Mỗi phiên chỉ sửa clip của lớp mình.
- **A4:** "N câu tự kiểm" → ghi rõ số câu trắc nghiệm, không tính Dự đoán.
- **B:** đổi số ở quiz / thí nghiệm / ⭐ (KHÔNG đổi bài toán mẫu — ruột tập in `bai*-btm.mjs`), tính lại đáp án + phản hồi; kiem-code tính lại độc lập.
- **C:** không bỏ câu, không đổi đánh số Câu (ruột tập + bản chiếu trỏ theo số). Câu 3 phương án → thêm phương án nhiễu thứ 4. Phương án sai/mơ hồ/mâu thuẫn → sửa. Câu trùng số "Trả bài" → đổi nhãn Trả bài, không đổi số Câu.
- **D Tập:** chỉ sửa dòng Tập khi SAI vật lí (l11-nguon-dien −r): sửa cả bài và `scripts/ruot-tap/*.mjs`, ghi "cần in lại" vào báo cáo. Tập thiếu ý → sửa câu 🎯 / thân bài cho khớp, không đụng Tập.
- **E:** làm theo đề xuất ở từng dòng; l10-thuc-hanh-sai-so chuyển thước kẹp/panme vào 📚 Đọc thêm cho ≤ 2.200; l12-noi-nang mở hộp bơm xe; "nhôm không nhiễm từ…" soát lại vật lí rồi viết lại cho đúng.
- Mọi bài vẫn ≤ 2.200 từ hiện ngay; dựng lại, lint, kiem-code, commit theo đường dẫn, push main. Đăng DB sau khi cả 4 lớp xong.

## A. Quy ước chung (một quyết định áp cho cả lô)
- Tất cả bài · 🔑 / tiêu đề Bẫy đặt ngay trên câu hỏi, nêu sẵn quan niệm đúng → HS ảo coi là lộ đáp án. L11 đã đổi ~18 bài thành câu hỏi trung tính; L9, L10, L12 giữ nguyên · **chốt: giữ "dạy rồi hỏi lại", hay đổi 🔑 thành câu hỏi cho mọi bài?**
- Bảng "Câu trong đề → Dữ liệu → Kiến thức" ở bài mẫu (L9: cảm ứng, đoạn mạch, xoay chiều, vòng năng lượng, mở đầu; L12: áp suất, Boyle) nêu sẵn cách giải · để trống cột kiến thức ở dòng then chốt?
- Gia_thuyet của clip (`content/thi-nghiem/*.json`) nêu sẵn dự đoán (L10: sự rơi, biến dạng, đồ thị; L11: bài tập dao động, điện trường đều, khái niệm điện trường, Coulomb, mô tả sóng) · sửa ở file clip.
- "N câu tự kiểm" ở Mục tiêu có tính câu Dự đoán, dễ đọc nhầm · ghi rõ?

## B. Số liệu quiz / thí nghiệm trùng bài toán mẫu → đổi số
- l9-nang-luong-tai-tao · Câu 7 (20 tấm) cùng khuôn bài mẫu (500 W, 4 giờ) · 16 tấm, 5 giờ
- l9-phan-xa-toan-phan · Câu 7 (50°) + ô Điền bước (n = 1,5 → 41,8°) có sẵn trong bảng, Hình 2 · 47°, n = 1,6
- l10-luc-can-luc-nang · số ở Hành trang trùng Câu 1–2 · đổi số
- l10-tong-hop-phan-tich-luc · sim hai dây 120° trùng Câu 1; sim ván nghiêng 30° trùng Câu 5 · mặc định 15°
- l11-co-nang-dao-dong · thí nghiệm dùng đúng số bài mẫu (k=40, m=200 g, A=8 cm)
- l11-luc-coulomb · thí nghiệm 02 +20 nC = đáp án bài mẫu
- l11-dien-the · Câu 3 (x = 5 cm) nội suy được từ bảng
- l11-the-nang-dien · Câu 6 trùng đáp số bài mẫu a
- l11-nguon-dien · ⭐ trùng số Q5
- l11-thuc-hanh-do-sdd-pin · phản hồi mở bài r ≈ 0,8 Ω = đáp án Q2
- l11-thuc-hanh-do-tan-so-am · Hình 3 "9,1 ô" = đáp án C của Q8
- l11-nang-luong-cong-suat-dien · 66,7 % và 90 % thấy trong bảng thí nghiệm
- l12-ap-suat-dong-nang · Câu 6 = bài mẫu a; bảng bài mẫu "T'/T = 1,2" lộ câu d
- l12-cam-ung-dien-tu · Câu 7 = bài mẫu nhân đôi số; hai clip ống đồng lặp nhau · đổi số, bỏ 1 clip
- l12-an-toan-phong-xa · Câu 7 (2→4 m) trùng ví dụ và Hình 3 · đổi khoảng cách
- l12-khai-niem-tu-truong · Câu 7 dùng số bài mẫu (53°, 40/50 µT)
- l12-may-phat-dien-bien-ap · Câu 2 = bài mẫu a, bảng "25 vòng/s → 50 Hz"; Câu 5 trùng bảng hao phí
- l12-nang-luong-lien-ket · 28,3 MeV He-4 và "7,59 MeV" xuất hiện trước Câu 7 · dời sau câu / đổi hạt nhân bài mẫu
- l12-phan-hach-nhiet-hach · Câu 1 = bài mẫu a; 200 vs 173 MeV chưa giải thích (bài còn 4 từ dưới trần)
- l12-phuong-trinh-trang-thai · phản hồi Dự đoán "≈ 5,3 bar" = đáp án Câu 7 · đổi lời phản hồi
- l12-thuc-hanh-nhiet · "Em tự làm trước" ra 336 s = ⭐⭐ · đổi số
- l12-thuc-hanh-cam-ung-tu · phản hồi Dự đoán "−1,45 g" lộ Câu 1
- l12-boyle-charles · Hình 2 "đường xa gốc → nóng hơn" lộ Câu 6; bảng bài mẫu "T2 = 360 K"
- l12-su-chuyen-the · Câu 1 suy được từ "96–97 ml"
- l12-thang-nhiet-do · bài mẫu "Δt = 170 °C", "72 °F"
- l10-su-roi-tu-do · mẹo 5–20–45–80 m lộ a) bài mẫu
- l10-toc-do-van-toc · bảng phân tích bài mẫu lộ ý Câu 7

## C. Quiz: phương án / số câu
- l10-toc-do-van-toc, l11-van-toc-gia-toc · 9 quiz > 8 (câu "Thay số ngay") · bỏ hay chuyển Thử sức?
- l12-phong-xa · Câu 1 chỉ 3 phương án; Câu 5 lặp nguyên văn "1 Ci = 3,7·10¹⁰ Bq"
- l12-thang-nhiet-do · Câu 3 có 3 phương án
- l12-thuyet-dong-hoc-phan-tu · phương án Câu 4 mâu thuẫn mục 3 (0,13 cm/s, "ba trăm nghìn"); Câu 3–6 có 3 phương án · **nên sửa Câu 4**
- l12-thuc-hanh-cam-ung-tu · Câu 4 có 3 phương án
- l11-bai-tap-song · Câu 4 làm sai cách L/i vẫn ra 7 · L = 17 mm
- l11-mo-ta-dao-dong · Câu 2 φ = −π/2 có nhãn sẵn ở Hình 3 · đổi −π/3
- l11-thuc-hanh-do-toc-do-am · phương án D Câu 4 mơ hồ (343 vs 342 ± 6)
- l11-bai-tap-dao-dong · hai câu Trả bài đánh số 5, 6 trùng Câu 5, 6
- l9-tac-dung-dong-dien-xoay-chieu · Câu 5 "bằng 0 tới 100 lần" dễ đọc nhầm · "trở về 0 tới 100 lần mỗi giây"
- l9-vong-nang-luong-hoa-thach · chữ "sai" ở Câu 5 chỉ in nghiêng · in đậm
- l9-thau-kinh · phương án C Câu 2 khó đọc · "Trong khoảng từ F đến 2F"
- l9-cam-ung-dien-tu · Câu 4 lặp ý Câu 2–3 · giữ hay bỏ
- l10-chuyen-dong-tron-deu · Câu 4 cần phép trừ vectơ chưa dạy; Dự đoán mở bài tự lộ

## D. Dòng ✍️ Tập (đã in giấy) sai / thiếu ý
- l11-nguon-dien · Tập 3·1 "độ dốc bằng r" sai dấu (phải −r) — HS ảo vấp đúng chỗ này
- l10-trong-luc-luc-cang · Tập 3·1 "Đèn đứng yên" mất ngữ cảnh · "Vật treo đứng yên"
- l11-khai-niem-dien-truong · Tập 2·1–2·2 thiếu điểm đặt, phương; Tập 4 có 6 ý mà 🎯 hỏi "bốn đặc điểm"
- l11-dien-tro-dinh-luat-ohm · Tập thiếu nghĩa R0, α, t0
- l11-mo-ta-dao-dong · Tập 3·1 thiếu "sớm pha π/2"
- l11-mo-ta-song · Tập 3·2 thiếu ý; bảng đọc đề "t/T = 3,25" giải sẵn câu c
- l11-bai-tap-song · Tập 5·2 thiếu "cùng pha → kλ"
- l11-nang-luong-cong-suat-dien, l11-song-ngang-song-doc, l11-song-dien-tu, l11-tat-dan-cuong-buc · ô Tập thiếu ý mà 🎯 hỏi
- l11-thuc-hanh-do-tan-so-am · Q8 cần L = NT/k mà Tập chưa có
- l10-thuc-hanh-do-toc-do · "Mang về" ghi Tập 4·1–4·3 nhưng ô Chốt 4 chỉ có 4·1 · đối chiếu ruột tập in

## E. Nội dung khác
- l10-thuc-hanh-sai-so · còn 2.418 từ · chuyển thước kẹp/panme vào Đọc thêm hoặc tách bài
- l10-dinh-luat-1/2/3-newton · Bẫy, nhãn Hình gần nguyên văn đáp án (dl1 Câu 4–5; dl2 "a = F/0,50" lộ Câu 1–2; dl3 Hình 4 "dài hơn" lộ Câu 5; bản chiếu dl3 giữ Hình 4 có số)
- l10-thuc-hanh-tong-hop-luc · δF (sai số tỉ đối) trùng ký hiệu δ (độ lệch) · đổi sang ε
- l10-thuc-hanh-dong-luong · "va chạm đàn hồi" cho hai xe đẩy bằng lò xo; chưa định nghĩa nội/ngoại lực
- l10-trong-luc-luc-cang · Hình 4 gắn thí nghiệm "-04" không tồn tại; chú thích "T < P_B" lộ lí do loại D Câu 6
- l10-co-nang-bao-toan · Chốt 2·1, 3·1 đứng trước Câu 2, 4 · dời xuống
- l10-khoi-luong-rieng-ap-suat · ô "chỗ loe" giải sẵn Câu 7
- l10-chuyen-dong-bien-doi-gia-toc · Bẫy 1 loại sẵn A, B, D Câu 3; Bẫy 3 "40 km/h" trùng Câu 5
- l10-dong-nang-the-nang, khoi-luong, nang-luong, lam-quen · thuật ngữ chưa định nghĩa (μ, mặt thoáng, phản lực N, ±1 khung hình)
- l11-song-dung · nhãn Hình 3, 4 lộ Câu 2, 3, 6 nhưng bài sát trần
- l11-dien-tro-dinh-luat-ohm · số 3,0 kΩ cần cho Câu 6 nằm trong ô gập
- l11-tu-dien · 🎯 3·1 "khi nào dùng dạng nào" thân bài chưa dạy rõ
- l11-van-toc-gia-toc · ghi "6 câu ở Tập ô 4·2" nhưng chỉ có 5 ô Chốt; 🔑 "12 · 8 · 6 · 4" ngay trên q4
- l12-noi-nang-dl1 · hộp bơm xe gập kín, Câu 2 cần mở mới làm được · mở hộp?
- l12-ung-dung-cam-ung-dien-tu · "nhôm không nhiễm từ nên không gom được từ thông" · cần soát vật lí, đổi lời
- l9-thuc-hanh-tieu-cu · Hình 3 "d = 2f" đứng trên câu hỏi "d bằng mấy lần f?"
- l9-mo-dau-dung-cu-thuyet-trinh · "ampe kế điện trở rất nhỏ" chỉ có sau Câu 4; đáp án ⭐ chung ô gập với đề
- l9-nang-luong-tai-tao · "thuỷ triều chủ yếu do Mặt Trăng" chỉ còn trong Đọc thêm
- l12-thuc-hanh-cam-ung-tu · máy đếm 2.320 từ do trạng thái ẩn mô phỏng; thật 2.150
