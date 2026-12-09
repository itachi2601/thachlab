"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { ExamIndexItem } from "@/components/de-thi/exam-index.server";
import { examTakePath } from "@/lib/exam-link";
import { SITE_URL } from "@/lib/site";

/**
 * Đề ôn tập học kì theo lớp (/de-thi/on-hoc-ki). Mã đề = id đề, đúng số mà /quet-ma nhận khi nhập tay,
 * nên giáo viên chỉ cần đọc/chép mã cho học sinh. Chọn nhiều đề → "Chép danh sách" ra đoạn chữ dán Zalo.
 * Bố cục: lớp → học kì (mỗi vùng ≤ 4 nút, N2/D4) → hai nhóm Giữa kì / Cuối kì; mã đề là điểm nổi duy nhất
 * của mỗi dòng (B2). Thanh "Đã chọn N đề" dính ngay dưới navbar (không đặt ở đáy: đáy đã có thanh tab — B6),
 * chỉ hiện khi đã chọn đề (N3).
 */

type Term = "HK1" | "HK2" | "";
const GRADES = ["10", "11", "12"];
const TERM_LABEL: Record<string, string> = { HK1: "Học kì 1", HK2: "Học kì 2", "": "Khác" };
const GROUPS = [
  { shelf: "giua-ki", label: "Giữa kì", short: "Giữa" },
  { shelf: "cuoi-ki", label: "Cuối kì", short: "Cuối" },
] as const;
const PAGE = 10;

