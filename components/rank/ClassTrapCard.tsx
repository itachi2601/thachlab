"use client";

/**
 * Bẫy của lớp (14/12/2026) — ở /luyen-tap đứng cạnh "Gợi ý luyện tập" (mùa thi thì lên đầu); mùa thi trang chủ gợi "Xoá bẫy của lớp".
 * Bẫy do giáo viên chọn từ bài chữa (câu nhiều học sinh trong lớp sa bẫy), gom thành bộ theo chương.
 * Quy tắc: N3 (không có bẫy → ẩn hẳn), N2 (≤ 4 bộ hiện cùng lúc, còn lại sau "Xem thêm"),
 * L3 (không RP, không xếp hạng cá nhân — chỉ mục tiêu chung "lớp đã xoá a/b"), M4 (tiến độ có chữ, không chỉ màu),
 * D (nút ≥ 44px). Màn luyện tải lười (next/dynamic) để trang Luyện tập không nặng thêm.
 */
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { ChevronRight, Users } from "lucide-react";
import Button from "@/components/ui/Button";
import { LazyErrorBoundary } from "@/components/ui/LazyErrorBoundary";
import { fetchClassTrapOverview, type ClassTrapOverview, type ClassTrapSet } from "@/services/class-traps";

const ClassTrapModal = dynamic(() => import("@/components/rank/ClassTrapModal"), { ssr: false });

const SHOW_SETS = 4;

export default function ClassTrapCard() {
  const [ov, setOv] = useState<ClassTrapOverview | null>(null);
  const [open, setOpen] = useState<ClassTrapSet | null>(null);
  const [showAll, setShowAll] = useState(false);

  function reload() {
    fetchClassTrapOverview().then(setOv);
  }
  useEffect(() => {
    reload();
  }, []);

  // Link "/luyen-tap#bay-cua-lop" từ thẻ Việc hôm nay: thẻ chỉ hiện sau khi tải xong nên trình duyệt không tự cuộn tới được.
  const ready = Boolean(ov && ov.class_total > 0 && ov.sets.length > 0);
  useEffect(() => {
    if (ready && window.location.hash === "#bay-cua-lop") {
      document.getElementById("bay-cua-lop")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [ready]);

  if (!ov || ov.class_total === 0 || ov.sets.length === 0) return null;

  const multiClass = new Set(ov.sets.map((s) => s.class_id)).size > 1;
  const sets = showAll ? ov.sets : ov.sets.slice(0, SHOW_SETS);
  const pct = Math.round((ov.class_cleared / ov.class_total) * 100);

  return (
    <>
      <div id="bay-cua-lop" className="scroll-mt-24 rounded-3xl border border-line bg-panel p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-600">
            <Users className="h-5 w-5" />
          </span>
          <div>
            <h3 className="text-sm font-semibold text-ink">Bẫy của lớp</h3>
            <p className="text-[13px] text-muted">
              Câu nhiều học sinh trong lớp từng sai. Luyện bằng câu tương tự để cả lớp cùng xoá bẫy.
            </p>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-baseline justify-between text-[13px]">
            <span className="font-medium text-ink">
              Lớp đã xoá {ov.class_cleared}/{ov.class_total} bẫy
            </span>
            <span className="text-muted">{pct}%</span>
          </div>
          <div
            className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-line"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={ov.class_total}
            aria-valuenow={ov.class_cleared}
            aria-label="Số bẫy cả lớp đã xoá"
          >
            <div className="h-full rounded-full bg-sky-500" style={{ width: `${pct}%` }} />
          </div>
          <p className="mt-1.5 text-[12px] text-muted">
            Một bẫy được xoá khi phần lớn học sinh đã thử làm đúng câu tương tự ở hai ngày khác nhau.
          </p>
        </div>

        <ul className="mt-4 divide-y divide-line/60 border-t border-line/60">
          {sets.map((s) => {
            const done = s.my_cleared >= s.total;
            return (
              <li key={`${s.class_id}-${s.chapter_id ?? 0}`} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-ink">
                    {s.chapter_title}
                    {multiClass && <span className="font-normal text-muted"> · {s.class_name}</span>}
                  </p>
                  <p className="text-[12px] text-muted">
                    {s.total} bẫy · lớp đã xoá {s.class_cleared} · tôi đã vượt {s.my_cleared}
                  </p>
                </div>
                <Button
                  type="button"
                  variant={done ? "outline" : "primary"}
                  onClick={() => setOpen(s)}
                  className="min-h-11 shrink-0 px-4 text-xs font-semibold"
                >
                  {done ? "Ôn lại" : "Luyện"}
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </li>
            );
          })}
        </ul>
        {ov.sets.length > SHOW_SETS && (
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            className="min-h-11 w-full text-[13px] font-medium text-primary"
          >
            {showAll ? "Thu gọn" : `Xem thêm ${ov.sets.length - SHOW_SETS} bộ`}
          </button>
        )}
      </div>

      {open && (
        <LazyErrorBoundary>
          <ClassTrapModal
            set={open}
            onClose={() => {
              setOpen(null);
              reload();
            }}
          />
        </LazyErrorBoundary>
      )}
    </>
  );
}
