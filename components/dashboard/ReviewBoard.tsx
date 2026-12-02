"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import { useRouter } from "next/navigation";
import { ChevronLeft, ChevronRight, Eye, Maximize, NotebookPen, Presentation, Sparkles, X, ZoomIn, ZoomOut } from "lucide-react";
import ContentHtml from "@/components/exams/ContentHtmlLazy";
import { useAuth } from "@/components/auth/AuthProvider";
import { useToast } from "@/components/ui/Toast";
import { QUESTION_FORM_LABELS, type ExamQuestion } from "@/features/exams/types";
import type { Chapter } from "@/features/lessons/types";
import type { ExamReviewData, ReviewQuestionStat } from "@/services/analytics";
import { classGrade, fetchClasses } from "@/services/classes";
import { createReviewHomework, findLessonBoundary, lessonIdsBefore, outcomeTopicIdsForLessons } from "@/services/homework";
import { fetchChapters, fetchLessons, type LessonWithItemRefs } from "@/services/lessons";
import ReviewPrep from "@/components/dashboard/ReviewPrep";
import ReviewSlides from "@/components/dashboard/ReviewSlides";
import { readCachedAnalysis, type AiExamAnalysis } from "@/services/ai-exam-analysis";

const ZOOM_MIN = 0.4;
const ZOOM_MAX = 2;
const ZOOM_STEP = 0.1;

const LETTERS = ["A", "B", "C", "D"];
const TYPE_LABEL: Record<ExamQuestion["type"], string> = {
  multiple_choice: "Trắc nghiệm",
  true_false: "Đúng — Sai",
  short_answer: "Trả lời ngắn",
  essay: "Tự luận",
  translation: "Dịch",
};

const escapeText = (t: string) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function pctOf(stat: ReviewQuestionStat) {
  return stat.attempted > 0 ? Math.round((stat.correctN / stat.attempted) * 100) : null;
}
function band(p: number | null) {
  if (p === null) return "mid";
  return p >= 75 ? "easy" : p >= 50 ? "mid" : "hard";
}

