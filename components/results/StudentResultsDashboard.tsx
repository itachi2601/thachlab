"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AlertTriangle, ArrowRight, BookOpen, ChevronDown, RotateCcw, Search, Sparkles, Target, Trophy } from "lucide-react";
import Html from "@/components/exams/ContentHtml";
import { QUESTION_FORM_LABELS } from "@/features/exams/types";
import {
  fetchClassAssessments,
  fetchMyAlert,
  fetchMyScoreHistory,
  fetchMyTopicGaps,
  fetchMyWrongQuestions,
  reviewDueLabel,
  fetchOutcomeGaps,
  fetchQuestionTopics,
  outcomeGapsByNeed,
  type ClassAssessment,
  type OutcomeGap,
  type ScorePoint,
  type StudentAlert,
  type TopicGap,
} from "@/services/analytics";
import {
  NEED_STATUS_LABEL_STUDENT,
  fetchMyNeeds,
  needLabel,
  type NeedStatus,
  type TutoringNeed,
} from "@/services/tutoring";
import { clipsForNeed } from "@/lib/clip-bay";
import { ClipBayCard } from "@/components/results/ClipBayCard";
import { fetchMyClassIds } from "@/services/classes";
import RankCard from "@/components/rank/RankCard";
import type { RankStatus } from "@/features/rank/types";
import { fetchMyRankStatus, fetchRankStatusOf } from "@/services/rank";
import { CONTACT } from "@/lib/contact";
import ParentScoreBars from "@/components/parent/ParentScoreBars";
import ParentGoal, { useChildGoal } from "@/components/parent/ParentGoal";
import { gradeBand } from "@/lib/parent-format";
import ChapterMasteryRadar from "@/components/results/ChapterMasteryRadar";
import { fetchChaptersStatic, fetchLessonsStatic } from "@/services/static-content";

/**
 * Bảng kết quả học tập của MỘT học sinh. Dùng ở hai chỗ:
 *  - /lop-hoc/ket-qua: chính em xem (viewer = "student", studentId = auth.uid())
 *  - /phu-huynh: phụ huynh xem thay con (viewer = "parent", studentId = id của con;
 *    RLS "parent reads child ..." trong supabase-migration-phu-huynh.sql cho đọc).
 * Cùng một dữ liệu, chỉ khác cách xưng hô và phụ huynh không có nút "Ôn lại bài".
 */
export type ResultsViewer = "student" | "parent";

const COPY: Record<ResultsViewer, {
  subtitle: string;
  noExam: string;
  noGap: string;
  needsIntro: string;
  needsTitle: string;
  missed: string;
  low: string;
  violation: string;
}> = {
  student: {
    subtitle: "Bài đã làm, điểm từng bài và những chủ đề cần ôn lại.",
    noExam: "Chưa làm bài kiểm tra nào.",
    noGap: "Chưa có dữ liệu — hoặc chưa sai câu nào. Tiếp tục giữ phong độ.",
    needsTitle: "Chủ đề phụ đạo đang mở khoá",
    needsIntro: "Phần nào giáo viên và trợ giảng đã dạy lại, phần nào đã làm đúng trở lại.",
    missed: "Còn một bài kiểm tra chưa làm — nên làm ngay khi có thời gian.",
    low: "Trợ giảng sẽ liên hệ để sắp lịch phụ đạo. Trong lúc chờ, ôn lại chủ đề đầu tiên bên dưới rồi thử làm lại câu sai.",
    violation: "Bài kiểm tra gần đây bị ghi nhận nhiều lần rời màn hình/thoát toàn màn hình. Trợ giảng sẽ kiểm tra lại kiến thức thực tế.",
  },
  parent: {
    subtitle: "Điểm các bài con đã làm trên web, phần con còn sai và phần giáo viên đang phụ đạo.",
    noExam:
      "Con chưa làm bài nào trên web. Khi con làm bài đầu tiên, điểm sẽ hiện ở đây — phụ huynh không phải làm gì thêm.",
    noGap: "Chưa thấy phần nào con sai nhiều. Nếu con mới vào lớp, cần vài bài mới có dữ liệu.",
    // P8: phụ huynh không biết chữ "mở khoá" của hệ thống — nói thẳng là phụ đạo.
    needsTitle: "Phần con đang được phụ đạo",
    needsIntro: "Phần nào giáo viên và trợ giảng đã dạy lại, phần nào con đã làm đúng trở lại.",
    missed: "Con còn bài kiểm tra chưa làm. Phụ huynh nhắc con vào làm cho kịp.",
    // P8/P18: không phán xét ("đang thấp", "yếu") — nói theo NGƯỠNG đạt (6,5) + việc làm tiếp.
    low: "Điểm bài kiểm tra gần đây của con dưới 6,5 (chưa tới mức Khá). Giáo viên sẽ sắp lịch phụ đạo cho con — phụ huynh nhắc con ôn lại các phần ở dưới.",
    violation:
      "Bài kiểm tra gần đây của con bị ghi nhận nhiều lần rời màn hình. Giáo viên sẽ kiểm tra lại kiến thức thực tế của con — phụ huynh hỏi thăm con xem có việc gì không.",
  },
};

const PASS = 6.5;

