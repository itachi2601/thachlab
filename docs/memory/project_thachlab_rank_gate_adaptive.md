---
name: project_thachlab_rank_gate_adaptive
description: "Đánh giá rank 3/10/2026 (dễ ở đỉnh, RP đo nỗ lực không đo năng lực) + spec bàn giao Sonnet: thi thăng hạng thích ứng, luyện từng câu kiểu Duolingo, RP tính lượt đầu — docs/BAN-GIAO-RANK-THI-THANG-HANG-2026-10-03.md"
metadata:
  type: project
---

3/10/2026 thầy hỏi rank có quá dễ không, muốn: (1) lên bậc phải qua đề kiểm tra thích ứng, (2) chế độ làm
bài kiểu Duolingo (biết ngay đúng/sai, chỉ lỗi sai). Đã đo season 4 ngày 12/35: 177 HS, 120 Tân Binh, 3 Đại Sư
(kẹt vì Cao Thủ/Thách Đấu chưa gắn đề); 71% qua cửa Tinh Anh; config 60 RP/đề điểm tốt nhất + 90 RP/tuần;
làm lại cùng đề 4,64 → 8,48. Kho câu: chỉ 8 danh hiệu lớp 11/12 có ≥20 câu TB, lớp 10 = 0 câu, Khó cả kho 940.

**Why:** RP đo lượng hoạt động; cửa lên bậc chỉ cần Thức Tỉnh (câu Dễ). Giữ RP dễ cho nhóm 25% dưới,
tách trục năng lực sang bài thi thăng hạng.

**How to apply:** spec đầy đủ ở `docs/BAN-GIAO-RANK-THI-THANG-HANG-2026-10-03.md` (việc A gate thích ứng,
B luyện từng câu + `distractorNotes` backfill, C `rank_on_result` lượt đầu + config mùa 2: practice_max_rp 30,
weekly_goal_rp 40). Chỉ bật A cho lớp 11/12. Việc tay ngay: gắn challenge_exam_id cho cao_thu/thach_dau
season 4. Trạng thái lập trình: xem cuối file này / STATE.md. Liên quan [[thachlab-rank-system]],
[[project_thachlab_title_showcase]].

