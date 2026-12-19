---
name: ban-chieu-tren-lop
description: Dựng "đường trên lớp" cho MỘT bài đã có lý thuyết + ruột tập: bản chiếu tivi 50" (tren-lop.html, mỗi màn một ý, chữ 5,2vh, clip có điểm dừng, PhET), ghi chú dạy, khớp Tập, cuối tiết đề kiểm tra lý thuyết (QR); rồi chạy lớp ảo (agent thầy dạy agent học sinh điền Tập) và sửa theo góp ý. Dùng khi thầy nói "làm bản chiếu bài X", "bài trên lớp", "/ban-chieu-tren-lop".
---

# Bản chiếu trên lớp + lớp ảo (mẫu: L11 Bài 20 Điện thế)

**Bài mẫu chuẩn** — đọc trước, sao cấu trúc, đừng tự nghĩ lại: `content/lesson-samples/l11-dien-the/` (bản 7/12/2026 theo trình tự 11 bước: 18 màn chính ≤ 30 chữ + 3 màn dự phòng)
`tren-lop.src.html` (CSS + JS dùng lại nguyên khối), `build_tren_lop.py`, `build_qr.mts`, `tren-lop-ghi-chu.html`,
`thu-lop-ao/` (lớp ảo + `gop-y.md` 25 mục — đọc mục "Đã xử lý" để biết lỗi hay gặp). Lịch sử: `git log --oneline -- content/lesson-samples/l11-dien-the/tren-lop*`.

**Không**: đăng DB, deploy, chạy `cap-nhat-ly-thuyet.sh`, sửa đề kiểm tra, sửa `theory*.html`/`bundle.json`. Ruột tập
`scripts/ruot-tap/<lop>-bai<N>.mjs` ĐƯỢC sửa (chưa in) nhưng PDF phải giữ nguyên số trang. Commit theo đường dẫn.

