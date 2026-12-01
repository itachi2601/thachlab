"use client";

import { useSyncExternalStore } from "react";
import { scoreText } from "@/lib/parent-format";

/**
 * "Điểm con hướng tới": phụ huynh tự đặt mục tiêu, trang đo khoảng cách tới mục tiêu đó — thay vì chỉ
 * nói "qua / chưa qua" (mốc qua quá thấp so với kỳ vọng của nhiều gia đình).
 * Lưu trên chính điện thoại này (localStorage), thầy KHÔNG thấy — nói rõ ra để phụ huynh yên tâm.
 */
const GOALS = [7, 8, 9] as const;
const EVENT = "thachlab-parent-goal-change";
const key = (studentId: string) => `thachlab-parent-goal:${studentId}`;

function read(studentId: string): number | null {
  try {
    const raw = window.localStorage.getItem(key(studentId));
    const n = raw === null ? NaN : Number(raw);
    return GOALS.includes(n as (typeof GOALS)[number]) ? n : null;
  } catch {
    return null;
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function useChildGoal(studentId: string): number | null {
  return useSyncExternalStore(subscribe, () => read(studentId), () => null);
}

function save(studentId: string, goal: number | null) {
  try {
    if (goal === null) window.localStorage.removeItem(key(studentId));
    else window.localStorage.setItem(key(studentId), String(goal));
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

export default function ParentGoal({ studentId, avg }: { studentId: string; avg: number | null }) {
  const goal = useChildGoal(studentId);
  const chip = (active: boolean) =>
    `inline-flex min-h-12 min-w-14 items-center justify-center rounded-xl border px-4 font-semibold ${
      active ? "border-primary bg-primary-soft text-primary" : "border-line text-ink hover:border-line-strong"
    }`;

  return (
    <div className="border-t border-line pt-3">
      <p className="text-muted">Điểm con hướng tới</p>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Chọn điểm mục tiêu">
        {GOALS.map((g) => (
          <button key={g} type="button" className={chip(goal === g)} aria-pressed={goal === g} onClick={() => save(studentId, g)}>
            {g}
          </button>
        ))}
        {goal !== null && (
          <button type="button" className={chip(false)} onClick={() => save(studentId, null)}>
            Bỏ mục tiêu
          </button>
        )}
      </div>
      {goal === null ? (
        <p className="parent-copy mt-2 text-muted">
          Chọn một mức để xem con còn cách bao xa. Mục tiêu chỉ lưu trên điện thoại này, giáo viên không thấy.
        </p>
      ) : avg === null ? null : avg >= goal ? (
        <p className="parent-copy mt-2 text-ok">
          Điểm trung bình của con ({scoreText(avg)}) đã đạt mục tiêu {goal}.
        </p>
      ) : (
        <p className="parent-copy mt-2 text-ink">
          Điểm trung bình hiện tại {scoreText(avg)} — còn cách mục tiêu {goal} khoảng{" "}
          <b className="text-ink">{scoreText(Math.round((goal - avg) * 10) / 10)} điểm</b>.
        </p>
      )}
    </div>
  );
}
