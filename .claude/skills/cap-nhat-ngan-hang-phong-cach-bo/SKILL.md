---
name: cap-nhat-ngan-hang-phong-cach-bo
description: Rà và cập nhật câu question_bank của MỘT chương theo phong cách ra đề TN THPT của Bộ GD&ĐT (tiêu chí B1–B12) — xuất lô, agent phân loại đạt/sửa/viết lại/ẩn, ca chắc ghi thẳng, ca đổi nội dung thầy duyệt HTML, ghi cả ngân hàng lẫn đề. Dùng khi thầy nói "cập nhật ngân hàng theo phong cách đề Bộ", "rà câu hỏi chương X theo đề Bộ", "/cap-nhat-ngan-hang-phong-cach-bo".
---

# Cập nhật ngân hàng câu hỏi theo phong cách ra đề của Bộ GD&ĐT

Chuẩn phong cách (đúc từ đề TN THPT 2025, 2026): `.claude/skills/soan-quiz-ly-thuyet/references/phong-cach-de-bo-gd.md` — **đọc trước, không chép sang đây** (một nguồn duy nhất). Có đề Bộ mới (minh hoạ, chính thức) thì cập nhật file đó trước rồi mới rà.
KHÁC: `soan-quiz-ly-thuyet` (soạn bộ 20 câu mới cuối bài), `ve-hinh-cau-hoi` (thêm hình), quy trình giải lại lời giải (`docs/QUY-TAC-LOI-GIAI.md`). Skill này sửa **đề + phương án + ý Đ–S** của câu đã có.

## Phạm vi và nguyên tắc
- Mỗi đợt **một chủ đề hoặc ≤300 câu** của một chương (L12: một chương có 1.500–2.500 câu, một chủ đề 30–460 câu → chia nhiều đợt, `--toi-da=300`); tên đợt `l<lớp>-c<chương>-cd<chủ đề>`; dữ liệu ở `scripts/data/phong-cach-bo/<đợt>/`. Câu đã xuất ở đợt trước tự bị bỏ qua.
- Chỉ Vật lí THPT (`subject_code` vat-ly, lớp 10–12). Lớp 10–11 không thi TN THPT nhưng dùng cùng **hình thức** (B3–B12); B1–B2 xét theo yêu cầu cần đạt của chính lớp đó.
- Sửa **tối thiểu**: câu đạt thì không đụng. Không đổi loại câu, không đổi chủ đề/mức độ, không thêm bớt hình.
- Câu mơ hồ/lỗi không cứu được → đề nghị **ẩn**, không giải lại hộ (thầy chốt 19/10/2026).
- Không viết câu mới từ SGK nguyên văn; câu trích đề trường/sở giữ ghi nguồn (bản quyền).
- Mọi lần ghi: dry-run → sao lưu → ghi → đối chiếu lại (script đã làm đủ). Trên 200 câu chỉ ghi **sau 22h**.

