"use client";

import { useState } from "react";
import QuestionCard from "@/components/exams/QuestionCard";
import { chumListProps, chumOf } from "@/features/exams/cau-chum";
import type { ExamQuestion, QuestionResponse } from "@/features/exams/types";
import bo from "@/scripts/data/nap-ngan-hang-vl12/tinh-huong-c1/cau-final.json";

/** XEM THỬ bộ "tình huống thực tế" VL12 Ch.1 (câu chùm tự soạn, A1 16/12/2026) bằng đúng QuestionCard của trang HS.
 *  http://localhost:3000/dev/cau-chum/tinh-huong — trên: màn làm bài từng câu; dưới: màn xem lại có đáp án. Chỉ dùng ở máy dev. */
const QS = bo as unknown as ExamQuestion[];

export default function Page() {
  const [res, setRes] = useState<QuestionResponse[]>(() => QS.map(() => ""));
  const [cur, setCur] = useState(0);
  const set = (i: number) => (r: QuestionResponse) => setRes((a) => a.map((x, j) => (j === i ? r : x)));
  return (
    <main className="mx-auto max-w-2xl space-y-4 p-4">
      <p className="text-sm text-muted">
        Màn làm bài · câu {cur + 1}/{QS.length}
      </p>
      <div className="exam-paper">
        <QuestionCard
          key={cur}
          index={cur + 1}
          question={QS[cur]}
          response={res[cur]}
          onChange={set(cur)}
          chum={chumOf(QS, cur)}
        />
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          className="min-h-11 rounded-lg border border-line px-4"
          disabled={cur === 0}
          onClick={() => setCur(cur - 1)}
        >
          ← Trước
        </button>
        <button
          type="button"
          className="min-h-11 rounded-lg border border-line px-4"
          disabled={cur === QS.length - 1}
          onClick={() => setCur(cur + 1)}
        >
          Sau →
        </button>
      </div>
      <p className="pt-6 text-sm text-muted">Màn xem lại (có đáp án, lời giải)</p>
      {QS.map((q, i) => (
        <QuestionCard key={i} index={i + 1} question={q} response={res[i]} review selfCheck {...chumListProps(QS, i)} />
      ))}
    </main>
  );
}
