"use client";

import { useCallback, useEffect, useState } from "react";
import { OPEN_DANG_EVENT, clearPendingDang, peekPendingDang, peekPendingMeo, scrollToPart } from "@/app/lop-hoc/bai/_parts/lesson-nav";
import { ChevronDown, MonitorPlay } from "lucide-react";
import ContentHtml from "@/components/exams/ContentHtml";
import SimilarBankPractice from "@/components/lessons/SimilarBankPractice";
import VariantPractice from "@/components/lessons/VariantPractice";
import StepwiseSolution, { danhDauCongThucLoi } from "@/components/lessons/StepwiseSolution";
import GiaiCungHinh, { HinhDe } from "@/components/lessons/cong-cu/GiaiCungHinh";
import { TomDeKhung } from "@/components/lessons/TomDe";
import type { LessonWorkedQuestion } from "@/features/lessons/types";

/** Số dạng từ nhãn "Dạng N · Mức · tên" (khớp question_dang.dang_label phía RPC). */
function dangNumber(label?: string): number | null {
  const m = /^\s*Dạng\s*(\d+)/.exec(label ?? "");
  return m ? Number(m[1]) : null;
}

/** Dạng có cấu trúc: đề + mô phỏng → (HS chọn) phân tích đề → (HS chọn) lời giải đầy đủ → làm bài tương tự.
 *  Bản cũ có `hints_html` (gợi ý theo tầng) vẫn hiển thị như trước. Dạng cũ chỉ có body_html ở dưới. */
