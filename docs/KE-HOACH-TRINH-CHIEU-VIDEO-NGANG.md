# Kế hoạch triển khai: chữ trình chiếu to + clip mô phỏng bản ngang 16:9 (4/12/2026)

Vấn đề gốc: chiếu bài lên tivi 50" (1920×1080) thì chữ trang chiếu chỉ 20,8 px, khung clip mô phỏng dọc 9:16 chỉ 340×604 px
(9,9% màn), chữ trong clip ~11–17 px — cuối lớp không đọc được.

## Đã làm (chưa vào `main`, chưa deploy, chưa ghi DB)

| Nhánh | Nội dung | Số đo ở 1920×1080 |
|---|---|---|
| `claude/trinh-chieu-chu-video-2a3ae9` (commit `6807e171d2`) | Cỡ chữ trang chiếu theo chiều cao màn (zoom v2 0,6–1,6); "chế độ chiếu" của `VideoThiNghiemKhung.tsx`; trường tuỳ chọn `video_ngang` trong JSON khung; trang thử `/dev/trinh-chieu-thu`; ảnh + số đo ở `docs/anh-trinh-chieu-2026-12/thu/` | Chữ 20,8 → 36,5 px (3,38vh); câu hỏi 17 → 34,5 px; clip dọc 9,9% → 19,2% màn; clip ngang đang phát 1358×764 (50% màn), lúc dừng 1136×639 (35%) |
| `claude/clip-ban-ngang-16-9-03a8c6` (commit `fe468f3828`) | Cờ `render.py <clip> --ngang` (`engine.py`: `frame_ngang`, `chrome_ngang`); bản dọc không đổi (băm khung trùng); 3 clip thử trên `lesson-clips` (`…-20261203-ngang.mp4`: boylecharles-01, chuyenthe-01, camungdt-01); mục "Bản ngang 16:9" trong `content/thi-nghiem/so-clip-anh-dong.md` | Thân hình thu 0,64 (691×954 px trong khung 1920); phụ đề vẽ lại 74 px; chữ trong hình 35–38 px (clip dày chữ và `bay-*`: 21–28 px) |

Trang học sinh 375 px và 1280 px: so ảnh trước/sau giống hệt. `tsc`, ESLint sạch cho file đã sửa.

## Kết quả học thử, dạy thử (agent, trên ảnh tĩnh + đọc mã — chưa thử tivi thật)

Tốt, giữ nguyên: chữ trang chiếu 34–36 px và 4 lựa chọn A–D đọc được ở cỡ ảnh mô phỏng bàn cuối (bản cũ gần như không đọc được);
clip ngang đang phát to, số trên áp kế/xilanh rõ; nền tối tương phản tốt; tua lại không lặp câu Dự đoán.

Phải sửa trước khi đưa lên (đợt sửa 2, giao phiên giao diện):

| # | Lỗi | Dẫn chứng | Cách sửa |
|---|---|---|---|
| 1 | Lúc dừng, cột câu hỏi tràn dưới mép 1080: mất đáp án D, nút Xem tiếp; câu chốt cụt | ảnh `sau-e`, `sau-f`, `sau-h` | Chế độ chiếu lúc dừng: ẩn tiêu đề + danh sách bước, khung `scrollIntoView` lên đầu, toàn khung vừa 100svh |
| 2 | Video ngang đang phát bị cắt đáy ~44 px; clip dọc mất phụ đề đáy | `sau-d`, `sau-b` | Chiều cao video tính theo phần còn lại sau tiêu đề trang; cuộn khung lên đầu khi phát |
| 3 | Phím cách/mũi tên lật trang thay vì phát/dừng video; ← "tua lại" thành lùi trang | `LessonPresenter.tsx:378-391` | Bỏ qua phím khi tiêu điểm ở `video`/nút đáp án; trong khung: phím cách = phát/dừng |
| 4 | Clip dừng ở Dự đoán làm thoát toàn màn hình của cả bản trình chiếu | `VideoThiNghiemKhung.tsx:362` | Chỉ `exitFullscreen()` khi phần tử toàn màn chính là video |
| 5 | Bấm một đáp án là khoá và hiện "Chưa khớp" cho cả lớp; giải thích lộ kết quả trước khi xem | `VideoThiNghiemKhung.tsx` hàm `choose` | Chế độ chiếu: chỉ ghi "Lớp chọn B", hiện đúng/sai và giải thích sau khi clip chạy qua đoạn kết quả |
| 6 | Nút "xem luôn" quá nhỏ, nằm dưới 4 đáp án | `:178-190` | To theo chữ trang chiếu, đặt cạnh nút Xem tiếp |
| 7 | Video nhảy cỡ 1358 → 1136 px mỗi lần dừng/chạy | `:643-650` | Giữ một cỡ, hoặc chuyển cỡ có chuyển động 200 ms; tôn trọng `prefers-reduced-motion` |
| 8 | Ô DỰ ĐOÁN trong clip lặp câu hỏi ở cột phải; nền clip màu kem chói trên nền tối | `sau-e`, `sau-h` | Để nguyên đợt này; xét khi dựng lại clip |

