<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:thachlab-docs-index -->

# Tài liệu — đọc khi cần, đừng đọc hết docs/

**Memory dự án nằm trong git: `docs/memory/`** (chỉ mục `docs/memory/MEMORY.md`; trên Mac là symlink của thư mục memory Claude Code). Phiên trên cloud không tự nạp — đọc `MEMORY.md` khi bắt đầu đợt việc lớn, rồi chỉ mở đúng file `project_*.md` liên quan (`ARCHIVE.md` chỉ grep). Cuối phiên ghi lại bằng `/ban-giao`. File `feedback_*`/`user_*` giữ riêng ở Mac (gitignore) nên cloud có thể không thấy — dòng trỏ tới chúng trong `MEMORY.md` cứ bỏ qua.

`docs/STATE.md` (hiện trạng + ĐANG CHỜ) và `docs/DATABASE.md` (99 bảng, cột + khoá ngoại, sinh tự
động) là hai file nên đọc trước khi đụng vào schema hoặc bắt đầu đợt việc lớn — **đọc DATABASE.md
thay vì `select *`/dò schema**. Chữ ký 216 hàm RPC ở `docs/DATABASE-RPC.md` (chỉ mở khi cần tên
hàm/tham số). Log migration đã chạy ở `docs/STATE-archive.md`. Các file khác trong `docs/` chỉ đọc
đúng file khớp chủ đề đang làm:

| Chủ đề | File |
|---|---|
| Đăng đề không qua skill (form tay) | `docs/DANG-DE-TU-WORD.md` |
| Tích hợp AZOTA | `docs/AZOTA-INTEGRATION.md` |
| Mastery/YCCĐ | `docs/mastery-rules.md` |
| Khoá học, ghi danh | `docs/KHOA-HOC.md` |
| Phụ đạo theo chủ đề | `docs/PHU-DAO.md` |
| Module SHCN (sinh hoạt chủ nhiệm) | `docs/SHCN-MODULE.md` |
| Phụ huynh xem kết quả | `docs/PHU-HUYNH.md` |
| Phân tích điểm/chủ đề hay sai | `docs/ANALYTICS-SETUP.md` |
| LaTeX Editor | `docs/LATEX-EDITOR-GUIDE.md` |
| Deploy Edge Function `import-roster` | `docs/deploy-edge-function.md` |
| Roadmap / định hướng sản phẩm | `docs/ROADMAP.md`, `docs/MANIFESTO.md`, `docs/PROJECT.md` |
| Mẹo nhìn bài tập mẫu (bảng tra tên · ⚠ · chỗ sai) | `docs/BANG-MEO-GIAI.md` |
| Skill Claude còn thiếu (bản đồ quy trình, đề xuất chờ duyệt) | `docs/DE-XUAT-SKILL-2026-09-29.md` |
| **Mọi UI học sinh nhìn thấy** (quy tắc thiết kế có dẫn nghiên cứu tâm lý/thị giác, checklist) | `docs/QUY-TAC-THIET-KE.md` |
| **Mọi UI phụ huynh nhìn thấy** (`/phu-huynh`, dải phụ huynh ở trang chủ, `/loi-moi`, footer — bộ quy tắc P1..P21 cho tuổi 45–60, checklist) | `docs/QUY-TAC-THIET-KE-PHU-HUYNH.md` |
| Nghiên cứu nền cho UI phụ huynh (thị giác/nhận thức/tâm lý tuổi 45–60, 26 nguồn có nhãn bằng chứng) | `docs/NGHIEN-CUU-PHU-HUYNH-45-60.md` |
| **Bảng màu nền sáng — mặc định toàn site từ 11/10/2026** (token, số đo tương phản, bảng quy đổi idiom nền tối → token, khác biệt theo nhóm tuổi, trang xem thử `/dev/giao-dien`) | `docs/MAU-NEN-SANG.md` |
| **Độ dài & nhịp bài lý thuyết** (hạn mức đo được, vì sao bài dài làm HS bỏ, cách kiểm chứng) | `docs/PHUONG-PHAP-NOI-DUNG-LY-THUYET.md` |
| **Thí nghiệm trong bài lý thuyết** viết theo cách đề TN THPT hỏi (khung 6 ô, T1–T14, checklist soát hộp `.tl-box--exp`) | `docs/QUY-TAC-THI-NGHIEM-TRONG-BAI.md` |
| **Màu chất lỏng trong hình** (trong suốt: thuỷ ngân/chất nặng đỏ, nước/chất nhẹ xanh; kế hoạch áp cho mọi bài) | `docs/KE-HOACH-MAU-CHAT-LONG.md` |
| Rút hộp có video, clip hiện tượng có phụ đề, SVG chuyển động (V8–V11; kế hoạch chặng 0–3, prompt, agent) | `docs/KE-HOACH-CLIP-ANH-DONG.md` |
| **Chấm điểm SV CTTC** (thực hành CNC/tiện/phay, ca thực hành, thuyết trình nhóm, chuyên cần, tổng kết, file xuất) — đối chiếu Quy chế đào tạo Cao Thắng trước khi làm, hàm chung `services/quy-che-diem.ts` | `docs/QUY-CHE-CHAM-DIEM-CTTC.md` |
| AI Tutor Socratic (GĐ 4, Q2–Q3/2027): quyết định kiến trúc không phụ thuộc model + eval offline `scripts/eval-ai-tutor.mts` | `docs/AI-TUTOR.md` |

