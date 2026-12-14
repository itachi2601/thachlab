"use client";

/**
 * Bảng chữa bài · "Bẫy của lớp": giáo viên chọn từng câu cả lớp hay sa bẫy để đưa vào mục luyện chung của lớp
 * (thầy chốt 14/12/2026: thầy duyệt từng bẫy, không tự động). Lời "Vì sao dễ nhầm / Mẹo tránh" điền sẵn từ AI
 * (studentWhy/studentAvoid) hoặc ghi chú phương án nhiễu, giáo viên sửa rồi mới lưu — học sinh chỉ thấy bản đã lưu.
 */
import { useEffect, useMemo, useState } from "react";
import { Check, Loader2, Plus, Trash2 } from "lucide-react";
import type { ExamQuestion } from "@/features/exams/types";
import type { ExamReviewData } from "@/services/analytics";
import type { AiExamAnalysis } from "@/services/ai-exam-analysis";
import type { ReviewInsights } from "@/lib/review-analysis";
import { fetchClassTrapsOfExam, removeClassTrap, saveClassTrap, type SavedClassTrap } from "@/services/class-traps";

const TRAP_BELOW = 60; // cùng ngưỡng slide "Bẫy ở Câu X"
const MAX_ROWS = 8;
const LETTERS = ["A", "B", "C", "D"];
const TEXTAREA = {
  width: "100%",
  marginTop: 4,
  padding: "8px 10px",
  border: "1px solid var(--rb-line)",
  borderRadius: 10,
  background: "var(--rb-surface)",
  color: "var(--rb-ink)",
  font: "inherit",
  fontSize: ".93rem",
  lineHeight: 1.5,
} as const;

/** Khoá ghi chú phương án nhiễu của phương án/ý bị sai nhiều nhất (xem QuestionTags.distractorNotes). */
function trapKey(q: ExamQuestion, stat: ExamReviewData["stats"][number] | undefined): string | null {
  if (!stat) return null;
  if (q.type === "multiple_choice" && stat.optionCounts) {
    let best = -1;
    stat.optionCounts.forEach((c, i) => {
      if (i !== q.answer && c > 0 && (best < 0 || c > stat.optionCounts![best])) best = i;
    });
    return best >= 0 ? LETTERS[best] : null;
  }
  if (q.type === "true_false" && stat.statementCorrectN?.length) {
    let worst = 0;
    stat.statementCorrectN.forEach((c, i) => {
      if (c < stat.statementCorrectN![worst]) worst = i;
    });
    return String(worst);
  }
  return null;
}

export default function ClassTrapPicker({
  data,
  examId,
  classId,
  ai,
  insights,
}: {
  data: ExamReviewData;
  examId: number;
  classId: number;
  ai: AiExamAnalysis | null;
  insights: ReviewInsights;
}) {
  const [saved, setSaved] = useState<Map<number, SavedClassTrap> | null>(null);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let off = false;
    fetchClassTrapsOfExam(classId, examId)
      .then((rows) => !off && setSaved(new Map(rows.map((r) => [r.question_index, r]))))
      .catch((e) => !off && setLoadError(e instanceof Error ? e.message : "Không tải được danh sách bẫy đã lưu."));
    return () => {
      off = true;
    };
  }, [classId, examId]);

  const rows = useMemo(
    () =>
      insights.questions
        .map((iq, i) => ({ i, pct: iq.pct, commonWrong: iq.commonWrong }))
        .filter((r) => r.pct !== null && r.pct < TRAP_BELOW && data.questions[r.i]?.type !== "essay")
        .sort((a, b) => (a.pct ?? 0) - (b.pct ?? 0))
        .slice(0, MAX_ROWS),
    [insights, data.questions],
  );

  if (rows.length === 0) return null;

  return (
    <section className="rp-sec">
      <h3>Bẫy của lớp</h3>
      <p className="rp-muted rp-small">
        Câu dưới {TRAP_BELOW}% đúng. Bẫy được lưu sẽ hiện ở mục Luyện tập của học sinh trong lớp, kèm câu tương tự
        cùng dạng để luyện; câu gốc không lặp lại. Đọc và sửa lời giải thích trước khi lưu.
      </p>
      {loadError && <p className="rp-error">{loadError}</p>}
      <ul className="rp-notes">
        {rows.map((r) => {
          const q = data.questions[r.i];
          const note = ai?.questions.find((n) => n.index === r.i) ?? null;
          const key = trapKey(q, data.stats[r.i]);
          const distractor = key ? q.distractorNotes?.[key] : undefined;
          return (
            <TrapRow
              key={r.i}
              index={r.i}
              pct={r.pct}
              commonWrong={r.commonWrong}
              defaultWhy={note?.studentWhy?.trim() || note?.misconception?.trim() || distractor?.trim() || ""}
              defaultAvoid={note?.studentAvoid?.trim() || ""}
              saved={saved?.get(r.i) ?? null}
              loading={saved === null && !loadError}
              onSave={async (why, avoid) => {
                const id = await saveClassTrap({
                  classId,
                  examId,
                  questionIndex: r.i,
                  pctCorrect: r.pct,
                  trapNote: r.commonWrong,
                  why,
                  avoid,
                });
                setSaved((m) => new Map(m ?? []).set(r.i, { question_index: r.i, trap_id: id, why, avoid, trap_note: r.commonWrong }));
              }}
              onRemove={async () => {
                await removeClassTrap(classId, examId, r.i);
                setSaved((m) => {
                  const next = new Map(m ?? []);
                  next.delete(r.i);
                  return next;
                });
              }}
            />
          );
        })}
      </ul>
    </section>
  );
}

