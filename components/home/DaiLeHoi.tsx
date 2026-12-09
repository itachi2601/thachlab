"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { ICON_LE, useDaAn, useDipLe } from "@/components/home/mua-le-client";
import TuyetRoi from "@/components/home/TuyetRoi";

/**
 * Dải lễ hội ngay dưới thanh menu trang chủ (lib/mua-le.ts): một icon tĩnh + nhãn + câu hỏi Vật lí, giải thích gập
 * sau 1 chạm; dịp Noel kèm tuyết trắng tự rơi một lượt 4 giây khi tải trang (TuyetRoi). Ruy băng nằm ở thanh menu.
 * Khi hiện, đặt `html[data-le-hoi]` để khối bên dưới (bảng quản trị, hero #thpt) bỏ phần đệm chừa cho thanh menu.
 * Quy tắc: M6 (chỉ trang chủ), M3 (màu nhấn ấm có sẵn), B4 (không chuyển động), D2 (nút ≥ 44px), N5 (giải thích gập),
 * C (dòng ≤ 70 ký tự nhờ max-w-prose). Ngoài dịp lễ hoặc học sinh đã ẩn: không chiếm chỗ (N3).
 */
export default function DaiLeHoi() {
  const kq = useDipLe();
  const [daAn, an] = useDaAn(kq?.dip.id);
  if (!kq || daAn) return null;
  const { dip, conLai } = kq;
  const Icon = ICON_LE[dip.bieuTuong];

  return (
    <div data-dai-le-hoi className="relative z-10 bg-bg px-6 pt-20 sm:pt-24 lg:px-12">
      <style>{`html:has([data-dai-le-hoi]) #thpt{padding-top:1rem}html:has([data-dai-le-hoi]) section[aria-label="Việc của quản trị"]{padding-top:1rem}`}</style>
      <div className="mx-auto max-w-6xl">
        <section
          aria-label={dip.nhan}
          className="relative mb-0 rounded-xl border border-line bg-panel px-4 py-3 pr-12 sm:px-5"
        >
          <div className="flex items-start gap-3">
            <Icon aria-hidden size={22} strokeWidth={1.75} className="mt-0.5 shrink-0 text-accent" />
            <div className="min-w-0 max-w-prose">
              <p className="font-display text-base font-semibold text-ink">
                {dip.nhan}
                {conLai > 0 && <span className="ml-2 text-sm font-normal text-muted">· còn {conLai} ngày</span>}
              </p>
              {dip.hoi && <p className="mt-1 text-[15px] leading-relaxed text-ink">{dip.hoi}</p>}
              {dip.dap && (
                <details className="group mt-1">
                  <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1 text-sm font-medium text-primary [&::-webkit-details-marker]:hidden">
                    <span className="group-open:hidden">Xem giải thích</span>
                    <span className="hidden group-open:inline">Thu gọn</span>
                  </summary>
                  <p className="pb-1 text-[15px] leading-relaxed text-muted">{dip.dap}</p>
                </details>
              )}
              {dip.link && (
                <Link
                  prefetch={false}
                  href={dip.link.href}
                  className="mt-1 inline-flex min-h-11 items-center text-sm font-medium text-primary hover:underline"
                >
                  {dip.link.nhan} →
                </Link>
              )}
              {dip.bieuTuong === "tuyet" && <TuyetRoi />}
            </div>
          </div>
          <button
            type="button"
            onClick={an}
            aria-label="Ẩn dải này"
            className="absolute right-1 top-1 flex h-11 w-11 items-center justify-center rounded-lg text-muted hover:bg-surface-2 hover:text-ink"
          >
            <X size={18} aria-hidden />
          </button>
        </section>
      </div>
    </div>
  );
}