function StructuredBody({
  q,
  color,
  lessonId,
  openMeoTick = 0,
  meoAnchor,
}: {
  q: LessonWorkedQuestion;
  color: string;
  lessonId?: number;
  /** Tăng lên = link "💡 Mẹo nhìn" từ câu sai khi chữa bài: mở sẵn lời giải + mẹo rồi cuộn tới mẹo (9/12/2026). */
  openMeoTick?: number;
  meoAnchor?: string;
}) {
  const hints = q.hints_html ?? [];
  const [shown, setShown] = useState(0);
  const [analysed, setAnalysed] = useState(false);
  const [solved, setSolved] = useState(false);
  const [jump, setJump] = useState<{ idx: number; n: number } | null>(null);
  const [allOpen, setAllOpen] = useState(false); // tự giải từng bước: bài tương tự chỉ hiện khi đã mở hết các bước
  const markAllOpen = useCallback(() => setAllOpen(true), []);
  const [meoOpen, setMeoOpen] = useState(false); // 💡 Mẹo nhìn: gập sẵn, chỉ có sau lời giải (N6, B4)
  const [meoSeen, setMeoSeen] = useState(false); // đã từng mở mẹo — ghi kèm lượt bài tương tự để đo (chặng 5)
  const hasAnalysis = !!q.analysis_html;
  const stepwise = !!q.buoc?.length; // tự giải từng bước (9/10/2026)
  const dangNo = dangNumber(q.label);
  const hasMeo = !!q.meo;
  // HS vừa sai câu cùng dạng trong đề: đã thấy đáp án câu đó, nên mở luôn lời giải mẫu + mẹo (không lộ gì thêm).
  // Chỉnh state ngay lúc render khi tick đổi (mẫu "adjust state on prop change" của React), effect chỉ lo cuộn.
  const [meoTickDone, setMeoTickDone] = useState(0);
  if (openMeoTick && hasMeo && openMeoTick !== meoTickDone) {
    setMeoTickDone(openMeoTick);
    setSolved(true);
    setAllOpen(true);
    setMeoOpen(true);
    setMeoSeen(true);
  }
  useEffect(() => {
    if (!openMeoTick || !hasMeo || !meoAnchor) return;
    const t = window.setTimeout(() => scrollToPart(meoAnchor), 160);
    return () => window.clearTimeout(t);
  }, [openMeoTick, hasMeo, meoAnchor]);
  const canSimilar = !!q.topic_id || (!!lessonId && dangNo != null);
  return (
    <div className="space-y-3">
      {q.nhan_dang && (
        <p className="bt-nhan-dang" style={{ borderColor: color }}>
          <ContentHtml html={q.nhan_dang} className="inline" />
        </p>
      )}
      <ContentHtml html={q.problem_html ?? ""} className="block leading-relaxed" />
      {q.cong_cu?.de && <HinhDe tool={q.cong_cu} />}
      <p className="text-xs text-muted">
        {hasAnalysis ? "Tự thử giải trên giấy trước, kẹt thì mở phân tích đề." : "Tự thử giải trên giấy trước, kẹt thì mở từng gợi ý."}
      </p>
      {hasAnalysis && analysed && (
        <div className="rounded-lg border border-line p-3">
          <p className="mb-1 text-xs font-semibold" style={{ color }}>
            Phân tích đề
          </p>
          <ContentHtml html={q.analysis_html ?? ""} className="block leading-relaxed" />
        </div>
      )}
      {!hasAnalysis &&
        hints.slice(0, shown).map((h, i) => (
          <div key={i} className="rounded-lg border border-line p-3">
            <p className="mb-1 text-xs font-semibold" style={{ color }}>
              Gợi ý {i + 1}/{hints.length}
            </p>
            <ContentHtml html={h} className="block leading-relaxed" />
          </div>
        ))}
      <div className="flex flex-wrap gap-2">
        {hasAnalysis && !analysed && (
          <button type="button" className="lesson-btn-ghost" onClick={() => setAnalysed(true)}>
            Phân tích đề
          </button>
        )}
        {!hasAnalysis && shown < hints.length && (
          <button type="button" className="lesson-btn-ghost" onClick={() => setShown((n) => n + 1)}>
            Gợi ý {shown + 1}/{hints.length}
          </button>
        )}
        {!solved && (
          <button type="button" className="lesson-btn-ghost" onClick={() => setSolved(true)}>
            {stepwise ? "Giải từng bước" : "Xem lời giải đầy đủ"}
          </button>
        )}
      </div>
      {solved && (
        <>
          {stepwise && q.cong_cu ? (
            <GiaiCungHinh q={q} tool={q.cong_cu} color={color} jump={jump} onAllOpen={markAllOpen} />
          ) : stepwise ? (
            <TomDeKhung q={q}>
              <StepwiseSolution q={q} color={color} jump={jump} onAllOpen={markAllOpen} />
            </TomDeKhung>
          ) : (
            <ContentHtml html={danhDauCongThucLoi(q.solution_html ?? "")} className="block leading-relaxed" />
          )}
          {q.meo && (allOpen || !stepwise) && (
            <div className="bt-meo" id={meoAnchor}>
              <button type="button" className="bt-meo-head" aria-expanded={meoOpen} onClick={() => { setMeoOpen((o) => !o); setMeoSeen(true); }}>
                <span>💡 Mẹo nhìn: {q.meo.ten}</span>
                <ChevronDown size={16} className={meoOpen ? "rotate-180" : ""} />
              </button>
              {meoOpen && (
                <div className="bt-meo-body">
                  <p className="bt-meo-dk">
                    ⚠ <ContentHtml html={q.meo.dieu_kien} className="inline" />
                  </p>
                  <ContentHtml html={q.meo.html} className="block leading-relaxed" />
                </div>
              )}
            </div>
          )}
          {q.bien_the && (allOpen || !stepwise) && (
            <VariantPractice bt={q.bien_the} color={color} stepTitles={stepwise ? q.buoc!.map((b) => b.tieu_de) : undefined} defaultStep={q.go_roi?.buoc_hay_sai} onGoRoi={(idx) => setJump((j) => ({ idx, n: (j?.n ?? 0) + 1 }))} />
          )}
          {canSimilar && (allOpen || !stepwise) ? (
            <SimilarBankPractice
              lessonId={lessonId}
              dangNo={dangNo ?? undefined}
              topicId={q.topic_id}
              form={q.form}
              meo={{ co: !!q.meo, mo: meoSeen }}
              color={color}
              stepTitles={stepwise ? q.buoc!.map((b) => b.tieu_de) : undefined}
              defaultStep={q.go_roi?.buoc_hay_sai}
              onGoRoi={(idx) => setJump((j) => ({ idx, n: (j?.n ?? 0) + 1 }))}
            />
          ) : null}
        </>
      )}
    </div>
  );
}