function fold(s: string) {
  return s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase();
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-11 rounded-full border px-4 text-base font-semibold transition-colors ${
        active ? "border-primary bg-primary text-white" : "border-line bg-surface-2 text-ink hover:bg-primary-soft"
      }`}
    >
      {children}
    </button>
  );
}

function examLine(e: ExamIndexItem) {
  const kind = e.shelf === "giua-ki" ? "Giữa" : "Cuối";
  const term = e.term ? `${kind} ${e.term}` : `${kind} kì`;
  const meta = [e.year, `${e.questionCount} câu`, `${e.durationMinutes} phút`].filter(Boolean).join(", ");
  return `• Mã ${e.id} – Lớp ${e.grade} – ${term} – ${e.name} (${meta})`;
}

export default function SemesterReviewBrowser({ exams }: { exams: ExamIndexItem[] }) {
  const [grade, setGrade] = useState("10");
  const [term, setTerm] = useState<Term>("HK1");
  const [q, setQ] = useState("");
  const [shown, setShown] = useState<Record<string, number>>({});
  const [picked, setPicked] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);

  // Link chia sẻ được theo lớp/học kì: ?lop=11&hk=HK2. Trang xuất tĩnh nên chỉ đọc URL sau khi hydrate.
  /* eslint-disable react-hooks/set-state-in-effect -- đọc query đúng 1 lần sau hydrate */
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const lop = p.get("lop");
    const hk = p.get("hk")?.toUpperCase();
    if (lop && GRADES.includes(lop)) setGrade(lop);
    if (hk === "HK1" || hk === "HK2") setTerm(hk);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  function choose(nextGrade: string, nextTerm: Term) {
    setGrade(nextGrade);
    setTerm(nextTerm);
    setShown({});
    const url = new URL(window.location.href);
    url.searchParams.set("lop", nextGrade);
    if (nextTerm) url.searchParams.set("hk", nextTerm);
    else url.searchParams.delete("hk");
    window.history.replaceState(null, "", url);
  }

  const byId = useMemo(() => new Map(exams.map((e) => [e.id, e])), [exams]);
  const gradeCount = (g: string) => exams.filter((e) => e.grade === g).length;
  const inGrade = exams.filter((e) => e.grade === grade);
  const terms = (["HK1", "HK2", ""] as Term[]).filter((t) => inGrade.some((e) => e.term === t));
  // Lớp không có học kì đang chọn (vd. lớp 12 chỉ có đề chưa ghi học kì) → rơi về học kì đầu tiên có đề.
  const activeTerm: Term = terms.includes(term) ? term : (terms[0] ?? "HK1");

  const query = fold(q.trim());
  const list = inGrade.filter((e) => e.term === activeTerm && (!query || fold(e.name).includes(query) || String(e.id) === query));

  function toggle(id: number) {
    setCopied(false);
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  }

  async function copyList() {
    const chosen = picked.map((id) => byId.get(id)).filter(Boolean) as ExamIndexItem[];
    const host = SITE_URL.replace(/^https?:\/\//, "");
    const text = [
      "Đề ôn tập Vật lí",
      ...chosen.map(examLine),
      `Cách làm: vào ${host}/quet-ma, nhập mã đề rồi làm bài.`,
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      window.prompt("Chép đoạn dưới đây:", text);
    }
  }

  return (
    <div>
      <fieldset>
        <legend className="text-base font-semibold text-ink">Lớp</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {GRADES.filter((g) => gradeCount(g) > 0).map((g) => (
            <Chip key={g} active={grade === g} onClick={() => choose(g, activeTerm)}>
              Lớp {g}
            </Chip>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-4">
        <legend className="text-base font-semibold text-ink">Học kì</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {terms.map((t) => (
            <Chip key={t || "none"} active={activeTerm === t} onClick={() => choose(grade, t)}>
              {TERM_LABEL[t]}
            </Chip>
          ))}
        </div>
      </fieldset>

      <label className="mt-5 block max-w-md">
        <span className="text-base font-semibold text-ink">Tìm theo tên trường, tỉnh hoặc mã đề</span>
        <input
          type="search"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setShown({});
          }}
          placeholder="Ví dụ: Nghệ An, 770…"
          className="mt-2 block min-h-12 w-full rounded-xl border border-line-strong bg-surface-2 px-4 text-base text-ink placeholder:text-muted"
        />
      </label>

      {picked.length > 0 && (
        <div className="sticky top-[69px] z-30 -mx-4 mt-5 border-b border-line bg-panel px-4 py-2 shadow-sm sm:mx-0 sm:rounded-xl sm:border">
          <div className="flex items-center gap-2">
            <p className="mr-auto min-w-0 text-base font-semibold text-ink" aria-live="polite">
              {copied ? "Đã chép danh sách" : `Đã chọn ${picked.length} đề`}
            </p>
            <button
              type="button"
              onClick={() => {
                setPicked([]);
                setCopied(false);
              }}
              aria-label="Bỏ chọn tất cả"
              title="Bỏ chọn tất cả"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line-strong text-lg text-ink hover:bg-primary-soft"
            >
              ✕
            </button>
            <button
              type="button"
              onClick={copyList}
              className="min-h-11 shrink-0 rounded-full bg-primary px-5 text-base font-semibold text-white hover:opacity-90"
            >
              Chép danh sách
            </button>
          </div>
        </div>
      )}

      {GROUPS.map((g) => {
        const rows = list.filter((e) => e.shelf === g.shelf);
        if (rows.length === 0) return null;
        const limit = shown[g.shelf] ?? PAGE;
        return (
          <section key={g.shelf} className="mt-8" aria-labelledby={`nhom-${g.shelf}`}>
            <h2 id={`nhom-${g.shelf}`} className="text-xl font-bold text-ink">
              {g.label} · Lớp {grade} · {TERM_LABEL[activeTerm]}{" "}
              <span className="text-base font-normal text-muted">· {rows.length} đề</span>
            </h2>
            <ul className="mt-3 divide-y divide-line overflow-hidden rounded-xl border border-line bg-surface-2">
              {rows.slice(0, limit).map((e) => {
                const on = picked.includes(e.id);
                return (
                  <li key={e.id} className={`flex items-center gap-2 py-2 pl-1 pr-3 sm:gap-3 sm:px-4 ${on ? "bg-primary-soft" : ""}`}>
                    <label className="flex min-h-11 min-w-11 shrink-0 cursor-pointer items-center justify-center">
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() => toggle(e.id)}
                        className="h-5 w-5 accent-[var(--color-primary)]"
                        aria-label={`Chọn đề mã ${e.id}`}
                      />
                    </label>
                    <div className="flex w-[4.5rem] shrink-0 flex-col items-center rounded-lg border-2 border-primary px-1 py-1 text-center">
                      <span className="text-xs font-semibold uppercase tracking-wide text-muted">Mã đề</span>
                      <span className="font-mono text-xl font-bold leading-tight text-ink">{e.id}</span>
                    </div>
                    <Link href={examTakePath(e.id)} className="group min-w-0 flex-1 py-1">
                      <span className="block break-words text-base font-semibold leading-snug text-ink group-hover:text-primary group-hover:underline">
                        {e.name}
                      </span>
                      <span className="mt-0.5 block text-sm text-muted">
                        {[e.year, `${e.questionCount} câu`, `${e.durationMinutes} phút`].filter(Boolean).join(" · ")}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            {rows.length > limit && (
              <button
                type="button"
                onClick={() => setShown((m) => ({ ...m, [g.shelf]: limit + 20 }))}
                className="mt-3 min-h-11 rounded-full border border-line-strong bg-surface-2 px-5 text-base font-semibold text-ink hover:bg-primary-soft"
              >
                Hiện thêm ({rows.length - limit} đề)
              </button>
            )}
          </section>
        );
      })}

      {list.length === 0 && <p className="mt-8 text-base text-ink">Không có đề nào khớp. Thử bỏ ô tìm kiếm.</p>}

    </div>
  );
}