## Trạng thái lập trình (3/10/2026 — phiên Fable 5.1, Mac, nhánh main, CHƯA push/deploy)
Xong cả 3 việc, 4 migration viết + test trong `begin…rollback` trên prod (sạch), **chưa chạy migration thật** → chưa deploy.
- **A thi thăng hạng thích ứng**: `20261003100000_rank_gate_adaptive.sql` (+ `.down.sql`, test `docs/supabase-test-rank-gate.sql`). RPC `rank_gate_start/answer/finish/attempts_of`; bảng `rank_gate_attempts`; 3 cột `gate_*` ở `rank_tiers` (null = mặc định theo mã bậc); sửa `rank_eval_gates`, `rank_tier_needs_gate` (IMMUTABLE→STABLE), `rank_status_of` (khoá `next.gate.adaptive/attempts/last_passed/cooldown_until/can_start/open_attempt/pass_pct/…`). Config mùa: `gate_adaptive` (1/0; hoặc chuỗi `gate_mode`='static' bằng SQL), `gate_quiz_count` 12, `gate_cooldown_hours` 48. Client: `GateQuizModal` (lazy, mount ở gốc `RankPage`), `GateEntry`, `RankCard`/`TierLadder` đổi chữ, `RankAdmin` (ô ngưỡng ở tab Bậc, lượt thi trong tab Học sinh, lưu config không còn xoá khoá lạ). Chọn lựa khác spec: (1) `level_end` = mức SAU khi chấm câu cuối (mức em giữ được), không phải mức của câu cuối; (2) `gate_min_hard_correct` nullable (không default 0) để "để trống = mặc định"; (3) `rank_gate_answer` có thêm tham số tuỳ chọn `p_question_id` chống bấm trùng; (4) pool chốt lúc bắt đầu (`pool_ids`), loại câu đã gặp ở bài làm/luyện tập + các lượt thi trước; (5) giữ nguyên `rank_gate_passes` sẵn có — HS đã qua cửa bằng danh hiệu KHÔNG phải thi (khối SQL tuỳ chọn cuối migration nếu muốn bắt thi); (6) nút "Thi thăng hạng" ở trang xếp hạng (RankCard chỉ đổi chữ vì cả thẻ là link).
- **C RP lượt đầu**: `20261003110000_rank_rp_first_attempt.sql` (test `docs/supabase-test-rank-rp-first.sql`, fail trước migration/pass sau). Cờ mùa `rp_first_attempt_only` (mặc định 1, có ô ở RankAdmin). RP đã cộng giữ nguyên.
- **B Luyện từng câu**: client `PracticeStepView` (lazy + LazyErrorBoundary), công tắc Từng câu/Cả bài (mặc định Từng câu, nhớ localStorage), "Làm câu tương tự", câu sai quay lại cuối phiên, giãn cách 2 ngày→1 tuần→1 tháng (`features/lessons/practice-step.ts`, chỉ chế độ Từng câu, tối đa 40% phiên). Lưu `savePracticeSession` với đúng/sai LẦN ĐẦU, kể cả câu tương tự; không thêm cột `mode`. `distractorNotes` thêm vào type `ExamQuestion`. **Spec sai một điểm**: Luyện tập đọc `exams.questions` chứ không đọc `question_bank`, và `question_content_hash` là khoá chung đề↔ngân hàng → thêm migration `20261003120000_distractor_notes.sql` (hash bỏ qua `distractorNotes` + hàm `bank_set_distractor_notes` ghi cả hai nơi). Script `scripts/backfill-distractor-notes.mts` (claude-sonnet-5-5, MCQ lớp 11/12 của 8 danh hiệu ưu tiên, có `--dry-run`) — CHƯA chạy.
- Còn treo: thầy chạy migration (thứ tự trong `scripts/run-migrations.sh`) rồi deploy; chưa test với HS thật; 375px chỉ kiểm bằng dữ liệu giả (trình duyệt pane ẩn nên không chụp ảnh, đo DOM: không tràn ngang, đích chạm ≥44px); backfill ghi chú; bật config mùa 2 (`practice_max_rp 30`, `weekly_goal_rp 40`).


**3/10/2026 13:30 — 3 migration ĐÃ CHẠY** trên production (log `scripts/logs/20261003-133029-*`), kiểm: `rank_gate_mode(4)=adaptive`, pool câu lớp 12/11/10 = 4721/1702/779, HS Đại Sư top đã `can_start=true` cho cao_thu. Hàm hash mới = bản prod + bỏ `distractorNotes` (đã đối chiếu). FILES trong run-migrations.sh đã trống. Client đang deploy từ deploy-tree (main b027d772e+). CÒN: test HS thật trên web, backfill `scripts/backfill-distractor-notes.mts 20 --dry-run` rồi thật, cấu hình mùa 2 (practice_max_rp 30, weekly_goal_rp 40), 126 em đã qua cửa Tinh Anh bằng danh hiệu không phải thi lại (khối SQL tuỳ chọn cuối migration A nếu muốn).

**3/10 16:40 — backfill distractorNotes:** lượt 1 ghi 158 câu (bỏ 27% vì lô JSON hỏng); nguyên nhân thật = max_tokens 4096 bị token suy nghĩ ăn hết (xem [[reference_anthropic_api_thinking_max_tokens]]); script sửa `f234f3d60`, lượt vét chạy sạch 0 bỏ qua. Giọng ghi chú: không mở đầu "Em", 10–18 từ, "Phát biểu này đúng: …" cho câu chọn phát biểu sai.

