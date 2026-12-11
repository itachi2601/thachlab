import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Check, Copy, Eye, HeartHandshake, LineChart, ListChecks, MessageCircle, Phone, Send } from "lucide-react";
import { OPEN_BUG_REPORT_EVENT, type OpenBugReportDetail } from "@/components/BugReportWidget";
import { LazyErrorBoundary } from "@/components/ui/LazyErrorBoundary";
import { CONTACT } from "@/lib/contact";
import { displayPhone } from "@/components/parent/TeacherContact";
import ParentFaq from "@/components/parent/ParentFaq";
import ScrollToHash from "@/components/ui/ScrollToHash";

// Trang mẫu có sơ đồ radar (SVG + logic nặng) → tải sau, giữ chỗ để trang không giật (rule AGENTS mục 2).
const sampleBox = "flex min-h-[24rem] items-center justify-center rounded-2xl border border-line p-8 text-center text-ink";
const ParentSamplePreview = dynamic(() => import("@/components/parent/ParentSamplePreview"), {
  ssr: false,
  loading: () => <p className={sampleBox}>Đang tải trang mẫu…</p>,
});

/**
 * Trang khách của /phu-huynh — người xem là PHỤ HUYNH 45–60 tuổi chưa đăng nhập, thường mở link
 * này vì con đưa hoặc vì thầy gửi. Họ cần trả lời 3 câu, theo đúng thứ tự đó (P7, P10, P14):
 *   1. Trang này cho tôi xem gì?
 *   2. Làm sao tôi vào được?  → điện thoại/Zalo trước, form sau (P18)
 *   3. Thầy là ai, có thật không? → ảnh thật + số năm dạy + trường, không hứa hẹn suông
 * Chữ ở đây to hơn trang học sinh theo khối .parent-page (P1), câu ngắn, không viết tắt.
 */
const SEES = [
  {
    icon: LineChart,
    title: "Điểm của con theo thời gian",
    desc: "Bài gần nhất được bao nhiêu, tăng hay giảm so với bài trước, điểm trung bình.",
  },
  {
    icon: ListChecks,
    title: "Con còn yếu phần nào",
    desc: "Từng chủ đề: sai bao nhiêu câu trên tổng số, mở ra xem được đúng câu con làm sai.",
  },
  {
    icon: Eye,
    title: "Con đang được phụ đạo phần nào",
    desc: "Giáo viên đã nhận phần nào, đã dạy lại chưa, con đã làm đúng lại chưa — cùng bài tập giáo viên giao.",
  },
  {
    icon: HeartHandshake,
    title: "Giáo viên đã làm gì cho con",
    desc: "Nhật ký từng việc giáo viên và trợ giảng làm riêng cho con, ngày nào con tự học, con nắm bài nào vững.",
  },
];

// Điểm môn Vật lí kỳ thi TN THPT 2025 của học sinh thầy Thạch, chép từ bảng kết quả thật (thay ảnh poster có đủ họ tên — K2, 14/10/2026).
// Chỉ hiện chữ viết tắt họ + đệm, giữ tên gọi: "Tô Anh Tuấn" → "T. A. Tuấn" (P14 bằng chứng thật, P19 nói rõ số liệu là gì, P6 số to thẳng cột).
const TNTHPT_2025: { diem: string; hs: string[] }[] = [
  { diem: "10", hs: ["Tô Anh Tuấn", "Phạm Nhật Hoàng", "Nguyễn Bá Thuấn Anh", "Trần Lương Thanh Tâm", "Bùi Hồ Hải Dương", "Nguyễn Cửu Vân Kha", "Lê Đức Phú"] },
  { diem: "9,75", hs: ["Trần Việt Quỳnh", "Hồ Gia Mẫn", "Mã Vĩnh Phú", "Trần Nhật Nguyên", "Nguyễn Xuân Vinh"] },
  { diem: "9,5", hs: ["Nguyễn Bá Anh Tú", "Nguyễn Duy Thái", "Văn Đình Thuý Vy", "Nguyễn Minh Phú", "Trần Kiên", "Đặng Võ Di Luân", "Ngọc Thi"] },
  { diem: "9,25", hs: ["Trần Gia Bảo", "Trần Tuấn Kiệt", "Nguyễn Dương Khánh", "Võ Quỳnh Trâm", "Trần Nguyễn Gia Bảo", "Mai Hồ Quốc Tuý", "Nguyễn Đăng Huỳnh Nhân"] },
  { diem: "9,1", hs: ["Kiều Minh Trí"] },
];

/** "Tô Anh Tuấn" → "T. A. Tuấn"; tên một chữ giữ nguyên. */
function shortName(full: string) {
  const parts = full.trim().split(/\s+/);
  const given = parts[parts.length - 1];
  const initials = parts.slice(0, -1).map((w) => `${w[0]}.`);
  return [...initials, given].join("\u00a0"); // không cho xuống dòng giữa họ tên
}