## Bước
1. **Nguồn**: bài lý thuyết `content/lesson-samples/<slug>/theory.html` (đọc đoạn, không đọc hết) + ruột tập `.mjs` (trang 1–5 = học trên lớp, mã ô `t·k`). Bản chiếu đi THEO Tập: mỗi điểm dừng ghi `tr.X · ô t·k` ở góc màn.
2. **Đề cuối tiết**: tìm đề "Kiểm tra lý thuyết" của bài trong DB (`exams`, theo lesson_id; tab terminal vì sandbox chặn supabase), lấy mã đề + mục → QR bằng `build_qr.mts` (kiểm giải mã lại `scripts/kiem-qr.mts`). Không có đề → màn cuối là Trả bài + Về nhà, ghi treo trong báo cáo.
3. **Bản chiếu** `tren-lop.src.html` dùng khung chung (`<style><!--CSS-->` + `<script><!--JS--></script>`, build bằng `scripts/tren-lop/build.py` → `dung(__file__, qr=...)`), ≈ 30 phút + 15 phút đề, đi theo **trình tự 11 bước** (thầy chốt 7/12/2026 — cách thầy giảng: hỏi → cho xem → khái niệm → đặc điểm → thí nghiệm rút công thức → bài mẫu):

   | # | Bước | Màn | Ghi chú |
   |---|---|---|---|
   | 1 | Nhắc bài cũ | 0–1 | chỉ khi bài mới dựa trực tiếp vào bài trước |
   | 2 | Câu hỏi mở + dự đoán A–D | 1–2 | hình lớn một màn, phương án một màn; đáp án ở bước 10 |
   | 3 | Hiện tượng: mô phỏng / video / thí nghiệm thật | 1–2 | lớp chọn dự đoán **trước** khi bấm chạy; chưa giải thích |
   | 4 | Khái niệm | 1 | công thức định nghĩa + nghĩa ký hiệu |
   | 5 | Đặc điểm, tính chất | 1–2 | gạch đầu dòng = đúng ô trống Tập; giải thích hiện tượng bước 3 ở đây |
   | 6 | Thí nghiệm → công thức / định luật | 2 | lớp nói trước, Enter mở từng vế |
   | 7 | Kiểm tra nhanh: 1 câu bẫy A–D (L1) | 1 | chọn đúng lỗi hiểu sai phổ biến; đúng < 50% thì giảng lại |
   | 8 | Bài mẫu (thầy giải) | 2 | bảng đọc đề + từng ý |
   | 9 | **Học sinh tự làm** bài cùng dạng, đổi số (N6) | 1 | 2–3 phút, không mở màn; lấy ô "điền bước còn thiếu"/bài tương tự trong Tập |
   | 10 | Khép bài: trả lời câu hỏi mở + **tóm tắt** | 2 | tóm tắt: học sinh viết vào ô "Mang về" trước rồi mới mở |
   | 11 | Kiểm tra lý thuyết 15 phút (QR) + Về nhà | 2 | |

   Dòng `.top`: `<span class="so">N/11 · tên bước</span><span>phút …</span><span class="tap">tr.X · ô t·k</span>` — khung tự ẩn "N/11 · …" và phút trên tivi, chỉ để mã Tập; **phím G** hiện lại (kèm dòng gợi ý phím). Màn chỉ dùng khi thiếu dụng cụ/không có mạng (clip cận cảnh, clip thay PhET) → `class="man du-phong"` đặt **sau** màn Về nhà, chỉ hiện khi bấm G; ghi chú dạy nói khi nào bấm. Màn Về nhà `class="man ve-nha"`.
   - Mỗi `.man` chính gắn `data-buoc="0..11"` (0 = màn tên bài; số theo bảng trên; nhóm 4–8 được lặp vòng cho từng mục). `kiem.mjs` báo bước thiếu/sai thứ tự. Bản chiếu cũ chưa có khung → `python3 scripts/tren-lop/chuyen-khung.py <slug> --ghi` trước (kế hoạch `docs/KE-HOACH-BAN-CHIEU-11-BUOC.md`).
   - **Trần 30 chữ học sinh đọc mỗi màn chính** (không tính dòng `.top`, phương án A–D, khung đề `.de`, công thức, `.nho`, ô đáp án). Lời dẫn, dụng cụ, gợi mở, "học sinh hay mắc" → ghi chú dạy, không lên màn. `kiem.mjs` in số chữ từng màn.
   - Một cột, mỗi màn một ý (N1); chữ `min(5.2vh,2.95vw)`; hình lấy từ trang bài trên web qua `<!--HINHn-->` (= "Hình n" của theory.html, cả ảnh `<img>`; `<!--FIGn-->` cũ chỉ đếm SVG), chỉ tự vẽ khi web không có hình hợp; trình bày sát web: dòng `<p class="kw">🔑 …</p>` chép đúng chữ web dưới tiêu đề mục, công thức trong `.fx` (📌, tuỳ chọn `.ten`, `ul.dn` kí hiệu), Chốt mục `.chot` (🎯 `.chot-h`), bẫy `.bay` (⚠️); phóng nhãn (`.fN svg text{font-size}`) để chữ hình ≥ 0,7 chữ thường. Hình nằm ngang (rộng > cao) không nhét vào cột `.hai` hẹp: cho cả màn hoặc cột ≥ 60%.
   - Câu A–D chép **y chữ Tập**; phương án không dùng khái niệm chưa dạy, không loại được ngay bằng so sánh số. Câu dự đoán mở bài: đáp án ở màn "Quay lại …" cuối tiết, không lộ ở nhãn màn khác.
   - Hình + đáp án mở ra phải nằm CẠNH nhau (`.hai`), đừng để đáp án ép hình nhỏ.
   - PhET (skill `phet`): nhúng nút mở tab, câu đoán trước, ô mở kết quả.
   - Clip tự dựng (`content/thi-nghiem/video-khung/<id>.json` có mốc giây): màn `.vg` video trái + `.buoc` phải, `data-bat/data-het/data-dung`. Mốc lấy từ engine (`~/.venvs/video-thi-nghiem/bin/python3`, `engine.build(CLIP)`), cách đầu cảnh/chuyển động ≥ 0,3 s, rồi **xem khung hình thật** (ffmpeg tile → agent đọc ảnh). Clip trùng ý PhET thì để "mặc định bỏ qua".
   - **Clip có bản ngang 16:9**: thêm `data-tn="<id clip>"` vào `<video>` (id = tên file `content/thi-nghiem/video-khung/<id>.json`). `scripts/tren-lop/build.py` (`dung_ngang`) đọc trường `video_ngang` trong JSON đó: có → đổi `src` sang mp4 ngang, `poster` sang `.webp` cùng tên, gắn class `ngang` cho `.vg` (CSS: video 16:9 rộng `min(60vw, 78vh·16/9)` bên trái, `.buoc` bên phải, chữ vẫn 5,2vh; ≤760px video rộng 100%); không có JSON/`video_ngang` → giữ bản dọc. Mốc `data-bat/het/dung` dùng chung hai bản (cùng engine, cùng dòng thời gian) — vẫn xem lại khung hình thật ở 1–2 mốc. Bản ngang chỉ dùng sau khi thầy duyệt (kế hoạch `docs/KE-HOACH-TRINH-CHIEU-VIDEO-NGANG.md`).
