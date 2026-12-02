"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AlertTriangle, BookOpen, ChevronLeft, ChevronRight, UserRound, Wrench } from "lucide-react";
import {
  dayLabel,
  fetchHandover,
  groupByClass,
  meaningful,
  weekRange,
  type HandoverClassGroup,
  type HandoverRow,
} from "@/lib/tro-giang/ban-giao";

/**
 * Báo cáo bàn giao buổi lên lớp theo tuần, gom theo khối lớp.
 * - mode "admin": giáo viên xem mọi lớp, khung "Tiền đề buổi kế tiếp" ở đầu mỗi khối.
 * - mode "ta": trợ giảng xem các khối mình đứng lớp (RPC tự lọc), nổi bật phiếu `highlightId` (từ thông báo).
 */
export default function BanGiaoFeed({ mode, highlightId }: { mode: "admin" | "ta"; highlightId?: string | null }) {
  const [offset, setOffset] = useState(0);
  const range = useMemo(() => weekRange(offset), [offset]);
  const fellBack = useRef(false);
  const [data, setData] = useState<{ key: string; rows?: HandoverRow[]; error?: string } | null>(null);

  useEffect(() => {
    let cancelled = false;
    const key = range.from;
    fetchHandover(range.from, range.to)
      .then((r) => {
        if (cancelled) return;
        // Mở từ thông báo mà phiếu thuộc tuần trước (nộp muộn) → lùi một tuần.
        if (highlightId && offset === 0 && !fellBack.current && !r.some((x) => x.id === highlightId)) {
          fellBack.current = true;
          setOffset(-1);
          return;
        }
        setData({ key, rows: r });
      })
      .catch((e) => !cancelled && setData({ key, error: e?.message ?? "Không tải được báo cáo." }));
    return () => {
      cancelled = true;
    };
  }, [range.from, range.to, highlightId, offset]);

  const current = data?.key === range.from ? data : null;
  const rows = current?.rows ?? null;
  const error = current?.error ?? null;

  useEffect(() => {
    if (!highlightId || !rows?.some((r) => r.id === highlightId)) return;
    const id = requestAnimationFrame(() =>
      document.getElementById(`buoi-${highlightId}`)?.scrollIntoView({ behavior: "smooth", block: "center" }),
    );
    return () => cancelAnimationFrame(id);
  }, [highlightId, rows]);

  const groups = useMemo(() => (rows ? groupByClass(rows) : []), [rows]);

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-white/5 p-2">
        <button
          type="button"
          onClick={() => setOffset((o) => o - 1)}
          className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-300 hover:bg-white/10"
          aria-label="Tuần trước"
        >
          <ChevronLeft size={20} />
        </button>
        <div className="text-center">
          <p className="text-sm font-bold text-white">
            {offset === 0 ? "Tuần này" : offset === -1 ? "Tuần trước" : offset === 1 ? "Tuần sau" : "Tuần"}
          </p>
          <p className="text-xs text-slate-400">
            {dayLabel(range.from)} – {dayLabel(range.to)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOffset((o) => o + 1)}
          disabled={offset >= 0}
          className="flex h-11 w-11 items-center justify-center rounded-xl text-slate-300 hover:bg-white/10 disabled:opacity-30"
          aria-label="Tuần sau"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {error && <p className="rounded-xl bg-red-500/10 p-3 text-sm text-red-300">{error}</p>}
      {!rows && !error && <p className="text-slate-400">Đang tải…</p>}
      {rows && groups.length === 0 && (
        <p className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-400">
          Chưa có báo cáo buổi lên lớp nào trong tuần này.
        </p>
      )}

      {groups.map((g) => (
        <section key={g.key} className="space-y-3">
          <h2 className="font-display text-lg font-bold text-white">{g.className}</h2>
          <NextSessionBrief group={g} mode={mode} />
          <ol className="space-y-3">
            {g.rows.map((r) => (
              <SessionCard key={r.id} row={r} mode={mode} highlight={r.id === highlightId} />
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

function NextSessionBrief({ group, mode }: { group: HandoverClassGroup; mode: "admin" | "ta" }) {
  const { latestLesson, errors, attention, followups } = group;
  if (!latestLesson && !errors.length && !attention.length && !followups.length) return null;
  return (
    <div className="rounded-2xl border border-blue-400/30 bg-blue-500/10 p-4 text-sm">
      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-200">
        {mode === "admin" ? "Tiền đề buổi kế tiếp" : "Lớp trước đã gặp gì"}
      </p>
      {latestLesson && (
        <p className="text-white">
          <span className="text-slate-300">Đã dạy tới ({dayLabel(latestLesson.date)}): </span>
          <span className="whitespace-pre-line">{latestLesson.text}</span>
        </p>
      )}
      {errors.length > 0 && (
        <div className="mt-3">
          <p className="font-semibold text-amber-200">Lỗi lớp hay mắc — cần chữa lại</p>
          <ul className="mt-1 space-y-1 text-slate-200">
            {errors.map((e, i) => (
              <li key={i} className="whitespace-pre-line">
                • {e.text} <span className="text-xs text-slate-400">({e.who}, {dayLabel(e.date)})</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {(attention.length > 0 || followups.length > 0) && (
        <div className="mt-3">
          <p className="font-semibold text-rose-200">Học sinh cần để ý</p>
          <ul className="mt-1 space-y-1 text-slate-200">
            {attention.map((a, i) => (
              <li key={`a${i}`} className="whitespace-pre-line">
                • {a.text} <span className="text-xs text-slate-400">({a.who}, {dayLabel(a.date)})</span>
              </li>
            ))}
            {followups.map((f, i) => (
              <li key={`f${i}`}>
                • {f.student}
                {f.lesson ? ` · ${f.lesson}` : ""}
                {f.difficulty ? ` · ${f.difficulty}` : ""}{" "}
                <span className="text-xs text-slate-400">({dayLabel(f.date)})</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function SessionCard({ row, mode, highlight }: { row: HandoverRow; mode: "admin" | "ta"; highlight: boolean }) {
  const lesson = meaningful(row.lesson_content);
  const err = meaningful(row.error_note);
  const teaching = meaningful(row.teaching_note);
  const att = meaningful(row.attention_note);
  return (
    <li
      id={`buoi-${row.id}`}
      className={`scroll-mt-28 rounded-2xl border p-4 text-sm ${
        highlight ? "border-amber-400/60 bg-amber-500/10" : "border-white/10 bg-white/5"
      }`}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <p className="font-semibold text-white">
          {dayLabel(row.work_date)}
          {row.start_time ? ` · ${row.start_time.slice(0, 5)}` : ""} · {row.assistant_name}
        </p>
        <p className="text-xs text-slate-400">
          {row.course_name ?? ""}
          {mode === "admin" && row.status === "submitted" ? " · chờ duyệt" : ""}
        </p>
      </div>
      <dl className="mt-2 space-y-2">
        {lesson && <Line icon={BookOpen} label="Bài / nội dung" text={lesson} />}
        {err && <Line icon={AlertTriangle} label="Lỗi lớp" text={err} tone="text-amber-200" />}
        {teaching && <Line icon={Wrench} label="Đã chữa" text={teaching} />}
        {att && <Line icon={UserRound} label="Học sinh cần chú ý" text={att} tone="text-rose-200" />}
        {!lesson && !err && !teaching && !att && <p className="text-slate-500">Phiếu không ghi nội dung bàn giao.</p>}
      </dl>
      {mode === "admin" && meaningful(row.note) && (
        <p className="mt-2 text-xs text-slate-400">Ghi chú gửi giáo viên: {row.note}</p>
      )}
    </li>
  );
}

function Line({
  icon: Icon,
  label,
  text,
  tone = "text-slate-200",
}: {
  icon: typeof BookOpen;
  label: string;
  text: string;
  tone?: string;
}) {
  return (
    <div className="flex gap-2">
      <Icon size={15} className="mt-0.5 shrink-0 text-slate-400" aria-hidden />
      <div className="min-w-0">
        <dt className="text-xs text-slate-400">{label}</dt>
        <dd className={`whitespace-pre-line ${tone}`}>{text}</dd>
      </div>
    </div>
  );
}
