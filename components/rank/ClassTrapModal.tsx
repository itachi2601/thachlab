"use client";

/**
 * Màn luyện một bộ "Bẫy của lớp": ≤ 5 câu tương tự cùng dạng với câu cả lớp từng sa bẫy (câu gốc không lặp lại,
 * chỉ để xem sau khi trả lời). Chấm TỪNG câu ngay (L1: phản hồi tức thì + vì sao sai), rồi mới hiện
 * "Vì sao dễ nhầm / Mẹo tránh" do giáo viên duyệt. Sai → câu gốc vào Kho bẫy cá nhân (server ghi).
 * N1/N5: mỗi màn một câu, học sinh bấm "Câu tiếp". L3: không RP; màn cuối chỉ có kết quả + tiến độ chung của lớp.
 * E1–E3: nhãn như đề thật (QuestionCard). M4: đúng/sai luôn kèm chữ.
 */
import { useEffect, useState } from "react";
import { ArrowRight, CheckCircle2, Users, X, XCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import QuestionCard from "@/components/exams/QuestionCard";
import ContentHtml from "@/components/exams/ContentHtml";
import type { ExamQuestion, QuestionResponse } from "@/features/exams/types";
import { emptyResponses, isAnswered } from "@/features/exams/types";
import {
  answerClassTrap,
  startClassTrapSession,
  type ClassTrapAnswer,
  type ClassTrapQuestion,
  type ClassTrapSet,
} from "@/services/class-traps";

const LETTERS = ["A", "B", "C", "D"];

/** Câu từ RPC (không đáp án) → ExamQuestion; `answer`/`explanation` điền khi đã chấm để QuestionCard xem lại. */
function toExamQuestion(
  q: Pick<ClassTrapQuestion, "type" | "question" | "dan" | "options" | "statements">,
  answer: ClassTrapAnswer["answer"] = null,
  explanation = "",
): ExamQuestion {
  const dan = q.dan ?? undefined;
  if (q.type === "multiple_choice")
    return { type: "multiple_choice", question: q.question, dan, options: q.options ?? [], answer: typeof answer === "number" ? answer : -1, explanation };
  if (q.type === "true_false")
    return {
      type: "true_false",
      question: q.question,
      dan,
      statements: (q.statements ?? []).map((s, i) => ({ text: s.text, answer: Array.isArray(answer) ? Boolean(answer[i]) : true })),
      explanation,
    };
  return { type: "short_answer", question: q.question, dan, answer: typeof answer === "string" ? answer : "", explanation };
}

function answerText(type: ClassTrapQuestion["type"], a: ClassTrapAnswer["answer"]): string {
  if (a === null || a === undefined) return "";
  if (type === "multiple_choice" && typeof a === "number") return `${LETTERS[a] ?? "?"}.`;
  if (type === "true_false" && Array.isArray(a))
    return a.map((v, i) => `${String.fromCharCode(97 + i)}) ${v ? "Đúng" : "Sai"}`).join("  ");
  return String(a);
}

export default function ClassTrapModal({ set, onClose }: { set: ClassTrapSet; onClose: () => void }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sessionId, setSessionId] = useState(0);
  const [items, setItems] = useState<ClassTrapQuestion[]>([]);
  const [cur, setCur] = useState(0);
  const [responses, setResponses] = useState<QuestionResponse[]>([]);
  const [results, setResults] = useState<(ClassTrapAnswer | null)[]>([]);
  const [checking, setChecking] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    let off = false;
    startClassTrapSession(set.class_id, set.chapter_id ?? 0)
      .then((d) => {
        if (off) return;
        const qs = d.ok ? (d.questions ?? []) : [];
        setSessionId(d.session_id ?? 0);
        setItems(qs);
        setResponses(emptyResponses(qs));
        setResults(qs.map(() => null));
      })
      .catch((e) => !off && setError(e instanceof Error ? e.message : "Không tải được câu luyện."))
      .finally(() => !off && setLoading(false));
    return () => {
      off = true;
    };
  }, [set.class_id, set.chapter_id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const total = items.length;
  const item = items[cur];
  const res = results[cur];
  const last = results.filter(Boolean).at(-1) ?? null;
  const correctN = results.filter((r) => r?.correct).length;

  async function check() {
    if (!item || checking) return;
    setChecking(true);
    setError("");
    try {
      const r = await answerClassTrap(sessionId, item.item, responses[cur]);
      setResults((prev) => prev.map((x, i) => (i === cur ? r : x)));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Chưa chấm được câu này. Vui lòng thử lại.");
    } finally {
      setChecking(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Bẫy của lớp: ${set.chapter_title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-4"
    >
      <div className="relative flex max-h-[92vh] w-full max-w-2xl flex-col rounded-3xl border border-line bg-panel shadow-2xl">
        <div className="flex items-center justify-between border-b border-line px-5 py-3 sm:px-6">
          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold text-ink">Bẫy của lớp · {set.chapter_title}</h2>
            {total > 0 && !finished && (
              <p className="text-xs text-muted">
                Câu {cur + 1}/{total} · câu tương tự cùng dạng
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-muted hover:bg-panel-soft hover:text-ink"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {loading ? (
            <p className="py-16 text-center text-sm text-muted">Đang chuẩn bị câu luyện…</p>
          ) : error && total === 0 ? (
            <p className="py-16 text-center text-sm text-muted">{error}</p>
          ) : total === 0 ? (
            <p className="py-16 text-center text-sm text-muted">Bộ này tạm thời chưa có câu để luyện.</p>
          ) : finished ? (
            <div className="space-y-4 py-4 text-center">
              <p className="text-xs font-medium uppercase tracking-wider text-muted">Kết quả lượt luyện</p>
              <p className="text-3xl font-bold text-ink">
                Đúng {correctN}/{total} câu
              </p>
              {correctN < total && (
                <p className="text-sm text-muted">Câu chưa đúng đã được thêm vào Kho bẫy để ôn lại sau.</p>
              )}
              {last && (
                <p className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/10 px-3.5 py-1 text-sm font-medium text-sky-700">
                  <Users className="h-4 w-4" /> Lớp đã xoá {last.class_cleared}/{last.class_total} bẫy
                </p>
              )}
              <p className="text-[13px] text-muted">
                Làm đúng lại vào một ngày khác để vượt hẳn bẫy — mỗi lần vượt góp phần xoá bẫy của cả lớp.
              </p>
            </div>
          ) : item ? (
            <div className="space-y-4">
              <QuestionCard
                key={`${cur}-${res ? "r" : "q"}`}
                index={cur + 1}
                question={res ? toExamQuestion(item, res.answer, res.explanation ?? "") : toExamQuestion(item)}
                response={responses[cur]}
                review={Boolean(res) && res?.answer !== null}
                onChange={
                  res
                    ? undefined
                    : (v) => setResponses((prev) => prev.map((x, i) => (i === cur ? v : x)))
                }
              />

              {res && (
                <div className="space-y-3">
                  <p
                    className={`flex items-center gap-2 text-sm font-semibold ${res.correct ? "text-emerald-700" : "text-rose-700"}`}
                  >
                    {res.correct ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                    {res.correct
                      ? "Đúng — đã tránh được bẫy"
                      : res.answer === null
                        ? "Chưa đúng."
                        : `Chưa đúng. Đáp án: ${answerText(item.type, res.answer)}`}
                  </p>

                  <div className="space-y-2 rounded-2xl border border-sky-500/30 bg-sky-500/5 p-4 text-[14px] leading-relaxed text-ink">
                    {res.trap_note && (
                      <p className="text-[13px] text-muted">
                        Bẫy này từ Câu {res.question_index + 1}
                        {res.exam_title ? ` đề «${res.exam_title}»` : ""}: {res.trap_note}.
                      </p>
                    )}
                    {res.why && (
                      <div>
                        <p className="font-semibold">Vì sao dễ nhầm</p>
                        <ContentHtml html={escapeHtml(res.why)} />
                      </div>
                    )}
                    {res.avoid && (
                      <div>
                        <p className="font-semibold">Mẹo tránh bẫy</p>
                        <ContentHtml html={escapeHtml(res.avoid)} />
                      </div>
                    )}
                  </div>

                  {res.original && !item.is_original && (
                    <details className="rounded-2xl border border-line">
                      <summary className="flex min-h-11 cursor-pointer items-center px-4 text-[13px] font-medium text-ink">
                        Xem câu gốc cả lớp từng sai
                      </summary>
                      <div className="px-2 pb-2">
                        <QuestionCard
                          index={res.question_index + 1}
                          question={toExamQuestion(res.original, res.original.answer)}
                          response={emptyResponses([res.original])[0]}
                          review={res.original.answer !== null}
                          selfCheck
                        />
                      </div>
                    </details>
                  )}

                  {!res.correct && (
                    <p className="text-[13px] text-muted">Câu gốc đã được thêm vào Kho bẫy để ôn lại sau.</p>
                  )}
                </div>
              )}
              {error && <p className="text-sm text-rose-700">{error}</p>}
            </div>
          ) : null}
        </div>

        {!loading && total > 0 && (
          <div className="flex justify-end border-t border-line px-5 py-3 sm:px-6">
            {finished ? (
              <Button type="button" variant="primary" onClick={onClose} className="min-h-11 px-6 text-sm font-semibold">
                Đóng
              </Button>
            ) : !res ? (
              <Button
                type="button"
                variant="primary"
                disabled={checking || !item || !isAnswered(item, responses[cur])}
                onClick={check}
                className="min-h-11 px-6 text-sm font-semibold"
              >
                {checking ? "Đang chấm…" : "Kiểm tra"}
              </Button>
            ) : (
              <Button
                type="button"
                variant="primary"
                onClick={() => (cur < total - 1 ? setCur(cur + 1) : setFinished(true))}
                className="min-h-11 px-6 text-sm font-semibold"
              >
                {cur < total - 1 ? "Câu tiếp" : "Xem kết quả"} <ArrowRight className="ml-1 h-4 w-4" />
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/** Lời giáo viên là chữ thường (có thể chứa $…$) — escape HTML rồi để ContentHtml dựng KaTeX. */
function escapeHtml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