Còn lại (`BRAND.md`, `UI.md`, `THONG-BAO.md`, `BAN-GIAO-*.md`, `prompt-toc-do-*.md`,
`prompt-toi-uu-font.md`, `rank-title-showcase-design.md`, `bai-viet-lo-trinh-*.md`) là log/prompt
lịch sử hoặc tài liệu chuyên biệt — grep theo từ khoá thay vì đọc hết khi cần tra.
<!-- END:thachlab-docs-index -->

<!-- BEGIN:thachlab-migrations -->

# Migration Supabase — quy tắc bắt buộc
Hiện trạng + ĐANG CHỜ: `docs/STATE.md`. Bản đầy đủ: `docs/AGENTS-CHI-TIET.md` mục 1 và 4.
- Thay đổi schema/policy/hàm chỉ viết thành file `supabase/migrations/<timestamp>_*.sql` kèm rollback (cuối file hoặc `perf/rollback/*.down.sql`). Không `supabase db push` (CLI không biết ~99 migration cũ).
- Bảng mới trong `public` (kể cả bảng sao lưu): `enable row level security` + `revoke all from anon, authenticated` ngay trong file.
- Có migration mới: nối vào mảng `FILES` của `scripts/run-migrations.sh` đúng thứ tự, ghi vào "ĐANG CHỜ" của `STATE.md`.
- **Phiên Mac chạy giúp** (thầy chốt 11/10/2026): `bash scripts/run-migrations.sh --yes --only N` trong tab terminal, dry-run/thử trong giao dịch trước, rồi tự kiểm (log, truy vấn lại); việc không hoàn tác được thì hỏi lại. **Phiên cloud** (sandbox chặn `*.supabase.co`): in khối `bash scripts/run-migrations.sh` + 3 dòng: mỗi file làm gì, file nào chạy ngoài giờ HS làm bài, lệnh rollback.
- File phải vào `main` trước khi chạy trên Mac; lệnh đầu luôn là `cd /Users/MAC/Projects/thachlab && git pull origin main`. Mac báo "local changes would be overwritten" → KHÔNG bảo bỏ thay đổi: `git stash` → `git pull origin main` → `git stash pop`, hoặc `git diff --stat <file>` xem trước. Sau merge kiểm lại `FILES` khớp danh sách chờ.
- Trước khi chạy: `--list`, đối chiếu TÊN file, kiểm `scripts/logs/` và STATE.md.
- Sau khi chạy: `node scripts/gen-database-doc.mjs` (sinh lại `DATABASE.md` + `DATABASE-RPC.md`), chuyển mục từ "ĐANG CHỜ" sang `STATE-archive.md`, đối chiếu RPC `npx tsx scripts/perf-compare-rpc.mts`.
- Backfill mức độ câu hỏi **ghi thật ngay, không dry-run**: `npx tsx scripts/backfill-question-bank-difficulty.mts 20` (thử nhỏ, xem UI rồi mới chạy hết).
- Dọn câu trùng ngân hàng: quét ghép cặp trực tiếp, lặp tới khi sạch, mỗi đợt một bảng sao lưu tên khác.

# Đăng nội dung — luôn tối ưu tốc độ tải
- Ảnh đăng vào DB: nén trước, rộng ≤1200px, ≤150 KB; ảnh mới trong code → `.webp`; không nhúng base64 vào HTML lưu DB.
- Khối JS nặng mới ở trang HS: `next/dynamic({ssr:false})` + `LazyErrorBoundary`; KaTeX giữ đồng bộ ở trang HS.
- Không thêm round-trip Supabase cho `/`, `/lop-hoc/bai`, `/kiem-tra/lam` — dùng RPC gộp.
- Đầy đủ + checklist cuối đợt: `docs/AGENTS-CHI-TIET.md` mục 2.

