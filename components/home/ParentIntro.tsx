import { CONTACT } from "@/lib/contact";

// Khối mở đầu /gioi-thieu dành cho phụ huynh đang tìm thầy dạy Vật lí cho con (30/11/2026).
// P1 chữ ≥18px · P4 nút ≥48px · P7 việc chính (đăng ký học thử) trong màn đầu · P10 gọi/Zalo ở đầu trang ·
// P13 không hiệu ứng · P14 không hứa điểm, không so sánh · P16 xưng "phụ huynh"/"con".
const points = [
  "Con dự đoán trước khi học, rồi mới vào lý thuyết.",
  "Giáo viên chữa bài từng bước, con thấy mình sai ở bước nào.",
  "Trợ giảng theo dõi từng học sinh trên ThachLab.",
];

function phoneSpaced(p: string): string {
  return p.replace(/^(\d{4})(\d{3})(\d{3})$/, "$1 $2 $3");
}

export default function ParentIntro() {
  return (
    <section className="parent-page py-12 lg:py-16">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <p className="text-lg font-semibold text-primary">Dành cho phụ huynh</p>
        <h1 className="mt-2 font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl">
          Thầy Thạch dạy Vật lí lớp 10, 11, 12 tại TP.HCM
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink">
          Thầy Thạch là giảng viên {CONTACT.school}. Ở lớp này, con học theo ba việc:
        </p>
        <ul className="mt-4 space-y-3">
          {points.map((t, i) => (
            <li key={t} className="flex gap-3 text-lg leading-relaxed text-ink">
              <span aria-hidden="true" className="font-bold tabular-nums text-primary">
                {i + 1}.
              </span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href="#hoc-thu"
            className="inline-flex min-h-14 items-center justify-center rounded-xl bg-primary px-6 text-center text-lg font-bold text-white"
          >
            Đăng ký học thử 2 buổi miễn phí
          </a>
          {CONTACT.phone && (
            <a
              href={`tel:${CONTACT.phone}`}
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-line-strong bg-panel px-5 text-lg font-semibold text-ink"
            >
              Gọi giáo viên {phoneSpaced(CONTACT.phone)}
            </a>
          )}
          {CONTACT.zalo && (
            <a
              href={CONTACT.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-xl border border-line-strong bg-panel px-5 text-lg font-semibold text-ink"
            >
              Nhắn Zalo cho giáo viên
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
