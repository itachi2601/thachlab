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