**5/10/2026 — chốt:** KHÔNG gắn `challenge_exam_id` cho cao_thu/thach_dau season 4 (đang null cả 7 bậc); để thi thăng hạng thích ứng lo. Việc tay "gắn đề tĩnh" ở trên coi như huỷ.

## Mùa sau — đừng để một bài điểm thấp nhảy bậc (6/10/2026)

Tối 5/10, mùa 4 (ngưỡng nén: Đồng 0–49, Bạc 50–119, Vàng từ 120; `weekly_goal_rp` 90). Phan Duy Khang nộp đề Dao động **4,5 điểm**: bài chỉ cộng **+9 RP** (đúng tỉ lệ, trần đề 20). Cùng lúc mục tiêu tuần riêng “1 bài đạt từ 4,0” cộng **+90**. 39 RP (Đồng I) → 138 RP. Cửa Vàng đã mở từ 28/9 bằng 1 danh hiệu (`rank_gate_passes.evidence.titles = 1`, không thi) nên vào thẳng **Vàng**, nhảy qua cả Bạc. Trần Hoàng Thiên Kim cùng tối: bài **4,1** + cùng kiểu thưởng, 40 → 138, cũng Vàng (cửa từ 25/9).

`weekly_goal_min_score` của mùa là 7 nhưng **không có tác dụng** khi mục tiêu riêng bật: sàn thật là `weekly_goal_score_floor` (mặc định **4**), số bài có thể xuống `weekly_goal_count_min` (mặc định **1**).

Quy tắc lúc mở mùa mới (đọc trước khi chép số 60/90 của mùa thử, và trước khi tin đề xuất cũ `weekly_goal_rp` 40):

1. **Một khoản thưởng < độ rộng phân bậc hẹp nhất** của chính mùa đó: `(min_rp bậc trên − min_rp bậc này) / 3`. Mùa thử Đồng chỉ rộng 16 RP/phân bậc mà thưởng tuần 90. Số 40 chỉ an toàn nếu trả ngưỡng gốc (Bạc từ 200, phân bậc ~66). Giữ ngưỡng nén thì thưởng tuần phải ≤ 15.
2. **Bài dưới 5 điểm không được xong tuần.** Đặt `weekly_goal_score_floor` ≥ 5 và `weekly_goal_count_min` ≥ 2. RP tỉ lệ của bài (4,5 → 9) cứ cộng; khoản thưởng một cục thì không.
3. **Không chép `rank_gate_passes` sang mùa mới.** Cửa gắn `season_id` nên mùa mới tự sạch — đừng backfill từ danh hiệu. Bạc (`chien_binh`) không có thi thăng hạng; muốn chặn nhảy bậc thì dựa vào quy tắc 1, không trông vào cửa Vàng.
4. Trước khi bật mùa, cộng thử một lần nộp xấu nhất (bài vừa sàn + thưởng tuần + chuỗi ngày + tiến bộ tuần) và xem RP đó có vượt quá một phân bậc không.

## Khối 9 (7/12/2026)
- Bước A ĐÃ CHẠY: `20261207200000_rank_thi_thang_hang_khoi_9` — `rank_gate_grade` nhận lớp tên kết thúc bằng " 9" → khối '9' (trước chỉ '10/11/12', HS lớp 9 bấm thi lỗi "Chưa xác định khối"). Mùa 29 (lớp 15 KHTN 9 + 19 HSG): kho 595 câu chủ đề có danh hiệu, ~25 câu Khó; 2 em lớp 19 (409, 368 RP) đã `can_start` Tinh Anh.
- Bước B thầy chốt làm sau: pool riêng lớp HSG 19 — bốc từ mức TB trở lên, thêm câu luyện tập HSG (đề 931–940, chủ đề Gương/Thiên văn chưa gắn danh hiệu nên đang bị loại), soạn thêm câu Khó trước khi có em tới Cao Thủ (cần 3–4 câu Khó đúng). Đo: tỉ lệ đậu lượt đầu Tinh Anh 50–70%, >90% là quá dễ.
