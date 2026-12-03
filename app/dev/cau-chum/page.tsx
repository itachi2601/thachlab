"use client";

import { useState } from "react";
import QuestionCard from "@/components/exams/QuestionCard";
import { chumListProps, chumOf } from "@/features/exams/cau-chum";
import type { ExamQuestion, QuestionResponse } from "@/features/exams/types";

/** XEM THỬ CÂU CHÙM kiểu đề Bộ — http://localhost:3000/dev/cau-chum. Trang chỉ có nghĩa ở máy dev.
 *  Trên: màn làm bài (mỗi màn một câu, thông tin chung mở). Dưới: màn danh sách (câu sau của chùm thu gọn). */
const DAN =
  "<p>Một thanh kim loại có chiều dài $\\ell = 35{,}0$ cm chuyển động đều với tốc độ $v = 45{,}0$ cm/s dọc theo hai thanh ray song song, " +
  "được nối với nhau bằng một dây dẫn ở một đầu. Hệ thống ở trong một từ trường đều có cảm ứng từ vuông góc, hướng ra khỏi mặt phẳng hình vẽ " +
  "và có độ lớn $B = 0{,}400$ T. Suất điện động cảm ứng xuất hiện trong thanh có độ lớn $|e_c| = B\\ell v$. " +
  "Thanh kim loại có điện trở $25{,}0\\,\\Omega$, các thanh ray và dây nối có điện trở không đáng kể.</p>";

const QS: ExamQuestion[] = [
  {
    type: "short_answer",
    dan: DAN,
    nhom: "g1",
    question: "<p>Cường độ dòng điện trong thanh kim loại là bao nhiêu miliampe (mA) (làm tròn kết quả đến chữ số hàng phần trăm)?</p>",
    answer: "2,52",
    explanation: "",
  },
  {
    type: "short_answer",
    dan: DAN,
    nhom: "g1",
    noiCauTruoc: true,
    question: "<p>Công suất tỏa nhiệt ở thanh kim loại là bao nhiêu milioát (mW) (làm tròn kết quả đến chữ số hàng phần trăm)?</p>",
    answer: "0,16",
    explanation: "",
  },
  {
    type: "short_answer",
    question: "<p>Một điện trở $R = 20\\,\\Omega$ có cường độ dòng điện 0,5 A. Hiệu điện thế (V) là bao nhiêu?</p>",
    answer: "10",
    explanation: "",
  },
];

export default function Page() {
  const [res, setRes] = useState<QuestionResponse[]>(["", "", ""]);
  const [cur, setCur] = useState(0);
  const set = (i: number) => (r: QuestionResponse) => setRes((a) => a.map((x, j) => (j === i ? r : x)));
  return (
    <main className="mx-auto max-w-2xl space-y-4 p-4">
      <p className="text-sm text-muted">Màn làm bài · câu {cur + 1}/{QS.length}</p>
      <div className="exam-paper">
        <QuestionCard key={cur} index={cur + 1} question={QS[cur]} response={res[cur]} onChange={set(cur)} chum={chumOf(QS, cur)} />
      </div>
      <div className="flex gap-2">
        <button type="button" className="min-h-11 rounded-lg border border-line px-4" disabled={cur === 0} onClick={() => setCur(cur - 1)}>
          ← Trước
        </button>
        <button type="button" className="min-h-11 rounded-lg border border-line px-4" disabled={cur === QS.length - 1} onClick={() => setCur(cur + 1)}>
          Sau →
        </button>
      </div>
      <p className="pt-6 text-sm text-muted">Màn danh sách (xem lại / đáp án)</p>
      {QS.map((q, i) => (
        <QuestionCard key={i} index={i + 1} question={q} response={res[i]} review selfCheck {...chumListProps(QS, i)} />
      ))}
    </main>
  );
}