## Bảng tiêu chí B1–B12 (mã ghi vào `tieu_chi` và commit)
| Mã | Tiêu chí | Xử lý khi lệch |
|---|---|---|
| B1 | Trong chương trình GDPT 2018 (6 quy tắc loại câu ở file phong cách: không hỏi năm, tên người, số liệu phải nhớ, phần "Em có biết") | `an` |
| B2 | Mỗi câu kiểm đúng MỘT yêu cầu cần đạt; không ghép 2 ý không liên quan | `viet_lai` hoặc `an` |
| B3 | Phần I: đề 1–2 dòng, câu hỏi/câu bỏ lửng rõ; dữ kiện thừa bỏ | `sua` |
| B4 | Đúng 4 phương án, không mang nhãn "A." trong chữ (E1) | `sua` |
| B5 | Không "Tất cả đều đúng", "Cả A và B", "Đáp án khác" | `viet_lai` |
| B6 | Bốn phương án cùng cấu trúc câu, cùng cỡ dài; đáp án đúng không phải câu dài/chi tiết nhất | `sua` (chỉ sửa chữ nhiễu) / `viet_lai` |
| B7 | Nhiễu là hiểu lầm kinh điển hoặc kết quả của một lỗi tính thật (quên đổi đơn vị, nhầm công thức), không phải số bịa; câu phủ định in đậm chữ **không** | `viet_lai` (nhiễu) / `sua` (in đậm) |
| B8 | Phần II: một bối cảnh SGK/thí nghiệm + đúng 4 ý, mỗi ý một khái niệm, đúng/sai dứt khoát, không 4 ý cùng đáp án; ý không mang nhãn "a)" (E2) | `viet_lai` |
| B9 | Phần II: các ý xếp từ nhận biết → vận dụng; ý sau không lộ đáp án ý trước | `sua` (đổi thứ tự = đổi mảng answer theo) |
| B10 | Phần III: đáp số ≤4 ký tự; đề ghi rõ đơn vị kết quả và yêu cầu làm tròn; tính 1–2 bước, số gọn | `sua` (thêm câu làm tròn/đơn vị, đáp số không đổi) |
| B11 | Trình bày như đề Bộ: số thập phân dấu phẩy, đơn vị cách số một khoảng, đại lượng trong `$…$`, hằng số được cho trong đề, "Lấy $g = 9{,}8$ m/s²" | `sua` |
| B12 | Lời giải theo `docs/QUY-TAC-LOI-GIAI.md`; viết lại phương án thì viết lại cả "Sai vì…" và `distractorNotes` | kèm theo `sua`/`viet_lai` |

## Quy trình
1. **Chọn chương** (tab terminal, repo chính `/Users/MAC/Projects/thachlab` — Bash bị chặn Supabase):
   `npx tsx scripts/xuat-phong-cach-bo.mts --lop=12 --liet-ke` → báo thầy số câu từng chương nếu thầy chưa chỉ định.
