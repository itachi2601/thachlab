"use client";
import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Salad } from "lucide-react";
import { nutritionNotes, type Checkup } from "@/lib/suc-khoe/kham";
import { Card, fmtDay } from "@/components/tap-luyen/ui";

/** Thẻ "Lưu ý ăn uống từ lần khám" — dùng ở Khám sức khoẻ và Dinh dưỡng. */
export default function LuuYDinhDuong({ checkup, proteinG, link }: { checkup: Checkup; proteinG?: number | null; link?: boolean }) {
  const notes = nutritionNotes(checkup, proteinG);
  const [open, setOpen] = useState<string | null>(notes[0]?.key ?? null);
  return (
    <Card>
      <div className="mb-2 flex items-center gap-2">
        <Salad size={20} className="shrink-0 text-primary" />
        <h2 className="font-bold text-ink">Lưu ý ăn uống từ lần khám {fmtDay(checkup.checked_on).slice(3)}/{checkup.checked_on.slice(0, 4)}</h2>
      </div>
      <ul className="space-y-2">
        {notes.map((n) => {
          const isOpen = open === n.key;
          return (
            <li key={n.key} className={`rounded-xl border ${n.tone === "warn" ? "border-warn/40 bg-warn/5" : "border-ok/40 bg-ok/5"}`}>
              <button type="button" onClick={() => setOpen(isOpen ? null : n.key)} aria-expanded={isOpen} className="flex min-h-11 w-full items-center gap-2 px-3 py-2 text-left">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${n.tone === "warn" ? "bg-warn" : "bg-ok"}`} />
                <span className="flex-1 font-semibold text-ink">{n.title}</span>
                <ChevronDown size={18} className={`shrink-0 text-muted transition-transform ${isOpen ? "rotate-180" : ""}`} />
              </button>
              {isOpen && (
                <div className="px-3 pb-3">
                  <p className="text-sm text-muted">{n.why}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink">
                    {n.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-xs text-muted">Gợi ý thói quen ăn uống theo hướng dẫn phổ thông, không thay lời khuyên của bác sĩ.</p>
      {link && (
        <Link href="/suc-khoe/kham" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-primary">
          Xem kết quả khám →
        </Link>
      )}
    </Card>
  );
}