# Đồng bộ giữa các phiên (cloud + Mac) — không giẫm chân nhau
Mỗi phiên chạy trên nhánh `claude/<tên>` riêng; chỉ thứ đã **commit và vào `main`** mới tới được phiên khác và máy Thạch.
Nhánh `claude/*` tự fast-forward/merge vào `main` khi push (`.github/workflows/gop-claude-vao-main.yml`); job đỏ (xung đột) mới cần merge tay trên Mac (`git -C ~/Projects/thachlab fetch origin && git -C ~/Projects/thachlab merge origin/claude/<tên>`). Không mở PR. Phiên trên Mac thì commit thẳng `main`.
- **Từ 12/11/2026 ruleset `bao-ve-main-deploy` chặn GITHUB_TOKEN đẩy `main`** → workflow tự gộp luôn đỏ "GH013" (25/11: 15 nhánh). Phiên Mac: `git merge origin/main` vào nhánh rồi `git push origin HEAD:main` (fast-forward, quyền admin); phiên cloud: báo thầy nhánh chờ gộp.
- Đầu phiên: `git fetch origin` + `git merge origin/main` (không rebase/force-push nhánh đã push); `/tinh-hinh`; `git branch -r --sort=-committerdate | head`.
- Chỉ sửa file thuộc việc được giao, không "tiện tay" dọn/đổi tên/format file khác. File dùng chung (`docs/STATE.md`, `docs/memory/MEMORY.md`, `scripts/run-migrations.sh`, `AGENTS.md`, `package.json`): chỉ thêm dòng/mục, không viết lại/sắp xếp lại (trừ đợt dọn theo mục "Giữ file nạp-mỗi-phiên gọn").
- Migration đặt tên theo timestamp, không sửa/xoá migration của phiên khác. Không xoá/reset/force-push nhánh hay worktree phiên khác; thấy lạ thì ghi vào `STATE.md`.
- **Commit theo đường dẫn** (`git commit -- <path>`), không `git commit -a`/`git add .`: hai phiên chung thư mục sẽ nuốt thay đổi chưa commit của nhau, có khi chỉ một phần file (`globals.css` 11/10/2026). Kiểm `git status` trước, commit sớm, mẻ nhỏ. File chung "tự nhiên" khác đi → `git log -S '<chuỗi>' -- <file>` trước khi sửa; kiểm thay đổi của mình: `git show HEAD:<file> | grep '<dấu hiệu>'`.
- Script ghi thẳng file nguồn (`theory.src.html`, `theory.html`, `bundle.json`): commit/`git add` ngay sau khi chạy, trước mọi pull/merge/reset. **Không dọn cây bằng `git stash` rồi `reset`** (mẻ 20 bài L12 mất 8/10/2026); cần cây sạch thì tạo worktree.
- Skill chỉ sửa ở `.claude/skills/<tên>/` (nguồn duy nhất, không chép tay sang `~/.codex`/plugin). Sau khi vào main in cho thầy:
```
git -C ~/Projects/thachlab pull && bash ~/Projects/thachlab/scripts/cai-skill.sh
```
- Cuối phiên: commit đúng file, push; báo nhánh, đổi gì, file chung nào đã đụng. Chưa vào main thì nói rõ "chưa vào main", không báo "xong". Có migration → theo mục trên, rồi `/ban-giao`.
- **Phiên song song cùng đụng file chung** (`run-migrations.sh`, `STATE.md`, component dùng chung): phiên xong sau phải `git merge origin/main` trước khi push, rồi xem `gh run list --workflow gop-claude-vao-main.yml` (xung đột làm workflow tự gộp sai hoặc huỷ lượt chờ).
- Hai phiên sửa cùng một file riêng: phiên merge sau tự gộp và kiểm lại; ý định mâu thuẫn thì dừng, hỏi Thạch, không ghi đè.

# Cập nhật bài lý thuyết đã đăng
**Sửa lý thuyết bài đã đăng**: chỉ dùng `bash scripts/cap-nhat-ly-thuyet.sh <file> <lesson_id>` (chỉ ghi mục `ly_thuyet`, không dùng `upload-lesson.mts`). Chi tiết: mục "Cập nhật bài lý thuyết" trong `docs/AGENTS-CHUYEN-DE.md`.

# Thiết kế UI học sinh — đọc `docs/QUY-TAC-THIET-KE.md` trước, không chờ nhắc