export default function ReviewBoard({ data, examId, classId, canCreateHomework = true }: { data: ExamReviewData; examId: number; classId: number; canCreateHomework?: boolean }) {
  const router = useRouter();
  const { profile } = useAuth();
  const toast = useToast();
  const [idx, setIdx] = useState(() => {
    if (typeof window === "undefined") return 0;
    const q = Number(new URLSearchParams(window.location.search).get("q"));
    return Number.isInteger(q) && q >= 0 && q < data.questions.length ? q : 0;
  });
  const [reveal, setReveal] = useState(0); // 0 none, 1 answer, 2 explanation
  const [onlyHard, setOnlyHard] = useState(false);
  const [zoom, setZoom] = useState(() => {
    if (typeof window === "undefined") return 1;
    const saved = Number(localStorage.getItem("rb-zoom"));
    return saved >= ZOOM_MIN && saved <= ZOOM_MAX ? saved : 1;
  });
  const [catalog, setCatalog] = useState<{ grade: string | null; chapters: Chapter[]; lessons: LessonWithItemRefs[] } | null>(null);
  const [creatingReview, setCreatingReview] = useState(false);
  // Bước 0 "Phân tích trước khi chữa": tự mở khi vào bảng (trừ khi mở thẳng một câu bằng ?q=) và lớp đã có bài nộp.
  const [showPrep, setShowPrep] = useState(() => {
    if (typeof window === "undefined" || data.totalStudents === 0) return false;
    return !new URLSearchParams(window.location.search).has("q");
  });
  const showPrepRef = useRef(showPrep);
  useEffect(() => {
    showPrepRef.current = showPrep;
  }, [showPrep]);
  const [ai, setAi] = useState<AiExamAnalysis | null>(() =>
    typeof window === "undefined" ? null : readCachedAnalysis(examId, classId, data.totalStudents),
  );
  const [reviewCreated, setReviewCreated] = useState(false);
  // Trình chiếu phân tích cho cả lớp (ReviewSlides tự bắt phím ở pha capture nên phím bảng không chạy chồng).
  const [showSlides, setShowSlides] = useState(false);

  useEffect(() => {
    if (!canCreateHomework) return;
    Promise.all([fetchClasses(), fetchChapters(), fetchLessons()])
      .then(([classes, chapters, lessons]) => {
        const grade = classGrade(classes.find((c) => c.id === classId)?.name ?? "");
        setCatalog({ grade, chapters, lessons });
      })
      .catch(() => setCatalog({ grade: null, chapters: [], lessons: [] }));
  }, [classId, canCreateHomework]);

  const { questions, stats } = data;
  const q = questions[idx];
  const stat = stats[idx];

  const zoomBy = (delta: number) => {
    setZoom((z) => {
      const next = Math.round(Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, z + delta)) * 100) / 100;
      localStorage.setItem("rb-zoom", String(next));
      return next;
    });
  };
  const resetZoom = () => {
    setZoom(1);
    localStorage.setItem("rb-zoom", "1");
  };

  const go = (i: number) => {
    setIdx(Math.max(0, Math.min(questions.length - 1, i)));
    setReveal(0);
  };
  const cycleReveal = () => setReveal((r) => Math.min(2, r + 1));

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (showPrepRef.current) {
        if (e.key === "Escape") setShowPrep(false);
        return;
      }
      if (e.key === "ArrowRight") go(idx + 1);
      else if (e.key === "ArrowLeft") go(idx - 1);
      else if (e.code === "Space") {
        e.preventDefault();
        cycleReveal();
      } else if (e.key === "r" || e.key === "R") setReveal(0);
      else if (e.key === "f" || e.key === "F") toggleFullscreen();
      else if (e.key === "+" || e.key === "=") zoomBy(ZOOM_STEP);
      else if (e.key === "-" || e.key === "_") zoomBy(-ZOOM_STEP);
      else if (e.key === "0") resetZoom();
      else if (e.key === "Escape" && !document.fullscreenElement) router.back();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx]);

  // Điện thoại nối tivi/máy chiếu: giữ màn hình sáng suốt buổi chữa bài (Wake Lock, iOS 16.4+).
  useEffect(() => {
    let lock: { release: () => Promise<void> } | null = null;
    const nav = navigator as Navigator & { wakeLock?: { request: (t: "screen") => Promise<{ release: () => Promise<void> }> } };
    const acquire = () => {
      if (!nav.wakeLock || document.visibilityState !== "visible") return;
      nav.wakeLock.request("screen").then((l) => (lock = l)).catch(() => {});
    };
    acquire();
    document.addEventListener("visibilitychange", acquire);
    return () => {
      document.removeEventListener("visibilitychange", acquire);
      lock?.release().catch(() => {});
    };
  }, []);

  // Vuốt ngang để chuyển câu (iPhone không có phím mũi tên).
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
  };
  const onTouchEnd = (e: TouchEvent) => {
    const s0 = touchStart.current;
    touchStart.current = null;
    if (!s0) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - s0.x;
    const dy = t.clientY - s0.y;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 2) go(idx + (dx < 0 ? 1 : -1));
  };

  // iPhone Safari không có Fullscreen API cho trang web → ẩn nút thay vì để nút chết.
  const canFullscreen = typeof document !== "undefined" && !!document.documentElement.requestFullscreen;

  function toggleFullscreen() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen();
  }

  const chips = useMemo(() => {
    const list = questions.map((_, i) => {
      const p = pctOf(stats[i]);
      return { i, p, b: band(p) };
    });
    // Câu sai nhiều nhất (tỉ lệ đúng thấp nhất) lên trước, câu chưa có lượt làm xuống cuối.
    return [...list].sort((a, b) => {
      const wrongA = a.p === null ? -1 : 100 - a.p;
      const wrongB = b.p === null ? -1 : 100 - b.p;
      return wrongB - wrongA;
    });
  }, [questions, stats]);

  const p = pctOf(stat);
  const b = band(p);
  const aiNote = ai?.questions.find((n) => n.index === idx) ?? null;

  async function createReview() {
    if (!profile || !catalog) return;
    const wrongQuestions = chips
      .filter((c) => c.p !== null)
      .slice(0, 10)
      .map((c) => questions[c.i]);
    if (wrongQuestions.length === 0) {
      toast("error", "Chưa có lượt làm nào trong lớp để chọn câu sai nhiều nhất.");
      return;
    }
    setCreatingReview(true);
    try {
      const boundary = findLessonBoundary(examId, catalog.lessons, catalog.chapters);
      const lessonIds = boundary ? lessonIdsBefore(boundary.lessonId, catalog.lessons, catalog.chapters) : [];
      const topicIds = catalog.grade ? await outcomeTopicIdsForLessons(catalog.grade, lessonIds) : [];
      const result = await createReviewHomework({
        classId,
        sourceExamId: examId,
        subjectCode: "vat-ly",
        title: `BTVN ôn tập · ${data.examTitle}`,
        wrongQuestions,
        grade: catalog.grade ?? "",
        topicIds,
        createdBy: profile.id,
      });
      setReviewCreated(true);
      toast("success", `Đã tạo BTVN ôn tập: ${wrongQuestions.length} câu sai + ${result.bankCount} câu ngân hàng.`);
    } catch (e) {
      toast("error", e instanceof Error ? e.message : "Chưa tạo được BTVN ôn tập.");
    } finally {
      setCreatingReview(false);
    }
  }

  return (
    <div
      className={`review-board${reveal >= 1 ? " rb-revealed" : ""}`}
      style={{ "--rb-zoom": zoom } as CSSProperties}
    >
      <div className="rb-topbar">
        <div>
          <span className="rb-eyebrow">Bảng chữa bài · ThachLab</span>
          <h1>{data.examTitle}</h1>
        </div>
        <div className="rb-spacer" />
        <div className="rb-progress">
          <span>
            Câu <b>{idx + 1}</b>/{questions.length}
          </span>
          <span className="rb-progress-track">
            <span
              className="rb-progress-fill"
              style={{ width: `${Math.round(((idx + 1) / questions.length) * 100)}%` }}
            />
          </span>
        </div>
        <div className="rb-zoom">
          <button
            className="rb-btn rb-btn-icon"
            onClick={() => zoomBy(-ZOOM_STEP)}
            disabled={zoom <= ZOOM_MIN}
            title="Chữ nhỏ hơn (-)"
          >
            <ZoomOut size={16} />
          </button>
          <button className="rb-btn rb-zoom-pct" onClick={resetZoom} title="Về 100% (0)">
            {Math.round(zoom * 100)}%
          </button>
          <button
            className="rb-btn rb-btn-icon"
            onClick={() => zoomBy(ZOOM_STEP)}
            disabled={zoom >= ZOOM_MAX}
            title="Chữ to hơn (+)"
          >
            <ZoomIn size={16} />
          </button>
        </div>
        <button
          className="rb-btn"
          onClick={() => setShowPrep(true)}
          title="Phân tích bài làm cả lớp + AI gợi ý chủ đề cần ôn"
        >
          <Sparkles size={16} /> <span className="rb-btn-text">Phân tích</span>
        </button>
        {data.totalStudents > 0 && (
          <button className="rb-btn" onClick={() => setShowSlides(true)} title="Trình chiếu phân tích cho cả lớp xem">
            <Presentation size={16} /> <span className="rb-btn-text">Chiếu cho lớp</span>
          </button>
        )}
        {canCreateHomework && (
        <button
          className="rb-btn"
          onClick={createReview}
          disabled={creatingReview || reviewCreated || !catalog}
          title="Tạo đề BTVN từ 10 câu sai nhiều nhất + 20 câu ngân hàng"
        >
          <NotebookPen size={16} /> <span className="rb-btn-text">{reviewCreated ? "Đã tạo BTVN ôn tập" : creatingReview ? "Đang tạo…" : "Tạo BTVN ôn tập"}</span>
        </button>
        )}
        {canFullscreen && (
          <button className="rb-btn" onClick={toggleFullscreen} title="Toàn màn hình (F)">
            <Maximize size={16} /> <span className="rb-btn-text">Toàn màn hình</span>
          </button>
        )}
        <button className="rb-btn" onClick={() => router.back()} title="Thoát (Esc)" aria-label="Thoát">
          <X size={16} /> <span className="rb-btn-text">Thoát</span>
        </button>
      </div>

      <div className="rb-stage-wrap" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div className="rb-stage">
          <div className="rb-qmeta">
            <span className="rb-qnum">Câu {idx + 1}</span>
            <span className="rb-tag">{TYPE_LABEL[q.type]}</span>
            {q.topic && <span className="rb-tag topic">{q.topic}</span>}
            {q.form && (q.form === "ly_thuyet" || q.form === "bai_tap") && (
              <span className="rb-tag">{QUESTION_FORM_LABELS[q.form]}</span>
            )}
            <span className={`rb-result rb-r-${b}${reveal >= 1 ? " show" : ""}`}>
              <i className="dot" />
              {p === null
                ? "Chưa có lượt làm"
                : `${p}% cả lớp làm đúng (${stat.correctN}/${stat.attempted})`}
            </span>
          </div>

          {aiNote && (
            <details className="rb-ai-note">
              <summary>
                <Sparkles size={14} /> Ghi chú AI cho giáo viên
              </summary>
              <ContentHtml html={escapeText(aiNote.misconception)} />
              {aiNote.teachingTip && (
                <div className="rb-ai-tip">
                  <b>Cách chữa: </b>
                  <ContentHtml html={escapeText(aiNote.teachingTip)} />
                </div>
              )}
            </details>
          )}

          <div className="rb-qtext exam-paper">
            <ContentHtml html={q.question} />
          </div>

          {q.type === "multiple_choice" && (
            <div className="rb-options exam-paper">
              {q.options.map((opt, i) => {
                const n = stat.optionCounts?.[i] ?? 0;
                const optPct = stat.attempted > 0 ? Math.round((n / stat.attempted) * 100) : 0;
                const isCorrect = i === q.answer;
                return (
                  <div key={i} className={`rb-opt${isCorrect ? " correct" : ""}`}>
                    <span className="rb-letter">{LETTERS[i]}</span>
                    <span className="rb-body">
                      <ContentHtml html={opt} />
                      <span className="rb-stat">
                        <span>{n} HS</span>
                        <span className="rb-bar">
                          <i style={{ width: `${optPct}%` }} />
                        </span>
                        <span>{optPct}%</span>
                      </span>
                    </span>
                    <span className="rb-badge">✓ đáp án đúng</span>
                  </div>
                );
              })}
            </div>
          )}

          {q.type === "true_false" && (
            <div className="rb-tf-list">
              {q.statements.map((s, i) => {
                const n = stat.statementCorrectN?.[i] ?? 0;
                const stPct = stat.attempted > 0 ? Math.round((n / stat.attempted) * 100) : 0;
                return (
                  <div key={i} className={`rb-tf-row ${s.answer ? "t" : "f"}`}>
                    <span className="rb-letter">{String.fromCharCode(97 + i)})</span>
                    <span className="rb-body">
                      <ContentHtml html={s.text} />
                    </span>
                    <span className="rb-pct">{stPct}% đúng</span>
                    <span className="rb-verdict">{s.answer ? "Đúng" : "Sai"}</span>
                  </div>
                );
              })}
            </div>
          )}

          {q.type === "short_answer" && (
            <div className="rb-sa-box">
              <span className="rb-label">Đáp số</span>
              <span className="rb-value">{reveal >= 1 ? q.answer : "?"}</span>
            </div>
          )}

          {q.type === "essay" && (
            <div className="rb-sa-box">
              <span className="rb-label">Đáp án gợi ý</span>
              {reveal >= 1 && <ContentHtml html={q.suggestedAnswer || "(chưa có)"} />}
            </div>
          )}

          {q.explanation && (
            <div className={`rb-explain${reveal >= 2 ? " open" : ""}`}>
              <div className="rb-inner">
                <div className="rb-lbl">💡 Lời giải</div>
                <ContentHtml html={q.explanation} />
              </div>
            </div>
          )}

          <div className="rb-hint">
            <span>
              <kbd>Space</kbd> hiện đáp án → lời giải
            </span>
            <span>
              <kbd>←</kbd> <kbd>→</kbd> chuyển câu
            </span>
            <span>
              <kbd>F</kbd> toàn màn hình
            </span>
            <span>
              <kbd>R</kbd> ẩn lại
            </span>
            <span>
              <kbd>+</kbd> <kbd>-</kbd> phóng to / thu nhỏ chữ
            </span>
          </div>
        </div>
      </div>

      <div className="rb-navbar">
        <div className="rb-controls">
          <button className="rb-ctl" onClick={() => go(idx - 1)} disabled={idx === 0} aria-label="Câu trước">
            <ChevronLeft size={22} />
          </button>
          <button className="rb-ctl rb-ctl-main" onClick={cycleReveal} disabled={reveal >= (q.explanation ? 2 : 1)}>
            <Eye size={20} />
            {reveal === 0 ? "Hiện đáp án" : q.explanation && reveal === 1 ? "Hiện lời giải" : "Đã hiện hết"}
          </button>
          <button className="rb-ctl" onClick={() => setReveal(0)} disabled={reveal === 0} aria-label="Ẩn lại">
            Ẩn
          </button>
          <button className="rb-ctl" onClick={() => go(idx + 1)} disabled={idx === questions.length - 1} aria-label="Câu sau">
            <ChevronRight size={22} />
          </button>
        </div>
        <div className="rb-navtools">
          <label className="rb-filt">
            <input
              type="checkbox"
              checked={onlyHard}
              onChange={(e) => setOnlyHard(e.target.checked)}
            />
            Chỉ hiện câu &lt; 70% đúng
          </label>
          <span style={{ fontSize: ".78rem", color: "var(--rb-muted)" }}>
            {data.totalStudents} lượt nộp gần nhất trong lớp
          </span>
          <div className="rb-legend">
            <span>
              <i style={{ background: "var(--rb-ok)" }} />
              Dễ ≥75%
            </span>
            <span>
              <i style={{ background: "var(--rb-warn)" }} />
              Trung bình
            </span>
            <span>
              <i style={{ background: "var(--rb-bad)" }} />
              Khó &lt;50%
            </span>
          </div>
        </div>
        <div className="rb-strip">
          {chips.map((c) => (
            <button
              key={c.i}
              className={`rb-chip${c.i === idx ? " active" : ""}${
                onlyHard && (c.p ?? 100) >= 70 ? " hidden" : ""
              }`}
              style={
                c.i === idx
                  ? undefined
                  : {
                      borderColor: `var(--rb-${c.b === "easy" ? "ok" : c.b === "mid" ? "warn" : "bad"}-line)`,
                    }
              }
              title={`Câu ${c.i + 1}${c.p !== null ? ` · ${c.p}% đúng` : ""}`}
              onClick={() => go(c.i)}
            >
              <b>{c.i + 1}</b>
            </button>
          ))}
        </div>
      </div>
      {showPrep && (
        <ReviewPrep
          data={data}
          examId={examId}
          classId={classId}
          ai={ai}
          onAi={setAi}
          onJump={(i) => {
            go(i);
            setShowPrep(false);
          }}
          onPresent={() => {
            setShowPrep(false);
            setShowSlides(true);
          }}
          onClose={() => setShowPrep(false)}
        />
      )}
      {showSlides && (
        <ReviewSlides
          data={data}
          ai={ai}
          onJump={(i) => {
            go(i);
            setShowSlides(false);
          }}
          onClose={() => setShowSlides(false)}
        />
      )}
    </div>
  );
}
