"use client";

import { usePathname } from "next/navigation";
import { ICON_LE, useDipLe } from "@/components/home/mua-le-client";

// Vùng đọc/làm bài và trang phụ huynh giữ yên (N1, M6, P-rules): không icon lễ hội.
const KHONG_HIEN = ["/kiem-tra", "/lop-hoc/bai", "/phu-huynh", "/luyen-tap"];

/** Icon lễ hội nhỏ, tĩnh, cạnh logo (lib/mua-le.ts). Chỉ trang trí; nhãn đọc màn hình nằm ở `title`. */
export default function LeHoiLogoIcon() {
  const kq = useDipLe();
  const pathname = usePathname() ?? "";
  if (!kq || KHONG_HIEN.some((p) => pathname.startsWith(p))) return null;
  const { dip } = kq;
  const Icon = ICON_LE[dip.bieuTuong];
  return (
    <span title={dip.nhan} className="inline-flex text-accent">
      <Icon aria-hidden size={16} strokeWidth={2} />
      <span className="sr-only">{dip.nhan}</span>
    </span>
  );
}