/** Các "dạng bài" (bài tập mẫu): hàng thu/mở, tên dạng hiện rõ, lời giải mở ngay dưới hàng đó. */
export default function WorkedQuestionsGrid({
  questions,
  color = "#8B5CF6",
  lessonId,
  onPresent,
}: {
  questions: LessonWorkedQuestion[];
  color?: string;
  /** Bài chứa các dạng — để "Làm bài tương tự" lấy đúng câu đã gán dạng (question_dang). */
  lessonId?: number;
  /** Chỉ giáo viên: mở trình chiếu chữa bài từ dạng thứ idx (17/11/2026). Dạng không chia bước thì không có nút. */
  onPresent?: (idx: number) => void;
}) {
  // Dạng N trong nhãn "Dạng N · …" → chỉ số hàng (nhãn lệch thứ tự thì vẫn khớp đúng dạng; không có nhãn thì lấy hàng N).
  const idxOfDang = useCallback(
    (n: number) => {
      const byLabel = questions.findIndex((q) => dangNumber(q.label) === n);
      return byLabel >= 0 ? byLabel : n >= 1 && n <= questions.length ? n - 1 : -1;
    },
    [questions],
  );
  // Link "Giải từng bước → Dạng N" ở bài toán mẫu trong lý thuyết: mở sẵn đúng dạng đó thay cho dạng 1.
  // Initializer chỉ ĐỌC dạng chờ mở (Strict Mode gọi hai lần); xoá + cuộn trong effect sau khi mount.
  const [target] = useState<number>(() => {
    const n = peekPendingDang();
    return n ? idxOfDang(n) : -1;
  });
  // Link kèm `&meo=1`: dạng đích mở sẵn khối mẹo. {idx, tick} — tick tăng để mở lại cả khi hàng đã dựng sẵn.
  const [meoReq, setMeoReq] = useState<{ idx: number; tick: number }>(() => ({
    idx: target >= 0 && peekPendingMeo() ? target : -1,
    tick: 1,
  }));
  const [openIdx, setOpenIdx] = useState<Set<number>>(() =>
    new Set(target >= 0 ? [target] : questions.length ? [0] : []),
  );
  useEffect(() => {
    clearPendingDang();
    if (target < 0) return;
    const t = window.setTimeout(() => scrollToPart(`dang-row-${target + 1}`), 80);
    return () => window.clearTimeout(t);
  }, [target]);
  // Grid đã hiện mà HS bấm link lần nữa (kể cả cùng dạng): mở + cuộn thẳng trong handler, không qua state.
  useEffect(() => {
    function onOpen(e: Event) {
      const idx = idxOfDang((e as CustomEvent<number>).detail);
      const meo = peekPendingMeo();
      clearPendingDang();
      if (idx < 0) return;
      if (meo) setMeoReq((r) => ({ idx, tick: r.tick + 1 }));
      setOpenIdx((cur) => new Set(cur).add(idx));
      window.setTimeout(() => scrollToPart(`dang-row-${idx + 1}`), 80);
    }
    window.addEventListener(OPEN_DANG_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_DANG_EVENT, onOpen);
  }, [idxOfDang]);

  function toggle(idx: number) {
    // Thu gọn dạng vừa mở theo link mẹo: bỏ yêu cầu mở mẹo, kẻo mở lại hàng là mẹo tự bung + cuộn lần nữa.
    if (openIdx.has(idx) && meoReq.idx === idx) setMeoReq((r) => ({ idx: -1, tick: r.tick }));
    setOpenIdx((current) => {
      const next = new Set(current);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  }

  if (questions.length === 0) return null;

  return (
    <div className="lesson-worked">
      {questions.map((q, idx) => {
        const open = openIdx.has(idx);
        return (
          <div key={idx} id={`dang-row-${idx + 1}`} className="lesson-worked-row">
            <button
              type="button"
              onClick={() => toggle(idx)}
              aria-expanded={open}
              className="lesson-worked-head"
            >
              <span
                className="lesson-worked-num"
                style={open ? { borderColor: color, color } : undefined}
              >
                {idx + 1}
              </span>
              <span className="lesson-worked-label">{q.label || `Ví dụ ${idx + 1}`}</span>
              <ChevronDown size={16} className={open ? "rotate-180" : ""} />
            </button>
            {open && (
              <div className="lesson-worked-body exam-paper">
                {onPresent && q.problem_html && q.solution_html?.includes('class="bt-step"') && (
                  <button
                    type="button"
                    className="lesson-btn-ghost lesson-worked-present"
                    onClick={() => onPresent(idx)}
                    title="Chiếu lên tivi: tóm đề + hình bên trái, lời giải từng bước bên phải"
                  >
                    <MonitorPlay size={16} aria-hidden /> Trình chiếu dạng này
                  </button>
                )}
                {q.problem_html && q.solution_html ? (
                  <StructuredBody
                    q={q}
                    color={color}
                    lessonId={lessonId}
                    openMeoTick={meoReq.idx === idx ? meoReq.tick : 0}
                    meoAnchor={`dang-meo-${idx + 1}`}
                  />
                ) : (
                  <ContentHtml html={q.body_html} className="block leading-relaxed" />
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
