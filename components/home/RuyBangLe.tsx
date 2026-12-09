"use client";

import { useId } from "react";
import type { BieuTuongLe } from "@/lib/mua-le";

/**
 * Dải ruy băng tĩnh viền trên dải lễ hội (trang chủ). Họa tiết đổi theo dịp, một màu nhấn ấm có sẵn (`text-accent`).
 * Quy tắc: M6 (chỉ trang chủ), M3/M7 (không thêm sắc độ bão hoà), B4 (không chuyển động), H1 (trang trí nhỏ, không
 * chiếm chỗ đọc: cao ≤ 20px, aria-hidden).
 */
export default function RuyBangLe({ bieuTuong }: { bieuTuong: BieuTuongLe }) {
  const id = useId().replace(/:/g, "");
  const kieu = bieuTuong === "tuyet" ? "soc" : bieuTuong === "mai" || bieuTuong === "hoa" ? "hoa" : bieuTuong === "trang" ? "long-den" : "tron";

  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-5 overflow-hidden rounded-t-xl text-accent">
      <svg width="100%" height="20" className="block">
        <defs>
          {/* Ruy băng sọc chéo (Noel) */}
          <pattern id={`soc-${id}`} width="12" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <rect width="12" height="8" fill="currentColor" opacity="0.22" />
            <rect width="5" height="8" fill="currentColor" opacity="0.7" />
          </pattern>
          {/* Ruy băng điểm hoa năm cánh (Tết, 20/11) */}
          <pattern id={`hoa-${id}`} width="28" height="8" patternUnits="userSpaceOnUse">
            <rect width="28" height="8" fill="currentColor" opacity="0.18" />
            <g transform="translate(14 4)" fill="currentColor" opacity="0.8">
              {[0, 72, 144, 216, 288].map((g) => (
                <circle key={g} cx="0" cy="-1.9" r="1.4" transform={`rotate(${g})`} />
              ))}
            </g>
          </pattern>
        </defs>

        {kieu === "long-den" ? (
          <g>
            {/* Dây treo + đèn lồng nhỏ (Trung thu) */}
            <line x1="0" y1="3" x2="100%" y2="3" stroke="currentColor" strokeWidth="1" opacity="0.5" />
            {[12, 30, 50, 70, 88].map((x) => (
              <g key={x}>
                <line x1={`${x}%`} y1="3" x2={`${x}%`} y2="19" stroke="currentColor" strokeWidth="1" opacity="0.6" />
                <rect x={`${x}%`} y="5.5" width="5" height="1.6" transform="translate(-2.5 0)" fill="currentColor" />
                <rect x={`${x}%`} y="7" width="11" height="8" rx="4" transform="translate(-5.5 0)" fill="currentColor" opacity="0.75" />
                <rect x={`${x}%`} y="14.6" width="5" height="1.6" transform="translate(-2.5 0)" fill="currentColor" />
              </g>
            ))}
          </g>
        ) : (
          <>
            <rect
              x="0"
              y="0"
              width="100%"
              height="8"
              fill={kieu === "soc" ? `url(#soc-${id})` : kieu === "hoa" ? `url(#hoa-${id})` : "currentColor"}
              opacity={kieu === "tron" ? 0.55 : 1}
            />
            {/* Nơ ở phía trái, lệch khỏi nút đóng góc phải */}
            <g transform="translate(64 6)" fill="currentColor">
              <path d="M0 0 L-13 -5 Q-16 0 -13 7 Z" opacity="0.85" />
              <path d="M0 0 L13 -5 Q16 0 13 7 Z" opacity="0.85" />
              <path d="M-1 1 L-6 13 L-3 12 L-1 14 Z M1 1 L6 13 L3 12 L1 14 Z" opacity="0.7" />
              <circle r="2.6" />
            </g>
          </>
        )}
      </svg>
    </div>
  );
}