Mọi UI học sinh nhìn thấy (`/lop-hoc/**`, `/kiem-tra/**`, trang chủ HS, xếp hạng, phụ đạo, thông báo) phải theo
`docs/QUY-TAC-THIET-KE.md` — quy tắc rút từ nghiên cứu tâm lý nhận thức & thị giác của học sinh 14–18 tuổi
(tải nhận thức, đa phương tiện Mayer, não vị thành niên, F-pattern, độ dài dòng, cực tính nền, đích chạm…).
Khi đề xuất hay sửa UI: **nêu mã quy tắc** (N1, C2, M5…), chạy checklist mục 8 (chụp 375px trước), và ghi mã vào
mô tả commit; cố ý phá quy tắc thì ghi lý do. Phụ lục A của file là bản rà trang bài học 2/10/2026 còn chờ sửa.

# Rút kinh nghiệm cuối phiên (thầy chốt 5/10 và 7/10/2026)
Trước khi báo xong / `/ban-giao`, câu trả lời cuối phải có:
1. **Mọi phiên** — 1–3 gạch "Rút kinh nghiệm phiên": **token** (việc đốt token vô ích: đọc cả file lớn, đọc ảnh ở phiên chính, dò schema thay vì `DATABASE.md`, lặp tool call… và cách rẻ hơn; file nạp-mỗi-phiên phình thì rút gọn ngay) và **đối thoại** (thầy chỉnh/khen cách trả lời nào → thêm mục vào `docs/memory/user_thach_phong_cach_doi_thoai.md`).
2. **Phiên có làm lý thuyết, đề thi/kiểm tra, quiz, ngân hàng câu** — bắt buộc thêm 3–6 gạch: lỗi + nguyên nhân thật, cách phát hiện, cách làm đúng, việc tốn vô ích. Ghi vào `## Nhật ký rút kinh nghiệm` cuối skill tương ứng (`.claude/skills/<tên>/SKILL.md`); skill ngoài repo (`azota`, `ngan-hang-cau-hoi`, `dang-bai-hoc-thachlab`, `latex`) → `docs/memory/project_*.md` liên quan + nhắc thầy. Bài học áp cho mọi phiên → thêm quy tắc ngắn vào `AGENTS.md`.
- Dạng mục: `- YYYY-MM-DD · <sự cố/phát hiện> → <quy tắc làm đúng>`. Bước skill sai thì sửa bước, mục trùng ý thì gộp. Không có gì mới → ghi "không có bài học mới", không bịa. Báo đã ghi vào file nào.

# Gọi AI provider trong code (DeepSeek/Anthropic) — đọc tài liệu hiện hành trước, test thật sau
- Tên model bị khai tử theo thời gian: mở tài liệu hiện hành trước khi viết/port; code cũ không phải nguồn tin.
- Edge Function không typecheck được → deploy xong phải bấm thử thật; deploy/secrets là việc của thầy.
- Script backfill phải nhớ id đã thử trong lượt chạy; `--dry-run` nhỏ + đối chiếu tay trước khi chạy thật.
- Trước khi viết lại file dùng chung: so với `git show HEAD:<file>`; `git diff` trước commit; file mới phải `git add`.
- Đầy đủ (gồm tool_choice DeepSeek): `docs/AGENTS-CHI-TIET.md` mục 3.

# Phân công mô hình (thầy chốt 6/10/2026)
Subagent ghim model: `kien-truc-du-lieu` (opus) schema/RLS/migration/backup · `kiem-code` (sonnet) review diff, soát lý thuyết/UI · `chep-de` (sonnet) chép đề từ ảnh · `nhap-du-lieu-hoc-sinh` (haiku) mọi dữ liệu có tên HS. Soạn lý thuyết, quiz, tin, UI HS: phiên chính.
**Ngoài Claude — KHÔNG tự làm, KHÔNG viết router gọi API ngoài**: OCR đề nhiều hình/PDF scan dày, lời giải hàng loạt, code thường không đụng schema, tin từ X → in hướng dẫn + prompt mẫu cho Thạch làm trên Cursor rồi chờ. Dữ liệu định danh HS chỉ qua Claude. Chi tiết: `docs/AGENTS-CHUYEN-DE.md`.
# Chạy lệnh dài/quan trọng — luôn để thầy theo dõi được (thầy chốt 6/10/2026)
- Phiên Mac: lệnh >30 giây, có tiến trình (build, deploy, migration, backfill, đăng đề/bài, `npm run dev`) hoặc cần mạng/`.env.local` → mở tab terminal (`ToolSearch select:mcp__terminal__run_in_terminal,mcp__terminal__read_terminal,mcp__terminal__open_terminal_tab`), chạy ở đó, `read_terminal` theo dõi rồi báo. Không giấu vào `Bash` nền; lệnh ngắn chỉ đọc vẫn dùng `Bash`.
- `Bash` bị sandbox chặn `*.supabase.co` → gặp 403 CONNECT thì chuyển tab terminal, đừng thử lại. Phiên cloud: in lệnh cho thầy, đừng giả vờ chạy được.

