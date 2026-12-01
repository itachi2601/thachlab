-- Giọng văn thông báo lỗi trong hàm CSDL (thầy chốt 1/12/2026, quy tắc ở AGENTS.md mục "Giọng văn chữ giao diện"):
-- ngôi thứ ba / lược chủ ngữ, không xưng "em"/"bạn", "thầy" → "giáo viên"/"quản trị viên".
-- Cách làm: đọc định nghĩa ĐANG CHẠY của mọi hàm public (pg_get_functiondef), thay đúng chuỗi '…' (kèm dấu nháy) theo bảng,
-- rồi create or replace lại — không chép tay thân hàm nên không lệch bản đang chạy; chỉ hàm có chuỗi mới bị đụng.
-- Chỉ đổi chữ trong raise exception, không đổi logic/quyền/owner. Client không so khớp chuỗi nào trong bảng (đã grep 1/12/2026).
-- Rollback: perf/rollback/20261201120000_giong_van_thong_bao_loi.down.sql (cùng khối, đổi chiều bảng).
-- Chạy lúc nào cũng được (chỉ thay vài chục hàm, không quét bảng).

do $$
declare
  r record; m record; d text; nd text; n int := 0;
begin
  create temp table _giong_van(old text, new text) on commit drop;
  insert into _giong_van(old, new) values
    ('Không tìm thấy mục cần phụ đạo của em', 'Không tìm thấy mục phụ đạo tương ứng'),
    ('Lượt tự kiểm tra tiếp theo của chủ đề này mở sau 24 giờ kể từ lượt trước — em ôn lại lý thuyết rồi quay lại nhé.', 'Lượt tự kiểm tra tiếp theo của chủ đề này mở sau 24 giờ kể từ lượt trước. Vui lòng ôn lại lý thuyết trước khi làm lại.'),
    ('Hiện chưa có mùa xếp hạng nào đang mở cho lớp em', 'Lớp hiện chưa có mùa xếp hạng đang mở'),
    ('Em đã vượt điều kiện lên bậc này rồi', 'Đã đạt điều kiện lên bậc này'),
    ('Em chưa tới lượt thi bậc này', 'Chưa đến lượt thi bậc này'),
    ('Em chưa đủ RP để thi (cần % RP)', 'Chưa đủ RP để dự thi (cần % RP)'),
    ('Em đã đạt bài thi này — còn thiếu điều kiện danh hiệu để lên bậc', 'Đã đạt bài thi này; còn thiếu điều kiện danh hiệu để lên bậc'),
    ('Chưa hết thời gian chờ — em thi lại được sau % (giờ VN)', 'Chưa hết thời gian chờ. Được thi lại sau % (giờ Việt Nam)'),
    ('Chưa xác định được khối lớp của em', 'Chưa xác định được khối lớp của tài khoản'),
    ('Ngân hàng chưa đủ câu mới cho khối % (có %, cần ít nhất %) — nhờ thầy cô bổ sung', 'Ngân hàng chưa đủ câu mới cho khối % (có %, cần ít nhất %). Vui lòng liên hệ giáo viên.'),
    ('Không tìm thấy lượt thi của em', 'Không tìm thấy lượt thi'),
    ('Hết câu trong ngân hàng — nhờ thầy cô bổ sung', 'Ngân hàng đã hết câu. Vui lòng liên hệ giáo viên.'),
    ('Em chưa làm hết bài thi', 'Chưa trả lời hết các câu của bài thi'),
    ('Bài kiểm tra cuối buổi này không dành cho em hoặc chủ đề này', 'Bài kiểm tra cuối buổi này không áp dụng cho tài khoản hoặc chủ đề này'),
    ('Em đã đăng ký buổi này rồi.', 'Đã đăng ký buổi này.'),
    ('Buổi này không có em nào đang chờ.', 'Buổi này không có học sinh nào đang chờ.'),
    ('Em cần xem lại bài lý thuyết của chủ đề này (xem đủ các mốc, trả lời các câu tự kiểm tra trong bài) trước khi làm bài thoát phụ đạo.', 'Cần xem lại bài lý thuyết của chủ đề này (xem đủ các mốc, trả lời các câu tự kiểm tra trong bài) trước khi làm bài thoát phụ đạo.'),
    ('Chỉ chính em mới nộp được bài này', 'Chỉ học sinh được giao mới nộp được bài này'),
    ('Em đã làm bài kiểm tra đầu vào rồi', 'Đã làm bài kiểm tra đầu vào'),
    ('Bạn không phụ trách khối lớp này.', 'Tài khoản không phụ trách khối lớp này.'),
    ('Em này chưa ở trong lớp của khoá.', 'Học sinh chưa có trong lớp của khoá.'),
    ('Em chọn ít nhất 1 chủ đề muốn học trong buổi này.', 'Vui lòng chọn ít nhất 1 chủ đề cho buổi này.'),
    ('Mỗi buổi em chọn tối đa 3 chủ đề.', 'Mỗi buổi chọn tối đa 3 chủ đề.'),
    ('Em này không có trong danh sách đăng ký của buổi.', 'Học sinh không có trong danh sách đăng ký của buổi.'),
    ('Phiếu chỉ được ghi các em đã đăng ký buổi và được điểm danh có mặt.', 'Phiếu chỉ ghi cho học sinh đã đăng ký buổi và được điểm danh có mặt.'),
    ('Chỉ mở bài kiểm tra cho các em đã được điểm danh có mặt.', 'Chỉ mở bài kiểm tra cho học sinh đã được điểm danh có mặt.'),
    ('Chỉ thầy cô của lớp xem được bảng theo dõi phụ đạo.', 'Chỉ giáo viên của lớp xem được bảng theo dõi phụ đạo.'),
    ('Không có quyền giao em này', 'Không có quyền giao học sinh này'),
    ('Trợ giảng này chưa được gán lớp của em. Gán lớp ở trang Nhân sự trước.', 'Trợ giảng này chưa được gán lớp của học sinh. Gán lớp ở trang Nhân sự trước.'),
    ('Không nối được tài khoản — nhờ thầy hỗ trợ.', 'Không liên kết được tài khoản. Vui lòng liên hệ giáo viên.'),
    ('Phụ huynh nhập họ tên của con giúp thầy.', 'Vui lòng nhập họ tên học sinh.'),
    ('Phụ huynh nhập số điện thoại để thầy liên lạc khi cần.', 'Vui lòng nhập số điện thoại liên hệ.'),
    ('Phụ huynh đã gửi 3 yêu cầu đang chờ thầy xem. Thầy xem xong sẽ báo lại, phụ huynh chưa cần gửi thêm.', 'Đã có 3 yêu cầu đang chờ giáo viên xét duyệt. Kết quả sẽ được thông báo; không cần gửi thêm.'),
    ('Thầy/cô không phụ trách học sinh này.', 'Tài khoản không phụ trách học sinh này.'),
    ('Chỉ thầy phụ trách học sinh này hoặc quản trị mới từ chối được.', 'Chỉ giáo viên phụ trách học sinh này hoặc quản trị viên mới từ chối được.'),
    ('Chỉ thầy/cô và trợ giảng dùng được chức năng này.', 'Chức năng chỉ dành cho giáo viên và trợ giảng.'),
    ('Bạn không phụ trách lớp này', 'Tài khoản không phụ trách lớp này'),
    ('Chọn ít nhất 1 em', 'Chọn ít nhất 1 học sinh'),
    ('Tối đa 40 em mỗi lần giao', 'Tối đa 40 học sinh mỗi lần giao'),
    ('Có em không thuộc lớp này', 'Có học sinh không thuộc lớp này'),
    ('Đề này không mở cho lớp của em (đề đang gán lớp khác)', 'Đề này không mở cho lớp của tài khoản (đề đang gán lớp khác)'),
    ('Mã lượt làm không thuộc về em', 'Mã lượt làm không thuộc tài khoản này'),
    ('Công tháng %/% đã khoá (chỉ mở xem lại ngày 1–3 tháng sau). Cần sửa thì báo thầy.', 'Công tháng %/% đã khoá (chỉ mở xem lại ngày 1–3 tháng sau). Cần sửa vui lòng liên hệ quản trị viên.'),
    ('Chỉ thầy trả lời khiếu nại', 'Chỉ quản trị viên trả lời khiếu nại'),
    ('Tháng này đã chốt. Liên hệ thầy để điều chỉnh', 'Tháng này đã chốt. Liên hệ quản trị viên để điều chỉnh'),
    ('Ghi nội dung chữa bài thay thầy', 'Ghi nội dung chữa bài thay giáo viên'),
    ('Số em chưa làm bài phải không âm', 'Số học sinh chưa làm bài phải không âm'),
    ('Buổi phụ đạo phải có ít nhất 1 em', 'Buổi phụ đạo phải có ít nhất 1 học sinh'),
    ('Tên em phụ đạo không được trống hoặc trùng', 'Tên học sinh phụ đạo không được trống hoặc trùng'),
    ('Cần phiếu theo dõi cho từng em', 'Cần phiếu theo dõi cho từng học sinh'),
    ('Phiếu từng em không khớp danh sách phụ đạo', 'Phiếu từng học sinh không khớp danh sách phụ đạo'),
    ('Bạn cần đăng nhập.', 'Vui lòng đăng nhập.'),
    ('Bạn chưa được duyệt vào khóa học này.', 'Tài khoản chưa được duyệt vào khóa học này.'),
    ('Bài làm thiếu câu — em tải lại trang rồi làm lượt mới nhé', 'Bài làm thiếu câu. Vui lòng tải lại trang và làm lượt mới.'),
    ('Em không có bài kiểm tra đầu vào đang mở', 'Không có bài kiểm tra đầu vào đang mở'),
    ('Mã phiên không thuộc về em', 'Mã phiên không thuộc tài khoản này');
  for r in
    select p.oid, p.oid::regprocedure::text as sig
    from pg_proc p join pg_namespace s on s.oid = p.pronamespace
    where s.nspname = 'public' and p.prokind in ('f','p')
      and exists (select 1 from _giong_van g where position('''' || g.old || '''' in p.prosrc) > 0)
  loop
    d := pg_get_functiondef(r.oid); nd := d;
    for m in select * from _giong_van order by length(old) desc loop
      nd := replace(nd, '''' || m.old || '''', '''' || m.new || '''');
    end loop;
    if nd <> d then execute nd; n := n + 1; raise notice 'giong van: %', r.sig; end if;
  end loop;
  raise notice 'giong van: tong % ham', n;
end $$;
