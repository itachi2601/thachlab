"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import ContentHtml from "@/components/exams/ContentHtml";
import type { LessonWorkedQuestion, WorkedChoice, WorkedFading, WorkedStep } from "@/features/lessons/types";

/**
 * Lời giải "tự giải từng bước" của một dạng bài tập mẫu (skill soan-bai-tap-mau, thầy chốt 9/10/2026).
 * Tách solution_html (do `sol()` trong dung.py dựng) thành: khung Kiến thức → từng `.bt-step` → Đáp số;
 * bước bị giấu theo `fading` (N6 ví dụ mờ dần) chỉ mở khi em trả lời đúng câu hỏi của bước (L1 phản hồi tức thì,
 * giải thích vì sao sai), sai 2 lần mới được "Xem bước này". Bước ≥ 2 bị giấu hỏi thêm "Bước tiếp theo là gì?".
 * `jump` (từ bài tương tự làm sai, mục gỡ rối) mở đúng bước đó và cuộn tới.
 */

/** Bước nào bị giấu (bước không có câu hỏi, như Kiểm tra, không giấu). Giữ khớp với hiddenSteps trong skill scripts/lib.ts. */
export function hiddenSteps(fading: WorkedFading | undefined, steps: WorkedStep[]): boolean[] {
  const last = steps.map((s) => !!s.hoi && !s.soat).lastIndexOf(true); // bước Soát nhanh không tính là "bước cuối"
  return steps.map((s, i) =>
    !s.hoi ? false : s.soat ? true : fading === "giau_het" ? true : fading === "giau_tu_buoc_2" ? i >= 1 : fading === "giau_buoc_cuoi" ? i === last : false,
  );
}

const STEP = '<div class="bt-step">', FINAL = '<div class="bt-final">';

/**
 * Trình bày như bảng của thầy (AI-TUTOR 9.6, thầy chốt 19/12/2026): chỉ đóng khung CÔNG THỨC LÕI — các công thức có dấu
 * "=" ở dòng "Công thức:" / "Định luật:" của khung "Kiến thức cần gọi lại" được bọc `span.bt-loi` (CSS vẽ khung).
 * Làm lúc hiển thị nên áp cho mọi dạng đã đăng, không ghi lại DB. Chạy hai lần không bọc lồng.
 */
export function danhDauCongThucLoi(html: string): string {
  if (!html.includes("</strong>") || html.includes('class="bt-loi"')) return html;
  return html.replace(/<li>(\s*<strong>(?:Công thức|Định luật):<\/strong>)([\s\S]*?)<\/li>/g, (_m, nhan: string, than: string) => {
    const boc = than.replace(/(^|[^$\\])\$([^$]+?)\$(?!\$)/g, (m, truoc: string, tex: string) =>
      tex.includes("=") ? `${truoc}<span class="bt-loi">$${tex}$</span>` : m,
    );
    return `<li>${nhan}${boc.replace(/(<\/span>)\.\s*$/, "$1")}</li>`; // dấu chấm cuối dòng sau khung thừa
  });
}

export function splitSolution(html: string): { head: string; steps: string[]; tail: string } | null {
  html = danhDauCongThucLoi(html);
  const inner = html.replace(/^\s*<div class="bt-sol">/, "").replace(/<\/div>\s*$/, "");
  const a = inner.indexOf(STEP), b = inner.indexOf(FINAL);
  if (a < 0 || b < a) return null;
  const steps = inner.slice(a, b).split(STEP).filter((s) => s.trim()).map((s) => STEP + s);
  return { head: inner.slice(0, a), steps, tail: inner.slice(b) };
}

/**
 * Đọc đáp số em gõ (D6: bàn phím số, dấu phẩy thập phân): "10,5 m" → 10.5, và cả biểu thức ngắn như trên giấy —
 * "13/3", "-1/24", "2√3", "π/3", "2√(3)/3", "3.10^8" (HS ảo 3/11/2026: trước chỉ đọc số đầu nên "1/24" bị chấm là 1).
 * Đơn vị cuối chuỗi bị bỏ qua; chuỗi đọc không trọn (vd "1/") → null để nút Kiểm tra còn tắt.
 */