# Quy tắc hình và chú thích trong bài học
**Hình/chú thích bài học**: mỗi ý một dòng; đường sức từ nét đứt; **mọi mũi tên** (vectơ, đường sức, tia, chiều dòng) đầu V vuốt nhọn: hai cạnh nhỏ hợp với thân 30°, đỉnh miter — không tam giác đặc, không đầu tròn. Chi tiết: `docs/AGENTS-CHUYEN-DE.md`.

# Nơi lưu nội dung bồi dưỡng HSG KHTN 9 – Vật lí
**Nội dung HSG KHTN 9 Vật lí** lưu gốc ở `/Users/MAC/Documents/THPT/Lop09/00_Dung_chung/HSG_KHTN9_Vat_li/` (đọc README ở đó). Chi tiết: `docs/AGENTS-CHUYEN-DE.md`.

# Trang mẫu chuẩn cho tài liệu/sách của thầy
**Tài liệu/sách in của thầy**: dàn trang bằng `_tools/trang-mau-sach/sach_mau.py` (luôn có số trang; `school=True` chỉ khi thầy yêu cầu). Chi tiết: `docs/AGENTS-CHUYEN-DE.md`.

# Link sâu vào trang cần đăng nhập
**Link sâu vào trang cần đăng nhập**: giữ `?next=` cả phần query, đừng truyền `loginHref` cứng; kiểm QR bằng giải mã lại (`scripts/kiem-qr.mts`). Chi tiết: `docs/AGENTS-CHUYEN-DE.md`.

# Giữ file nạp-mỗi-phiên gọn (thầy chốt 10/10/2026)
`docs/STATE.md` (<15 KB), `docs/memory/MEMORY.md` (<10 KB), `AGENTS.md` nạp mỗi phiên nên mỗi byte thừa là token mất ở MỌI phiên sau.
- Khi chốt phiên (`/ban-giao`, `/xong-viec`): mục nào trong STATE.md đã xong/đã chạy → chuyển **nguyên văn** sang `docs/STATE-archive.md`, STATE.md chỉ giữ hiện trạng + việc ĐANG CHỜ, mỗi việc 1–2 dòng (chi tiết để ở `docs/memory/project_*.md`).
- MEMORY.md: mỗi file memory đúng MỘT dòng, một câu hook; không dán lại tóm tắt nhiều câu; không lặp file đã có; việc xong → chuyển dòng sang `docs/memory/ARCHIVE.md`.
- Thấy hai file trên vượt hạn mức thì dọn ngay trước khi làm tiếp (không cần hỏi).
- Mô tả skill (`description:`) ≤400 ký tự: danh sách skill có ngân sách chung, mô tả dài làm skill khác mất mô tả (31/10 có 6 skill bị mất). Context tự compact ở 300k (`.claude/settings.json`), hook `nhac-context.sh` nhắc `/clear` khi >180k.

# Đổi/thêm tính năng HS/phụ huynh thấy: tư vấn 3–6 dòng theo nghiên cứu TRƯỚC khi làm (thầy chốt 11/10/2026)
Dựa file nghiên cứu sẵn trong repo (không tìm lại): nêu mã quy tắc, chỗ hợp/ngược (thưởng hữu hình, tải nhận thức, địa vị bạn bè 14–18, ngưỡng bỏ cuộc), điều chỉnh nhỏ, cách đo. Thầy quyết; không lặp tư vấn. Ghi mã vào commit. Chi tiết: `docs/AGENTS-CHUYEN-DE.md`.
# Nhãn câu hỏi phải y như đề thi thật (thầy chốt 11/10/2026)
Mọi chỗ HS làm/xem câu hỏi (kiểm tra, luyện tập, thăng hạng, xem thử trang chủ): Phần I **A. B. C. D.**, Phần II **a) b) c) d)** + Đúng/Sai, Phần III ô đáp số. Làm UI/đăng đề có câu hỏi thì soát theo `docs/QUY-TAC-THIET-KE.md` mục E1–E3. Đã rà 11/10: chỉ `ExamSamplePreview` thiếu a)–d), đã sửa.

