"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import QuestionCard from "@/components/exams/QuestionCard";
import { chumListProps, chumOf } from "@/features/exams/cau-chum";
import type { ExamQuestion, QuestionResponse } from "@/features/exams/types";
import c1 from "@/scripts/data/nap-ngan-hang-vl12/tinh-huong-c1/cau-final.json";
import c2 from "@/scripts/data/nap-ngan-hang-vl12/tinh-huong-c2/cau-final.json";
import c3 from "@/scripts/data/nap-ngan-hang-vl12/tinh-huong-c3/cau-final.json";
import c3b from "@/scripts/data/nap-ngan-hang-vl12/tinh-huong-c3b/cau-final.json";
import c4 from "@/scripts/data/nap-ngan-hang-vl12/tinh-huong-c4/cau-final.json";

/** XEM THỬ bộ câu chùm "tình huống thực tế" tự soạn (skill soan-cau-chum-tinh-huong) bằng đúng QuestionCard của trang HS.
 *  http://localhost:3000/dev/cau-chum/tinh-huong?bo=c1 — trên: màn làm bài từng câu; dưới: màn xem lại có đáp án.
 *  Bộ mới: thêm một dòng import + một khoá vào BO. Chỉ dùng ở máy dev. */
const BO: Record<string, unknown> = { c1, c2, c3, c3b, c4 };

export default function Page() {
  return (
    <Suspense>
      <ChonBo />
    </Suspense>
  );
}

function ChonBo() {
  const ten = useSearchParams().get("bo") ?? "c1";
  if (!(ten in BO))
    return (
      <p className="p-4">
        Không có bộ &quot;{ten}&quot;. Có: {Object.keys(BO).join(", ")}
      </p>
    );
  return <XemBo key={ten} QS={BO[ten] as ExamQuestion[]} />;
}

function XemBo({ QS }: { QS: ExamQuestion[] }) {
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
