"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { ExamQuestion, ExamQuestionPublic, QuestionResponse, QuestionStatus } from "@/features/exams/types";
import {
  gradeQuestion,
  questionStatus,
  QUESTION_STATUS_LABELS,
} from "@/features/exams/types";
import Html from "@/components/exams/ContentHtml";
import { allDistractorHints, distractorHints } from "@/features/lessons/practice-step";
import Badge from "@/components/ui/Badge";
import type { ChumInfo } from "@/features/exams/cau-chum";

const LETTERS = ["A", "B", "C", "D"];
const TF_LABELS = ["a)", "b)", "c)", "d)"];

const STATUS_PILL: Record<QuestionStatus, string> = {
  correct: "bg-emerald-500/15 text-emerald-300",
  partial: "bg-amber-500/15 text-amber-300",
  wrong: "bg-red-500/15 text-red-300",
  skipped: "bg-slate-500/20 text-muted",
  manual: "bg-warn/5 text-warn",
};

// Viền cho biết kết quả; nền vẫn là nền thẻ để hai chế độ sáng/tối đều đọc được.
const CARD_TONE: Record<QuestionStatus, string> = {
  correct: "border-emerald-500/40",
  partial: "border-amber-500/40",
  wrong: "border-red-500/40",
  skipped: "border-line",
  manual: "border-warn/30",
};

/**
 * Hiệu ứng "nảy" nhẹ (scale 1 → 1.015 → 1, 0.16s) mỗi khi phương án VỪA được
 * chọn — trước dùng framer-motion `animate={{ scale: [1,1.015,1] }}`, nay đổi
 * sang CSS thuần: bật class `.is-pulsing` trong 160ms rồi tự tắt.
 */
function usePickPulse(active: boolean): boolean {
  const [pulsing, setPulsing] = useState(false);
  const wasActive = useRef(active);

  useEffect(() => {
    if (active && !wasActive.current) {
      setPulsing(true);
      const timer = window.setTimeout(() => setPulsing(false), 160);
      wasActive.current = active;
      return () => window.clearTimeout(timer);
    }
    wasActive.current = active;
  }, [active]);

  return pulsing;
}