# Bản quyền khi soạn bài và tìm tài nguyên
**Bản quyền** (`/dieu-khoan`): không chép nguyên văn SGK; ghi nguồn đề trích; tài nguyên ngoài chỉ giấy phép mở và ghi tác giả; không rõ giấy phép = không dùng. Chi tiết: `docs/AGENTS-CHUYEN-DE.md`.

# Chất lượng đề & câu hỏi khi nạp vào web
**Chất lượng đề/câu hỏi khi nạp**: nhãn như đề thật, đúng một đáp án, hình rõ ≤150 KB, dò 2 lần (máy + mắt, agent `kiem-code`) trước khi bật Hiện; sửa hàng loạt phải dry-run → sao lưu → kiểm lại bản đã ghi. Chi tiết: `docs/AGENTS-CHUYEN-DE.md`.

# Sửa hàng loạt ký hiệu trong ngân hàng câu
**Sửa hàng loạt ký hiệu ngân hàng câu** (S1→$S_1$): dry-run, `kiem-code` chạy KaTeX, `EXCLUDE_IDS`. Chi tiết: `docs/AGENTS-CHUYEN-DE.md`.

# Rà UI bằng tài khoản đăng nhập sẵn trong trình duyệt
**Rà UI bằng tài khoản đang đăng nhập**: xác định tài khoản/lớp/role trước khi kết luận "trống" (RLS); prettier dùng `--print-width 120`. Chi tiết: `docs/AGENTS-CHUYEN-DE.md`.

# Rà lỗi hàng loạt ngân hàng câu hỏi: ca chắc thì sửa, ca nghi ngờ đưa thầy duyệt bằng HTML
**Rà lỗi hàng loạt ngân hàng câu**: ca chắc sửa bằng script (dry-run → `--apply`), ca nghi ngờ đưa thầy duyệt qua `lap-duyet-html.mts`. Chi tiết: `docs/AGENTS-CHUYEN-DE.md`.

# Lệnh chạy trên hosting — không bao giờ đưa dạng khối bash trần (sự cố 17/10/2026)
Lệnh cron hosting `git fetch && git reset --hard origin/deploy && git clean -fdx` đã bị chạy nhầm trong repo trên Mac: xoá `.env.local`,
memory `feedback_*`/`user_*`, script chưa commit, `scripts/logs/` (sao lưu DB), `node_modules`. Không có Time Machine; phải dựng lại từ transcript Claude.
- Lệnh phá huỷ (`reset --hard`, `clean -fdx`, `rm -rf`) dành cho máy khác: chỉ mô tả bằng lời hoặc kèm `cd <đường dẫn trên máy đó> &&` + cảnh báo "KHÔNG chạy trên Mac"; không đặt trong khối ```bash``` (app có nút Run).
- Commit sớm, kể cả ghi chú/memory; file chỉ có ở Mac (`.env.local`, `feedback_*`) nên có bản sao ngoài repo.

# Lời giải trắc nghiệm trong ngân hàng
**Lời giải trắc nghiệm**: theo `docs/QUY-TAC-LOI-GIAI.md`; ghi hàng loạt chỉ vào `question_bank`.

# Sửa hàng loạt câu trong đề/ngân hàng
**Sửa hàng loạt câu trong đề/ngân hàng**: luôn qua SQL giao dịch (tắt `trg_exams_sync_bank`, sao lưu, đếm dòng trước/sau). Chi tiết: `docs/AGENTS-CHUYEN-DE.md`. Sửa CẢ `question_bank` LẪN `exams.questions` bằng cùng một hàm và tính lại `content_hash` — chỉ sửa ngân hàng thì lần lưu đề sau trigger chép lỗi ngược lại (lỗi độ C/số mũ quay lại 18–21/10; mẫu: `lib/sua-dinh-dang.ts` + `scripts/sua-dinh-dang-hang-loat.mts`). File `supabase db query -f` ≤0,8 MB (413).
- Mỗi lần ghi `exams.questions` (kể cả qua RPC `bank_apply_question_fix`), trigger `sync_exam_to_bank` chép lại các câu KHÁC của đề đã bị dọn khỏi ngân hàng (2–3/12/2026: 4 câu mỗi lượt) → cuối script lưu trữ dòng `question_bank` có `source_exam_id` thuộc đề vừa sửa và `created_at` ≥ giờ bắt đầu (mẫu: `scripts/thay-anh-hong-tu-word.mts`).
- Đăng đề KHÔNG phải Vật lí (AVCN, CNC…) bằng SQL: tắt cả `trg_exams_sync_bank` lẫn `trg_exam_classes_sync_bank` (gán lớp cũng chép câu vào ngân hàng môn `vat-ly`; 3/12/2026 lọt 1.194 câu, đã archived).
- Hình vẽ OLE/EMF trong Word mà LibreOffice xuất PNG ra trắng: chuyển EMF → SVG bằng `soffice --convert-to svg`, thay glyph Symbol (U+F02D → −, U+F03D → =), render bằng sharp rồi `trim` (mẫu: `scripts/data/thay-anh-hong-tu-word/`).
- Ảnh nền xám (3/12/2026): quét `scripts/kiem-anh-nen-xam.mts`; ~2/3 là ảnh chụp → giữ nguyên. Hình vẽ nền tô phẳng dùng "màu nền → trong suốt" (`scripts/lam-sach-nen-anh.mts --chi`), không kéo mức sáng; cho agent soát bản trước/sau rồi chỉ ghi ca đạt.

