"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Snowflake } from "lucide-react";

/**
 * Tuyết trắng ở dải Noel (trang chủ): TỰ RƠI một lượt ~4 giây khi tải trang rồi tự gỡ, không lặp; nút "Xem lại tuyết
 * rơi" cho một lượt nữa.
 * Quy tắc: V10 (ảnh động tự chạy ≤ 2 lượt rồi dừng — ở đây 1 lượt), B4 (trang chủ, không phải vùng đọc/làm bài),
 * H1 (bông tuyết 6 cánh gắn với câu hỏi "Vì sao bông tuyết có 6 cánh?"), D2 (nút ≥ 44px).
 * Thầy chốt 9/12/2026: tự rơi khi tải trang, màu trắng, ~4 giây. Máy bật "giảm chuyển động": không rơi, không nút.
 * Bông trắng có viền bóng mờ để thấy được trên nền sáng (M7).
 */
const SO_BONG = 32;
/** Lưới an toàn: gỡ lớp tuyết nếu sự kiện animationend không tới (tab ẩn…). Bình thường gỡ khi bông cuối rơi xong. */
const THOI_GIAN_TOI_DA_MS = 6000;

function ngheGiamChuyenDong(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

// Vị trí/tốc độ cố định theo chỉ số (không Math.random lúc render). Trễ ≤ 1 s + rơi ≤ 3 s = xong trong 4 s.
const BONG = Array.from({ length: SO_BONG }, (_, i) => ({
  trai: (i * 37) % 100,
  co: 16 + ((i * 7) % 16),
  tre: ((i * 13) % 11) / 10,
  lau: 2.2 + ((i * 11) % 9) / 10,
  lech: ((i % 5) - 2) * 18,
  mo: 0.75 + ((i * 3) % 4) / 16,
}));

export default function TuyetRoi() {
  const giam = useSyncExternalStore(
    ngheGiamChuyenDong,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true,
  );
  const [luot, setLuot] = useState(0);
  const dangRoi = luot > 0;
  const daXong = useRef(0);

  // Lượt tự rơi: chờ trang tải xong (sự kiện load) rồi mới bắt đầu — lúc trang còn tải, luồng chính bận nên hoạt hình
  // đứng ở đỉnh màn và hết 4 giây trước khi kịp thấy (đo 9/12/2026).
  useEffect(() => {
    if (giam) return;
    let khung = 0;
    const batDau = () => {
      khung = window.requestAnimationFrame(() => setLuot((n) => (n === 0 ? 1 : n)));
    };
    if (document.readyState === "complete") batDau();
    else window.addEventListener("load", batDau, { once: true });
    return () => {
      window.removeEventListener("load", batDau);
      window.cancelAnimationFrame(khung);
    };
  }, [giam]);

  useEffect(() => {
    if (!luot || giam) return;
    daXong.current = 0;
    const t = window.setTimeout(() => setLuot(0), THOI_GIAN_TOI_DA_MS);
    return () => window.clearTimeout(t);
  }, [luot, giam]);

  if (giam) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setLuot((n) => n + 1)}
        disabled={dangRoi}
        className="mt-1 mr-4 inline-flex min-h-11 items-center gap-1 text-sm font-medium text-primary hover:underline disabled:opacity-60"
      >
        <Snowflake size={15} aria-hidden /> {dangRoi ? "Tuyết đang rơi…" : "Xem lại tuyết rơi"}
      </button>
      {dangRoi && (
        <div key={luot} aria-hidden className="tl-tuyet pointer-events-none fixed inset-0 z-[60] overflow-hidden">
          {BONG.map((b, i) => (
            <span
              key={i}
              className="tl-tuyet__bong absolute -top-8"
              onAnimationEnd={() => {
                daXong.current += 1;
                if (daXong.current >= SO_BONG) setLuot(0);
              }}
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
              <Snowflake size={b.co} strokeWidth={2.75} />
            </span>
          ))}
          <style>{`
            .tl-tuyet__bong { color: #fff; filter: drop-shadow(0 0 0.8px rgba(71,85,105,.85)) drop-shadow(0 1px 3px rgba(30,64,175,.3)); animation-name: tl-tuyet-roi; animation-timing-function: linear; animation-iteration-count: 1; animation-fill-mode: both; }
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