function TrapRow({
  index,
  pct,
  commonWrong,
  defaultWhy,
  defaultAvoid,
  saved,
  loading,
  onSave,
  onRemove,
}: {
  index: number;
  pct: number | null;
  commonWrong: string;
  defaultWhy: string;
  defaultAvoid: string;
  saved: SavedClassTrap | null;
  loading: boolean;
  onSave: (why: string, avoid: string) => Promise<void>;
  onRemove: () => Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const [why, setWhy] = useState("");
  const [avoid, setAvoid] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  function edit() {
    setWhy(saved?.why ?? defaultWhy);
    setAvoid(saved?.avoid ?? defaultAvoid);
    setError("");
    setOpen(true);
  }

  async function run(fn: () => Promise<void>) {
    setBusy(true);
    setError("");
    try {
      await fn();
      setOpen(false);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Lưu không được.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <li>
      <span className={`rp-qchip ${pct !== null && pct < 50 ? "rp-hard" : "rp-mid"}`}>
        Câu {index + 1}
        {pct !== null && <small>{pct}%</small>}
      </span>
      <div>
        <div className="rp-topic-row">
          <span className="rp-topic-name">{commonWrong || "Chưa rõ phương án bị chọn sai nhiều nhất"}</span>
          {saved && (
            <span className="rp-badge">
              <Check size={12} /> Đã lưu
            </span>
          )}
        </div>
        {saved && !open && (saved.why || saved.avoid) && (
          <div className="rp-tip">
            {saved.why && <div>Vì sao dễ nhầm: {saved.why}</div>}
            {saved.avoid && <div>Mẹo tránh: {saved.avoid}</div>}
          </div>
        )}
        {open ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <label className="rp-small">
              Vì sao dễ nhầm (học sinh đọc sau khi trả lời)
              <textarea
                value={why}
                onChange={(e) => setWhy(e.target.value)}
                rows={3}
                maxLength={1000}
                style={TEXTAREA}
              />
            </label>
            <label className="rp-small">
              Mẹo tránh bẫy
              <textarea
                value={avoid}
                onChange={(e) => setAvoid(e.target.value)}
                rows={2}
                maxLength={1000}
                style={TEXTAREA}
              />
            </label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <button className="rb-btn" disabled={busy || !why.trim()} onClick={() => run(() => onSave(why.trim(), avoid.trim()))}>
                {busy ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />} Lưu vào Bẫy của lớp
              </button>
              <button className="rb-btn" disabled={busy} onClick={() => setOpen(false)}>
                Huỷ
              </button>
            </div>
            {!why.trim() && <p className="rp-muted rp-small">Cần ít nhất lời «Vì sao dễ nhầm» (chạy AI phân tích để có bản gợi ý).</p>}
          </div>
        ) : (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button className="rb-btn" disabled={loading || busy} onClick={edit}>
              {saved ? "Sửa lời giải thích" : (
                <>
                  <Plus size={16} /> Chọn làm bẫy của lớp
                </>
              )}
            </button>
            {saved && (
              <button className="rb-btn" disabled={busy} onClick={() => run(onRemove)}>
                <Trash2 size={16} /> Bỏ khỏi Bẫy của lớp
              </button>
            )}
          </div>
        )}
        {error && <p className="rp-error">{error}</p>}
      </div>
    </li>
  );
}