export function parseNumber(raw: string): number | null {
  let s = raw.replace(/\s+/g, "").replace(/[−–]/g, "-").replace(/[×·]/g, "*").replace(/:/g, "/");
  s = s.replace(/(\d),(\d)/g, "$1.$2").replace(/pi/gi, "π").replace(/sqrt/gi, "√");
  s = s.replace(/(\d)\.10\^/g, "$1*10^"); // cách viết lớp học: 3.10^8 = 3×10⁸
  s = s.replace(/[a-zA-Zµμ°Ω%][a-zA-Zµμ°Ω%/²³0-9.]*$/, ""); // bỏ đơn vị cuối: "m/s", "cm", "rad"
  let i = 0;
  const peek = () => s[i];
  const expr = (): number | null => {
    let v = term();
    while (v !== null && (peek() === "+" || peek() === "-")) {
      const op = s[i++], r = term();
      if (r === null) return null;
      v = op === "+" ? v + r : v - r;
    }
    return v;
  };
  const term = (): number | null => {
    let v = power();
    while (v !== null && i < s.length) {
      const c = peek();
      if (c === "*" || c === "/") {
        i++;
        const r = power();
        if (r === null) return null;
        v = c === "*" ? v * r : v / r;
      } else if (c === "√" || c === "π" || c === "(") {
        const r = power(); // nhân ngầm: 2√3, 2π, 3(…)
        if (r === null) return null;
        v *= r;
      } else break;
    }
    return v;
  };
  const power = (): number | null => {
    const b = unary();
    if (b === null || peek() !== "^") return b;
    i++;
    const e = unary();
    return e === null ? null : b ** e;
  };
  const unary = (): number | null => {
    if (peek() === "-") {
      i++;
      const u = unary();
      return u === null ? null : -u;
    }
    if (peek() === "+") return (i++, unary());
    if (peek() === "√") {
      i++;
      const u = unary();
      return u === null || u < 0 ? null : Math.sqrt(u);
    }
    if (peek() === "π") return i++, Math.PI;
    if (peek() === "(") {
      i++;
      const v = expr();
      if (v === null || peek() !== ")") return null;
      i++;
      return v;
    }
    const m = s.slice(i).match(/^\d+(?:\.\d*)?|^\.\d+/);
    if (!m) return null;
    i += m[0].length;
    return Number(m[0]);
  };
  const v = expr();
  return v !== null && i === s.length && Number.isFinite(v) ? v : null;
}

/** Đảo thứ tự lựa chọn ổn định theo nội dung (không để đáp án đúng luôn ở đầu, nhưng không nhảy mỗi lần render). */
function stableShuffle(cs: WorkedChoice[]): WorkedChoice[] {
  const key = (c: WorkedChoice) => [...c.text].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 9973, 7);
  return [...cs].sort((x, y) => key(x) - key(y));
}

function Choices({
  choices,
  onPick,
  picked,
  color,
}: {
  choices: WorkedChoice[];
  onPick: (c: WorkedChoice) => void;
  picked: WorkedChoice | null;
  color: string;
}) {
  const list = useMemo(() => stableShuffle(choices), [choices]);
  return (
    <div className="grid gap-2">
      {list.map((c) => {
        const isPicked = picked === c;
        return (
          <button
            key={c.text}
            type="button"
            onClick={() => onPick(c)}
            className="bt-choice"
            style={isPicked ? { borderColor: c.dung ? "var(--color-ok)" : "var(--color-danger)" } : undefined}
            aria-pressed={isPicked}
          >
            <ContentHtml html={c.text} className="inline" />
          </button>
        );
      })}
      {picked && !picked.dung && picked.vi_sao && (
        <p className="bt-feedback bt-feedback--wrong" role="status">
          <ContentHtml html={picked.vi_sao} className="inline" />
        </p>
      )}
      {picked?.dung && (
        <p className="bt-feedback bt-feedback--ok" role="status" style={{ color }}>
          Đúng. Làm tiếp bước này.
        </p>
      )}
    </div>
  );
}

/** Bước tự nhập cần phím π và "/": đơn vị có "rad", hoặc đáp số = (p/q)·π với q ≤ 12 mà không phải số "đẹp" (bội của 0,5). */
function needsPiKeys(step: WorkedStep): boolean {
  if (/rad/i.test(step.don_vi ?? "")) return true;
  const x = step.dap_so;
  if (x === undefined || !Number.isFinite(x) || x === 0) return false;
  if (Math.abs(x * 2 - Math.round(x * 2)) < 1e-9) return false;
  for (let q = 1; q <= 12; q++) {
    const p = (x / Math.PI) * q;
    if (Math.abs(p - Math.round(p)) < 1e-3) return true; // đáp số ghi tròn 4 chữ số (2,0944)
  }
  return false;
}

