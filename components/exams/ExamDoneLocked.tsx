"use client";

import { useEffect, useState } from "react";
import QuestionCard from "@/components/exams/QuestionCard";
import { useAuth } from "@/components/auth/AuthProvider";
import Badge from "@/components/ui/Badge";
import Html from "@/components/exams/ContentHtml";
import { fetchWrongNotes, type WrongNote } from "@/services/exam-server";
import { chumListProps } from "@/features/exams/cau-chum";
import { isAnswered, type ExamQuestionPublic, type QuestionResponse } from "@/features/exams/types";

function formatClock(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/**
 * Màn sau khi nộp khi server CHƯA mở đáp án (submit_exam_attempt trả answers_revealed = false). Hai quy tắc:
 * đề ngân hàng các trường / thi thử trường–sở ở mục Kiểm tra (reveal_at_70) chỉ mở khi đạt từ 7,0 (thầy chốt 12/12/2026);
 * đề đánh giá khác mở sau 2 lượt nộp hoặc khi đạt điểm đạt. Hiện điểm + đúng/sai từng câu (per_question) và chính
 * câu hỏi cùng đáp án em đã chọn; ẩn đáp án đúng và lời giải. Không tự chấm lại ở máy (không có đáp án).
 */
export default function ExamDoneLocked({
  title,
  questions,
  responses,
  perQuestion,
  score10,
  correctCount,
  usedSeconds,
  resultId,
  passScore,
  revealAt70 = false,
  examId,
}: {
  title: string;
  questions: ExamQuestionPublic[];
  responses: QuestionResponse[];
  perQuestion: { earned: number; max: number; is_correct: boolean }[];
  score10: number;
  correctCount: number;
  usedSeconds: number;
  resultId?: number;
  passScore?: number | null;
  /** Đề chỉ mở đáp án khi đạt từ 7,0 (exam_reveal_at_70). */
  revealAt70?: boolean;
  /** Có (cùng revealAt70) thì hiện nút "Làm lại bài". */
  examId?: number;
}) {
  const { profile } = useAuth();
  // Gợi ý "vì sao phương án em chọn sai" (không kèm đáp án đúng). Lỗi mạng/thiếu ghi chú thì bỏ qua, không chặn màn kết quả.
  const [notes, setNotes] = useState<WrongNote[]>([]);
  useEffect(() => {
    if (!resultId) return;
    let alive = true;
    fetchWrongNotes(resultId).then((n) => alive && setNotes(n)).catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [resultId]);
  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded-2xl border border-line bg-panel p-6 text-center">
        <p className="text-sm text-muted">
          {profile?.full_name}
          {profile?.class_name && ` · Lớp ${profile.class_name}`}
          {` · ${title} · ${formatClock(usedSeconds)}`}
        </p>
        <p className="mt-3 font-display text-5xl font-bold text-ink">{score10.toFixed(2)}</p>
        <p className="mt-1 text-base text-ink">
          Đúng {correctCount}/{questions.length} câu
        </p>
        {revealAt70 ? (
          <p className="mt-3 text-sm text-muted">
            Đáp án và lời giải chỉ mở khi đạt từ 7,0 điểm (đúng từ 70%). Vui lòng xem lại các câu sai rồi làm lại bài.
            Câu chọn sai có ghi chú vì sao phương án đó sai.
          </p>
        ) : (
          <p className="mt-3 text-sm text-muted">
            Lời giải và đáp án đúng sẽ mở khi {passScore != null ? `đạt ${passScore} điểm hoặc ` : ""}nộp xong lượt thứ 2.
            Trong lúc chờ, câu chọn sai có ghi chú vì sao phương án đó sai.
          </p>
        )}
        {revealAt70 && examId != null && (
          // <a>: cùng đường dẫn /kiem-tra/lam nên cần tải lại trang (như ExamNextSteps).
          <a
            href={`/kiem-tra/lam?id=${examId}`}
            className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 font-semibold text-white"
          >
            Làm lại bài
          </a>
        )}
      </div>

      <h2 className="mb-4 mt-8 font-display text-xl font-semibold text-ink">Kết quả từng câu</h2>
      <div className="space-y-4">
        {questions.map((q, i) => {
          const g = perQuestion[i];
          const answered = isAnswered(q, responses[i]);
          let label = "Sai";
          let tone: "success" | "warning" | "error" | "neutral" = "error";
          if (q.type === "essay" || (g && g.max === 0)) {
            label = "Giáo viên chấm";
            tone = "neutral";
          } else if (!answered) {
            label = "Bỏ qua";
            tone = "neutral";
          } else if (g && g.earned >= g.max) {
            label = "Đúng";
            tone = "success";
          } else if (g && g.earned > 0) {
            label = "Đúng một phần";
            tone = "warning";
          }
          return (
            <div key={i}>
              <div className="mb-1">
                <Badge tone={tone}>{label}</Badge>
                {answered && label !== "Đúng" && label !== "Giáo viên chấm" && (
                  <span className="ml-2 text-sm text-muted">Màu xanh là ý đã chọn, chưa phải đáp án đúng.</span>
                )}
              </div>
              <QuestionCard index={i + 1} question={q} response={responses[i]} {...chumListProps(questions, i)} />
              {notes
                .filter((n) => n.question_index === i)
                .map((n) => (
                  <div
                    key={n.label}
                    className="mt-2 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-ink"
                  >
                    <span className="font-semibold">Vì sao {n.label} sai: </span>
                    <Html html={n.note} />
                  </div>
                ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
