"use client";

import { useId } from "react";
import { usePathname } from "next/navigation";
import { useDipLe } from "@/components/home/mua-le-client";
import type { BieuTuongLe } from "@/lib/mua-le";

// Vùng đọc/làm bài và trang phụ huynh giữ yên (N1, M6): không ruy băng — cùng danh sách với icon cạnh logo.
const KHONG_HIEN = ["/kiem-tra", "/lop-hoc/bai", "/phu-huynh", "/luyen-tap"];

/**
 * Ruy băng tĩnh dọc mép trên thanh menu (phía trên logo ThachLab), họa tiết đổi theo dịp lễ (lib/mua-le.ts).
 * Nằm trong phần đệm trên của thanh menu (cao 12px) nên không đẩy bố cục. Một màu nhấn ấm có sẵn (`text-accent`).
 * Quy tắc: M3/M7 (không thêm sắc độ bão hoà), B4 (không chuyển động), M6/N1 (ẩn ở vùng đọc/làm bài, trang phụ huynh).
 */
export default function RuyBangLe() {
  const kq = useDipLe();
  const pathname = usePathname() ?? "";
  const id = useId().replace(/:/g, "");
  if (!kq || KHONG_HIEN.some((p) => pathname.startsWith(p))) return null;
  const bieuTuong: BieuTuongLe = kq.dip.bieuTuong;
  const kieu =
    bieuTuong === "tuyet"
      ? "soc"
      : bieuTuong === "mai" || bieuTuong === "hoa"
        ? "hoa"
        : bieuTuong === "trang"
          ? "long-den"
          : "tron";

  if (kieu === "soc") return <RuyBangNoel id={id} />;

  return (
    <div aria-hidden data-ruy-bang className="pointer-events-none absolute inset-x-0 top-0 h-3 text-accent">
      <svg width="100%" height="12" className="block overflow-visible">
        <defs>
          {/* Điểm hoa năm cánh (Tết, 20/11) */}
          <pattern id={`hoa-${id}`} width="22" height="5" patternUnits="userSpaceOnUse">
            <rect width="22" height="5" fill="currentColor" opacity="0.2" />
            <g transform="translate(11 2.5)" fill="currentColor" opacity="0.85">
              {[0, 72, 144, 216, 288].map((g) => (
                <circle key={g} cx="0" cy="-1.2" r="0.95" transform={`rotate(${g})`} />
              ))}
            </g>
          </pattern>
        </defs>

        {kieu === "long-den" ? (
          <g>
            {/* Dây treo + đèn lồng nhỏ (Trung thu) */}
            <line x1="0" y1="1.5" x2="100%" y2="1.5" stroke="currentColor" strokeWidth="1" opacity="0.5" />
            {[8, 24, 40, 60, 76, 92].map((x) => (
              <svg key={x} x={`${x}%`} y="0" overflow="visible">
                <line x1="0" y1="1.5" x2="0" y2="12" stroke="currentColor" strokeWidth="1" opacity="0.6" />
                <rect x="-2" y="3" width="4" height="1.2" fill="currentColor" />
                <rect x="-4.5" y="4" width="9" height="6" rx="3" fill="currentColor" opacity="0.75" />
                <rect x="-2" y="9.6" width="4" height="1.2" fill="currentColor" />
              </svg>
            ))}
          </g>
        ) : (
          <>
            <rect
              x="0"
              y="0"
              width="100%"
              height="5"
              fill={kieu === "hoa" ? `url(#hoa-${id})` : "currentColor"}
              opacity={kieu === "tron" ? 0.55 : 1}
            />
            {/* Nơ ở giữa: trên điện thoại giữa logo và nút; máy tính nằm trong phần đệm trên của menu */}
            <svg x="50%" y="0" overflow="visible">
              <g transform="translate(0 4)" fill="currentColor">
                <path d="M0 0 L-10 -4 Q-12 0 -10 5 Z" opacity="0.9" />
                <path d="M0 0 L10 -4 Q12 0 10 5 Z" opacity="0.9" />
                <path d="M-1 1 L-4 8 L-2 7.4 L-1 8.4 Z M1 1 L4 8 L2 7.4 L1 8.4 Z" opacity="0.75" />
                <circle r="2" />
              </g>
            </svg>
          </>
        )}
      </svg>
    </div>
  );
}

/**
 * Noel: ruy băng satin đỏ in hoạ tiết vàng (bông tuyết, cây thông, chữ "Merry Christmas", chuông, sao, kẹo gậy) theo
 * ảnh mẫu thầy gửi 9/12/2026. Cố ý lệch M3/M7 (thêm đỏ + vàng bão hoà) — thầy chốt; chỉ ở mép trên thanh menu, tĩnh (B4).
 * viewBox cao 16 + `slice`: điện thoại thu còn 12px, máy tính 16px, hoạ tiết lặp theo chiều ngang.
 */