2. **Xuất lô (chỉ đọc)**: `npx tsx scripts/xuat-phong-cach-bo.mts <đợt> --lop=12 --chuong=<id> [--chu-de=..] [--loai=..] [--co-lo=30]` → `lo-NN.json` + `tom-tat.txt`. Mỗi câu có `co_may` (cờ máy dò chữ — chỉ là gợi ý; câu không cờ vẫn phải đọc).
3. **Rà bằng agent** (mỗi lô một agent, tối đa 6 song song; model Opus cho lô nhiều cờ B5/B7/B8, Sonnet cho lô chủ yếu B3/B4/B10/B11). Prompt = nội dung `references/huong-dan-agent.md` + đường dẫn lô. Agent tự giải từng câu **trước** khi sửa, ghi `kq-NN.json`. Lô có hình: agent đọc ảnh trong agent, không ở phiên chính.
4. **Kiểm máy + phân nhóm (dry-run)**: `npx tsx scripts/ap-dung-phong-cach-bo.mts <đợt>` → in đếm theo kết luận/tiêu chí, ghi `ke-hoach.json` (nhóm CHẮC: `sua`, đáp án đúng không đổi, qua kiểm KaTeX/nhãn/hình/đáp số) và `duyet/items.json` (mọi `viet_lai`, `an`, `hoi_thay`, và `sua` máy chưa cho qua). Thiếu kết luận hoặc agent trả lý do rập khuôn → giao lại lô đó.
5. **Dò lần 2**: agent `kiem-code` soát độc lập `ke-hoach.json` (mẫu 30 câu hoặc toàn bộ nếu <60): đáp án còn đúng không, nhiễu có vô tình thành đúng không, có lộ đáp án không. Ca kiem-code chê → chuyển sang `hoi_thay` trong kq rồi chạy lại bước 4.
6. **Ghi nhóm CHẮC**: `npx tsx scripts/ap-dung-phong-cach-bo.mts <đợt> --apply` (thử 5–10 câu đầu bằng lô nhỏ, mở 2 câu trên web, rồi chạy hết). Ghi qua RPC `bank_apply_question_fix` (ngân hàng + `content_hash` + mọi đề dùng câu); cuối lượt tự đối chiếu và lưu trữ câu trigger chép lại. Sao lưu `scripts/logs/phong-cach-bo-<đợt>-*.backup.json`.
7. **Thầy duyệt nhóm còn lại**: `npx tsx scripts/lap-duyet-html.mts scripts/data/phong-cach-bo/<đợt>/duyet` → `duyet.html` (câu gốc + bản viết lại; >512 KB mở bằng `open -a "Google Chrome"`). Gửi thầy **link file + số câu từng nhóm + điều cần quyết**. Thầy lưu `phan-hoi.json` cùng thư mục.
8. **Áp phản hồi**: `… ap-dung-phong-cach-bo.mts <đợt> --duyet` (dry-run) → `--apply --duyet` (ghi câu "Sửa theo đề xuất"); "Bỏ" → `npx tsx scripts/ap-dung-duyet.mts scripts/data/phong-cach-bo/<đợt>/duyet`; "Sửa theo ý thầy" → sửa `moi` trong kq theo ghi chú rồi lặp bước 4. Sau mỗi lượt `--apply` chạy dry-run một lần, phải in "Sẽ ghi 0 câu". Câu chỉ đổi lời giải/ghi chú nhiễu đi qua RPC `bank_apply_explanation_fix` (ghi cả bản sao trong đề, từ 5/12/2026) nên không còn bị trigger chép đè; đợt đã ghi TRƯỚC 5/12 chạy một lần `… <đợt> --dong-bo-de`.
9. **Kiểm cuối**: `npx tsx scripts/so-dap-an-exams-ngan-hang.mts` (đề ↔ ngân hàng 0 lệch do đợt này); chạy lại bước 2 với tên đợt khác để xem cờ máy còn bao nhiêu; ghi số liệu vào `docs/memory/project_thachlab_phong_cach_de_bo_gd.md`.
10. Commit theo đường dẫn: `kq-*.json`, `tom-tat.txt`, `ke-hoach.json`, `duyet/items.json` (không commit `lo-*.json` nếu >1 MB). Mô tả commit ghi mã B đã áp.

## Giới hạn đã biết
- RPC quét mọi đề nên chậm giờ học (vài giây–2 phút/câu): báo thầy trước, mặc định chạy sau 22h.
- RPC trả `duplicate` khi bản mới trùng một câu khác trong ngân hàng → không ghi; đưa vào danh sách ẩn câu thừa.
- Học sinh đã làm đề trước khi sửa giữ điểm cũ; không chấm lại.
- Cờ máy `B7_phu_dinh…`, `B10_thieu_don_vi…` bắt nhầm nhiều — luôn để agent đọc câu.

