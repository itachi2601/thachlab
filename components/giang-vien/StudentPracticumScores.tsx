"use client";

// SV xem điểm thực hành theo rubric GV đã "Gửi SV" (practicum_scores.published). Không có bài nào → không hiện gì.
import { useEffect, useState } from "react";
import { ClipboardCheck } from "lucide-react";
import { fetchMyPracticumScores, RUBRIC_LEVEL_LABEL, type PracticumRubric, type PracticumScore } from "@/services/practicum";

function fmt(n: number) { return n.toLocaleString("vi-VN", { maximumFractionDigits: 2 }); }

export default function StudentPracticumScores({ courseId, studentId }: { courseId: number; studentId: string }) {
  const [rows, setRows] = useState<{ rubric: PracticumRubric; score: PracticumScore }[]>([]);
  useEffect(() => {
    let cancelled = false;
    fetchMyPracticumScores(courseId, studentId).then((data) => { if (!cancelled) setRows(data); }).catch(() => undefined);
    return () => { cancelled = true; };
  }, [courseId, studentId]);
  if (!rows.length) return null;
  return <section className="mt-5 rounded-2xl border border-line bg-panel p-4 sm:p-5">
    <h3 className="flex items-center gap-2 font-bold text-ink"><ClipboardCheck size={18} className="text-primary" />Điểm thực hành</h3>
    <ul className="mt-3 space-y-3">
      {rows.map(({ rubric, score }) => <li key={rubric.id}>
        <details className="rounded-xl border border-line">
          <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-3 px-3 py-2">
            <span className="min-w-0 font-semibold text-ink">{rubric.title}</span>
            <span className="shrink-0 text-right"><strong className="text-lg text-ink tabular-nums">{fmt(score.total ?? 0)}</strong><span className="text-sm text-muted">/10</span><span className="block text-xs font-semibold text-muted">{score.grade}</span></span>
          </summary>
          <div className="space-y-1.5 border-t border-line px-3 py-2 text-sm">
            {rubric.criteria.map((c) => <p key={c.id} className="flex justify-between gap-3"><span className="text-ink">{c.label}</span><span className="shrink-0 font-semibold text-muted">{score.levels[c.id] ? RUBRIC_LEVEL_LABEL[score.levels[c.id]] : "—"}</span></p>)}
            {score.violations.length > 0 && <p className="font-semibold text-danger">Lỗi loại trực tiếp: {score.violations.map((i) => rubric.zero_tolerance[i]).filter(Boolean).join("; ")}</p>}
            {score.comment && <p className="rounded-lg bg-surface-2 p-2 text-ink">Nhận xét: {score.comment}</p>}
          </div>
        </details>
      </li>)}
    </ul>
  </section>;
}
