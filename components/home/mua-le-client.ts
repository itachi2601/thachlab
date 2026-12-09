"use client";

import { useSyncExternalStore } from "react";
import { BookOpen, CalendarDays, Flower, Flower2, Moon, Pi, Snowflake, type LucideIcon } from "lucide-react";
import { DIP_LE, dipLeHomNay, type BieuTuongLe, type DipLeDangHien } from "@/lib/mua-le";

export const ICON_LE: Record<BieuTuongLe, LucideIcon> = {
  tuyet: Snowflake,
  lich: CalendarDays,
  mai: Flower2,
  pi: Pi,
  trang: Moon,
  sach: BookOpen,
  hoa: Flower,
};

const noop = () => () => {};

function epTuUrl(): string | null {
  try {
    return new URLSearchParams(window.location.search).get("le");
  } catch {
    return null;
  }
}

/**
 * Dịp lễ hôm nay, tính ở trình duyệt (site xuất tĩnh nên không tính lúc build được).
 * Server/lần render đầu trả null → không lệch hydrate; dải hiện sau khi trang chạy JS.
 */
export function useDipLe(): DipLeDangHien | null {
  // Snapshot phải là giá trị nguyên thuỷ để useSyncExternalStore không render lặp: "id|conLai".
  const khoa = useSyncExternalStore(
    noop,
    () => {
      const kq = dipLeHomNay(new Date(), epTuUrl());
      return kq ? `${kq.dip.id}|${kq.conLai}` : "";
    },
    () => "",
  );
  if (!khoa) return null;
  const [id, conLai] = khoa.split("|");
  const dip = DIP_LE.find((d) => d.id === id);
  return dip ? { dip, conLai: Number(conLai) } : null;
}

// --- Ẩn dải theo từng dịp (localStorage, chỉ là tiện ích riêng mỗi máy) ---
const KHOA_AN = "thachlab:an_dai_le";
const ngheAn = new Set<() => void>();

function docAn(): string {
  try {
    return localStorage.getItem(KHOA_AN) ?? "";
  } catch {
    return "";
  }
}

export function useDaAn(id: string | undefined): [boolean, () => void] {
  const raw = useSyncExternalStore(
    (cb) => {
      ngheAn.add(cb);
      return () => ngheAn.delete(cb);
    },
    docAn,
    () => "",
  );
  const an = () => {
    if (!id) return;
    try {
      localStorage.setItem(KHOA_AN, id);
    } catch {
      // Chế độ ẩn danh/chặn bộ nhớ: bỏ qua, dải sẽ hiện lại lần sau.
    }
    ngheAn.forEach((cb) => cb());
  };
  return [Boolean(id) && raw === id, an];
}