# Script ghi hàng loạt vào DB chỉ chạy sau 22h (sự cố 23/10/2026: Supabase cạn Disk IO budget)
Script/migration ghi hoặc quét hàng chục nghìn dòng (`question_bank`, `exams.questions`, quét trùng `question_bank_plain_text`, backfill) ăn hết ngân sách IO burst của gói compute, cả ngày sau đó DB chậm cho học sinh. Chỉ chạy sau 22h hoặc trước 6h; chia mẻ ≤2.000 dòng, nghỉ giữa mẻ; ghi giờ chạy vào STATE.md. Tra nhanh khi nghi DB chậm: `pg_stat_statements` sắp theo `shared_blks_read` và `wal_bytes` (file mẫu: memory `project_thachlab_hosting`).

# CSS @media mới / dev server giữ CSS cũ (26–27/10/2026)
Lightning CSS gộp khối `@media` sát nhau; Turbopack có lúc giữ CSS cũ → kiểm bằng `getComputedStyle`/`document.styleSheets`. Chi tiết: `docs/AGENTS-CHUYEN-DE.md`.
# Làm theo trang mẫu: chụp trang thật CẠNH mẫu rồi mới báo xong (thầy chốt 26/10/2026)
Đọc CSS mẫu (số đo thật), lập danh sách điểm so; chụp cùng cỡ 1280·1024·768·375 sáng+tối, đo `getComputedStyle`; lệch cố ý thì ghi lý do. Chi tiết: `docs/AGENTS-CHUYEN-DE.md`.
# Worktree thiếu .env.local → "Hệ thống đang được cấu hình" (29/10/2026)
Chạy `npm run dev` (không `next dev` trực tiếp) — `predev` symlink `.env.local` về checkout chính.
Worktree thiếu `node_modules` → `cp -c -R ~/Projects/thachlab/node_modules .` (APFS clone, ~7 giây, không tốn ổ); KHÔNG symlink — Turbopack báo 500 "Could not find the Next.js package" (7/12/2026).
# Ổ Mac đầy vì worktree (19/11/2026: còn 2 GB, ~210 worktree ≈ 240 GB)
Mỗi worktree ≈ 0,6 GB mã + `.next` ~0,6 GB/lần build. Hook đầu phiên cảnh báo khi trống <40 GB → đề xuất `bash scripts/don-worktree.sh` (xem trước) rồi `--yes` (gỡ worktree sạch bỏ ≥7 ngày, xoá `.next` ở worktree bỏ còn thay đổi). Việc xong thì commit hết để worktree sạch, dọn được. `du` trên APFS đếm trùng bản clone — đo số lấy lại bằng `df`.
Script không gỡ được worktree của phiên chưa lưu trữ (tiến trình `claude` còn giữ) → dùng skill `/don-worktree` (lưu trữ phiên có worktree sạch đã vào main; 30/11).
# Báo cáo: không tin nhắn quá trình, chỉ báo cáo tổng hợp cuối (thầy chốt 2/11/2026)
Trong lúc làm không viết tin nhắn tiến độ/"đang làm X"; làm im lặng tới khi xong. Chỉ MỘT báo cáo tổng hợp cuối phiên: đã làm gì, kết quả đã kiểm, file/nhánh đã đụng, việc còn treo. Chỉ dừng giữa chừng khi bị chặn bởi quyết định của thầy.
**Lô chờ duyệt → kèm link mở xem ngay** (thầy chốt 6/11/2026): mỗi mục một dòng `tên · link (URL Storage / trang /dev / file) · điều cần quyết`; link đã kiểm mở được.
# Route mới cần đăng nhập phải có `layout.tsx` bọc `AuthedShell` (30/11/2026)
Layout gốc không có AuthProvider; thiếu layout thì `useAuth()` rỗng → trang luôn báo "Em cần đăng nhập" dù đã đăng nhập, không gửi request Supabase nào. Chép `app/thong-bao/layout.tsx`.
# Giọng văn chữ giao diện & thông báo hệ thống (thầy chốt 1/12/2026)
Viết như văn bản hướng dẫn của trường (đối chiếu e-learning ĐH Cần Thơ, ĐH Luật TP.HCM, Khoa Tự động hoá Cao Thắng; web Khoa Cơ khí đã áp):
ngôi thứ ba ("Học sinh…", "Giáo viên…", "Phụ huynh…") hoặc lược chủ ngữ; **không xưng "em"/"bạn"**, không "thầy" thay cho "giáo viên"; câu ngắn, chỉ dẫn; lịch sự bằng "Vui lòng…", "Liên hệ…"; thuật ngữ LMS quen (ghi danh, mã lớp, Khoá học của tôi, nộp bài, hạn nộp); không kể chuyện nội bộ ("đang được nối…", "đang đưa lên…", "sẽ có sớm") → "tạm thời chưa sẵn sàng", "thời gian mở sẽ được thông báo". "Của em" → "của tôi" (nhãn mục) hoặc bỏ.
- "Em nhập sai quá nhiều lần. Chờ 15 phút…" → "Nhập sai quá số lần cho phép. Vui lòng thử lại sau 15 phút."
- "Phần sinh hoạt lớp đang được đưa lên web khoa; giáo viên chủ nhiệm sẽ báo khi mở." → "Mục Sinh hoạt lớp tạm thời chưa sẵn sàng. Thời gian mở sẽ được thông báo."
- "Mã lớp thầy cô đưa cho em" → "Mã lớp (do giáo viên cung cấp)"; "Chưa em nào nộp" → "Chưa có học sinh nộp bài".
Áp cho chuỗi trong `app/`, `components/`, `lib/`, `features/`, `services/` và `raise exception` trong hàm CSDL (chỉ qua migration mới). **Không áp** (thầy quyết riêng): nội dung bài học/bài tập/lý thuyết, mô phỏng trong bài, prompt/giọng AI Tutor, lời nhắc trợ giảng giọng "thầy – con", blog/tin tức, nội dung lưu DB.

