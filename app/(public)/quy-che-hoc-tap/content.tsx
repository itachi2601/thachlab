import type { ReactNode } from "react";
import Link from "next/link";

// Nội dung quy chế — MỘT nguồn cho cả bản đọc (cuộn) lẫn bản chiếu lớp (?chieu=1). Sửa chữ ở đây, hai bản cùng đổi.
// Con số trùng với mã nguồn (services/tutoring.ts: WINDOW_QUIZ_*, EXIT_QUIZ_*, REGISTER_*, SLOT_MAX_CAPACITY, EXIT_COOLDOWN_HOURS). Đổi ở đó thì đổi cả ở đây.

// Ngày cập nhật: sửa nội dung thì sửa dòng này cùng lúc.
export const UPDATED = "16/10/2026";

export const PAGE_TITLE = "Quy chế học tập & cách dùng website";
export const PAGE_INTRO =
  "Trang này nêu những việc học sinh cần thực hiện để học tốt ở lớp và cách sử dụng ThachLab. Nội dung viết ngắn gọn, dễ nhớ.";

const linkCls = "font-medium text-primary underline-offset-2 hover:underline";

export type Section = {
  id: string;
  title: string;
  lead?: string;
  /** Danh sách đánh số (chỉ mục 1) thay vì chấm tròn, và khung nổi bật. */
  ordered?: boolean;
  items: ReactNode[];
  note?: string;
};

