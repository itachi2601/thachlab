---
name: video-thong-bao-shcn
description: Dựng video 9:16 thông báo sinh hoạt chủ nhiệm tuần (không giọng, thẻ + phụ đề, ≤90 s) từ ND-SHCN/tuan-NN.json, kèm 3 câu kiểm tra; đăng lên tab Sinh hoạt lớp để SV xem hết mới trả lời, GVCN thấy ai đã xem/đúng. Dùng khi thầy nói "làm video thông báo SHCN tuần X", "video SHCN có kiểm tra", "ai chưa xem thông báo", "/video-thong-bao-shcn".
---

# Video thông báo SHCN tuần + kiểm tra đã đọc

Thầy chốt 30/11/2026: SV xem video thông báo tuần trên điện thoại, **xem hết mới mở 3 câu A–D**; câu sai không lộ đáp án, chỉ có nút "Xem lại đoạn này" tua về đúng cảnh; đúng đủ 3 = "Đã nắm". Không điểm, không xếp hạng. GVCN xem `/dashboard` → lớp chủ nhiệm → tab Sinh hoạt lớp → **"Ai đã xem video"** (4 nhóm: đã nắm / xem hết chưa đúng / chưa xem hết / chưa mở) + nút chép danh sách chưa xong để nhắc Zalo.

Làm SAU skill `bien-ban-shcn` (tuần đó phải có dòng `homeroom_weekly_sessions`). Nguồn duy nhất: `~/Documents/CTTC/10-Công tác chủ nhiệm/ND-SHCN/tuan-NN.json` (`noiDung`, `ketLuan`, `gdddNoiDung`) — **mọi ngày, giờ, địa điểm, mức kỷ luật trong video phải có nguyên văn trong file này**, không suy diễn.

## Bước 1 — Kịch bản `content/shcn-video/<lop>-tuan-NN.json`
Copy `content/shcn-video/cdck26c-tuan-14.json` (mẫu đã duyệt nội bộ). Cấu trúc:
- `canh`: `mo` (tự vẽ "Tuần NN" + "N điều cần nắm") → 1–6 cảnh thông báo → `chot` (`viec_cua_em` ≤ 3 việc + "Trả lời 3 câu bên dưới video").
- Cảnh thông báo: `tieu_de` ≤ 7 từ; `nhan` = `moi` | `nhac_lai` | `quan_trong` (theo nguồn ghi "thông báo mới"/"nhắc lại"); `the` 1–3 cặp `[nhãn ≤3 từ, giá trị ≤9 từ]` — ưu tiên Ai · Khi nào · Ở đâu · Hạn · Mức xử lý; `phu_de` ≤ 2 câu ≤ 8 từ, nói điều thẻ chưa nói (việc em phải làm), không lặp thẻ.
- Mỗi mục `noiDung` của nguồn phải có cảnh (gộp/tách được, không bỏ); ý chỉ dành cho cán bộ lớp vẫn giữ nếu cả lớp cần biết.
- `viec_cua_em`: động từ hành động ("Tự ghi lại hạn…", "Tìm, chụp vị trí…"), lấy từ `ketLuan`/việc tuần.
- `cau_hoi`: **đúng 3 câu**, mỗi câu gắn `canh` (mốc xem lại), 4 lựa chọn cùng kiểu/độ dài, `dap_an` 0..3 không cùng vị trí cả 3 câu, `giai_thich` 1 câu (chỉ hiện khi em đúng). Hỏi điều SV dễ quên mà phải làm: hạn, giờ, mức xử lý — không hỏi chi tiết vụn. Câu trả lời phải có trên màn hình video.

## Bước 2 — Hai cổng trước khi render (python: `~/.venvs/video-thi-nghiem/bin/python`)
```bash
P=~/.venvs/video-thi-nghiem/bin/python; K=content/shcn-video/<lop>-tuan-NN.json
$P scripts/video-shcn/dung.py $K --kich-ban    # kiểm cấu trúc + mốc giây + tổng ≤ 90 s
$P scripts/video-shcn/dung.py $K --do-chu      # phải "0 LỖI"
$P scripts/video-shcn/dung.py $K --sheet-375   # → scripts/video-thi-nghiem/ra/<id>-sheet-375.png
```
Cổng B: giao **một** agent `kiem-code` đọc ảnh ghép (phiên chính không đọc ảnh) + kịch bản + tuan-NN.json, đóng vai SV năm nhất: sai nguồn, thiếu mục, chữ nhỏ/chồng, câu hỏi trả lời được từ video không, lộ đáp án. ≤ 10 góp ý `mốc · lỗi · sửa`. Tối đa 2 vòng.

