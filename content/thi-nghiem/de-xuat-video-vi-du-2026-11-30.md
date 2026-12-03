# Hộp mô tả / thí nghiệm còn thiếu video — rà 30/11/2026

Đếm thật từ 330 file `content/thi-nghiem/tn-*.json` (trường `video`) + quét hộp `.tl-box--exp` trong mọi `theory.src.html`.

| | Số hộp | Có video | Chưa có |
|---|--:|--:|--:|
| `thi_nghiem` | 244 | 240 | 4 — cả 4 đã loại có lý do (klr-apsuat-04, cddd-01, kinhlup-02, ungdungcutu-02 bỏ 26/11 vì trùng udcamung-02) |
| `vi_du` (mô tả tình huống) | 79 | 13 | **66** |
| Hộp exp không gắn kho (`data-exp`) | 39 | 0 | 39 — 1 Vật lí + 36 CNC/CNCTM + 2 GCPT |

Kết luận: **thí nghiệm Vật lí đã đủ clip**. Phần thiếu là hộp *mô tả/ví dụ* — T11 mặc định không làm clip cho `vi_du`,
nên dưới đây chỉ lọc những hộp mà hiện tượng **nhìn thấy được** và clip giúp hơn chữ. Thầy đánh `x` dòng duyệt.

## A. Gắn ngay clip có sẵn (không tốn gì)
- [x] L12 `l12-tu-truong-ngoai-sgk` · hộp "hai lá nhôm mỏng song song" chưa có `data-exp` → gắn `data-exp="tn-l12-luctu-06"` (clip "hai lá nhôm mang dòng điện" đã có).

## B. Quay thật dễ (điện thoại, 10–20 s, đồ có sẵn) — 16 clip phủ 24 hộp
| | Lớp · bài (lesson_id) | tn-id | Cảnh quay |
|---|---|---|---|
| [x] | 10 · 61, 76, 74, 49 | newton3-02, trondeu-01, baotoandl-04, dd-qd-03 | **một buổi ở sân băng**: đẩy thành trượt lùi; đội hình xoay; cú ôm; một vòng sân |
| [x] | 10 · 49, 52, 50 | dd-qd-02, dt-dctg-03, tdvt-02 | **một buổi xe điều khiển** trên nền có thước: tới–lùi, đồ thị d–t nhiều đoạn, nửa vòng tròn |
| [x] | 12 · 9 | apsuatdongnang-03 | bóng bàn bẹp thả vào nước nóng, phồng lại |
| [x] | 11 · 36 | dien-truong-01 | thước nhựa cọ tóc hút mẩu giấy khi chưa chạm |
| [x] | 11 · 35 | coulomb-03 | hai quả cầu (hoặc bóng bay) tích điện treo chung điểm, dạt ra |
| [x] | 10 · 76 | trondeu-04 | quay chậm giọt nước văng khỏi bánh xe đạp — theo tiếp tuyến |
| [x] | 10 · 73 | dongluong-03 | trứng/quả bóng nước rơi xuống gối và xuống sàn |
| [x] | 10 · 78 | biendang-04 | cân treo lò xo, treo thêm từng quả nặng |
| [x] | 10 · 58, 67 | tonghopluc-03, thuchanhthl-03 | vật treo hai dây có lực kế, mở rộng góc → số lực kế tăng (một clip, hai bài) |
| [x] | 10 · 66 | moment-luc-04 | thanh gỗ cân bằng trên giá nhọn, dịch điểm đỡ |
| [x] | 9 · 88 | kinhlup-03 | ảnh ngọn nến qua thấu kính f = 10 cm ở 3 vị trí (thật ngược / không hứng được / ảo) |
| [x] | 11 · 45 | do-sdd-pin-03 | vôn kế đo pin cũ: hở mạch 1,5 V, nối xe đồ chơi tụt hẳn |
| [x] | 11 · 44 + 9 · 91 | nang-luong-dien-01, congsuat-02 | công tơ nhảy số khi chỉ bật ấm điện (một clip, hai bài) |
| [x] | 11 · 31 | giaothoa-02 | hai loa cùng máy phát, đi ngang nghe to–nhỏ (clip có tiếng — ngoại lệ "không giọng") |
| [x] | 12 · 127 | dttruong-03 | radio AM rè khi bật bếp từ |
| [x] | 12 · 125 | mayphatdien-04 | mô hình đường dây dài: đèn mờ; qua máy tăng–hạ áp: đèn sáng (cần bộ máy biến áp) |

→ 3/12/2026: cả nhóm B TỰ DỰNG (18 clip, không quay) theo thầy duyệt; bảng ở `so-clip-anh-dong.md` mục "Nhóm B vi_du". Chưa ghi DB.

## C. Không quay được → ảnh động SVG (`ve-hinh-dong`) hoặc clip tự dựng
- [x] 12 · 4 · noinang-03 — thí nghiệm Joule (quả nặng rơi quay cánh khuấy)
- [x] 10 · 64 · luc-can-luc-nang-04 — nhảy dù 3 giai đoạn + đồ thị v–t
- [x] 10 · 54 · ctbdd-02 — quãng đường phanh gấp 4 khi tốc độ gấp đôi
- [x] 10 · 77 · huongtam-01 — xe qua khúc cua, mũi tên ma sát nghỉ hướng tâm
- [x] 10 · 70, 71 · dong-nang-the-nang-03, co-nang-bao-toan-03 — tàu lượn / ván trượt trong lòng chảo (một hình, hai bài)
- [x] 11 · 41 · cuong-do-dong-dien-03 — electron trôi rất chậm dù đèn sáng tức thì
- [x] 12 · 17 · phanbach-03 — Mặt Trời (clip NASA SDO, miền công cộng, ghi nguồn)

## D. Không cần video (~33 hộp)
Bài toán mẫu / đọc số / tính toán / tình huống tĩnh: an-toan-03, cong-suat-02/03, ctbdd-03, dl1-newton-03, dl2-newton-03,
gia-toc-03, giaibt-dlh-03, hieu-suat-03, klr-apsuat-05, lam-quen-03, nang-luong-cong-03, newton3-03/06, sai-so-03,
trong-luc-luc-cang-04 (L10); dien-the-03, the-nang-dien-02/03, dotansoam-03 (L11 — đã có clip dao động kí ở bài 29);
antoanpx-03, boylecharles-04 (trùng clip bơm xe noinang-01), camungdt-04, dttruong-04, luctu-04 (có clip luctu khác cùng bài),
nllk-02/03, phanbach-04, phongxa-03, pttrangthai-03, tdhphantu-03, udcamung-05 (L12); congco-02/03, hoathach-03 (L9).

## E. Xưởng CNC/CNCTM (36 hộp, ngoài kho) — chỉ thầy quay được ở xưởng
Ưu tiên nếu làm: G00 khác G01 (cnc bài 2), phoi thô / phoi tinh (cnctm1 bài 2), rà màu và cạo (cnctm1 bài 7),
đồng hồ so đo độ đảo (cnctm1 bài 8 + cnctm2 bài 14 — một clip), calíp nút qua/không qua (cnctm1 bài 9).