## Các bước triển khai

1. **Đợt sửa 2** (phiên giao diện, nhánh `claude/trinh-chieu-chu-video-2a3ae9`): sửa mục 1–7, chụp lại `sau-e`, `sau-f`, `sau-d`, kiểm phím trên trang thử.
2. **Thầy xem 3 clip ngang** (link trong sổ clip) và mở `/dev/trinh-chieu-thu` trên tivi thật: đứng cuối lớp đọc số trên áp kế, phụ đề, 4 lựa chọn; thử bút trình chiếu (PageUp/PageDown), mạng trường (`preload="none"`). Chốt: có dựng cả kho không; clip dày chữ + `bay-*` (chữ 21–28 px) để nguyên hay vẽ lại thân.
3. **Gộp hai nhánh vào `main`** (phiên Mac: `git merge origin/main` vào nhánh rồi `git push origin HEAD:main`), deploy code. Sau bước này chữ trình chiếu to và khung clip dọc to hơn có hiệu lực cho mọi bài; bản ngang chỉ có ở trang thử.
4. ~~Sửa 2 clip hỏng sẵn~~ **XONG 4/12**: `baotoandl2`, `dientruongdeu1` hỏng vì `_kiem_so()` còn đối chiếu chữ `ghi_chu` cũ (kho đổi hợp lệ 27/11 và 28/11 theo cổng mới; KHÔNG phải ghi đè 3/12) → đã sửa assert trong hai file clip, dựng thử dọc + ngang đạt.
5. **Dựng bản ngang cả kho** (251 clip; lệnh viết sẵn `/usr/bin/python3 scripts/video-thi-nghiem/dung-ngang-ca-kho.py -j 4`, `--dry` xem trước, bỏ qua clip đã có `.ok`, log ở `scripts/logs/`; CHƯA chạy): chạy đêm trong tab terminal, 3–6 tiến trình, ước 3–5 giờ, ~430 MB. Tải bằng `tai-clip-len-storage.mts … --ban ngang --apply`; script ghi đè khối `video` của kho → phải `git checkout -- content/thi-nghiem/<id>.json` ngay sau mỗi lần tải (nên sửa script để `--ban ngang` không đụng kho trước khi chạy hàng loạt). Kiểm HEAD 200 toàn bộ.
6. **Gắn `video_ngang` vào bài thật**: dữ liệu khung nằm trong HTML bài đã lưu DB (thuộc tính `data-khung`), không đọc từ repo lúc chạy. Mỗi clip: thêm `video_ngang` vào `content/thi-nghiem/video-khung/<tn>.json` → `gan-khung-video.mts --bai <bài> --apply` → `cap-nhat-ly-thuyet.sh <bundle.json> <lesson_id> --chi-video` **sau 22h**, làm theo lô chương, dry-run trước, đọc lại DB. Thử trước một chương (L12 Ch.2 khí lí tưởng) rồi mới làm hết. Hộp video tĩnh không có khung (`tl-video--doc`) không dùng được bản ngang — cần quyết: gắn khung hay thêm thuộc tính riêng.
7. **Bản chiếu tivi `tren-lop.html`** (skill `ban-chieu-tren-lop`): màn `.vg` đổi sang dùng mp4 ngang khi có; cập nhật skill.
8. **Quy ước clip soạn mới** (đã ghi vào skill `dung-video-thi-nghiem`): mọi thứ cần thấy vẽ trong y 200..1690, chữ thân ≥ 55 px; dựng luôn cả hai bản.

