# Brief: học sinh ảo rà + sửa ruột tập tóm tắt (18/12/2026)
Worktree: /Users/MAC/Projects/thachlab/.claude/worktrees/keen-euclid-599bf7 (2 agent khác rà quyển khác cùng lúc; chỉ đụng file bài của quyển mình).
Mỗi bài: nguồn `scripts/ruot-tap/tt-<file>.mjs` (+ hình), PDF `scripts/ruot-tap/out/tt-<file>.pdf`, nguồn web `content/lesson-samples/<thư mục>/theory.src.html` (dòng đầu file tt-*.mjs / file bài cũ ghi thư mục).

1. Đọc mỗi bài bằng `pdftotext -layout out/tt-<file>.pdf -` (KHÔNG đọc .pdf.html: nhãn trang chưa đánh số lại). Đóng vai HS trung bình lớp đó tự học ở nhà bằng tập này + làm Tự làm:
   A (sai): kiến thức/số liệu sai, đáp án sai (tính lại bằng Python), đề thiếu dữ kiện/hai đáp án, câu hỏi tham chiếu thứ không có trong tập ("bài mẫu", "hình trên"), "Xem lại ở Tập"/"tr. N" trỏ sai trang, lộ đáp án Dự đoán/Kiểm tra nhanh.
   B (khó dùng): thiếu dòng viết so với bài làm mẫu (8 mm, ~52 kí tự/dòng toàn khổ, ~35 cạnh hình/Cornell), ô đáp số hẹp, hằng số chưa in trước khi hỏi, chữ xưng em/bạn/thầy trong nội dung, chính tả lệch tập (prôtôn, nơtron, êlectron ở L12).
   C (góp ý): trang trông như biểu mẫu máy sinh hay vở giáo viên soạn, vì sao.
2. Ghi NGAY sau mỗi bài: `scripts/ruot-tap/out/loi-hs-ao-tt/<file>.md` (dòng đầu `A x · B y · C z`, mỗi lỗi một dòng `tr.N · ô · lỗi → cách sửa`).
3. Sửa mọi lỗi A và B trong `tt-<file>.mjs` (và hình của bài nếu cần). Không sửa `khung.mjs`, `tom-tat.mjs`, `bai14*.mjs`, `hinh-ch4.mjs`, `hinh.mjs`, script dựng; cần sửa khung thì ghi vào `out/loi-hs-ao-tt/chung.md`.
4. Dựng lại cả quyển: `bash scripts/ruot-tap/dung-tom-tat.sh <tên quyển> <các file bài>` — mọi trang dư 0–15 mm (không âm, không >15 trừ trang cuối mỗi bài), không cảnh báo font. Lệch thì dựng riêng bài với `RUOT_TAP_DO=1 RUOT_TAP_CHU=to RUOT_TAP_KIEU=moc RUOT_TAP_BO_CUC=tom-tat node scripts/ruot-tap/<file>.mjs /private/tmp/x.pdf` để xem khối nào chặn.
5. Xem ảnh các trang đã sửa (`pdftoppm -r 50 -png -f N -l N`).
6. Commit theo đường dẫn file mình sửa (gặp index.lock thì chờ thử lại): `git commit -m "Ruột tập tóm tắt <quyển>: sửa theo HS ảo (…)" -- <files>`. Không push.
Báo về ≤10 dòng: bảng A/B/C trước sửa theo bài, còn treo gì, điểm cần thầy quyết, hash commit.