export const SECTIONS: Section[] = [
  {
    id: "bon-viec",
    title: "Bốn việc cần nhớ",
    ordered: true,
    items: [
      "Trước buổi: đọc lý thuyết bài sắp học, trả lời câu dự đoán.",
      "Trên lớp: mang bài tập về nhà để trợ giảng kiểm.",
      "Sau buổi: làm bài luyện tập của bài.",
      "Mỗi ngày: ôn các câu đã sai khi website báo đến hạn.",
    ],
    note: "Việc nào trong ngày, website đã gợi sẵn ở thẻ “Việc hôm nay” của trang chủ học sinh.",
  },
  {
    id: "tren-lop",
    title: "Trên lớp",
    items: [
      "Mỗi 20 học sinh có một trợ giảng hỗ trợ giáo viên.",
      "10 phút đầu buổi, trợ giảng kiểm bài tập về nhà của cả lớp và ghi lỗi cụ thể lên bài của học sinh.",
      "Học sinh không làm bài hai buổi liên tiếp sẽ được giáo viên trao đổi riêng.",
      "Khi cả lớp làm bài, trợ giảng đi từng bàn. Trợ giảng gợi ý để học sinh tự làm, không đọc lời giải cho chép. Học sinh được khuyến khích hỏi khi chưa hiểu.",
      "Trợ giảng không trao đổi về điểm số hay năng lực của một học sinh trước các học sinh khác.",
    ],
  },
  {
    id: "hoc-bai",
    title: "Học một bài trên website",
    lead: "Mỗi bài đi theo thứ tự này. Làm đủ thứ tự thì nhớ lâu hơn là đọc lại nhiều lần.",
    items: [
      <><b>Lý thuyết:</b> đọc từng mục, trả lời câu dự đoán trước khi xem đáp án, làm câu kiểm tra nhanh ngay sau mỗi mục. Trả lời sai sẽ có giải thích vì sao sai.</>,
      <><b>Bài tập mẫu:</b> làm theo từng bước, tự điền trước rồi mới xem gợi ý.</>,
      <><b>Luyện tập:</b> làm một mình. Làm lại được, nhưng RP của bài chỉ tính lần đầu.</>,
      <><b>Học dở thì quay lại đúng chỗ:</b> bấm “Tiếp tục học” ở trang chủ hoặc trang lớp.</>,
    ],
  },
  {
    id: "kiem-tra",
    title: "Làm bài kiểm tra",
    items: [
      "Thời gian mở bài kiểm tra được giáo viên thông báo qua chuông thông báo. Khi quét mã QR trên bảng hoặc mở liên kết, học sinh vẫn phải đăng nhập; đăng nhập xong sẽ vào đúng bài.",
      "Câu hỏi có nhãn như đề thi thật: A. B. C. D.; ý a) b) c) d) chọn Đúng hoặc Sai; phần cuối ghi đáp số.",
      "Bài được lưu tiến độ tự động, mất mạng hay tắt trang thì mở lại làm tiếp.",
      "Website ghi nhận khi học sinh rời khỏi màn hình bài thi hoặc thoát toàn màn hình. Bài không tự nộp, nhưng giáo viên và trợ giảng xem được. Rời nhiều lần thì giáo viên sẽ kiểm tra lại kiến thức.",
      "Học sinh tự làm bài, không trao đổi với người khác.",
    ],
  },
  {
    id: "cau-sai",
    title: "Ôn câu đã sai",
    items: [
      "Câu làm sai được gom vào “Kho câu sai”. Website nhắc ôn theo lịch cách quãng: ôn đúng lúc sắp quên thì nhớ lâu hơn ôn dồn một lần.",
      "Mỗi lần ôn chỉ vài câu, vào phần Luyện tập để làm.",
      "Ôn đúng thì câu đó được gỡ khỏi kho. Đây là cách nhanh nhất để thôi mắc lại cùng một lỗi.",
    ],
  },
  {
    id: "phu-dao",
    title: "Phụ đạo",
    lead: "Phụ đạo là hình thức kèm nhóm nhỏ nhằm bổ sung phần kiến thức còn hổng, không phải hình thức xử phạt.",
    items: [
      <><b>Điều kiện xếp phụ đạo:</b> trong 2 bài gần nhất, học sinh sai từ một nửa số câu của một chủ đề (tối thiểu 3 câu). Chủ đề đó hiện ở trang chủ học sinh với trạng thái “Đang mở khoá”.</>,
      <><b>Đặt chỗ:</b> chọn 1 đến 3 chủ đề rồi đăng ký buổi. Đăng ký chốt trước giờ học 6 tiếng. Mỗi buổi tối đa 4 học sinh. Buổi đầy thì vào hàng chờ, có học sinh huỷ sẽ được xếp vào.</>,
      <><b>Trong buổi:</b> trợ giảng dò bài cũ, mỗi học sinh được hỏi ít nhất một lần.</>,
      <><b>Bài cuối buổi:</b> 10 câu, mở 20 phút, đạt từ 70%. Học sinh tự đăng nhập tài khoản của mình để làm, không dùng tài khoản hay máy của người khác.</>,
      <><b>Tự kiểm tra ở nhà để mở khoá chủ đề:</b> 20 câu, đạt từ 80%. Chưa đạt thì ôn lại lý thuyết của chủ đề đó, sau 24 giờ làm lượt mới.</>,
      <><b>Chủ đề tự mở khoá</b> khi bài sau làm đúng từ 75% phần đó.</>,
      "Học sinh vào lớp muộn làm bài kiểm tra đầu vào ngắn. Kết quả giúp trợ giảng bắt đầu đúng chỗ, không dạy lại phần đã vững.",
    ],
  },
  {
    id: "xep-hang",
    title: "Điểm RP và xếp hạng",
    items: [
      "RP là điểm kinh nghiệm theo mùa. Học sinh nhận RP khi làm bài lần đầu đạt điểm tối thiểu, giữ chuỗi mỗi ngày, đủ bài trong tuần và sửa lại chủ đề đã sai.",
      "Bảng xếp hạng chỉ nhằm cho học sinh thấy mức tiến bộ của bản thân; điều quan trọng là tuần này tiến bộ hơn tuần trước.",
      "Con số cụ thể của mùa này xem ở mục “Cách tăng RP” trên thẻ “Việc hôm nay” và ở trang Xếp hạng.",
    ],
  },
  {
    id: "tai-khoan",
    title: "Tài khoản và dữ liệu học tập",
    items: [
      "Mỗi học sinh có một tài khoản riêng. Không cho người khác mượn, không đăng nhập hộ người khác.",
      "Giáo viên và trợ giảng xem được kết quả học tập, bài đã làm và các chủ đề còn hổng để kèm đúng nội dung.",
      <>Phụ huynh xem được kết quả của học sinh ở <Link href="/phu-huynh" className={linkCls}>trang dành cho phụ huynh</Link>.</>,
      "Gặp lỗi hay câu hỏi sai, bấm nút báo lỗi trên website để giáo viên xử lý.",
      <>Bài giảng và đề trên ThachLab thuộc bản quyền của giáo viên biên soạn và các nguồn đã ghi, xem <Link href="/dieu-khoan" className={linkCls}>Điều khoản &amp; Bản quyền</Link>.</>,
    ],
  },
];