4. **Ghi chú dạy** `tren-lop-ghi-chu.html`: chuẩn bị (tivi F11, tải clip), biểu quyết, đi theo Tập, từng điểm dừng (phút · trang · ô · lời thầy), phiếu giấy dự phòng, thiếu/dư giờ, sau buổi dạy.
5. **Kiểm máy**: build; `node scripts/tren-lop/kiem.mjs <slug> --anh <thư mục>` (chữ/màn ≤ 30, đủ 11 bước, phím G, lỗi JS; đo ở chế độ G bật nên dòng `.top` dài cũng phải vừa; `--tat-ca` = bảng mọi bài); trình duyệt 1280×720 và 1920×1080, mở hết `.an[hidden]` → không `.man` nào `scrollHeight>clientHeight`; đo chiều cao hình + cỡ chữ nhỏ nhất trong hình khi đáp án mở; `.katex-error` = 0; 375px không cuộn ngang; clip dừng đúng mốc.
6. **Lớp ảo** (agent, lưu `thu-lop-ao/`): agent THẦY (sonnet) lập `sach-trong.md` (trang 1–5 bỏ đáp án) + `dung-N.md` từng điểm dừng + `phan-hoi-N.md` + `nhat-ky-thay.md`; agent HỌC SINH (sonnet, chỉ đọc file trong thu-lop-ao, kiến thức tới bài trước, chỗ đoán ghi "(đoán)") điền `sach-hs.md` + `hs-N.md`. Phiên chính chỉ nhắn "lượt N" (tin ≤ 40 từ). Cuối: thầy viết `gop-y.md` (file · vị trí · sửa gì · ưu tiên · bằng chứng). Tin mục "phải đoán" và "tài liệu lệch nhau", không tin tỉ lệ đúng.
7. **Sửa theo góp ý** (cao + vừa đã tự kiểm), chạy lại bước 5, PDF ruột tập `node scripts/ruot-tap/<file>.mjs` giữ số trang; ghi mục "Đã xử lý" cuối gop-y.md; commit.
8. **Lên web** (sau bước 7): `build_tren_lop.py` chép bản noindex sang `public/dev/tren-lop/<slug>.html` (+ `-ghi-chu.html`); thêm MỘT dòng `{lessonId, slug, ten, ghiChu}` vào `features/lessons/tren-lop.ts` → hiện ở mục lục `/dev/tren-lop` và nút "Bản chiếu lớp" (chế độ giáo viên) trên trang bài. Giao diện theo token nền sáng của web (khối `:root` + `<link>` font `/fonts/be-vietnam-pro/be-vietnam-pro.css` y bài mẫu; nền trắng là lệch có chủ ý cho tivi). Deploy do phiên chính/thầy quyết, không tự deploy.

## Làm nhiều bài trong một phiên — tiết kiệm token (thầy chốt 22/11/2026)
Phiên làm 2–5 bài liền context phình (lớp ảo + ảnh + bản chiếu dài), mỗi lượt sau gửi lại cả đống đó. Nên:
- **Phiên chính chỉ điều phối**, không mở theory.html/tren-lop.src.html, không đọc ảnh. Mỗi bài giao MỘT agent `general-purpose` (model sonnet) làm bước 1–5, 7, 8 + commit; nhận về đúng dòng báo cáo dưới đây. Tối đa 2 agent dựng bài chạy song song (cùng sửa `features/lessons/tren-lop.ts` → agent chỉ thêm dòng, phiên chính kiểm `git diff` dòng đó).
- **Lớp ảo gộp 1 lượt**: agent thầy đưa cả 6 điểm dừng một lần, agent học sinh (model haiku — đóng vai HS trung bình, càng dễ lộ chỗ phải đoán) điền một lần; thầy viết `gop-y.md`. Không nhắn qua lại từng lượt.
- **Kiểm máy bằng `scripts/kiem-tren-lop.mjs`** (in số đo), ảnh khung hình clip chỉ đọc trong agent.
- Tiến độ ghi ở `content/tren-lop-tien-do/<nhóm>.md` (mỗi bài một dòng), cập nhật + commit sau mỗi bài; phiên mới đọc file này thay vì dò git log. Phiên đã làm ≥4 bài hoặc context >150k → chốt tiến độ, push, mở phiên mới.