function RuyBangNoel({ id }: { id: string }) {
  const vang = `url(#vang-${id})`;
  return (
    <div
      aria-hidden
      data-ruy-bang
      data-ruy-bang-noel
      className="pointer-events-none absolute inset-x-0 top-0 h-[18px] sm:h-5"
    >
      {/* Dải to hơn phần đệm trên cũ của thanh menu → nới đệm trên (+8px điện thoại, +6px máy tính) để không đè logo. */}
      <style>{`html:has([data-ruy-bang-noel]) [data-site-navbar]>nav{padding-top:20px}@media (min-width:640px){html:has([data-ruy-bang-noel]) [data-site-navbar]>nav{padding-top:22px}}`}</style>
      <svg width="100%" height="100%" viewBox="0 0 2400 16" preserveAspectRatio="xMinYMid slice" className="block">
        <defs>
          <linearGradient id={`satin-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7f1d1d" />
            <stop offset="0.3" stopColor="#b91c1c" />
            <stop offset="0.5" stopColor="#dc2626" />
            <stop offset="0.72" stopColor="#b91c1c" />
            <stop offset="1" stopColor="#7f1d1d" />
          </linearGradient>
          <linearGradient id={`vang-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fde68a" />
            <stop offset="1" stopColor="#d4a017" />
          </linearGradient>
          <pattern id={`noel-${id}`} width="200" height="16" patternUnits="userSpaceOnUse">
            {/* Bông tuyết 6 cánh */}
            <g transform="translate(12 8)" stroke={vang} strokeWidth="0.9" strokeLinecap="round">
              {[0, 60, 120].map((g) => (
                <g key={g} transform={`rotate(${g})`}>
                  <line x1="0" y1="-5.5" x2="0" y2="5.5" />
                  <path d="M-1.6 -4.2 L0 -2.8 L1.6 -4.2 M-1.6 4.2 L0 2.8 L1.6 4.2" fill="none" />
                </g>
              ))}
            </g>
            {/* Cây thông */}
            <path
              d="M34 2 L38 7 L36 7 L39.5 11 L36.5 11 L36.5 14 L31.5 14 L31.5 11 L28.5 11 L32 7 L30 7 Z"
              fill={vang}
            />
            <text
              x="48"
              y="11.6"
              fill={vang}
              fontSize="9"
              fontStyle="italic"
              fontFamily="Georgia, 'Times New Roman', serif"
              letterSpacing="0.3"
            >
              Merry Christmas
            </text>
            {/* Chuông */}
            <path d="M140 3 Q144 3 144.5 8 L146 11 L134 11 L135.5 8 Q136 3 140 3 Z" fill={vang} />
            <circle cx="140" cy="12.4" r="1.3" fill={vang} />
            {/* Sao */}
            <path
              d="M162 3 L163.4 6.6 L167 6.8 L164.2 9 L165.2 12.6 L162 10.6 L158.8 12.6 L159.8 9 L157 6.8 L160.6 6.6 Z"
              fill={vang}
            />
            {/* Kẹo gậy */}
            <path
              d="M178 13.5 L178 6 Q178 3 181 3 Q184 3 184 6"
              fill="none"
              stroke={vang}
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Chấm sao nhỏ */}
            <circle cx="24" cy="4" r="0.7" fill={vang} />
            <circle cx="152" cy="12" r="0.7" fill={vang} />
            <circle cx="192" cy="5" r="0.7" fill={vang} />
          </pattern>
        </defs>
        <rect width="2400" height="16" fill={`url(#satin-${id})`} />
        <rect width="2400" height="16" fill={`url(#noel-${id})`} />
        {/* Ánh satin + viền */}
        <rect y="3" width="2400" height="1.2" fill="#fff" opacity="0.18" />
        <rect y="15" width="2400" height="1" fill="#450a0a" opacity="0.6" />
      </svg>
      {/* Hai đuôi ruy băng buông xuống ở hai đầu, cắt hình chữ V như ruy băng thật; nằm trong lề 16px của thanh menu. */}
      <DuoiRuyBang id={id} ben="trai" />
      <DuoiRuyBang id={id} ben="phai" />
    </div>
  );
}

function DuoiRuyBang({ id, ben }: { id: string; ben: "trai" | "phai" }) {
  return (
    <svg
      width="14"
      height="34"
      viewBox="0 0 14 34"
      className={`absolute top-[14px] sm:top-4 ${ben === "trai" ? "left-0.5" : "right-0.5 -scale-x-100"}`}
    >
      <defs>
        <linearGradient id={`duoi-${ben}-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7f1d1d" />
          <stop offset="0.45" stopColor="#dc2626" />
          <stop offset="1" stopColor="#991b1b" />
        </linearGradient>
      </defs>
      <path d="M0 0 H14 V34 L7 27 L0 34 Z" fill={`url(#duoi-${ben}-${id})`} />
      {/* Nếp gấp chỗ đuôi nối dải */}
      <path d="M0 0 H14 L12 5 H2 Z" fill="#450a0a" opacity="0.45" />
      <rect x="2" y="4" width="1" height="25" fill="#fff" opacity="0.18" />
      {/* Bông tuyết vàng nhỏ trên đuôi */}
      <g transform="translate(7 15)" stroke={`url(#vang-${id})`} strokeWidth="0.9" strokeLinecap="round">
        {[0, 60, 120].map((g) => (
          <line key={g} x1="0" y1="-3.6" x2="0" y2="3.6" transform={`rotate(${g})`} />
        ))}
      </g>
    </svg>
  );
}
