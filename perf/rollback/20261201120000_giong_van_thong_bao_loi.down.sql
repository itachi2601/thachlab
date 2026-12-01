-- Hoàn tác 20261201120000_giong_van_thong_bao_loi.sql: trả chuỗi thông báo lỗi về bản cũ.

do $$
declare
  r record; m record; d text; nd text; n int := 0;
begin
  create temp table _giong_van(old text, new text) on commit drop;
  insert into _giong_van(old, new) values
    ('Không tìm thấy mục phụ đạo tương ứng', 'Không tìm thấy mục cần phụ đạo của em'),
    ('Lượt tự kiểm tra tiếp theo của chủ đề này mở sau 24 giờ kể từ lượt trước. Vui lòng ôn lại lý thuyết trước khi làm lại.', 'Lượt tự kiểm tra tiếp theo của chủ đề này mở sau 24 giờ kể từ lượt trước — em ôn lại lý thuyết rồi quay lại nhé.'),
    ('Lớp hiện chưa có mùa xếp hạng đang mở', 'Hiện chưa có mùa xếp hạng nào đang mở cho lớp em'),
    ('Đã đạt điều kiện lên bậc này', 'Em đã vượt điều kiện lên bậc này rồi'),
    ('Chưa đến lượt thi bậc này', 'Em chưa tới lượt thi bậc này'),
    ('Chưa đủ RP để dự thi (cần % RP)', 'Em chưa đủ RP để thi (cần % RP)'),
    ('Đã đạt bài thi này; còn thiếu điều kiện danh hiệu để lên bậc', 'Em đã đạt bài thi này — còn thiếu điều kiện danh hiệu để lên bậc'),
    ('Chưa hết thời gian chờ. Được thi lại sau % (giờ Việt Nam)', 'Chưa hết thời gian chờ — em thi lại được sau % (giờ VN)'),
    ('Chưa xác định được khối lớp của tài khoản', 'Chưa xác định được khối lớp của em'),
    ('Ngân hàng chưa đủ câu mới cho khối % (có %, cần ít nhất %). Vui lòng liên hệ giáo viên.', 'Ngân hàng chưa đủ câu mới cho khối % (có %, cần ít nhất %) — nhờ thầy cô bổ sung'),
    ('Không tìm thấy lượt thi', 'Không tìm thấy lượt thi của em'),
    ('Ngân hàng đã hết câu. Vui lòng liên hệ giáo viên.', 'Hết câu trong ngân hàng — nhờ thầy cô bổ sung'),
    ('Chưa trả lời hết các câu của bài thi', 'Em chưa làm hết bài thi'),
    ('Bài kiểm tra cuối buổi này không áp dụng cho tài khoản hoặc chủ đề này', 'Bài kiểm tra cuối buổi này không dành cho em hoặc chủ đề này'),
    ('Đã đăng ký buổi này.', 'Em đã đăng ký buổi này rồi.'),
    ('Buổi này không có học sinh nào đang chờ.', 'Buổi này không có em nào đang chờ.'),
    ('Cần xem lại bài lý thuyết của chủ đề này (xem đủ các mốc, trả lời các câu tự kiểm tra trong bài) trước khi làm bài thoát phụ đạo.', 'Em cần xem lại bài lý thuyết của chủ đề này (xem đủ các mốc, trả lời các câu tự kiểm tra trong bài) trước khi làm bài thoát phụ đạo.'),
    ('Chỉ học sinh được giao mới nộp được bài này', 'Chỉ chính em mới nộp được bài này'),
    ('Đã làm bài kiểm tra đầu vào', 'Em đã làm bài kiểm tra đầu vào rồi'),
    ('Tài khoản không phụ trách khối lớp này.', 'Bạn không phụ trách khối lớp này.'),
    ('Học sinh chưa có trong lớp của khoá.', 'Em này chưa ở trong lớp của khoá.'),
    ('Vui lòng chọn ít nhất 1 chủ đề cho buổi này.', 'Em chọn ít nhất 1 chủ đề muốn học trong buổi này.'),
    ('Mỗi buổi chọn tối đa 3 chủ đề.', 'Mỗi buổi em chọn tối đa 3 chủ đề.'),
    ('Học sinh không có trong danh sách đăng ký của buổi.', 'Em này không có trong danh sách đăng ký của buổi.'),
    ('Phiếu chỉ ghi cho học sinh đã đăng ký buổi và được điểm danh có mặt.', 'Phiếu chỉ được ghi các em đã đăng ký buổi và được điểm danh có mặt.'),
    ('Chỉ mở bài kiểm tra cho học sinh đã được điểm danh có mặt.', 'Chỉ mở bài kiểm tra cho các em đã được điểm danh có mặt.'),
    ('Chỉ giáo viên của lớp xem được bảng theo dõi phụ đạo.', 'Chỉ thầy cô của lớp xem được bảng theo dõi phụ đạo.'),
    ('Không có quyền giao học sinh này', 'Không có quyền giao em này'),
    ('Trợ giảng này chưa được gán lớp của học sinh. Gán lớp ở trang Nhân sự trước.', 'Trợ giảng này chưa được gán lớp của em. Gán lớp ở trang Nhân sự trước.'),
    ('Không liên kết được tài khoản. Vui lòng liên hệ giáo viên.', 'Không nối được tài khoản — nhờ thầy hỗ trợ.'),
    ('Vui lòng nhập họ tên học sinh.', 'Phụ huynh nhập họ tên của con giúp thầy.'),
    ('Vui lòng nhập số điện thoại liên hệ.', 'Phụ huynh nhập số điện thoại để thầy liên lạc khi cần.'),
    ('Đã có 3 yêu cầu đang chờ giáo viên xét duyệt. Kết quả sẽ được thông báo; không cần gửi thêm.', 'Phụ huynh đã gửi 3 yêu cầu đang chờ thầy xem. Thầy xem xong sẽ báo lại, phụ huynh chưa cần gửi thêm.'),
    ('Tài khoản không phụ trách học sinh này.', 'Thầy/cô không phụ trách học sinh này.'),
    ('Chỉ giáo viên phụ trách học sinh này hoặc quản trị viên mới từ chối được.', 'Chỉ thầy phụ trách học sinh này hoặc quản trị mới từ chối được.'),
    ('Chức năng chỉ dành cho giáo viên và trợ giảng.', 'Chỉ thầy/cô và trợ giảng dùng được chức năng này.'),
    ('Tài khoản không phụ trách lớp này', 'Bạn không phụ trách lớp này'),
    ('Chọn ít nhất 1 học sinh', 'Chọn ít nhất 1 em'),
    ('Tối đa 40 học sinh mỗi lần giao', 'Tối đa 40 em mỗi lần giao'),
    ('Có học sinh không thuộc lớp này', 'Có em không thuộc lớp này'),
    ('Đề này không mở cho lớp của tài khoản (đề đang gán lớp khác)', 'Đề này không mở cho lớp của em (đề đang gán lớp khác)'),
    ('Mã lượt làm không thuộc tài khoản này', 'Mã lượt làm không thuộc về em'),
    ('Công tháng %/% đã khoá (chỉ mở xem lại ngày 1–3 tháng sau). Cần sửa vui lòng liên hệ quản trị viên.', 'Công tháng %/% đã khoá (chỉ mở xem lại ngày 1–3 tháng sau). Cần sửa thì báo thầy.'),
    ('Chỉ quản trị viên trả lời khiếu nại', 'Chỉ thầy trả lời khiếu nại'),
    ('Tháng này đã chốt. Liên hệ quản trị viên để điều chỉnh', 'Tháng này đã chốt. Liên hệ thầy để điều chỉnh'),
    ('Ghi nội dung chữa bài thay giáo viên', 'Ghi nội dung chữa bài thay thầy'),
    ('Số học sinh chưa làm bài phải không âm', 'Số em chưa làm bài phải không âm'),
    ('Buổi phụ đạo phải có ít nhất 1 học sinh', 'Buổi phụ đạo phải có ít nhất 1 em'),
    ('Tên học sinh phụ đạo không được trống hoặc trùng', 'Tên em phụ đạo không được trống hoặc trùng'),
    ('Cần phiếu theo dõi cho từng học sinh', 'Cần phiếu theo dõi cho từng em'),
    ('Phiếu từng học sinh không khớp danh sách phụ đạo', 'Phiếu từng em không khớp danh sách phụ đạo'),
    ('Vui lòng đăng nhập.', 'Bạn cần đăng nhập.'),
    ('Tài khoản chưa được duyệt vào khóa học này.', 'Bạn chưa được duyệt vào khóa học này.'),
    ('Bài làm thiếu câu. Vui lòng tải lại trang và làm lượt mới.', 'Bài làm thiếu câu — em tải lại trang rồi làm lượt mới nhé'),
    ('Không có bài kiểm tra đầu vào đang mở', 'Em không có bài kiểm tra đầu vào đang mở'),
    ('Mã phiên không thuộc tài khoản này', 'Mã phiên không thuộc về em');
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
    if nd <> d then execute nd; n := n + 1; raise notice 'hoan tac giong van: %', r.sig; end if;
  end loop;
  raise notice 'hoan tac giong van: tong % ham', n;
end $$;