## Bước 3 — Render (tab terminal, ~2 phút)
`$P scripts/video-shcn/dung.py $K` → `ra/<id>.mp4` (~2 MB) + `ra/<id>.meta.json` (mốc giây từng cảnh, câu hỏi có đáp án). `ra/` gitignore.

## Bước 3b — Lồng tiếng (thầy yêu cầu 30/11/2026, từ tuần 15)
Mỗi cảnh thêm `loi_doc` (1–2 câu nói, chép đúng thẻ/nguồn, đọc ngày kiểu "ngày 2 tháng 12"; cảnh 12 s ≈ 35 tiếng). Chạy **trong tab terminal** (Bash sandbox chặn websocket edge-tts):
```bash
$P scripts/video-shcn/long-tieng.py $K --kiem   # sinh giọng + so với khung cảnh; > 1,15× là LỖI → rút lời
$P scripts/video-shcn/long-tieng.py $K          # ghép vào ra/<id>.mp4 (bản không giọng: ra/<id>-khong-giong.mp4)
```
Giọng mặc định `vi-VN-HoaiMyNeural` (NamMinh bị dịch vụ từ chối 30/11), tiếng báo gốc hạ 0,35, mp3 cache theo nội dung trong `ra/<id>-giong/` — dịch vụ hay ngắt, script tự thử lại 3 lần, cả lượt ~10 phút. Phụ đề/thẻ giữ nguyên để SV xem không tiếng vẫn đủ.

## Bước 4 — Đăng (Mac, tab terminal; sandbox chặn supabase.co)
```bash
npx tsx scripts/video-shcn/dang-video-shcn.mts content/shcn-video/<lop>-tuan-NN.json
```
Xem thử in khoá/tuần/session + đáp án từng câu → đối chiếu rồi thêm `--apply` (tải `lesson-clips/shcn/<id>-<ngày>.mp4` + ảnh bìa, upsert `homeroom_week_videos`, HEAD 200). Dựng lại trong ngày: `--ban 2`. Ghi lại cùng tuần giữ nguyên lượt xem cũ của SV. Không cần deploy — SV thấy ngay ở `/tai-khoan` → Sinh hoạt lớp (thẻ tuần, trên phần Nội dung phổ biến).

Báo thầy: link mp4 Storage (đã HEAD 200) · tuần · 3 câu + đáp án · nhắc mở tab "Ai đã xem video" sau 2–3 ngày.

## Hạ tầng (đã làm 30/11/2026)
- Migration `supabase/migrations/20261130120000_shcn_video_kiem_tra.sql`: bảng `homeroom_week_videos` (đáp án, chỉ service role đọc) + `homeroom_week_video_reads`; RPC `shcn_video_tuan` (không đáp án), `shcn_video_ghi`, `shcn_video_nop` (chấm ở server, bắt buộc đã xem hết), `shcn_video_tinh_hinh` (GVCN).
- Web: `components/dashboard/ShcnWeekVideo.tsx` (SV; lần đầu không tua vượt đoạn chưa xem, phát nhanh 2× được), `HomeroomVideoReads.tsx` (GVCN), `services/shcn-video.ts`; xem thử không DB: `/dev/shcn-video` (chép mp4 vào `public/_tmp-shcn.mp4`, không commit).
- Dựng: `scripts/video-shcn/dung.py` dùng lại `scripts/video-thi-nghiem/engine.py` (không sửa engine); thẻ thông báo cho đứng yên ≤ 7 s (clip thí nghiệm 4 s) vì cần thời gian đọc; nhịp đọc 160 từ/phút (SV 18+, tua lại được).