## Cách đo sau triển khai
- Thầy ghi chú lúc dạy (phím N) ở 2–3 tiết đầu: chỗ nào cuối lớp không đọc được.
- So tỉ lệ đúng câu chốt sau clip giữa lớp xem bản dọc (trước) và bản ngang (sau) ở cùng bài.

## Điều chưa kiểm
- Chưa thử trên tivi thật; khoảng cách 4 m/7 m trong học thử chỉ mô phỏng bằng thu nhỏ ảnh.
- Chưa mở bài thật trong trình chiếu (mới trang thử); tiêu đề trang thật có thể chiếm chỗ khác trang thử.
- Dạy thử dựa trên đọc mã, chưa bấm thật: hành vi phím cách khi video đang giữ tiêu điểm cần thử.

## Bàn giao 4/12/2026 — phiên sau làm tiếp từ đây

**Hiện trạng**
- `claude/trinh-chieu-chu-video-2a3ae9`: đợt sửa 2 (lỗi 1–7) **đã code và đã kiểm bằng bấm thật 4/12/2026** (bảng "Kết quả kiểm đợt 2" dưới); sửa thêm 3 chỗ hỏng lộ ra khi bấm (commit `b74134705a`); ảnh + số đo sau sửa ở `docs/anh-trinh-chieu-2026-12/thu/` (`so-do.md`, mục "Sau đợt sửa 2").
- `claude/clip-ban-ngang-16-9-03a8c6`, đầu nhánh `fe468f3828`: xong phần thử (cờ `--ngang`, 3 clip trên Storage, sổ clip).
- Cả hai nhánh chưa vào `main`, chưa deploy, chưa ghi DB. Thầy chưa xem 3 clip ngang, chưa thử tivi thật, chưa quyết dựng cả kho.

**Việc tiếp theo, đúng thứ tự**
1. ✅ **Xong 4/12/2026** (xem bảng dưới). Trong worktree nhánh giao diện: `npm run dev`, mở `/dev/trinh-chieu-thu` ở 1920×1080 và 1366×768, bấm thật kiểm 7 lỗi:
   lúc dừng thấy đủ A–D + nút Xem tiếp trong 100svh · video không bị cắt đáy (ngang và dọc) · phím cách = phát/dừng khi tiêu điểm trong khung, ←/→ không lật trang; ngoài khung vẫn lật trang ·
   toàn màn hình (F) không bị thoát khi clip tự dừng · chọn rồi đổi đáp án được, chỉ hiện "Lớp chọn X" tới sau đoạn kết quả · nút "xem luôn" to, cạnh Xem tiếp · video không giật cỡ.
   Chụp lại `sau-d`, `sau-e`, `sau-f`, `sau-h` + lúc dừng ở 1366×768, cập nhật `so-do.md`. So lại trang học sinh 375/1280 px (phải không đổi, hành vi chọn đáp án như cũ).
2. ⏳ **Chưa làm được**: trình duyệt trong app chưa đăng nhập ở `localhost:3000` (bài 7 L12 `?id=8` báo "Bài này dành cho thành viên"). Thầy đăng nhập tài khoản giáo viên trong ô trình duyệt rồi phiên sau mở bài 7/8 L12 ở chế độ trình chiếu: tiêu đề trang thật có đẩy khung như trang thử không. (Trang thử đã có tiêu đề + đoạn dẫn phía trên khung; khung tự cuộn lên đầu màn khi phát/dừng hỏi nên tiêu đề không chiếm chỗ — vẫn cần xác nhận trên bài thật, nhất là bản dọc vì bài thật chưa có `video_ngang`.)
3. Báo thầy lô duyệt kèm link: 3 mp4 ngang + ảnh sau sửa; thầy thử tivi thật và quyết (a) dựng cả kho, (b) clip dày chữ/`bay-*` để nguyên hay vẽ lại.
4. Thầy đồng ý → gộp hai nhánh vào `main` (mỗi nhánh: `git merge origin/main` rồi `git push origin HEAD:main`), deploy code.
5. Làm tiếp bước 4–8 của "Các bước triển khai" ở trên (dựng kho chạy đêm; ghi DB sau 22h).