function ResultsTable() {
  const total = TNTHPT_2025.reduce((n, r) => n + r.hs.length, 0);
  return (
    <section id="ket-qua" className="scroll-mt-24">
      <h2 className="font-display text-lg font-bold text-ink">Kết quả học sinh của thầy Thạch</h2>
      <p className="mt-1 text-ink">
        Điểm môn Vật lí kì thi tốt nghiệp THPT 2025 của {total} học sinh đạt từ 9,1 trở lên (lớp ôn thầy Thạch dạy tại Trung tâm Tri thức NP).
      </p>
      <div className="mt-3 overflow-hidden rounded-xl border border-line bg-panel">
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Điểm Vật lí tốt nghiệp THPT 2025 của học sinh thầy Thạch, theo từng mức điểm</caption>
          <thead>
            <tr className="border-b border-line text-muted">
              <th scope="col" className="w-24 px-4 py-2 text-[15px] font-semibold">Điểm</th>
              <th scope="col" className="px-4 py-2 text-[15px] font-semibold">Học sinh đạt mức này</th>
            </tr>
          </thead>
          <tbody>
            {TNTHPT_2025.map((row) => (
              <tr key={row.diem} className="border-b border-line align-top last:border-b-0">
                <th scope="row" className="px-4 py-3 font-display text-2xl font-bold tabular-nums text-primary">{row.diem}</th>
                <td className="px-4 py-3 text-ink">
                  <span className="font-semibold">{row.hs.length} HS</span>
                  <span className="text-muted"> — {row.hs.map(shortName).join(", ")}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-muted">
        Tên học sinh được viết tắt họ và tên đệm. Sau khi đăng ký, phụ huynh chỉ thấy điểm của con mình — không thấy điểm của học sinh khác và điểm của con không hiện công khai.
      </p>
    </section>
  );
}

// Mẫu tin nhắn nối tài khoản phụ huynh ↔ học sinh: đủ các thông tin giáo viên cần để tìm đúng học sinh,
// phụ huynh chỉ điền sau dấu hai chấm (P10 bớt việc phải nghĩ, P18 dùng được cho cả Zalo lẫn form web).
const MAU_NOI_VOI_CON = [
  "Yêu cầu nối tài khoản phụ huynh với học sinh",
  "- Họ tên phụ huynh: ",
  "- Quan hệ với học sinh (cha/mẹ/người giám hộ): ",
  "- Số điện thoại phụ huynh: ",
  "- Email tài khoản phụ huynh đã tạo: ",
  "- Họ tên học sinh: ",
  "- Ngày sinh học sinh: ",
  "- Lớp, trường của học sinh: ",
].join("\n");

const nutPhu =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-line px-4 py-2.5 text-base font-semibold text-ink hover:border-line-strong";

/** Bước 3: mở form Báo lỗi & góp ý có sẵn mẫu, hoặc chép mẫu để dán vào Zalo. */
function MauNoiVoiCon() {
  const [daChep, setDaChep] = useState(false);
  function moForm() {
    const detail: OpenBugReportDetail = { category: "dang_nhap", description: MAU_NOI_VOI_CON };
    window.dispatchEvent(new CustomEvent(OPEN_BUG_REPORT_EVENT, { detail }));
  }
  async function chep() {
    try {
      await navigator.clipboard.writeText(MAU_NOI_VOI_CON);
      setDaChep(true);
      setTimeout(() => setDaChep(false), 2500);
    } catch {
      // WebView Zalo cũ chặn clipboard → mở form để phụ huynh điền trực tiếp.
      moForm();
    }
  }
  return (
    <span className="mt-3 flex flex-wrap gap-3">
      <button type="button" onClick={moForm} className={nutPhu}>
        <Send size={18} aria-hidden /> Gửi yêu cầu
      </button>
      <button type="button" onClick={chep} className={nutPhu} aria-live="polite">
        {daChep ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
        {daChep ? "Đã chép" : "Chép mẫu"}
      </button>
    </span>
  );
}

export default function ParentGuestLanding() {
  const phone = CONTACT.phone ? displayPhone(CONTACT.phone) : "";
  return (
    <div className="space-y-7">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">Theo dõi việc học của con</h1>
        <p className="parent-copy mt-3 text-ink">
          Đây là trang riêng cho phụ huynh. Phụ huynh xem được con đang học tới đâu, mạnh yếu phần nào —
          không cần mượn tài khoản của con và không phải nhắn hỏi giáo viên mỗi tuần.
        </p>
      </div>

      <section id="phu-huynh-thay-gi" className="scroll-mt-24">
        <h2 className="font-display text-lg font-bold text-ink">Phụ huynh sẽ thấy gì</h2>
        <ul className="mt-3 grid gap-4 sm:grid-cols-2">
          {SEES.map(({ icon: Icon, title, desc }) => (
            <li key={title} className="rounded-2xl border border-line p-4">
              <Icon size={20} className="text-primary" aria-hidden />
              <h3 className="mt-2 font-display font-semibold text-ink">{title}</h3>
              <p className="mt-1 text-muted">{desc}</p>
            </li>
          ))}
        </ul>
        <a href="#trang-mau" className="mt-3 inline-flex min-h-12 items-center font-semibold text-primary underline-offset-2 hover:underline">
          Xem trang mẫu ngay bên dưới ↓
        </a>
      </section>

      <LazyErrorBoundary fallback={<p className={sampleBox}>Chưa tải được trang mẫu. Phụ huynh vui lòng tải lại trang.</p>}>
        <ParentSamplePreview />
      </LazyErrorBoundary>

      <section className="rounded-2xl border border-line bg-surface-2 p-5 sm:p-6">
        <h2 className="font-display text-lg font-bold text-ink">Lấy quyền xem: 3 bước</h2>
        <ol className="mt-4 space-y-4">
          {[
            <>
              <Link href="/loi-moi?vai=phu-huynh" className="font-semibold text-primary underline underline-offset-2">
                Tạo tài khoản phụ huynh
              </Link>{" "}
              — chỉ cần họ tên, email và mật khẩu. Phụ huynh <b>không cần mật khẩu của con</b>.
            </>,
            <>
              Điền <b>họ tên, ngày sinh của con</b> và <b>số điện thoại phụ huynh đã ghi khi đăng ký học</b>. Khớp là nối
              ngay; giáo viên và con đều nhận thông báo.
            </>,
            <>
              Chưa khớp? Bấm <b>Gửi yêu cầu</b> — mẫu tin nhắn đã soạn sẵn, chỉ cần điền thông tin rồi gửi để giáo viên
              xác nhận. Hoặc bấm <b>Chép mẫu</b>, dán vào Zalo gửi <b>{phone}</b>; giáo viên sẽ gửi lại link mời dạng{" "}
              <code className="rounded bg-surface-2 px-1.5 py-0.5 text-[.95em] text-ink">thachlab.id.vn/loi-moi?ma=PH…</code>
              <MauNoiVoiCon />
            </>,
          ].map((step, i) => (
            <li key={i} className="flex gap-4">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary font-display font-bold text-white">
                {i + 1}
              </span>
              <span className="text-ink">{step}</span>
            </li>
          ))}
        </ol>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Link
            href="/loi-moi?vai=phu-huynh"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-base font-semibold text-white hover:bg-primary-dark"
          >
            Tạo tài khoản
          </Link>
          {CONTACT.zalo && (
            <a
              href={CONTACT.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line px-5 py-3 text-base font-semibold text-ink hover:border-line-strong"
            >
              {/* Nhãn ≤ 2 từ: ở 375px + chữ 18px, "Nhắn Zalo cho thầy" xuống 2 dòng (D2) — câu
                  hướng dẫn ngay trên đã nói rõ là nhắn cho thầy. */}
              <MessageCircle size={18} /> Nhắn Zalo
            </a>
          )}
          {CONTACT.phone && (
            <a
              href={`tel:${CONTACT.phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-line px-5 py-3 text-base font-semibold text-ink hover:border-line-strong"
            >
              <Phone size={18} /> Gọi {phone}
            </a>
          )}
          <Link
            href="/dang-nhap?next=/phu-huynh"
            className="inline-flex min-h-12 items-center font-semibold text-primary underline-offset-2 hover:underline"
          >
            Đã có tài khoản? Đăng nhập
          </Link>
        </div>
        <p className="mt-3 text-muted">
          Tài khoản phụ huynh chỉ để xem: không sửa được điểm, không thấy điểm của học sinh khác, không thấy
          tin nhắn riêng giữa giáo viên và con.
        </p>
      </section>

      {/* Các mã neo (#ket-qua, #phu-huynh-thay-gi, #thay-dung-lop) dựng sau hydrate nên cần tự cuộn; để ngoài điều kiện ảnh. */}
      <ScrollToHash />
      <ResultsTable />

      <section id="thay-dung-lop" className="flex scroll-mt-24 flex-col gap-4 rounded-2xl border border-line p-5 sm:flex-row sm:items-center">
        {CONTACT.teacherPhoto && (
          <Image
            src={CONTACT.teacherPhoto}
            alt="Thầy Thạch"
            width={120}
            height={90}
            sizes="120px"
            loading="lazy"
            className="h-[90px] w-[120px] rounded-xl border border-line object-cover"
          />
        )}
        <div>
          <h2 className="font-display text-lg font-bold text-ink">Giáo viên đứng lớp</h2>
          <p className="mt-1 text-ink">
            Thầy Thạch — hơn {CONTACT.years} năm luyện Vật lý THPT và KHTN 9, thạc sĩ Đại học Bách khoa
            TP.HCM, á khoa đầu vào Đại học Sư phạm Kỹ thuật TP.HCM.
            {CONTACT.school ? ` Nghề chính: giảng viên ngành Cơ khí, ${CONTACT.school}.` : ""}
            {CONTACT.area ? ` ${CONTACT.area}.` : ""}
          </p>
        </div>
      </section>

      <ParentFaq />
    </div>
  );
}
