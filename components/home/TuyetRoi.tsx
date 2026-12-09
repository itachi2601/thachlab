"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Snowflake } from "lucide-react";

/**
 * Tuyết rơi BẤM MỚI CHẠY ở dải Noel (trang chủ): một lượt rơi ~7 giây rồi tự gỡ, không lặp.
 * Quy tắc: B4/V10 (chuyển động chỉ khi học sinh bấm, ≤ 2 lượt), G2 (không tự bật), M6 (chỉ trang chủ),
 * H1 (bông tuyết 6 cánh gắn với câu hỏi "Vì sao bông tuyết có 6 cánh?"), D2 (nút ≥ 44px).
 * Máy bật "giảm chuyển động": không hiện nút.
 */
const SO_BONG = 28;
const THOI_GIAN_MS = 7000;

function ngheGiamChuyenDong(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

// Vị trí/tốc độ cố định theo chỉ số (không Math.random lúc render).
const BONG = Array.from({ length: SO_BONG }, (_, i) => ({
  trai: (i * 37) % 100,
  co: 12 + ((i * 7) % 14),
  tre: ((i * 13) % 20) / 10,
  lau: 3.2 + ((i * 11) % 18) / 10,
  lech: ((i % 5) - 2) * 18,
  mo: 0.45 + ((i * 3) % 5) / 10,
}));

export default function TuyetRoi() {
  const giam = useSyncExternalStore(
    ngheGiamChuyenDong,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true,
  );
  const [luot, setLuot] = useState(0);
  const dangRoi = luot > 0;

  useEffect(() => {
    if (!luot) return;
    const t = window.setTimeout(() => setLuot(0), THOI_GIAN_MS);
    return () => window.clearTimeout(t);
  }, [luot]);

  if (giam) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setLuot((n) => n + 1)}
        disabled={dangRoi}
        className="mt-1 mr-4 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-primary hover:underline disabled:opacity-60"
      >
        <Snowflake size={15} aria-hidden /> {dangRoi ? "Tuyết đang rơi…" : "Bấm để xem tuyết rơi"}
      </button>
      {dangRoi && (
        <div key={luot} aria-hidden className="tl-tuyet pointer-events-none fixed inset-0 z-40 overflow-hidden">
          {BONG.map((b, i) => (
            <span
              key={i}
              className="tl-tuyet__bong absolute -top-8 text-primary"
              style={
                {
                  left: `${b.trai}%`,
                  opacity: b.mo,
                  animationDelay: `${b.tre}s`,
                  animationDuration: `${b.lau}s`,
                  "--lech": `${b.lech}px`,
                } as React.CSSProperties
              }
            >
              <Snowflake size={b.co} strokeWidth={1.75} />
            </span>
          ))}
          <style>{`
            .tl-tuyet__bong { animation-name: tl-tuyet-roi; animation-timing-function: linear; animation-iteration-count: 1; animation-fill-mode: both; }
            @keyframes tl-tuyet-roi {
              from { transform: translate3d(0, 0, 0) rotate(0deg); }
              to { transform: translate3d(var(--lech), 105vh, 0) rotate(120deg); }
            }
          `}</style>
        </div>
      )}
    </>
  );
}