**Bẫy đã gặp**
- `tai-clip-len-storage.mts … --ban ngang --apply` (đã sửa 4/12) CHỈ tải lên `clip/<tn>-<ngày>-ngang.mp4` + bìa và in URL; KHÔNG ghi khối `video` của kho (khối đó là bản dọc đang chạy trong bài). Chưa có trường kho cho bản ngang; chọn khi thầy duyệt dựng cả kho. Không cần `git checkout` nữa.
- Dựng bằng `/usr/bin/python3` (python Homebrew thiếu numpy).
- Dữ liệu khung của bài thật nằm trong `data-khung` của HTML lưu DB, không đọc từ repo lúc chạy.
- Số "% màn hình" phải đo sau khi trừ tiêu đề trang và thanh điều khiển; ước lượng ban đầu (41%) cao hơn thực tế.
- Phiên nhánh dài dễ chạm hạn mức 5 giờ: yêu cầu commit sau mỗi lỗi sửa xong.

### Kết quả kiểm đợt 2 (bấm thật 4/12/2026 — Chrome headless qua CDP + ô trình duyệt của app; 1920×1080 và 1366×768)

| # | Lỗi | Kết quả | Ghi chú |
|---|---|---|---|
| 1 | Lúc dừng thiếu D / nút Xem tiếp | **Đạt** | Đáy nút cuối 799/1080 (Dự đoán), 857/1080 (câu chốt); 571/768 và 613/768 ở 1366; dọc 1366: 426/768 |
| 2 | Video cắt đáy | **Đạt sau sửa** | Bấm thật thấy video ngang lọt đáy 5 px (sticky `top:0` trong `.presenter-stage` tính từ mép trong phần đệm 97 px + scroll anchoring kéo trang lùi 55 px khi phát lần đầu) → bù đệm + `overflow-anchor: none` + cuộn lại sau khi dựng. Nay: ngang 17→1005 (1920), 13→716 (1366); dọc 17→1058, 13→753 |
| 3 | Phím trong khung | **Đạt sau sửa** | ←/→ và phím cách trong khung không lật trang (cách = phát/dừng); ngoài khung lật trang. Bản cũ chặn cả PageUp/PageDown trong khung → bút trình chiếu "kẹt" sau khi bấm vào video; nay PageUp/PageDown luôn lật trang |
| 4 | Thoát toàn màn hình khi clip dừng | **Đạt (giả lập)** | Ô trình duyệt của app không vào được toàn màn hình thật; giả lập `document.fullscreenElement` = khung trình chiếu → clip dừng ở Dự đoán không gọi `exitFullscreen`. Cần thầy thử F trên Chrome thật/tivi |
| 5 | Chọn là khoá, lộ đúng/sai | **Đạt** | Chọn B rồi đổi C được, hiện "Lớp chọn: C"; "Lớp chọn C — chưa khớp" chỉ hiện từ giây 30,7 (đoạn Rút ra), clip dừng hỏi ở giây 8,8 |
| 6 | Nút "xem luôn" nhỏ | **Đạt** | Cỡ chữ bằng đáp án (32,8 px ở 1920), cao 72 px; ngang: nằm ngay dưới Xem tiếp (cột không đủ rộng cho một hàng), dọc: cùng hàng |
| 7 | Video nhảy cỡ | **Đạt sau sửa** | Transition CSS không nội suy được (bề rộng đích theo cột lưới) → nhảy 1136→1790 px; đổi sang Web Animations px→px 200 ms, tắt khi `prefers-reduced-motion` |

Trang học sinh `/dev/video-tuong-tac` 375 và 1280 px: bố cục như trước, chọn đáp án vẫn khoá + hiện giải thích ngay. Chưa thử: bài thật (bước 2), toàn màn hình thật, tivi thật.
Ghi nhận thêm (không thuộc 7 lỗi): trong ô trình duyệt của app, bấm chuột vào video không tự phát (cả với thẻ `<video>` thử độc lập) — phát bằng phím cách hoặc nút ▶ của thanh video.