# Chấm điểm CTTC phải theo Quy chế đào tạo trường (thầy chốt 10/12/2026)
Mọi phiếu chấm/rubric/công thức/bảng điểm SV CTTC: đối chiếu `docs/QUY-CHE-CHAM-DIEM-CTTC.md` (bài TH = Kỹ thuật 6 + Thành phần 4, ngưỡng 3; chuyên cần theo bảng, nghỉ >20% không dự thi; không điểm cộng; làm tròn 1 chữ số; xếp loại Điều 8.4), dùng `services/quy-che-diem.ts`, ghi số Điều vào commit. Đổi cách tính điểm đã gửi SV: bảng cũ ↔ mới, thầy duyệt rồi mới ghi.

# Đóng băng soạn nội dung & tính năng mới (thầy chốt 19/12/2026)
Thachlab là công cụ cho lớp thầy đang dạy, không phải sản phẩm để bán. Tới khi thầy báo gỡ (điều kiện: 4 tuần liên tục gửi báo cáo phụ huynh + ghi đủ ba số tuần):
- **Dừng**: soạn mới lý thuyết/bài tập mẫu/quiz/câu chùm; nạp thêm đề, ngân hàng câu; tính năng web mới, AI Tutor, gói thu phí; video thí nghiệm, sách in, sơ đồ tư duy cho chương chưa dạy; đưa thầy duyệt từng câu trong hàng chờ.
- **Vẫn làm**: sửa lỗi sai HS/thầy phát hiện; đề/bài cho lớp đang dạy trong 2 tuần tới; bảo trì, vá bảo mật, sao lưu; việc Cao Thắng (chấm điểm CTTC, SHCN, ABET, CNC); báo cáo tuần + liên hệ phụ huynh.
- Hàng chờ duyệt: lô nghi sai giữ ẩn, không giục thầy duyệt; chỉ câu đang Hiện mà nghi sai khoá mới đưa thầy xem.
- Thầy yêu cầu việc thuộc nhóm "Dừng": nhắc MỘT lần về mục này rồi làm theo ý thầy. Không tự đề xuất việc nhóm "Dừng".