## Nhật ký rút kinh nghiệm
- 2026-12-03 · Tạo skill; đã thử `--liet-ke` (L12: 10.912 câu chưa lưu trữ), xuất chủ đề 73 (47 câu, 23 không cờ máy) và dry-run với kq giả (máy bắt đúng nhãn "A.", KaTeX hỏng, `sua` mà đổi đáp án). CHƯA có đợt ghi thật → đợt đầu chọn chủ đề nhỏ (≤60 câu, vd 73/70/68), ghi tỉ lệ đạt/sửa/viết lại/ẩn và thời gian RPC mỗi câu vào đây.
- 2026-12-03 · Sửa chỉ khoảng trắng vẫn bị tính là một lượt `sua` → dặn agent không trả `moi` khi không đổi chữ nào.
- 2026-12-03 · Đợt đầu `l12-c5-cd73` (47 câu, 2 lô Opus ~2–3 phút/lô, xem được hết 14 ảnh bằng curl): đạt 10 · sửa 19 · viết lại 7 · ẩn 10 · hỏi thầy 1. Ghi thẳng 15 (9 qua RPC, 6 chỉ đổi lời giải), RPC ~1 s/câu lúc 23h45. Lệch nhiều nhất: B12 lời giải chữ trơn/dẫn "bài nhắc", B11, B2 câu trùng ý, B6–B7 đáp án dài nhất + nhiễu bịa.
- 2026-12-03 · Ghi xen kẽ RPC và câu chỉ-đổi-lời-giải → RPC sửa `exams.questions` làm trigger chép lời giải CŨ từ bản sao đề đè lại câu cùng đề (#736028) → script nay ghi nhóm chỉ-ngân-hàng SAU mọi RPC; bước đối chiếu cuối lượt là thứ bắt được lỗi này, đừng bỏ. Bản sao trong đề của nhóm này vẫn mang lời giải cũ (theo quy tắc lời giải chỉ ghi ngân hàng) → lần lưu đề sau có thể đè lại.
- 2026-12-03 · `sua` có chạm chữ của phương án ĐÚNG (thêm dấu chấm, rút gọn) hoặc đổi thứ tự ý Đ–S bị máy coi là "đổi đáp án" và đẩy sang thầy duyệt (4/19 câu) — chấp nhận thận trọng; agent ẩn câu "trùng ý" phải nêu id câu giữ lại trong `ly_do` để thầy đối chiếu.
- 2026-12-03 · kiem-code soát 15 câu ghi thẳng: 14 đạt, 1 lời giải lệch đề ("chì bên ngoài" ↔ đề "lót chì") → sửa trong kq rồi mới ghi; bước dò lần 2 có giá trị cả với nhóm "chỉ hình thức".
- 2026-12-04 · Thầy không duyệt từng câu mà chọn "quyết theo nhóm": kiem-code soát 11 bản viết lại/sửa (10 đạt → ghi, 1 chê #670742 giữ lại), ẩn 11 câu đề nghị ẩn/hỏi thầy. Phiên sau hỏi thầy một câu theo nhóm (AskUserQuestion) thay vì chờ `phan-hoi.json`; ghi `phan-hoi.json` bằng máy kèm trường `nguon` nêu rõ thầy quyết theo nhóm.
- 2026-12-04 · Lượt `--apply --duyet` (10 RPC) lại làm trigger trả lời giải cũ cho 2 câu chỉ-đổi-lời-giải của lượt trước → phải chạy lại `--apply` (đã thêm vào bước 8). Gốc rễ: bản sao trong `exams.questions` còn lời giải cũ; sửa dứt điểm cần RPC ghi cả lời giải vào bản sao đề khi hash không đổi (ĐÃ làm 5/12: migration `20261205090000`).
- 2026-12-04 · Dry-run ghi đè `duyet/items.json` theo trạng thái DB hiện tại (câu đã ghi biến mất khỏi danh sách) → `phan-hoi.json` cũ vẫn dùng được nhưng đừng dựng lại `duyet.html` rồi so với phản hồi cũ.

- 2026-12-05 · Chương L12 Từ trường (20 đợt, 2.952 câu): kiem-code bắt lặp lại 2 loại lỗi agent rà để lọt vào nhóm chắc — (1) lời giải mới khẳng định điều về hình (chiều quấn, chiều dòng, vị trí điểm, nhãn Hình 1–4) khi chưa ai xem ảnh; (2) "Sai vì"/distractorNotes tính ngược không ra đúng số phương án (5126, 1549151, 672902 đổi 2√3→√3) hoặc sai chiều lực (455770). → Prompt agent rà phải có: "mô tả hình chưa xem → hoi_thay", "kiểm ngược mọi số nhiễu", "distractorNotes không có khoá đáp án đúng, Sai vì nêu đủ phương án sai"; phiên chính chuyển mọi id kiem-code nêu "không kiểm được hình" sang hoi_thay.
- 2026-12-05 · Số liệu phi thực tế (B của sóng điện từ 0,15 T, 50 mT) không do B1–B12 bắt → thêm vào prompt: "số liệu phi thực tế rõ rệt → hoi_thay".
- 2026-12-05 · Chủ đề >300 câu chia `-p2`: agent phần 2 ẩn câu trùng với câu đã GIỮ ở phần 1 (nêu id, kiểm id đó không bị ẩn) — cd216-p2 ẩn 31/54 câu.
- 2026-12-05 · Tin nhắn "đã qua 22h" từ phiên khác không đủ: luôn `date` trước `--apply` (5/12 tin nhắn nói 22h nhưng máy 09h43). Script ghi hàng loạt có chặn giờ ngay trong vòng lặp.
- 2026-12-05 · L12 Ch.2 Khí (15 đợt, 2.453 câu): agent Sonnet tự đổi tên định luật (Charles ↔ Gay-Lussac ↔ Sác-lơ), thêm dữ kiện vào đề, đổi khoá Đ/S mà vẫn ghi `sua` → prompt thêm "không đổi tên định luật; thêm dữ kiện/nghi khoá → hoi_thay"; phiên chính đọc báo cáo agent và chuyển các ca này sang hoi_thay bằng `fixkq` (HOI=id:lý do) trước dry-run.
- 2026-12-05 · kiem-code hay báo lỗi nằm ở lời giải CŨ không bị sửa (dấu chấm nhân, tên định luật) → prompt kiem-code yêu cầu "chỉ báo lỗi ở bản mới, lỗi cũ gom một dòng"; script thay chuỗi in "KHONG KHOP" để biết lỗi nào không thuộc mẻ này.
- 2026-12-05 · L12 Ch.1 Vật lí nhiệt (17 đợt, 3.120 câu): `git add <thư mục đợt>` khi agent khác đang ghi lô sau đã nuốt kq dở của lô khác vào commit → chỉ `git add`/`git commit --` đúng các file `kq-NN.json` agent báo đã xong.
- 2026-12-05 · Agent hết hạn mức (429) giữa lô → `SendMessage` tới agent cũ để làm tiếp sau khi reset, không giao lô lại từ đầu (đỡ token, giữ kq đã ghi).
- 2026-12-05 · Dù prompt đã nói "thêm làm tròn/đơn vị/điều kiện là viet_lai", agent Sonnet vẫn để lọt 1–4 câu/đợt trong `sua` (cd202: 3/83) → giữ kiem-code dò lần 2 cho mọi đợt, chuyển id bị chê sang hoi_thay bằng `chuyen-hoi`, rồi dry-run lại trước khi dựng `duyet.html`.
- 2026-12-05 · Kiểm "ẩn → ẩn" (câu ẩn vì trùng mà câu giữ lại cũng bị ẩn) bằng regex id trong `ly_do` cho báo động giả khi `ly_do` nhắc nhiều id (393606 nhắc cả 417065 nhưng giữ 402825) → đọc `ly_do` trước khi sửa; chỉ id sau chữ "giữ" mới là câu giữ lại.
- 2026-12-05 · Lời giải bị đề chép đè vì script chỉ ghi `question_bank` khi hash không đổi → thêm RPC `bank_apply_explanation_fix` (ngân hàng + mọi bản sao đề, bật `app.skip_bank_sync` để không kích `sync_exam_to_bank`) và cờ `--dong-bo-de`. Quy tắc: sửa trường KHÔNG nằm trong hash (lời giải, ghi chú nhiễu) cũng phải ghi cả hai nơi, không ghi riêng ngân hàng.
- 2026-12-05 · Thử migration trong giao dịch thấy "29 dòng ngân hàng bị cập nhật" dù hàm chỉ sửa 1 → không phải lỗi hàm: phiên khác đang ghi ngân hàng sau 22h (dòng của mình có `updated_at = now()` đúng bằng giờ bắt đầu giao dịch, dòng phiên khác lệch vài trăm ms). Khi đếm tác dụng phụ trong giờ có phiên chạy song song, lọc `updated_at = now()` chứ không `>=`.
- 2026-12-05 · Checkout chính không fast-forward được (file phiên khác chưa commit) → không stash; chạy migration bằng `supabase db query --linked -f <đường dẫn tuyệt đối file trong worktree>` từ thư mục checkout chính, tự ghi log vào `scripts/logs/`.
- 2026-12-05 · Thầy bảo "rà tiếp chủ đề 70" nhưng phiên khác đã rà và ghi chủ đề đó; lệnh xuất ghi đè `lo-*.json` đã commit của đợt cùng tên (đã `git checkout` trả lại) → trước bước 2 kiểm `ls scripts/data/phong-cach-bo/<đợt>` và `git log -- <thư mục đợt>`; đợt đã có kq thì chỉ làm phần còn thiếu (đồng bộ đề, duyệt).
- 2026-12-05 · Ghi 15 đợt liền nhau: mỗi đợt sau chạm đề làm trigger trả lời giải cũ cho câu chỉ-ngân-hàng của đợt trước (lượt 2 ghi lại ~190 câu; RPC "fetch failed" 2 câu) → sau vòng ghi luôn chạy lại `--apply` cả chương rồi dry-run tới "Sẽ ghi 0"; khôi phục `ke-hoach.json`/`items.json` bằng `git checkout` vì lượt chạy lại ghi đè. `so-dap-an-exams-ngan-hang.mts` cần `scripts/data/giai-lai/ket-qua.json` (gitignore) → worktree phải symlink từ checkout chính.
- 2026-12-06 · Quyết theo nhóm L12 (~4.600 câu): ẩn trùng bằng regex "giữ #id" lấy nhầm số kèm đơn vị (15 dm³, 100 J, 2010) → `quyet-nhom-phong-cach-bo.mts` bỏ số có đơn vị, giải chuỗi giữ/vòng, kiểm câu giữ còn sống trước khi ẩn.
- 2026-12-06 · Bản viết lại do agent ghi bằng JSON bị nuốt `\r \t \f \b` (\rightarrow, \times, \frac, \beta) và mất `\` lệnh KaTeX; kiem-code vẫn cho đạt vì công thức "vẫn hiện" → `quyet-nhom-rap.mts` tự sửa ký tự điều khiển, lệnh thiếu `\`, `< >` trần trong $…$ trước khi ghi; lint này chạy trước mọi lần ghi bản viết lại.
- 2026-12-06 · `kc-NN.json` giữ "moi" = cả câu (form/type/topic…) nên ap-dung chặn "khoá lạ" gần hết, lượt ghi đầu chỉ ghi 3–7 câu/đợt mà `tail -6` giấu dòng chặn → ráp chỉ lấy khoá cho phép và bỏ khoá không đổi; log runner phải giữ đủ dòng "máy còn báo" và so số ghi với số de_xuat ngay đợt đầu.
- 2026-12-06 · Agent song song dùng chung tên script ghi/ file tạm trong scratchpad → kq lô này chứa id lô khác → mỗi lô một tên riêng (`ghi-<lô>.js`, thư mục ảnh riêng); kiểm "id ⊂ lô, đủ, không trùng" mỗi kq trước khi commit.
- 2026-12-06 · Giải lại "hỏi thầy" bằng agent xem hình: ~45% xử lý được (giữ/sửa chắc), còn lại thiếu bảng/hình/dữ kiện thật; agent hay bỏ ảnh lạc/watermark dù được dặn giữ → máy chặn "mất/đổi hình", đưa thầy chứ không nới kiểm.
- 2026-12-06 · L12 Ch.3 ghi bù: dry-run sau merge `bank_apply_explanation_fix` còn 188 câu (lời giải bị trigger trả về bản cũ). `--apply` 18 đợt → `--dong-bo-de` 20 đợt → dry-run lại vẫn còn ~25 câu lời giải: lượt `--apply` có câu "fixed" (đổi hash) chạm đề làm trigger chép lời giải cũ của câu KHÁC cùng đề vào ngân hàng → chạy `--apply` lượt 2 rồi dry-run tới khi chỉ còn câu `duplicate`/`not_in_bank` (RPC từ chối, đưa thầy). `so-dap-an` ở worktree cần `mkdir -p scripts/data/giai-lai` + symlink `ket-qua.json`.
- 2026-12-07 · L11: kq lô bỏ dở nằm chưa commit ở 3 worktree phiên cũ → đầu đợt quét `git -C <wt> status` các worktree khác, `rsync --ignore-existing` + đối chiếu lo giống hệt, id kq ⊂ lô rồi mới commit
- 2026-12-07 · kiem-code nhóm chắc L11: 3–6 câu chê/250 (lời giải thêm khẳng định lỏng, thêm điều kiện/bối cảnh, "Sai vì" bỏ ngầm biến) → chuyển hỏi thầy bằng `scripts/chuyen-hoi-thay-pcb.mjs <đợt> <id>:"lý do"` rồi dry-run lại; agent rà tự báo "bối cảnh do tôi viết thêm" thì chuyển luôn, không chờ kiem-code
- 2026-12-07 · Vòng shell zsh: `for d in $D` không tách từ, `git commit -- $F` báo pathspec cả chuỗi → dùng `ls … | while read d` / mảng `"${F[@]}"`; cú pháp `${(f)…}` bị chặn an toàn
- 2026-12-07 · Ghi sau 22h: script tự chờ giờ (`_l11-ghi-chac.sh`: chờ 22h, chặn 6h, 60 s/đợt, dry-run lại cuối) chạy sẵn trong tab terminal từ chiều → không cần lịch riêng
- 2026-12-11 · Đợt ck1-2526-lg (soạn lời giải 554 câu, 9 agent Sonnet song song): các agent dùng chung scratchpad nên `gen.py` bị ghi đè chéo, một agent chạy lại kq của lô khác → trong prompt giao mỗi agent một thư mục con riêng (`scratchpad/lo-NN-MM/`), và kiem-code phải kiểm "lời giải đúng câu của id đó"
- 2026-12-11 · kiem-code lần 2 bắt 5/532 lỗi, đều ở câu "Sai vì…" (bịa nguồn gốc con số nhiễu, ví dụ phản chứng sai) → giữ bước dò 2 lần; dặn agent soạn: không suy ngược được con số nhiễu thì ghi "không khớp kết quả", đừng bịa
- 2026-12-11 · Đề trường/sở có hình nằm nhầm ở phương án câu khác, câu thiếu câu dẫn chung, ký tự lỗi ("歿", "灿") → agent soạn phải xem mọi ảnh của cả lô; máy báo "phương án trùng nhau" sai khi phương án là ảnh `<img>` (1566783, 1567023)
- 2026-12-11 · Đổi đáp án câu đề đã có bài nộp: `bank_apply_question_fix` (đổi đáp án; trả "unchanged" khi chỉ đổi lời giải → gọi thêm `bank_apply_explanation_fix`) rồi chấm lại bằng SQL `exam_grade_responses` chỉ UPDATE `exam_results` + `exam_question_results` (trigger chấm chỉ chạy lúc INSERT; bỏ dòng `manual_earned`). Chạy bản xem trước TRƯỚC khi đổi đáp án để chắc độ lệch nền = 0 (mẫu: `ck1-2526-lg/cham-lai*.sql`). `supabase db query --linked` chỉ chạy từ checkout chính (worktree chưa link).
