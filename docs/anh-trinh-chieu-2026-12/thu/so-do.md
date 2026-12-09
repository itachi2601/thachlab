# Số đo trình chiếu 4/12/2026 (Chrome headless, đo bằng getComputedStyle/getBoundingClientRect)

| Ảnh | Màn | Cỡ chữ trang chiếu | Video (px) | % diện tích màn | Cỡ chữ câu hỏi | Chữ trong clip sau thu phóng* |
|---|---|---|---|---|---|---|
| truoc-a-ly-thuyet-chu-thuong, truoc-b-doc-dang-phat | 1920×1080 | 20,8 px (1,93vh) | 340×604 | 9,9% | 17 px (cố định) | 340/1080×35 ≈ 11,0 px |
| sau-a-ly-thuyet-chu-thuong | 1920×1080 | 36.5 px (3.38vh) | 474×842 | 19.2% | — | 15.4 px |
| sau-b-doc-dang-phat | 1920×1080 | 36.5 px (3.38vh) | 474×842 | 19.2% | — | 15.4 px |
| sau-c-doc-dung-du-doan | 1920×1080 | 36.5 px (3.38vh) | 474×842 | 19.2% | 34.47 px | 15.4 px |
| sau-d-ngang-dang-phat | 1920×1080 | 36.5 px (3.38vh) | 1358×764 | 50.0% | — | 24.8 px |
| sau-e-ngang-dung-du-doan | 1920×1080 | 36.5 px (3.38vh) | 1136×639 | 35.0% | 34.47 px | 20.7 px |
| sau-f-ngang-cau-chot | 1920×1080 | 36.5 px (3.38vh) | 1136×639 | 35.0% | 34.47 px | 20.7 px |
| sau-d-ngang-dang-phat-chuyenthe | 1920×1080 | 36.5 px (3.38vh) | 1358×764 | 50.0% | — | 24.8 px |
| sau-e-ngang-dung-du-doan-chuyenthe | 1920×1080 | 36.5 px (3.38vh) | 1136×639 | 35.0% | 34.47 px | 20.7 px |
| sau-d-ngang-dang-phat-camungdt | 1920×1080 | 36.5 px (3.38vh) | 1358×764 | 50.0% | — | 24.8 px |
| sau-e-ngang-dung-du-doan-camungdt | 1920×1080 | 36.5 px (3.38vh) | 1136×639 | 35.0% | 34.47 px | 20.7 px |
| sau-g-ngang-dang-phat-1366 | 1366×768 | 26.0 px (3.38vh) | 965×543 | 49.9% | — | 17.6 px |
| sau-h-ngang-dung-nen-toi | 1920×1080 | 36.5 px (3.38vh) | 1136×639 | 35.0% | 34.47 px | 20.7 px |
| sau-i-doc-dung-nen-toi-1366 | 1366×768 | 26.0 px (3.38vh) | 337×599 | 19.2% | 24.52 px | 10.9 px |
| sau-k-video-tinh | 1920×1080 | 36.5 px (3.38vh) | 474×842 | 19.2% | — | 15.4 px |

\* Chữ trong clip: thân clip ngang ~35 px ở bề rộng gốc 1920 → nhân (bề rộng hiển thị / 1920). Clip dọc: GIẢ ĐỊNH gốc 1080 px rộng (chưa kiểm).
Video ngang đang phát (d-…) rộng 1358 px = 71% bề ngang màn hình 1920 (giới hạn bởi chiều cao vùng nhìn, không phải bề ngang); lúc dừng hỏi thu còn 1136 px để dành cột phải cho câu hỏi.
Trang học sinh (hs/): /dev/video-tuong-tac ở 375 và 1280 px, trước/sau pixel giống hệt (0 điểm ảnh khác) ở đầu trang. Ảnh cuộn tới khung chỉ lệch vị trí cuộn do thời điểm tải, bố cục khung giống nhau (đã so cạnh nhau ở 375 px).

## Sau đợt sửa 2 — bấm thật 4/12/2026 (Chrome headless qua CDP: chuột + phím gửi bằng `Input.dispatch*`, đo `getBoundingClientRect`)

Ảnh cùng tên ở trên đã được chụp lại (b, d, e, f, g, h, i); thêm `sau-l-…-1366`, `sau-m-…-1366`. Đo trong vùng nhìn thật:
khung được cuộn lên đầu màn, thanh trên/dưới của trình chiếu tự ẩn lúc không rê chuột (opacity 0), tiêu đề trang nằm trên khung nên không chiếm chỗ.

| Ảnh | Màn | Chữ trang | Video (px) | % màn | Chữ đáp án | Đáy nút cuối / đáy video | Chữ trong clip* |
|---|---|---|---|---|---|---|---|
| sau-d-ngang-dang-phat | 1920×1080 | 36,5 px | 1757×988 | 83,7% | — | video 17→1005, dải bước 1005→1060 | 32,0 px |
| sau-e-ngang-dung-du-doan | 1920×1080 | 36,5 px | 1136×639 | 35,0% | 32,8 px | nút "xem luôn" 799 (< 1080) | 20,7 px |
| sau-f-ngang-cau-chot | 1920×1080 | 36,5 px | 1214×683 | 40,0% | 32,8 px | 857 | 22,1 px |
| sau-h-ngang-dung-nen-toi | 1920×1080 | 36,5 px | 1136×639 | 35,0% | 32,8 px | 799 | 20,7 px |
| sau-b-doc-dang-phat | 1920×1080 | 36,5 px | 585×1041 | 29,4% | — | video 17→1058 | 19,0 px |
| sau-g-ngang-dang-phat-1366 | 1366×768 | 26,0 px | 1249×703 | 83,6% | — | video 13→716, dải bước →755 | 22,8 px |
| sau-l-ngang-dung-du-doan-1366 | 1366×768 | 26,0 px | 808×454 | 35,0% | 23,4 px | 571 (< 768) | 14,7 px |
| sau-m-ngang-cau-chot-1366 | 1366×768 | 26,0 px | 809×455 | 35,1% | 23,4 px | 613 | 14,7 px |
| sau-i-doc-dung-nen-toi-1366 | 1366×768 | 26,0 px | 416×740 | 29,4% | 23,4 px | 426; video 13→753 | 13,5 px |

\* Clip ngang: thân ~35 px ở bề rộng gốc 1920 × (bề rộng hiển thị / 1920). Clip dọc: giả định gốc 1080 px rộng.

Hành vi đo được:
- Chuyển cỡ video dừng ↔ phát: 1757 → 1136 px trong ~200 ms (mẫu 20 ms: 1713, 1503, 1399, 1319, 1258, 1214, 1160, 1146, 1138, 1136); trước sửa nhảy 1136 → 1790 px ngay một khung hình.
- Chọn B rồi đổi C ở Dự đoán: hiện "Lớp chọn: C", chưa có đúng/sai; bấm Xem tiếp → "Lớp chọn C — chưa khớp" chỉ hiện từ giây 30,7 (đoạn Rút ra), clip dừng hỏi ở giây 8,8.
- Trang học sinh `/dev/video-tuong-tac` 375×812 và 1280×800: bố cục đầu trang giống ảnh `hs/sau-hs-*` (khác 0,9% / 0,2% điểm ảnh, chỉ ở viền chữ do nén webp); bấm đáp án sai → khoá 4 nút, hiện "Chưa khớp…" ngay, có Xem tiếp — như cũ.