function ScoreTrend({ points }: { points: ScorePoint[] }) {
  if (points.length === 0) return null;
  const W = 640;
  const H = 260;
  const padL = 44;
  const padB = 20;
  const padT = 22;
  const innerW = W - padL - 12;
  const innerH = H - padT - padB;
  const x = (i: number) =>
    padL + (points.length === 1 ? innerW / 2 : (i / (points.length - 1)) * innerW);
  const y = (score: number) => padT + innerH - (score / 10) * innerH;
  const passY = y(PASS);
  const line = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i)},${y(p.score)}`).join(" ");

  return (
    <div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full"
        role="img"
        aria-label="Điểm các bài kiểm tra theo thời gian"
      >
        {[0, 2.5, 5, 7.5, 10].map((g) => (
          <g key={g}>
            <line
              x1={padL}
              x2={W - 12}
              y1={y(g)}
              y2={y(g)}
              stroke="currentColor"
              strokeOpacity="0.12"
            />
            <text x={padL - 8} y={y(g) + 8} textAnchor="end" fontSize="24" fill="currentColor" fillOpacity="0.5">
              {g}
            </text>
          </g>
        ))}
        <line
          x1={padL}
          x2={W - 12}
          y1={passY}
          y2={passY}
          stroke="#f59e0b"
          strokeDasharray="4 4"
          strokeOpacity="0.8"
        />
        <text x={W - 12} y={passY - 8} textAnchor="end" fontSize="24" fill="#f59e0b">
          đạt 6,5
        </text>
        <path d={line} fill="none" stroke="#60A5FA" strokeWidth="2" />
        {points.map((p, i) => (
          <g key={p.resultId}>
            <circle
              cx={x(i)}
              cy={y(p.score)}
              r="7"
              fill={p.score >= PASS ? "#34D399" : "#F43F5E"}
              stroke="var(--color-panel)"
              strokeWidth="1.5"
            />
            <title>
              {p.examTitle} — {p.score.toLocaleString("vi-VN")} điểm
              {p.periodic ? ` (${p.kindLabel})` : ""}
            </title>
          </g>
        ))}
      </svg>
    </div>
  );
}

const UNTAGGED_TOPIC = "Chưa gắn chủ đề";
const MAX_GAPS_SHOWN = 5;

function formLabel(form: string) {
  return form === "ly_thuyet" || form === "bai_tap"
    ? QUESTION_FORM_LABELS[form]
    : form === "" ? "Nhiều loại" : "Chưa phân loại";
}

/** Trang chi tiết bài làm dùng ?ph=1 để nút "Về" trỏ lại /phu-huynh thay vì /lop-hoc/ket-qua. */
function detailHref(resultId: number, viewer: ResultsViewer, hash = "") {
  return `/lop-hoc/ket-qua/chi-tiet/?id=${resultId}${viewer === "parent" ? "&ph=1" : ""}${hash}`;
}

function GapRow({
  gap,
  lessonHref,
  studentId,
  viewer,
}: {
  gap: TopicGap;
  lessonHref: (topicName: string, form: string) => string | null;
  studentId: string;
  viewer: ResultsViewer;
}) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<
    Awaited<ReturnType<typeof fetchMyWrongQuestions>> | null
  >(null);
  const href = lessonHref(gap.topic, gap.form);

  useEffect(() => {
    if (!open || items) return;
    fetchMyWrongQuestions(studentId, gap.topic, gap.form)
      .then(setItems)
      .catch(() => setItems([]));
  }, [open, items, studentId, gap.topic, gap.form]);

  const tone =
    gap.pct >= 60
      ? "border-red-500/25 bg-red-500/[.05]"
      : gap.pct >= 30
        ? "border-amber-500/25 bg-amber-500/[.05]"
        : "border-line";

  return (
    <div className={`rounded-2xl border ${tone}`}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center gap-4 p-4 text-left"
      >
        <span className="min-w-0 flex-1">
          <span className="block font-display font-semibold text-ink">{gap.topic}</span>
          <span className="mt-0.5 block text-[13px] text-muted">
            {formLabel(gap.form)} · sai {gap.wrong}/{gap.total} câu
          </span>
        </span>
        {/* P8/P19: một mình "60%" không nói là 60% cái gì — phụ huynh phải đọc được nghĩa con số. */}
        <span className="shrink-0 text-right">
          <span
            className={`block font-mono text-lg font-bold ${
              gap.pct >= 60 ? "text-red-300" : gap.pct >= 30 ? "text-amber-300" : "text-ink"
            }`}
          >
            {gap.pct}%
          </span>
          {viewer === "parent" && <span className="block text-[13px] text-muted">tỉ lệ sai</span>}
        </span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-slate-500 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="space-y-4 border-t border-line p-4">
          {href && (
            <Link
              href={href}
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark"
            >
              Ôn lại {formLabel(gap.form).toLowerCase()} phần này →
            </Link>
          )}
          {items === null ? (
            <p className="text-sm text-muted">Đang tải câu sai…</p>
          ) : items.length === 0 ? (
            <p className="text-sm text-slate-500">Không tìm được chi tiết câu sai.</p>
          ) : (
            <ul className="space-y-2">
              {items.map((it) => (
                <li key={`${it.ref.examResultId}-${it.ref.questionIndex}`}>
                  <Link
                    href={detailHref(it.ref.examResultId, viewer, `#cau-${it.ref.questionIndex + 1}`)}
                    className="flex items-start gap-3 rounded-xl bg-surface-2 px-4 py-3 hover:bg-primary-soft"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13px] font-bold text-muted">
                        {it.ref.examTitle} · Câu {it.ref.questionIndex + 1}
                      </span>
                      {(() => {
                        const d = reviewDueLabel(it.ref.wrongAt);
                        return d ? (
                          <span className={`mt-0.5 block text-xs ${d.due ? "font-semibold text-warn" : "text-muted"}`}>
                            {d.text}
                          </span>
                        ) : null;
                      })()}
                      <span className="mt-1 line-clamp-2 block text-sm text-ink">
                        <Html html={it.question.question} />
                      </span>
                    </span>
                    <ArrowRight size={16} className="mt-1 shrink-0 text-slate-500" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

const ATTEMPTS_PAGE = 10;
const ATTEMPT_FILTERS = [
  { key: "all", label: "Tất cả" },
  { key: "fail", label: "Chưa đạt" },
  { key: "pass", label: "Đạt" },
] as const;

/** Bỏ dấu + hạ chữ thường để gõ "song co" vẫn tìm ra "Sóng cơ". */
function foldVi(text: string): string {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").toLowerCase();
}