function StepAsk({
  step,
  index,
  color,
  onDone,
}: {
  step: WorkedStep;
  index: number;
  color: string;
  onDone: () => void;
}) {
  const needNext = !!step.chon_buoc_ke && index > 0;
  const [nextPick, setNextPick] = useState<WorkedChoice | null>(null);
  const [val, setVal] = useState("");
  const [pick, setPick] = useState<WorkedChoice | null>(null);
  const [wrong, setWrong] = useState(0);
  const [lastWrong, setLastWrong] = useState(false);
  const nextOk = !needNext || !!nextPick?.dung;
  const inputRef = useRef<HTMLInputElement>(null);
  // Đáp số là bội hữu tỉ của π (pha 2π/3, góc π/6…) hoặc đơn vị rad: bàn phím số không có "π", "/" → thêm hai phím
  // cạnh ô (máy chấm đã nhận "2pi/3", "2π/3" — HS học thử 26/11, D6).
  const piKeys = needsPiKeys(step);
  function insertKey(k: string) {
    const el = inputRef.current;
    const a = el?.selectionStart ?? val.length;
    const b = el?.selectionEnd ?? val.length;
    const next = val.slice(0, a) + k + val.slice(b);
    setVal(next);
    setLastWrong(false);
    requestAnimationFrame(() => {
      el?.focus();
      el?.setSelectionRange(a + k.length, a + k.length);
    });
  }

  function checkNumber() {
    const x = parseNumber(val);
    if (x === null) return;
    const ok = Math.abs(x - (step.dap_so ?? NaN)) <= (step.sai_so ?? 0) + 1e-9;
    if (ok) onDone();
    else {
      setWrong((n) => n + 1);
      setLastWrong(true);
    }
  }

  // đã chọn đúng thì khoá: chạm nhầm lựa chọn khác không mở lại bước (HS ảo Đ5)
  function pickChoice(c: WorkedChoice) {
    if (pick?.dung) return;
    setPick(c);
    if (c.dung) onDone();
    else {
      setWrong((n) => n + 1);
      setLastWrong(true);
    }
  }

  return (
    <div className="bt-step bt-step--ask">
      <p className="bt-step-title">
        <span className="bt-step-n" style={{ borderColor: color, color }}>{index + 1}</span>
        <span>
          <ContentHtml html={step.tieu_de} className="inline" />
        </span>
      </p>
      {needNext && (
        <div className="bt-ask">
          <p className="bt-ask-q">Bước tiếp theo làm gì?</p>
          <Choices choices={step.chon_buoc_ke!} onPick={(c) => !nextPick?.dung && setNextPick(c)} picked={nextPick} color={color} />
        </div>
      )}
      {nextOk && (
        <div className="bt-ask">
          <p className="bt-ask-q">
            <ContentHtml html={step.hoi ?? ""} className="inline" />
          </p>
          {step.lua_chon ? (
            <Choices choices={step.lua_chon} onPick={pickChoice} picked={pick} color={color} />
          ) : (
            <form
              className="bt-ask-row"
              onSubmit={(e) => {
                e.preventDefault();
                checkNumber();
              }}
            >
              <input
                ref={inputRef}
                className="bt-ask-input"
                inputMode="decimal"
                autoComplete="off"
                placeholder="Đáp số"
                aria-label={`Đáp số bước ${index + 1}`}
                value={val}
                onChange={(e) => {
                  setVal(e.target.value);
                  setLastWrong(false);
                }}
              />
              {step.don_vi && <span className="bt-ask-unit">{step.don_vi}</span>}
              <button type="submit" className="lesson-btn-ghost" disabled={parseNumber(val) === null}>
                Kiểm tra
              </button>
            </form>
          )}
          {!step.lua_chon && piKeys && (
            <div className="bt-ask-keys" aria-label="Phím nhập thêm">
              {["π", "/"].map((k) => (
                <button
                  key={k}
                  type="button"
                  className="lesson-btn-ghost"
                  onMouseDown={(e) => e.preventDefault()} /* giữ bàn phím ảo, không làm ô mất focus */
                  onClick={() => insertKey(k)}
                  aria-label={k === "π" ? "Chèn π" : "Chèn dấu chia"}
                >
                  {k}
                </button>
              ))}
            </div>
          )}
          {lastWrong && !step.lua_chon && (
            <p className="bt-feedback bt-feedback--wrong" role="status">
              Chưa đúng. {step.loi_hay_gap && <ContentHtml html={step.loi_hay_gap} className="inline" />}
              {wrong < 2 && " Thử lại một lần."}
            </p>
          )}
          {lastWrong && step.lua_chon && step.loi_hay_gap && wrong >= 2 && (
            <p className="bt-feedback bt-feedback--wrong" role="status">
              <ContentHtml html={step.loi_hay_gap} className="inline" />
            </p>
          )}
          {wrong >= 2 && (
            <button type="button" className="lesson-btn-ghost" onClick={onDone}>
              Xem bước này
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function StepwiseSolution({
  q,
  color,
  jump,
  onAllOpen,
  onProgress,
  only,
  fading,
}: {
  q: LessonWorkedQuestion;
  color: string;
  /** {idx, n}: n đổi → mở bước idx và cuộn tới (gỡ rối từ bài tương tự). */
  jump?: { idx: number; n: number } | null;
  /** Gọi một lần khi mọi bước đã mở — cha mới hiện "Làm bài tương tự" (ví dụ mẫu đi trước, retrieval đi sau). */
  onAllOpen?: () => void;
  /** Số bước đầu đã mở liên tiếp — công cụ tương tác dưới đề vẽ lớp phủ tới đúng bước đó (không lộ bước còn giấu). */
  onProgress?: (opened: number) => void;
  /** Chỉ hiện một bước (giải cùng hình: cha lật bước bằng ◀ ▶, lời giải đầy đủ để riêng bên dưới). */
  only?: number;
  /** Đè mức mờ dần của dạng (giải cùng hình: mọi bước có câu hỏi đều tự làm, thầy chốt 2/11/2026). */
  fading?: LessonWorkedQuestion["fading"];
}) {
  const parts = useMemo(() => splitSolution(q.solution_html ?? ""), [q.solution_html]);
  const steps = useMemo(() => q.buoc ?? [], [q.buoc]);
  const usable = !!parts && parts.steps.length === steps.length && steps.length > 0;
  const hidden = useMemo(() => hiddenSteps(fading ?? q.fading, steps), [fading, q.fading, steps]);
  const [revealed, setRevealed] = useState<boolean[]>(() => hidden.map((h) => !h));
  const [flash, setFlash] = useState<number | null>(null);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  // Gỡ rối: prop `jump` đổi → mở tới bước đó (điều chỉnh state ngay lúc render, không setState trong effect) rồi cuộn + nháy khung.
  const [seenJump, setSeenJump] = useState(jump);
  if (jump !== seenJump) {
    setSeenJump(jump);
    if (jump && steps.length) {
      const idx = Math.min(Math.max(jump.idx, 0), steps.length - 1);
      setRevealed((r) => r.map((v, i) => v || i <= idx));
      setFlash(idx);
    }
  }
  useEffect(() => {
    if (flash === null) return;
    // giải cùng hình (`only`): cha (GiaiCungHinh) cuộn sao cho đỉnh bước nằm ngay dưới hình dính; block:"center" ở đây đặt tiêu đề bước khuất sau hình
    const t = setTimeout(() => only === undefined && refs.current[flash]?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
    const t2 = setTimeout(() => setFlash(null), 2500);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, [flash, only]);

  const current = revealed.findIndex((v) => !v); // bước đầu tiên chưa mở
  const allOpen = !usable || current < 0;
  useEffect(() => {
    if (allOpen) onAllOpen?.();
  }, [allOpen, onAllOpen]);
  const opened = current < 0 ? steps.length : current;
  useEffect(() => {
    onProgress?.(usable ? opened : steps.length);
  }, [usable, opened, steps.length, onProgress]);

  if (!usable) return <ContentHtml html={danhDauCongThucLoi(q.solution_html ?? "")} className="block leading-relaxed" />;

  const reveal = (i: number) => setRevealed((r) => r.map((v, k) => v || k === i));
  // Bước không có câu hỏi (Kiểm tra…) chỉ hiện khi mọi bước trước đã mở — trước đây hiện ngay, lộ số liệu/đáp số của
  // bước còn giấu (kiem-code 19/12/2026). Bước chưa tới hiện dạng tiêu đề khoá như mọi bước khác.
  const shown = revealed.map((v, i) => v && (!!steps[i]?.hoi || revealed.slice(0, i).every(Boolean)));

  return (
    <div className="exam-content block leading-relaxed">
     <div className="bt-sol">
      {only === undefined && <ContentHtml html={parts!.head} className="block" />}
      {steps.map((s, i) => only !== undefined && i !== only ? null : (
        <div key={i} ref={(el) => { refs.current[i] = el; }} className={flash === i ? "bt-flash" : undefined}>
          {shown[i] ? (
            <ContentHtml html={parts!.steps[i]} className="block" />
          ) : i === current ? (
            <StepAsk step={s} index={i} color={color} onDone={() => reveal(i)} />
          ) : (
            <p className="bt-step-title bt-step--locked">
              <span className="bt-step-n">{i + 1}</span>
              <span>
                <ContentHtml html={s.tieu_de} className="inline" />
              </span>
            </p>
          )}
        </div>
      ))}
      {only !== undefined ? null : allOpen ? (
        <ContentHtml html={parts!.tail} className="block" />
      ) : (
        <button type="button" className="bt-show-all" onClick={() => setRevealed(steps.map(() => true))}>
          Xem cả lời giải
        </button>
      )}
     </div>
    </div>
  );
}