function OptionButton({
  picked,
  review,
  className,
  onClick,
  children,
}: {
  picked: boolean;
  review: boolean;
  className: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  const pulsing = usePickPulse(picked && !review);
  return (
    <button
      type="button"
      disabled={review}
      onClick={onClick}
      className={`${className} ${review ? "" : "active:scale-[0.98] motion-reduce:active:scale-100"} ${
        pulsing ? "animate-pick-pulse" : ""
      } transition-transform duration-150`}
    >
      {children}
    </button>
  );
}

interface Props {
  index: number; // số thứ tự hiển thị (1-based)
  /** Đang làm bài (review=false) có thể là bản lược đáp án; xem lại (review) bắt buộc là câu đủ đáp án. */
  question: ExamQuestion | ExamQuestionPublic;
  response: QuestionResponse;
  onChange?: (r: QuestionResponse) => void; // undefined = chế độ xem lại
  review?: boolean;
  /** Xem đáp án để tự đối chiếu (không tính là một lần làm bài) — bỏ điểm/số câu đúng, không tô đỏ. */
  selfCheck?: boolean;
  /** Giáo viên/trợ giảng: hiện lý do của MỌI phương án sai, không chỉ phương án người xem chọn. Tự bật khi `selfCheck`. */
  showAllNotes?: boolean;
  /** Câu chùm (features/exams/cau-chum.ts `chumOf`): nhãn "Sử dụng thông tin sau cho Câu 1 và Câu 2". Thiếu → nhãn chung. */
  chum?: ChumInfo | null;
  /** Danh sách nhiều câu: câu thứ hai trở đi của chùm thu gọn thông tin chung (đã hiện ở câu đầu). Mặc định mở. */
  danCollapsed?: boolean;
}

export default function QuestionCard({
  index,
  question,
  response: r,
  onChange,
  review = false,
  selfCheck = false,
  showAllNotes = false,
  chum = null,
  danCollapsed = false,
}: Props) {
  // Chỗ duy nhất ép kiểu: khi review=false thẻ không đọc answer/explanation (xem các nhánh `review &&` bên dưới),
  // còn review=true thì nơi gọi luôn đưa câu đủ đáp án (sau khi nộp / staff / check_practice_answer).
  const q = question as ExamQuestion;
  const scored = review && !selfCheck;
  const status = scored ? questionStatus(q, r) : null;
  const graded = scored && q.type !== "essay" ? gradeQuestion(q, r) : null;
  const border = status ? CARD_TONE[status] : "border-line";
  // Dòng "vì sao em chọn sai" cho đúng phương án/ý em đã chọn sai (câu có distractorNotes); không hiện khi tự đối chiếu.
  const hints = review && (selfCheck || showAllNotes) ? allDistractorHints(q) : scored ? distractorHints(q, r) : [];

  return (
    <div className={`exam-paper rounded-2xl border bg-panel p-5 ${border}`}>
      {q.dan && (
        // Thông tin chung của câu chùm nằm NGAY trên câu hỏi, cùng màn (N8 – chữ và hình cạnh nhau);
        // <details> để câu sau của chùm thu gọn được mà vẫn mở lại bằng một chạm (D2: summary ≥ 44px).
        <details
          open={!danCollapsed}
          className="group mb-4 rounded-xl border border-line border-l-4 border-l-primary/60 bg-bg"
        >
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 px-4 py-2 text-sm font-semibold text-muted [&::-webkit-details-marker]:hidden">
            <ChevronDown size={16} className="shrink-0 -rotate-90 transition-transform group-open:rotate-0" aria-hidden />
            <span className="italic">{chum?.label ?? "Sử dụng thông tin sau"}</span>
          </summary>
          <div className="exam-content px-4 pb-4 text-ink">
            <Html html={q.dan} />
          </div>
        </details>
      )}
      <div className="flex items-start gap-3">
        <p className="exam-content min-w-0 flex-1 font-medium text-ink">
          <span className="mr-1 font-semibold text-primary">Câu {index}.</span>
          <Html html={q.question} />
        </p>
        {status && (
          <span className="shrink-0 text-right">
            <span
              className={`inline-block rounded-lg px-2.5 py-1 text-sm font-semibold ${STATUS_PILL[status]}`}
            >
              {QUESTION_STATUS_LABELS[status]}
            </span>
            {graded && graded.max > 0 && (
              <span className="mt-1 block font-mono text-xs text-muted">
                {graded.earned.toLocaleString("vi-VN")}/{graded.max.toLocaleString("vi-VN")} đ
              </span>
            )}
          </span>
        )}
      </div>

      {q.type === "multiple_choice" && (
        <div className={`mt-4 grid gap-2 ${review ? "" : "sm:grid-cols-2"}`}>
          {q.options.map((opt, oi) => {
            const picked = r === oi;
            const isAnswer = oi === q.answer;
            const showPick = picked && !selfCheck;
            let cls = "border-line bg-surface-2 text-ink hover:border-line-strong";
            let dot = "bg-slate-500/20 text-ink";
            if (review) {
              if (isAnswer) {
                cls = "border-emerald-500/50 bg-emerald-500/10 text-emerald-100";
                dot = "bg-emerald-500 text-white";
              } else if (showPick) {
                cls = "border-red-500/50 bg-red-500/10 text-red-100";
                dot = "bg-red-500 text-white";
              } else {
                cls = "border-line text-muted";
                dot = "bg-slate-500/20 text-slate-500";
              }
            } else if (picked) {
              cls = "border-primary bg-primary/15 text-ink";
              dot = "bg-primary text-white";
            }
            return (
              <OptionButton
                key={oi}
                picked={picked}
                review={review}
                // Chạm lại phương án đang chọn thì GIỮ NGUYÊN (như tô phiếu thật): trước đây bấm lần 2 là bỏ chọn,
                // điện thoại lag chạm 2 lần → câu thành "chưa làm" mà em không hay (báo lỗi 24/10/2026). Đổi ý thì chạm phương án khác.
                onClick={() => {
                  if (!picked) onChange?.(oi);
                }}
                className={`flex items-start gap-3 rounded-xl border px-3 py-2.5 text-left text-base transition-colors ${cls}`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${dot}`}
                >
                  {LETTERS[oi]}
                </span>
                <span className="min-w-0 flex-1">
                  <Html html={opt} />
                  {review && (isAnswer || showPick) && (
                    <span className="mt-1.5 flex flex-wrap gap-1.5">
                      {isAnswer && <Badge tone="success">✓ Đáp án đúng</Badge>}
                      {showPick && (
                        <Badge tone={isAnswer ? "success" : "error"}>
                          {isAnswer ? "✓ Đã chọn" : "✗ Đã chọn"}
                        </Badge>
                      )}
                    </span>
                  )}
                </span>
              </OptionButton>
            );
          })}
          {review && !selfCheck && r === null && (
            <p className="text-sm text-slate-500">Đã bỏ qua câu này.</p>
          )}
        </div>
      )}

      {q.type === "true_false" && (
        <div className="mt-4 space-y-2">
          {q.statements.map((st, si) => {
            const picks = Array.isArray(r) ? r : [];
            const pick = picks[si] ?? null;
            const rightHere = review && !selfCheck && pick === st.answer;
            const wrongHere = review && !selfCheck && pick !== null && pick !== st.answer;
            return (
              <div
                key={si}
                className={`flex flex-wrap items-center gap-2 rounded-xl border px-3 py-2 text-base ${
                  wrongHere
                    ? "border-red-500/40 bg-red-500/5"
                    : rightHere
                      ? "border-emerald-500/40 bg-emerald-500/5"
                      : "border-line bg-surface-2"
                }`}
              >
                <span className="font-semibold text-muted">{TF_LABELS[si]}</span>
                <Html
                  html={st.text}
                  className="basis-[calc(100%-2.5rem)] text-ink sm:basis-auto sm:flex-1"
                />
                <span className="ml-auto flex gap-1">
                  {([true, false] as const).map((val) => {
                    const chosen = pick === val;
                    let cls = chosen
                      ? "bg-primary text-white"
                      : "bg-slate-500/20 text-muted hover:bg-slate-500/30";
                    if (review) {
                      if (val === st.answer) cls = "bg-emerald-500/80 text-ink";
                      else if (chosen && !selfCheck) cls = "bg-red-500/80 text-ink";
                      else cls = "bg-slate-500/20 text-slate-500";
                    }
                    return (
                      <button
                        key={String(val)}
                        type="button"
                        disabled={review}
                        onClick={() => {
                          if (chosen) return; // chạm lại Đúng/Sai đang chọn: giữ nguyên, không bỏ chọn (xem trắc nghiệm ở trên)
                          const next = [
                            ...(Array.isArray(r) ? r : [null, null, null, null]),
                          ];
                          next[si] = val;
                          onChange?.(next);
                        }}
                        className={`rounded-lg px-3 py-1 text-sm font-semibold transition-transform transition-colors duration-150 ${
                          review ? "" : "active:scale-[0.94] motion-reduce:active:scale-100"
                        } ${cls}`}
                      >
                        {review && chosen && !selfCheck ? "✓ " : ""}
                        {val ? "Đúng" : "Sai"}
                      </button>
                    );
                  })}
                </span>
                {review && !selfCheck && pick === null && <Badge tone="neutral">Bỏ qua</Badge>}
              </div>
            );
          })}
        </div>
      )}

      {q.type === "short_answer" && (
        <div className="mt-4">
          {review ? (
            <div className="flex flex-wrap items-center gap-2 text-base">
              {!selfCheck && (
                <span className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-2 px-3 py-1.5">
                  <span className="text-sm text-muted">Câu trả lời</span>
                  <span className="font-mono font-semibold text-ink">
                    {typeof r === "string" && r.trim() !== "" ? r : "—"}
                  </span>
                </span>
              )}
              <span className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5">
                <span className="text-sm text-emerald-200/80">Đáp án</span>
                <span className="font-mono font-semibold text-emerald-300">{q.answer}</span>
              </span>
            </div>
          ) : (
            <input
              // Bàn phím số thập phân của iOS không có dấu trừ. Đề lược đáp án (học sinh đang làm bài) không biết
              // đáp án âm hay dương → dùng bàn phím chữ; chỉ khi có đáp án (staff) mới chọn bàn phím số cho câu dương.
              inputMode={q.answer == null || /^[-−–]/.test(String(q.answer).trim()) ? "text" : "decimal"}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              value={typeof r === "string" ? r : ""}
              onChange={(e) => {
                const v = e.target.value.replace(/[−–]/g, "-").replace(/[^0-9,.\-]/g, "").slice(0, 4);
                onChange?.(v);
              }}
              placeholder="Đáp án (tối đa 4 ký tự)"
              className="w-48 rounded-xl border border-line-strong bg-surface-2 px-4 py-2.5 font-mono text-ink placeholder:text-sm placeholder:text-slate-500 focus:border-primary focus:outline-none"
            />
          )}
        </div>
      )}

      {q.type === "essay" && (
        <div className="mt-4 space-y-3">
          {review ? (
            <>
              {!selfCheck && (
                <div className="rounded-xl border border-line bg-surface-2 p-3 text-sm text-ink">
                  <span className="font-semibold text-muted">Bài làm: </span>
                  {typeof r === "string" && r.trim() ? r : "—"}
                </div>
              )}
              {q.suggestedAnswer && (
                <div className="rounded-xl border border-primary/20 bg-primary-soft p-3 text-sm text-ink">
                  <span className="font-semibold text-primary">Đáp án gợi ý: </span>
                  {q.suggestedAnswer}
                </div>
              )}
              {q.gradingGuide && (
                <div className="rounded-xl border border-line p-3 text-sm text-muted">
                  <span className="font-semibold text-ink">Hướng dẫn chấm: </span>
                  {q.gradingGuide}
                </div>
              )}
            </>
          ) : (
            <textarea
              value={typeof r === "string" ? r : ""}
              onChange={(e) => onChange?.(e.target.value)}
              rows={7}
              placeholder="Nhập bài làm tự luận…"
              className="w-full rounded-xl border border-line-strong bg-surface-2 px-4 py-3 text-sm leading-6 text-ink placeholder:text-slate-500 focus:border-primary focus:outline-none"
            />
          )}
        </div>
      )}

      {q.type === "translation" && (
        <div className="mt-4 space-y-3">
          {review ? (
            <>
              {!selfCheck && (
                <div className="rounded-xl border border-line bg-surface-2 p-3 text-sm text-ink">
                  <span className="font-semibold text-muted">Bản dịch của tôi: </span>
                  {typeof r === "string" && r.trim() ? r : "—"}
                  {graded && (
                    <span className="mt-1 block font-mono text-xs text-muted">
                      Khớp {Math.round((graded.earned / graded.max) * 100)}% số chữ
                    </span>
                  )}
                </div>
              )}
              <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-sm text-ink">
                <span className="font-semibold text-emerald-300">Bản dịch mẫu: </span>
                {q.answers[0]}
              </div>
            </>
          ) : (
            <>
              <textarea
                value={typeof r === "string" ? r : ""}
                onChange={(e) => onChange?.(e.target.value)}
                rows={4}
                lang="vi"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                placeholder="Gõ bản dịch tiếng Việt…"
                className="w-full rounded-xl border border-line-strong bg-surface-2 px-4 py-3 text-base leading-6 text-ink placeholder:text-sm placeholder:text-slate-500 focus:border-primary focus:outline-none"
              />
              <p className="text-sm text-muted">Điểm tính theo % số chữ đúng so với bản dịch mẫu (không cần gõ đủ dấu).</p>
            </>
          )}
        </div>
      )}

      {hints.length > 0 && (
        <div className="mt-3 space-y-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-ink">
          {hints.map((h) => (
            <div key={h.label}>
              <span className="font-semibold">Vì sao {h.label} sai: </span>
              <Html html={h.note} />
            </div>
          ))}
        </div>
      )}

      {review && q.explanation && (
        <details open={status !== "correct"} className="group mt-3">
          <summary className="flex cursor-pointer list-none items-center gap-1.5 text-sm font-semibold text-cyan">
            Xem giải thích chi tiết
            <ChevronDown size={16} className="transition-transform group-open:rotate-180" />
          </summary>
          <div className="mt-2 rounded-xl border border-line bg-surface-2 p-3 text-base text-ink">
            <Html html={q.explanation} />
          </div>
        </details>
      )}
    </div>
  );
}