## Báo cáo mỗi bài (một dòng)
`bài · commit · số màn · đề cuối tiết (mã/không có) · số góp ý làm/bỏ · việc treo`

## Nhật ký rút kinh nghiệm
- 2026-12-07 · Thầy thấy bản chiếu dài dòng: Bài 20 cũ 22 màn, TB 22 chữ, 6 màn > 30 chữ, mỗi màn in "2/6 · phút 3–12 · tr.2 · ô 2·1 · dòng 1–4" cho học sinh xem, 3 màn "mặc định bỏ qua" nằm giữa luồng; thiếu bước học sinh tự làm và tóm tắt → trình tự 11 bước, trần 30 chữ, dòng giáo viên + màn dự phòng sau phím G. Gộp hình nằm ngang với 4 phương án dài vào `.hai` làm chữ hình còn ~0,4 (kiem cũ báo 0,9 vì chỉ tính theo chiều cao) → đã sửa kiem lấy min(cao, rộng).
- 2026-11-20 · Đáp án mở ra dưới hình ép hình còn 15% màn, chữ hình 13px — kiểm tràn không bắt được → đo chiều cao hình khi đáp án mở, dùng bố cục `.hai`.
- 2026-11-20 · Mốc dừng clip tính từ code lệch 0,1–0,2 s ở chỗ chuyển động/chuyển cảnh (dừng vào khung trắng, lộ đáp án) → cách ≥ 0,3 s và xem khung hình thật.
- 2026-11-20 · Học sinh ảo đúng 66/66 ô nên tỉ lệ đúng vô nghĩa; góp ý giá trị là chỗ phải đoán và chỗ màn/ghi chú/Tập lệch nhau (ô 4·3 "8 câu" vs đề 20 câu, phương án dùng từ chưa học).
- 2026-11-22 · Bản chiếu chỉ nằm trong content/ nên thầy tưởng web còn bản cũ; font ghi tên Be Vietnam Pro mà không tải nên tivi hiện Segoe → bước 8: chép sang public/dev/tren-lop + dòng trong features/lessons/tren-lop.ts, nạp font tự host; báo rõ "chỉ trên máy" hay "đã lên web" kèm link.
- 2026-11-22 · L10 b18–21: mọi Tập in ô kết quả 6 dòng trong khi đề cuối tiết 19–20 câu, màn clip hiện "Đáp án X" trước biểu quyết → dặn agent dựng tránh ngay; lớp ảo gộp 3 lượt (ĐD1–2, 3–4, 5–6+cuối) vẫn bắt đủ lỗi mà đỡ ~½ số tin; truy vấn đề phải chạy từ checkout chính (worktree không supabase link).
- 2026-11-22 · L11 bài 21–24: Tập nhiều bài còn ô "Kết quả tự kiểm tra (đề chiếu trên lớp, 6–8 câu)" lệch đề 20 câu, chữ in sẵn lộ đáp án biểu quyết, hình web màu nền tối mờ trên nền trắng → kiểm ba chỗ này ngay ở bước 1; kiểm máy bằng `content/tren-lop-tien-do/kiem-tren-lop.mjs`; lớp ảo rút còn 3 lượt (thầy soạn → HS làm hết dung → thầy góp ý) vẫn bắt đủ lỗi lệch.
- 2026-11-27 · Làm nốt 11 bài dở: HS ảo đọc cả dung-N nên thấy phần sau `--- sau khi lớp làm ---` (bài 24, 20) → thầy cắt sẵn `de-hs-N.md` (awk theo dòng phân cách, chép đúng chữ màn, không diễn giải) và HS chỉ được mở sach-trong + de-hs; ghi trong gop-y.md HS đọc file nào.
- 2026-11-27 · Dòng tiến độ lỗi thời (b17 L10 đã xong, b17 L12 đã đủ màn) mà "bước 1–5 xong" vẫn tràn (b21 L10), ghi chú dạy b25 L11 là bản bài 22 → luôn chạy lại kiểm máy và đối chiếu tiêu đề file trước khi tin tiến độ; chạy cả `kiem-tren-lop.mjs` (bắt chữ hình <0,7) lẫn `scripts/tren-lop/kiem.mjs`.
- 2026-12-04 · Bản chiếu chưa có bài nào dùng clip có bản ngang (bài Boyle–Charles chưa làm bản chiếu) nên thử trên bản sao tạm của bài Newton 3 thay clip → thử khung dùng chung bằng bản sao tạm rồi xoá; đo video bằng `getBoundingClientRect` + `videoWidth` (1920×1080 hiển thị 1152×648 ở 1080p, 820×461 ở 768p, không tràn).
- 2026-12-07 · Đợt 0 chuyển 18 bản chiếu cũ sang khung: ảnh trước/sau 1280×720 giống hệt trừ dòng `.top` bài Lực ma sát (G cũ "hien-gio"); `kiem.mjs --tat-ca` lộ 2 bài tràn có từ trước (Lực cản–lực nâng m3a–c, Lực ma sát m3d, m5a–c) vì khảo sát đầu tiên grep chữ "tràn: có" không bao giờ xuất hiện → đếm kết quả kiểm bằng cờ `--gon`, đừng grep chữ tự đoán.
- 2026-12-07 · Thầy: bản chiếu "chưa sát website" — mẫu Điện thế dùng khung công thức viền xanh riêng, thiếu 🔑/📌 Chốt mục, Hình 3 (ảnh OpenStax) không lấy được vì `FIGn` chỉ đếm `<svg>` → khung.css thêm `.fx/.chot/.bay/.kw` theo `.tl-fx/.tl-keep/.tl-trap` của globals.css, build.py thêm `<!--HINHn-->` theo số Hình trên web; dòng 🔑 + khung đẩy màn quá 30 chữ/tràn → bỏ `.ten` khi h2 đã nói tên, đưa dòng phụ vào `.nho`; dựng lại cả 25 bài rồi `--tat-ca` so với bảng trước.
- 2026-12-07 · Áp kiểu web cho 24 bài + ruột tập (khung.mjs có .fx/.chot/.bay/.kw bản in, huy hiệu SVG) → hình web lộ đáp án/nhãn chồng khi phóng chữ thì giữ hình tự vẽ (nhìn ảnh, đừng chỉ tin chỉ số chữ ≥0,7); bẫy gắn câu A–D đặt trong đáp án; dòng 🔑/khung 📌 đặt toàn bề ngang, không trong cột hẹp cạnh hình (Tập dư 0–3 mm, màn dễ tràn); từ khoá trùng ô trống thì để trống trên Tập.
- 2026-12-18 · Bài 16 màn Cân bằng viết "Cùng dấu: … · trái dấu: …" liền một dòng, dòng 🔑 gãy giữa chừng; dòng "A: … · B: … · D: …" ghép nhiều phương án → mỗi ý một dòng, ý có ý con dùng `ul.cap` (ý mẹ đậm, ý con đầu dòng ◦), phương án sai dùng `ul.sai` (khung.css); dòng 🔑 dài đặt ngay dưới `.top`, ngoài `.hai`, để nằm trọn một dòng. Soát: `grep -n "·" tren-lop.src.html` bỏ qua `.top`/`.kw` — dòng nào còn ghép ý bằng "·" thì tách.
- 2026-12-18 · Áp quy tắc "một ý một dòng" cho 16 bài cũ bằng script (`<p class="nho">A: … · B: …</p>` → `ul.nho.sai`): dòng tách làm đáp án mở dài thêm → 4 bài tràn mới (Lực ma sát m2e/m4b, Moment lực m3b/m6bua, Công m4c/m5d, Ohm m6bd) → hạ cỡ chữ cục bộ `z93/z85/z86` chứ không cắt chữ; luôn chạy `kiem.mjs` trước/sau để so số màn tràn. Còn sót: giải thích sai nằm giữa câu (`<p><b>B.</b> … A, C: … · D: …`) hoặc có câu kết → sửa tay.
- 2026-12-19 · Bài 16 màn Tổng hợp lực: hình có góc C = 90° nên quy tắc "cùng hút: α = ACB / một hút một đẩy: 180° − ACB" cho cùng kết quả, HS không thấy khác biệt; ý con của `ul.cap` đầu dòng "–" đứng trước "α = …", "180°" trông như dấu âm → không minh hoạ quy tắc bằng hình ở trường hợp đặc biệt (tách màn riêng + lí do, ghi chú dặn vẽ tam giác không vuông); đầu dòng ý con đổi thành "◦" trong khung.css, không dùng gạch trước kí hiệu/số. Bỏ dòng khỏi màn thì soát Tập có ô trống cho dòng đó không.