## Nhật ký rút kinh nghiệm
- 2026-11-30 · Bản đầu tuần 14: kiem-code bắt phụ đề "Học ghép: đúng đợt" sai nguồn ("chỉ đợt 1 và 3, đúng lớp"), bỏ sót mục 5 (bảng tên/MultiGo), "Chụp 3 phòng" mơ hồ → mỗi mục `noiDung` phải có cảnh; con số/điều kiện chép nguyên cụm từ nguồn; việc của em viết bằng động từ hành động.
- 2026-11-30 · Chặn tua bằng `timeupdate` làm video phát 2×+ bị kéo lùi liên tục → chỉ chặn trong sự kiện `seeking`.
- 2026-11-30 · Tuần 15 chưa có tuan-15.json; ảnh mới trong ND-SHCN hoá ra là biên bản kỷ luật, không phải thông báo → chạy bien-ban-shcn trước, lấy nguồn từ link Drive tuần ở trang CTCT (`javascript_tool` đọc `document.body.innerText` của trình xem PDF, `get_page_text` trả rỗng).
- 2026-11-30 · kiem-code bắt nhãn thẻ thiếu chủ ngữ ("Ai: SV khoá 2024, 2025" làm SV khoá 2026 hiểu sai; "Học ghép: chỉ đợt 1 và 3" thiếu "SV khoá trước") → nhãn nói rõ đối tượng ("Áp dụng cho", "SV khoá trước"); câu hỏi chỉ hỏi đúng chữ có trên thẻ; chữ lẻ rơi dòng ("bí / thư", "lầu / 5") thì nối bằng khoảng trắng không ngắt U+00A0.
- 2026-11-30 · `import-shcn-tuan.mjs --lop` không nhận chữ "CD" thay "CĐ" (lệnh terminal chỉ ASCII) → dùng `--course-id 3`; JSON có đường dẫn tiếng Việt thì chép sang scratchpad trước khi chạy trong tab terminal.
- 2026-11-30 · Lồng tiếng tuần 15: edge-tts NamMinh treo/từ chối, HoaiMy được; Bash sandbox chặn websocket → chạy tab terminal, cache mp3 theo hash lời đọc để sửa một cảnh không phải sinh lại cả 7 (mỗi cảnh ~1–2 phút vì dịch vụ ngắt).
- 2026-12-10 · Tuần 16 làm video khi hạn trong nguồn đã qua (MGHP 08/12) và mục chỉ áp cho khoá trước → nhãn "Chỉ SV khoá …", phụ đề "Đã hết hạn…", câu hỏi chuyển sang việc cả lớp phải làm; kiem-code còn bắt: lựa chọn sai phải cùng họ chữ với đáp án, nhãn thẻ đúng loại nội dung ("Nơi làm" chứ không "Bảng tên"), nối "rèn luyện", "Nhuận Đức", "– HSSV" bằng U+00A0.
- 2026-12-10 · Lời đọc dài hơn khung cảnh (13,5 s / 11,3 s) chỉ lộ ở bước lồng tiếng, sau 6 phút render → viết `loi_doc` ≤ 2 câu, ~25 từ cho cảnh 11 s ngay từ đầu; edge-tts hay TimeoutError, script tự thử lại, cứ chờ.
- 2026-12-10 · Worktree không có node_modules: `dang-video-shcn.mts` chạy được với symlink node_modules tạm (tsx, không phải Turbopack), xoá symlink ngay sau khi chạy.
- 2026-12-14 · Tuần 17: lời đọc đánh số "Thứ hai, Thứ ba…" trùng tên ngày ("thứ Tư và thứ Sáu") → đánh "Mục một… Mục năm". Đếm từ của `dung.py` tách cả "6h00–12h00" thành nhiều từ → khoảng giờ viết gọn "Sáng 6h–12h, chiều 12h–17h". Khoảng ngày "17/12 – 23/12/2026" rơi đôi ở gạch ngang → nối U+00A0 hai bên "–". Đáp án đúng không chép nguyên thẻ ("Đến hết Thứ Sáu…"), đáp án sai không dùng ngày đã qua.
- 2026-12-14 · edge-tts từ chối ngẫu nhiên từng cảnh (ConnectionClosedBeforeAudio) dù đã thử 3 lần → chạy `--kiem` trong vòng lặp (script zsh ở scratchpad, lệnh tab terminal chỉ nhận ASCII), mp3 đã sinh giữ trong cache nên mỗi vòng tiến thêm; cả lượt ~25 phút. Chạy dang-video-shcn trước khi render để biết tuần đã có `homeroom_weekly_sessions` chưa.