const ATTEMPT_PERIODS = [
  { key: "all", label: "Mọi lúc", days: 0 },
  { key: "7", label: "7 ngày qua", days: 7 },
  { key: "30", label: "30 ngày qua", days: 30 },
  { key: "90", label: "3 tháng qua", days: 90 },
] as const;

/**
 * "Bài đã làm" của học sinh: từ 2 bài trở lên có ô tìm theo tên + lọc Chương / Thời gian / Đạt–Chưa đạt, mỗi lần hiện 10 bài (N3).
 * Chương lấy từ catalog tĩnh (bài học → đề gắn trong mục), không thêm truy vấn Supabase. Đề không gắn bài nào (đề thi thử, đề
 * kiểm tra lớp) rơi vào "Đề không theo chương". Mỗi dòng dẫn tới trang xem lại bài làm + lời giải. Phụ huynh giữ danh sách phẳng.
 */
function StudentAttemptList({ attempts }: { attempts: ScorePoint[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<(typeof ATTEMPT_FILTERS)[number]["key"]>("all");
  const [period, setPeriod] = useState<(typeof ATTEMPT_PERIODS)[number]["key"]>("all");
  const [chapter, setChapter] = useState<string>("all");
  const [shown, setShown] = useState(ATTEMPTS_PAGE);
  const [now] = useState(() => Date.now());
  const [examChapter, setExamChapter] = useState<Map<number, { id: number; title: string; order: number }> | null>(null);
  useEffect(() => {
    let cancelled = false;
    Promise.all([fetchChaptersStatic(), fetchLessonsStatic()])
      .then(([chapters, lessons]) => {
        if (cancelled) return;
        const byId = new Map(chapters.map((c, i) => [c.id, { id: c.id, title: c.title, order: c.sort_order ?? i }]));
        const map = new Map<number, { id: number; title: string; order: number }>();
        for (const l of lessons) {
          const ch = byId.get(l.chapter_id);
          if (!ch) continue;
          for (const item of l.itemRefs) for (const examId of item.exam_ids) if (!map.has(examId)) map.set(examId, ch);
        }
        setExamChapter(map);
      })
      .catch(() => !cancelled && setExamChapter(new Map()));
    return () => {
      cancelled = true;
    };
  }, []);
  const chapterOptions = useMemo(() => {
    if (!examChapter) return [];
    const seen = new Map<number, { id: number; title: string; order: number }>();
    let other = false;
    for (const p of attempts) {
      const ch = examChapter.get(p.examId);
      if (ch) seen.set(ch.id, ch);
      else other = true;
    }
    const list = [...seen.values()].sort((a, b) => a.order - b.order).map((c) => ({ key: String(c.id), label: c.title }));
    return other && list.length > 0 ? [...list, { key: "none", label: "Đề không theo chương" }] : list;
  }, [attempts, examChapter]);
  const showTools = attempts.length > 1;
  const rows = useMemo(() => {
    const q = foldVi(query.trim());
    const days = ATTEMPT_PERIODS.find((x) => x.key === period)?.days ?? 0;
    const since = days ? now - days * 86_400_000 : 0;
    return attempts.filter((p) => {
      if (filter === "pass" && p.score < PASS) return false;
      if (filter === "fail" && p.score >= PASS) return false;
      if (since && new Date(p.at).getTime() < since) return false;
      if (chapter !== "all") {
        const ch = examChapter?.get(p.examId);
        if (chapter === "none" ? Boolean(ch) : String(ch?.id) !== chapter) return false;
      }
      return !q || foldVi(`${p.examTitle} ${p.periodic ? p.kindLabel : ""}`).includes(q);
    });
  }, [attempts, query, filter, period, chapter, examChapter, now]);
  const reset = () => setShown(ATTEMPTS_PAGE);
  const selectCls =
    "min-h-11 min-w-0 flex-1 rounded-xl border border-line bg-panel px-3 text-sm text-ink outline-none focus:border-primary";
  return (
    <>
      {showTools && (
        <div className="mb-3 space-y-2">
          <label className="flex min-h-11 items-center gap-2 rounded-xl border border-line bg-panel px-3">
            <Search size={16} className="shrink-0 text-muted" aria-hidden />
            <input
              type="search"
              value={query}
              onChange={(e) => { setQuery(e.target.value); reset(); }}
              placeholder="Tìm bài đã làm theo tên"
              aria-label="Tìm bài đã làm theo tên"
              className="min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-muted"
            />
          </label>
          <div className="flex gap-2">
            {chapterOptions.length > 1 && (
              <select
                value={chapter}
                onChange={(e) => { setChapter(e.target.value); reset(); }}
                aria-label="Lọc theo chương"
                className={selectCls}
              >
                <option value="all">Mọi chương</option>
                {chapterOptions.map((c) => (
                  <option key={c.key} value={c.key}>{c.label}</option>
                ))}
              </select>
            )}
            <select
              value={period}
              onChange={(e) => { setPeriod(e.target.value as typeof period); reset(); }}
              aria-label="Lọc theo thời gian"
              className={selectCls}
            >
              {ATTEMPT_PERIODS.map((x) => (
                <option key={x.key} value={x.key}>{x.label}</option>
              ))}
            </select>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc bài đã làm">
            {ATTEMPT_FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                aria-pressed={filter === f.key}
                onClick={() => { setFilter(f.key); reset(); }}
                className={`min-h-11 rounded-full border px-4 text-sm font-semibold ${
                  filter === f.key ? "border-primary bg-primary-soft text-primary" : "border-line text-ink hover:border-line-strong"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="space-y-3">
        {rows.slice(0, shown).map((p) => (
          <AttemptRow key={p.resultId} point={p} viewer="student" />
        ))}
      </div>
      {rows.length === 0 && <p className="text-sm text-muted">Không có bài nào khớp. Thử bỏ bớt bộ lọc.</p>}
      {rows.length > shown && (
        <button
          type="button"
          onClick={() => setShown((n) => n + ATTEMPTS_PAGE)}
          className="mt-3 min-h-11 w-full rounded-xl border border-line px-4 text-sm font-semibold text-ink hover:border-line-strong"
        >
          Xem thêm {Math.min(ATTEMPTS_PAGE, rows.length - shown)} bài
        </button>
      )}
    </>
  );
}

function AttemptRow({
  point,
  viewer,
  prev,
}: {
  point: ScorePoint;
  viewer: ResultsViewer;
  /** Bài liền trước (cũ hơn) — chỉ dùng để hiện chênh lệch cho phụ huynh. */
  prev?: ScorePoint;
}) {
  const dateLabel = new Date(point.at).toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
  const delta = prev ? Math.round((point.score - prev.score) * 100) / 100 : null;

  return (
    <Link
      href={detailHref(point.resultId, viewer)}
      className="flex items-center gap-4 rounded-2xl border border-line p-4 hover:border-line-strong"
    >
      <span className="min-w-0 flex-1">
        <span className="block font-display font-semibold text-ink">{point.examTitle}</span>
        <span className="mt-0.5 block text-[13px] text-muted">
          {viewer === "parent" ? longDate(point.at) : dateLabel}
          {point.periodic ? ` · ${point.kindLabel}` : ""}
        </span>
        {viewer === "parent" && delta !== null && (
          <span className={`mt-1 block text-[13px] font-semibold ${deltaShort(delta).cls}`}>
            {deltaShort(delta).text}
          </span>
        )}
      </span>
      <span
        className={`shrink-0 font-mono text-lg font-bold ${
          viewer === "parent" ? gradeBand(point.score).cls : point.score >= PASS ? "text-emerald-300" : "text-red-300"
        }`}
      >
        {point.score.toLocaleString("vi-VN")}
        <span className="ml-auto block max-w-28 text-right font-sans text-[13px] font-semibold leading-tight">
          {viewer === "parent" ? gradeBand(point.score).label : point.score >= PASS ? "Đạt" : "Chưa đạt"}
        </span>
      </span>
      <ArrowRight size={18} className="shrink-0 text-slate-500" />
    </Link>
  );
}

function AlertBanner({
  alert,
  copy,
  hideMissed,
}: {
  alert: StudentAlert;
  copy: (typeof COPY)[ResultsViewer];
  hideMissed?: boolean;
}) {
  if (hideMissed && alert.kind === "missed_assessment") return null;
  return (
    <section className="rounded-2xl border border-amber-400/25 bg-amber-500/[.07] p-5">
      <div className="flex items-center gap-2 text-amber-300">
        <AlertTriangle size={18} />
        <h2 className="font-display font-bold text-ink">Cần chú ý</h2>
      </div>
      <p className="mt-2 text-sm text-amber-100/80">
        {alert.kind === "missed_assessment"
          ? copy.missed
          : alert.kind === "exam_violation"
            ? copy.violation
            : copy.low}
      </p>
      {alert.handledNote && (
        <p className="mt-1 text-[13px] text-muted">Ghi chú: {alert.handledNote}</p>
      )}
    </section>
  );
}

const NEED_TONE: Record<NeedStatus, string> = {
  open: "border-warn/30 bg-surface-2 text-warn",
  assigned: "border-primary/30 bg-surface-2 text-primary",
  tutored: "border-ok/30 bg-surface-2 text-ok",
  cleared: "border-ok/30 bg-surface-2 text-ok",
  dismissed: "border-line bg-surface-2 text-muted",
};

/** Cách nói với chính học sinh — không dùng chữ "cảnh báo" cho em. */
const NEED_NOTE: Record<ResultsViewer, Record<NeedStatus, string>> = {
  student: {
    open: "Phần này đang chờ mở khoá — ôn lại rồi tự kiểm tra, hoặc giáo viên sẽ sắp buổi kèm.",
    assigned: "Đã có trợ giảng nhận kèm phần này.",
    tutored: "Phần này đã được dạy lại — làm bài sau để chốt.",
    cleared: "Đã phục hồi phần này. Hoàn thành tốt.",
    dismissed: "Phần này tạm gác lại.",
  },
  parent: {
    open: "Giáo viên đã ghi nhận, sẽ sắp buổi phụ đạo cho con.",
    assigned: "Đã có trợ giảng nhận kèm con phần này.",
    tutored: "Con đã được dạy lại phần này — bài kiểm tra sau sẽ cho biết đã vững chưa.",
    cleared: "Con đã làm đúng lại phần này.",
    dismissed: "Phần này tạm gác lại.",
  },
};

export function NeedRow({
  need,
  lessonHref,
  outcomes,
  viewer,
}: {
  need: TutoringNeed;
  lessonHref: (topicName: string, form: string) => string | null;
  outcomes: OutcomeGap[];
  viewer: ResultsViewer;
}) {
  const href = lessonHref(need.topicName, need.form);
  return (
    <div className={`rounded-2xl border p-4 ${NEED_TONE[need.status]}`}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="font-display font-semibold text-ink">{needLabel(need)}</span>
        <span className="rounded-full border border-current px-2.5 py-0.5 text-[13px] font-bold">
          {NEED_STATUS_LABEL_STUDENT[need.status]}
        </span>
        {href && (
          <Link
            href={href}
            className="ml-auto inline-flex min-h-11 items-center text-sm font-semibold text-blue-300 underline-offset-2 hover:underline"
          >
            Ôn lại bài
          </Link>
        )}
      </div>
      {outcomes.length > 0 && (
        <ul className="mt-2 space-y-0.5 text-[13px] text-ink">
          {outcomes.map((o) => (
            <li key={o.topicId}>
              · {o.topicName} — sai {o.wrong}/{o.total} câu
            </li>
          ))}
        </ul>
      )}
      <p className="mt-1 text-[13px] text-muted">{NEED_NOTE[viewer][need.status]}</p>
      {/* Chặng C (1/11/2026): clip bẫy của đúng YCCĐ em đang sai — chỉ học sinh, chỉ khi mục còn mở. V5, V9 */}
      {viewer === "student" && need.status !== "cleared" && need.status !== "dismissed" &&
        clipsForNeed(need.topicId, outcomes.map((o) => o.topicId)).map((c) => <ClipBayCard key={c.id} clip={c} />)}
    </div>
  );
}

/* ============================================================
   Khối riêng cho PHỤ HUYNH (45–60 tuổi) — docs/QUY-TAC-THIET-KE-PHU-HUYNH.md
   Không đụng nhánh học sinh: mọi thứ dưới đây chỉ render khi viewer === "parent".
   ============================================================ */

/** P11: ngày kèm thứ — "Thứ Ba, 30/09/2026" định vị được, "30/09/2026" thì phải tính. */
function longDate(iso: string) {
  const d = new Date(iso);
  const weekday = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"][d.getDay()];
  return `${weekday}, ${d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" })}`;
}

function scoreText(score: number) {
  return score.toLocaleString("vi-VN", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

/** P12: chênh lệch điểm phải có cả màu LẪN chữ (mù màu đỏ–lục ~8% nam giới). */
function deltaText(delta: number) {
  if (delta === 0) return { cls: "text-muted", text: "không đổi so với bài trước" };
  return delta > 0
    ? { cls: "text-emerald-300", text: `tăng ${scoreText(Math.abs(delta))} điểm so với bài trước` }
    : { cls: "text-red-300", text: `giảm ${scoreText(Math.abs(delta))} điểm so với bài trước` };
}

/** Bản ngắn của deltaText, dùng trong danh sách bài đã làm (một dòng). */
function deltaShort(delta: number) {
  if (delta === 0) return { cls: "text-muted", text: "= không đổi so với bài trước" };
  return delta > 0
    ? { cls: "text-emerald-300", text: `↑ tăng ${scoreText(delta)} so với bài trước` }
    : { cls: "text-red-300", text: `↓ giảm ${scoreText(Math.abs(delta))} so với bài trước` };
}

/** Một mục "nhãn → số to → câu giải thích", xếp dọc trong một cột đọc (P6, P17: bảng hai cột
 *  nhãn–số bắt mắt lia trái–phải; số to, chữ số tabular nên các hàng vẫn thẳng cột nhau). */
function Fact({ label, value, sub }: { label: string; value: React.ReactNode; sub?: React.ReactNode }) {
  return (
    <div className="border-b border-line py-3 first:pt-0 last:border-b-0 last:pb-0">
      <p className="text-muted">{label}</p>
      <p className="parent-num mt-0.5 font-display text-2xl font-bold text-ink">{value}</p>
      {sub && <p className="parent-copy mt-0.5 text-muted">{sub}</p>}
    </div>
  );
}

/**
 * Tóm tắt cho phụ huynh: trả lời "con học thế nào" trong một màn hình, bằng số to + câu chữ,
 * từ dữ liệu dashboard đã tải (không gọi thêm Supabase lần nào).
 * Cố ý KHÔNG vẽ biểu đồ ở đây: biểu đồ đường với nhãn trục nhỏ khó đọc với tuổi 45–60 và lặp lại
 * đúng dữ liệu của danh sách bài bên dưới (P6, P17, N4).
 */
function ParentSummaryPanel({
  studentId,
  points,
  gaps,
  needs,
  avg,
}: {
  studentId: string;
  points: ScorePoint[];
  gaps: TopicGap[];
  needs: TutoringNeed[] | null;
  avg: number | null;
}) {
  const latest = points[points.length - 1];
  const prev = points.length > 1 ? points[points.length - 2] : null;
  const delta = prev ? Math.round((latest.score - prev.score) * 100) / 100 : null;
  // "Sai nhiều nhất" xếp theo SỐ CÂU SAI, không theo % — một chủ đề chỉ có 1 câu mà sai cũng ra
  // 100%, đứng đầu bảng sẽ doạ phụ huynh bằng con số vô nghĩa. Ưu tiên chủ đề có ≥3 câu.
  const ranked = [...gaps].filter((g) => g.wrong > 0).sort((a, b) => b.wrong - a.wrong || b.pct - a.pct || b.total - a.total);
  const worst = ranked.find((g) => g.total >= 3) ?? ranked[0];
  const openNeed = (needs ?? []).find((n) => n.status === "open" || n.status === "assigned");
  const goal = useChildGoal(studentId);
  const latestBand = gradeBand(latest.score);

  return (
    <section className="mt-6 rounded-2xl border border-line bg-panel p-5">
      <h2 className="font-display text-lg font-bold text-ink">Tóm tắt cho phụ huynh</h2>
      <p className="mt-1 text-muted">Số liệu lấy từ các bài con làm trên web.</p>

      <div className="mt-3">
        <Fact
          label="Bài gần nhất"
          value={
            <>
              {scoreText(latest.score)}/10 <span className={`text-lg ${latestBand.cls}`}>· {latestBand.label}</span>
            </>
          }
          sub={
            <>
              {longDate(latest.at)} · {latest.examTitle}
              {latest.periodic ? ` (${latest.kindLabel})` : ""}
            </>
          }
        />
        <Fact
          label="Điểm trung bình"
          value={avg === null ? "—" : scoreText(avg)}
          sub={`${points.length} bài đã làm`}
        />
        <Fact
          label={prev ? "So với bài trước" : "Ghi chú"}
          value={delta === null ? "Bài đầu tiên" : `${delta > 0 ? "+" : ""}${scoreText(delta)}`}
          sub={delta === null ? "Chưa có bài nào trước đó để so sánh." : <span className={deltaText(delta).cls}>{deltaText(delta).text}</span>}
        />
      </div>

      {/* P20 (sửa 3/10): số in trên đầu cột, không trục — thay cho chuỗi "6,5 → 8 → 7,5" bắt phụ huynh
          tự so sánh các số trong đầu. Chuỗi điểm vẫn nằm trong aria-label của biểu đồ. */}
      <ParentScoreBars points={points} goal={goal} />

      <div className="mt-4">
        <ParentGoal studentId={studentId} avg={avg} />
      </div>

      {worst && (
        <p className="parent-copy mt-3 text-ink">
          Còn sai nhiều nhất: <b className="text-ink">{worst.topic}</b> — sai {worst.wrong}/{worst.total} câu (
          {worst.pct}%).
        </p>
      )}

      <p className="parent-copy mt-2 text-ink">
        {openNeed
          ? `Giáo viên đã ghi nhận và đang sắp phụ đạo phần ${needLabel(openNeed)}.`
          : "Hiện chưa có phần nào con cần phụ đạo thêm."}
      </p>
      <p className="parent-copy mt-2 text-ink">
        Gợi ý cho tối nay:{" "}
        {worst ? (
          <>
            hỏi con “phần <b className="text-ink">{worst.topic}</b> hôm nay con thấy khó ở chỗ nào?”, rồi ngồi cùng
            con xem lại một câu.
          </>
        ) : (
          <>hỏi con “tuần này con thấy phần nào thú vị, phần nào khó?”.</>
        )}{" "}
        Hỏi để hiểu con, không phải để chấm điểm con.
        {worst && CONTACT.zalo && (
          <>
            {" "}
            <a
              href={CONTACT.zalo}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline-offset-2 hover:underline"
            >
              Đề nghị giáo viên kèm thêm phần này
            </a>
            .
          </>
        )}
      </p>
    </section>
  );
}

export default function StudentResultsDashboard({
  studentId,
  viewer = "student",
  title = "Bài đã làm & kết quả",
  afterSummary,
}: {
  studentId: string;
  viewer?: ResultsViewer;
  /** Tiêu đề — trang phụ huynh truyền tên con. */
  title?: string;
  /**
   * Chỉ dùng ở /phu-huynh: khối chèn ngay sau "Tóm tắt cho phụ huynh" (bài tập về nhà, bù bài) —
   * đó là việc phụ huynh phải làm tiếp, không nên nằm dưới cùng trang.
   */
  afterSummary?: React.ReactNode;
}) {
  const copy = COPY[viewer];
  const [points, setPoints] = useState<ScorePoint[] | null>(null);
  const [gaps, setGaps] = useState<TopicGap[] | null>(null);
  const [alert, setAlert] = useState<StudentAlert | null>(null);
  const [needs, setNeeds] = useState<TutoringNeed[] | null>(null);
  const [lessonByTopic, setLessonByTopic] = useState<Map<string, number | null>>(new Map());
  const [outcomeGaps, setOutcomeGaps] = useState<OutcomeGap[]>([]);
  const [rankStatus, setRankStatus] = useState<RankStatus | null | undefined>(undefined);
  const [assessments, setAssessments] = useState<ClassAssessment[] | null>(null);
  const [radarHasData, setRadarHasData] = useState<boolean | null>(null);

  useEffect(() => {
    const uid = studentId;
    if (viewer === "student") {
      fetchMyClassIds(uid)
        .then((ids) => Promise.all(ids.map((id) => fetchClassAssessments(id))))
        .then((lists) => setAssessments(lists.flat()))
        .catch(() => setAssessments([]));
    }
    fetchMyScoreHistory(uid).then(setPoints).catch(() => setPoints([]));
    fetchMyTopicGaps(uid).then(setGaps).catch(() => setGaps([]));
    fetchMyAlert(uid).then(setAlert).catch(() => setAlert(null));
    fetchMyNeeds(uid).then(setNeeds).catch(() => setNeeds([]));
    fetchOutcomeGaps(uid).then(setOutcomeGaps).catch(() => setOutcomeGaps([]));
    fetchQuestionTopics()
      .then((topics) => setLessonByTopic(new Map(topics.map((t) => [t.name, t.lessonId]))))
      .catch(() => undefined);
    (viewer === "student" ? fetchMyRankStatus() : fetchRankStatusOf(uid))
      .then(setRankStatus)
      .catch(() => setRankStatus(null));
  }, [studentId, viewer]);

  const lessonHref = useMemo(
    () => (topicName: string, form: string) => {
      // Phụ huynh không ở trong lớp, không mở được bài học — bỏ nút "Ôn lại".
      if (viewer !== "student") return null;
      const lesson = lessonByTopic.get(topicName);
      if (!lesson) return null;
      const stage = form === "ly_thuyet" ? "ly_thuyet" : "bai_tap_mau";
      return `/lop-hoc/bai/?id=${lesson}#secondary-stage-${stage}`;
    },
    [lessonByTopic, viewer],
  );

  const avg = useMemo(() => {
    if (!points || points.length === 0) return null;
    return Math.round((points.reduce((a, p) => a + p.score, 0) / points.length) * 10) / 10;
  }, [points]);

  // Chi tiết mịn: trong mỗi phần cần phụ đạo, em còn sai đúng yêu cầu cần đạt nào.
  const outcomesByNeed = useMemo(() => outcomeGapsByNeed(outcomeGaps), [outcomeGaps]);

  // Các dòng "Chưa gắn chủ đề" (mỗi loại một dòng) gộp thành một; danh sách chỉ hiện 5 chủ đề đầu (N3).
  const priorityGaps = useMemo(() => {
    const wrongOnly = (gaps ?? []).filter((g) => g.wrong > 0);
    const untagged = wrongOnly.filter((g) => g.topic === UNTAGGED_TOPIC);
    if (untagged.length === 0) return wrongOnly;
    const total = untagged.reduce((a, g) => a + g.total, 0);
    const wrong = untagged.reduce((a, g) => a + g.wrong, 0);
    const merged: TopicGap = {
      key: `${UNTAGGED_TOPIC}|`, topicId: null, topic: UNTAGGED_TOPIC, form: "", total, wrong,
      pct: total ? Math.round((wrong / total) * 100) : 0,
    };
    return [...wrongOnly.filter((g) => g.topic !== UNTAGGED_TOPIC), merged]
      .sort((a, b) => b.wrong - a.wrong || b.pct - a.pct);
  }, [gaps]);
  const shownGaps = priorityGaps.slice(0, MAX_GAPS_SHOWN);
  const loading = points === null || gaps === null;
  const isEmpty = !loading && points.length === 0 && priorityGaps.length === 0;
  const attempts = useMemo(() => (points ? [...points].reverse() : null), [points]);

  // Bài được giao mà chưa làm → bấm vào làm ngay; hết bài thì gợi ý việc tiếp theo (chỉ học sinh).
  const todoExams = useMemo(() => {
    if (viewer !== "student" || !assessments || !points) return [];
    const done = new Set(points.map((p) => p.examId));
    const seen = new Set<number>();
    return assessments.filter((a) => {
      if (!a.examTitleKnown || done.has(a.examId) || seen.has(a.examId)) return false;
      seen.add(a.examId);
      return true;
    }).slice(0, 5);
  }, [viewer, assessments, points]);
  const retryExam = useMemo(() => {
    if (!points) return null;
    const best = new Map<number, ScorePoint>();
    for (const p of points) {
      const cur = best.get(p.examId);
      if (!cur || p.score > cur.score) best.set(p.examId, p);
    }
    return [...best.values()].filter((p) => p.score < PASS).sort((a, b) => a.score - b.score)[0] ?? null;
  }, [points]);
  const firstReviewGap = priorityGaps.find((g) => lessonHref(g.topic, g.form));
  const studentReady = viewer === "student" && assessments !== null && points !== null;
  const showSuggestions = studentReady && todoExams.length === 0;

  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="flex flex-wrap items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300">
          <Target size={20} />
        </span>
        <div>
          <h1 className="font-display text-2xl font-bold text-ink">{title}</h1>
          <p className="text-sm text-muted">{copy.subtitle}</p>
        </div>
      </div>

      {/* 17/10/2026: học sinh vào trang này để tìm bài đã làm → danh sách đứng ngay dưới tiêu đề (N1, F-pattern), không phải
          cuối trang sau 4 khối phân tích. Phụ huynh giữ thứ tự cũ (P-rules: việc cần làm trước). */}
      {viewer === "student" && attempts !== null && attempts.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-3 font-display font-semibold text-ink">Bài đã làm</h2>
          <StudentAttemptList attempts={attempts} />
        </section>
      )}

      {alert && (viewer !== "student" || alert.kind !== "missed_assessment" || todoExams.length === 0) && (
        <div className="mt-6">
          <AlertBanner alert={alert} copy={copy} hideMissed={viewer === "student"} />
        </div>
      )}

      {studentReady && todoExams.length > 0 && (
        <section className="mt-6 rounded-2xl border border-amber-400/25 bg-amber-500/[.07] p-4 sm:p-5">
          <div className="flex items-center gap-2 text-amber-300">
            <AlertTriangle size={18} />
            <h2 className="font-display font-bold text-ink">Cần chú ý</h2>
          </div>
          <p className="mt-2 text-sm text-amber-100/80">
            Còn <strong className="text-ink">{todoExams.length} bài chưa làm</strong> — bấm vào để làm ngay:
          </p>
          <div className="mt-3 space-y-2">
            {todoExams.map((item) => (
              <Link
                key={item.id}
                href={`/kiem-tra/lam?id=${item.examId}`}
                className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-amber-400/20 bg-surface-2 p-3 hover:bg-primary-soft"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <Trophy size={16} className="shrink-0 text-amber-300" />
                  <span className="min-w-0">
                    <strong className="block truncate text-sm text-ink">{item.examTitle}</strong>
                    <small className="text-[13px] text-muted">Bài kiểm tra · chưa làm</small>
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-1 text-sm font-bold text-amber-200">
                  Làm bài <ArrowRight size={16} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {showSuggestions && (
        <section className="mt-6 rounded-2xl border border-emerald-400/25 bg-emerald-500/[.07] p-4 sm:p-5">
          <div className="flex items-center gap-2 text-emerald-300">
            <Sparkles size={18} />
            <h2 className="font-display font-bold text-ink">Đã làm xong bài được giao — việc nên làm tiếp</h2>
          </div>
          <div className="mt-3 space-y-2">
            {retryExam && (
              <Link
                href={`/kiem-tra/lam?id=${retryExam.examId}`}
                className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-emerald-400/20 bg-surface-2 p-3 hover:bg-primary-soft"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <RotateCcw size={16} className="shrink-0 text-rose-300" />
                  <span className="min-w-0">
                    <strong className="block truncate text-sm text-ink">Làm lại: {retryExam.examTitle}</strong>
                    <small className="text-[13px] text-muted">
                      Lần trước {retryExam.score.toLocaleString("vi-VN")} điểm — làm lại để chốt kiến thức
                    </small>
                  </span>
                </span>
                <ArrowRight size={16} className="shrink-0 text-emerald-300" />
              </Link>
            )}
            {firstReviewGap && (
              <Link
                href={lessonHref(firstReviewGap.topic, firstReviewGap.form) as string}
                className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-emerald-400/20 bg-surface-2 p-3 hover:bg-primary-soft"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <BookOpen size={16} className="shrink-0 text-blue-300" />
                  <span className="min-w-0">
                    <strong className="block truncate text-sm text-ink">Ôn lại: {firstReviewGap.topic}</strong>
                    <small className="text-[13px] text-muted">Chủ đề còn sai nhiều nhất</small>
                  </span>
                </span>
                <ArrowRight size={16} className="shrink-0 text-emerald-300" />
              </Link>
            )}
            <Link
              href="/tai-khoan"
              className="flex min-h-11 items-center justify-between gap-3 rounded-xl border border-emerald-400/20 bg-surface-2 p-3 hover:bg-primary-soft"
            >
              <span className="min-w-0">
                <strong className="block truncate text-sm text-ink">Học tiếp bài đang dở</strong>
                <small className="text-[13px] text-muted">Về trang cá nhân để vào bài tiếp theo</small>
              </span>
              <ArrowRight size={16} className="shrink-0 text-emerald-300" />
            </Link>
          </div>
        </section>
      )}

      {/* P7: với phụ huynh, "con học thế nào" phải xong trong một màn hình — tóm tắt đứng ngay
          sau cảnh báo, trước mọi danh sách chi tiết. */}
      {viewer === "parent" && points !== null && points.length > 0 && (
        <ParentSummaryPanel studentId={studentId} points={points} gaps={priorityGaps} needs={needs} avg={avg} />
      )}

      {viewer === "parent" && afterSummary && <div className="mt-6">{afterSummary}</div>}

      {!loading && isEmpty && (
        <p className="mt-6 text-sm text-muted">{copy.noExam}</p>
      )}

      {viewer === "parent" && priorityGaps.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-3 font-display font-semibold text-ink">
            Phần con còn sai
          </h2>
          <p className="parent-copy -mt-1.5 mb-3 text-muted">
            Để cùng con xem lại phần chưa chắc — không phải để chấm điểm con.
          </p>
          <div className="space-y-3">
            {shownGaps.map((gap) => (
              <GapRow key={gap.key} gap={gap} lessonHref={lessonHref} studentId={studentId} viewer={viewer} />
            ))}
          </div>
        </section>
      )}

      {viewer === "student" && (
        <div className="mt-6">
          <ChapterMasteryRadar
            studentId={studentId}
            onLoaded={(hasData) => setRadarHasData(hasData)}
          />
          {radarHasData === false && priorityGaps.length > 0 && (
            <section className="mt-6">
              <h2 className="mb-3 font-display font-semibold text-ink">
                Chủ đề cần ôn
              </h2>
              <div className="space-y-3">
                {shownGaps.map((gap) => (
                  <GapRow key={gap.key} gap={gap} lessonHref={lessonHref} studentId={studentId} viewer={viewer} />
                ))}
              </div>
            </section>
          )}
          {radarHasData === true && priorityGaps.length > 0 && (
            <details className="mt-4 rounded-2xl border border-line bg-panel p-4">
              <summary className="cursor-pointer font-display text-sm font-semibold text-ink hover:text-primary">
                Xem các yêu cầu cần đạt còn sai ({priorityGaps.length})
              </summary>
              <div className="mt-3 space-y-3">
                {shownGaps.map((gap) => (
                  <GapRow key={gap.key} gap={gap} lessonHref={lessonHref} studentId={studentId} viewer={viewer} />
                ))}
              </div>
            </details>
          )}
        </div>
      )}

      {needs !== null && needs.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-1 font-display font-semibold text-ink">{copy.needsTitle}</h2>
          <p className="mb-3 text-sm text-muted">{copy.needsIntro}</p>
          <div className="space-y-2">
            {needs.map((need) => (
              <NeedRow
                key={need.id}
                need={need}
                lessonHref={lessonHref}
                outcomes={outcomesByNeed.get(`${need.studentId}|${need.topicId}|${need.form}`) ?? []}
                viewer={viewer}
              />
            ))}
          </div>
        </section>
      )}

      {viewer === "parent" && attempts !== null && attempts.length > 0 && (
        <section className="mt-6">
          <h2 className="mb-3 font-display font-semibold text-ink">Các bài con đã làm</h2>
          <div className="space-y-3">
            {attempts.map((p, i) => (
              // attempts mới nhất trước → bài liền trước (cũ hơn) là phần tử kế tiếp.
              <AttemptRow key={p.resultId} point={p} viewer={viewer} prev={attempts[i + 1]} />
            ))}
          </div>
        </section>
      )}

      {/* P6/P17/N4: phụ huynh 45–60 tuổi nhận số to + câu chữ nhanh hơn biểu đồ đường có nhãn trục
          nhỏ, và biểu đồ lặp đúng dữ liệu của danh sách trên → chỉ học sinh xem biểu đồ. */}
      {viewer === "student" && points !== null && points.length > 0 && (
        <section className="mt-6 rounded-2xl border border-line bg-panel p-5">
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="font-display font-semibold text-ink">Điểm theo thời gian</h2>
            {avg !== null && (
              <span className="text-sm text-muted">
                trung bình <b className="text-ink">{avg.toLocaleString("vi-VN")}</b>
              </span>
            )}
          </div>
          <div className="text-ink">
            <ScoreTrend points={points} />
          </div>
        </section>
      )}

      {/* L3: phần thưởng ngoài (hạng) chỉ ở cuối, sau việc cần làm. */}
      {viewer === "parent" && (
        <h2 className="mt-8 font-display font-semibold text-ink">Thành tích trong lớp</h2>
      )}
      {viewer === "parent" && (
        // P19: RP/danh hiệu là hệ thống điểm thưởng của web, không phải điểm học tập — nói rõ,
        // nếu không phụ huynh sẽ đọc "CAO THỦ · 2.180 RP" như một nhận xét học lực.
        <p className="parent-copy mt-1 text-muted">
          Điểm thưởng và danh hiệu con nhận khi làm bài trên web. Đây không phải điểm học tập — điểm
          học tập nằm ở phần trên.
        </p>
      )}
      <div className={viewer === "parent" ? "mt-3" : "mt-8"}>
        <RankCard status={rankStatus} href={viewer === "student" ? "/lop-hoc/xep-hang/" : null} />
      </div>
    </div>
  );
}
