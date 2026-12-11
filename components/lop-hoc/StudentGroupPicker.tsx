"use client";

import { useEffect, useState } from "react";
import { CalendarDays, Crown } from "lucide-react";
import { CONTRIBUTION_KINDS, fetchMyGroup, formatScore, joinGroup, leaveGroup, type MyGroupView } from "@/services/nhom-thuyet-trinh";
import { MIN_REQUIREMENTS, RUBRIC_DESCRIPTORS, RUBRIC_LEVELS, levelOf, levelRange } from "@/services/nhom-thuyet-trinh-rubric";

const btn = "inline-flex min-h-11 w-full items-center justify-center rounded-xl px-4 text-[15px] font-bold disabled:opacity-50 sm:w-auto";

function dateVi(d: string | null) {
  if (!d) return "Chưa xếp ngày";
  const [y, m, day] = d.split("-");
  return `${day}/${m}/${y}`;
}

/** SV chọn nhóm thuyết trình của lớp học phần môn `subjectCode` (RPC nhom_tt_cua_toi / nhom_tt_chon / nhom_tt_roi). */
export default function StudentGroupPicker({ subjectCode, preview }: { subjectCode: string; preview?: MyGroupView }) {
  const [view, setView] = useState<MyGroupView | null | undefined>(preview);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    if (preview) return;
    let off = false;
    fetchMyGroup(subjectCode)
      .then((v) => { if (!off) setView(v); })
      .catch((e: unknown) => {
        if (off) return;
        setError(e instanceof Error ? e.message : "Không tải được danh sách nhóm.");
        setView((cur) => cur ?? null);
      })
      .finally(() => { if (!off) setBusy(false); });
    return () => { off = true; };
  }, [subjectCode, nonce, preview]);

  const act = async (fn: () => Promise<unknown>) => {
    setBusy(true); setError("");
    try { await fn(); } catch (e) { setError(e instanceof Error ? e.message : "Thao tác chưa thực hiện được."); }
    setNonce((n) => n + 1); // busy tắt khi tải lại xong
  };

  if (view === undefined) return <p className="text-[15px] text-muted">Đang tải nhóm…</p>;
  if (view === null) {
    return (
      <section className="rounded-2xl border border-dashed border-line bg-panel p-6">
        <h1 className="text-xl font-bold text-ink">Nhóm thuyết trình</h1>
        <p className="mt-2 text-[15px] text-muted">{error || "Lớp học phần chưa có nhóm thuyết trình. Danh sách nhóm sẽ hiện khi giảng viên tạo nhóm."}</p>
      </section>
    );
  }

  const mine = view.groups.find((g) => g.id === view.myGroupId) ?? null;
  const others = view.groups.filter((g) => g.id !== view.myGroupId);

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-xl font-bold text-ink">Nhóm thuyết trình</h1>
        <p className="mt-1 text-[15px] text-muted">{view.courseName} · tối đa {view.maxMembers} sinh viên/nhóm</p>
        <p className={`mt-2 rounded-xl px-3 py-2 text-[15px] ${view.selectionOpen ? "bg-primary-soft text-primary" : "bg-surface-2 text-ink"}`}>
          {view.selectionOpen
            ? mine ? "Đang mở chọn nhóm. Có thể chuyển sang nhóm khác còn chỗ trước khi giảng viên khoá." : "Đang mở chọn nhóm. Vui lòng chọn một nhóm còn chỗ."
            : "Đã khoá chọn nhóm. Cần đổi nhóm, vui lòng liên hệ giảng viên."}
        </p>
      </header>

      {error && <p role="alert" className="rounded-xl bg-red-50 px-3 py-2 text-[15px] text-red-800">{error}</p>}

      {mine ? (
        <section className="rounded-2xl border-2 border-primary bg-panel p-4">
          <p className="text-[15px] font-bold uppercase tracking-wide text-primary">Nhóm của tôi</p>
          <h2 className="mt-1 text-lg font-bold text-ink">{mine.name}</h2>
          <MemberList members={mine.members} />
          <PresentationList items={mine.presentations} rubric={view.showScores ? view.rubric : null} />
          {view.selectionOpen && (
            <button type="button" className={`${btn} mt-3 border border-line-strong text-ink`} disabled={busy} onClick={() => act(() => leaveGroup(view.courseId))}>
              Rời nhóm
            </button>
          )}
        </section>
      ) : !view.selectionOpen ? (
        <p className="rounded-xl bg-amber-50 px-3 py-2 text-[15px] text-amber-900">Tài khoản chưa có nhóm. Vui lòng liên hệ giảng viên để được xếp nhóm.</p>
      ) : null}

      {view.myContrib && <MyContribution c={view.myContrib} showScores={view.showScores} />}

      <RubricGuide rubric={view.rubric} />

      <h2 className="pt-2 text-base font-bold text-ink">{mine ? "Các nhóm khác" : "Danh sách nhóm"}</h2>
      <ul className="space-y-3">
        {others.map((g) => {
          const full = g.members.length >= view.maxMembers;
          return (
            <li key={g.id} className="rounded-2xl border border-line bg-panel p-4">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-base font-bold text-ink">{g.name}</h3>
                <span className={`text-[15px] ${full ? "font-semibold text-amber-800" : "text-muted"}`}>
                  {g.members.length}/{view.maxMembers}{full ? " · đủ người" : ""}
                </span>
              </div>
              {g.members.length ? <MemberList members={g.members} /> : <p className="mt-2 text-[15px] text-muted">Chưa có thành viên.</p>}
              <PresentationList items={g.presentations} rubric={null} />
              {view.selectionOpen && (
                <button type="button" className={`${btn} mt-3 bg-primary text-white`} disabled={busy || full} onClick={() => act(() => joinGroup(g.id))}>
                  {full ? "Nhóm đã đủ người" : mine ? `Chuyển sang ${g.name}` : `Vào ${g.name}`}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function MemberList({ members }: { members: MyGroupView["groups"][number]["members"] }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-1.5">
      {members.map((m, i) => (
        <li key={i} className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[15px] ${m.isMe ? "bg-primary-soft font-semibold text-primary" : "bg-surface-2 text-ink"}`}>
          {m.isLeader && <Crown size={14} className="text-amber-600" aria-label="Trưởng nhóm" />}
          {m.name}{m.isMe ? " (tôi)" : ""}
        </li>
      ))}
    </ul>
  );
}

function PresentationList({ items, rubric }: { items: MyGroupView["groups"][number]["presentations"]; rubric: MyGroupView["rubric"] | null }) {
  if (!items.length) return null;
  return (
    <ul className="mt-3 space-y-2">
      {items.map((p, i) => (
        <li key={i} className="rounded-xl bg-surface-2 px-3 py-2 text-[15px] text-ink">
          <p className="font-semibold">{p.topic || "Chưa giao đề tài"}</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-muted"><CalendarDays size={15} aria-hidden /> {dateVi(p.presentsOn)}</p>
          {rubric && p.total != null && (
            <div className="mt-2 border-t border-line pt-2">
              <p className="font-bold">Điểm nhóm: {formatScore(p.total)}/10</p>
              <ul className="mt-1 text-muted">
                {rubric.map((c) => {
                  const lv = levelOf(p.scores?.[c.key]);
                  return <li key={c.key}>{c.label} ({c.weight}%): {formatScore(p.scores?.[c.key])}{lv ? ` · ${lv.label}` : ""}</li>;
                })}
              </ul>
              {p.comment && <p className="mt-1">Nhận xét: {p.comment}</p>}
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Rubric chấm cho nhóm chuẩn bị: mỗi tiêu chí một khối, 4 mức xếp dọc (đọc được ở 375px, không bảng ngang). */
function RubricGuide({ rubric }: { rubric: MyGroupView["rubric"] }) {
  return (
    <details className="rounded-2xl border border-line bg-panel">
      <summary className="flex min-h-11 cursor-pointer items-center px-4 text-[15px] font-bold text-primary">Rubric chấm thuyết trình</summary>
      <div className="space-y-4 px-4 pb-4">
        <div>
          <p className="text-[15px] font-semibold text-ink">Yêu cầu tối thiểu mỗi nhóm</p>
          <ul className="mt-1 list-disc pl-5 text-[15px] text-ink">{MIN_REQUIREMENTS.map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
        {rubric.map((c) => {
          const desc = RUBRIC_DESCRIPTORS[c.key];
          return (
            <section key={c.key}>
              <h3 className="text-[15px] font-bold text-ink">{c.label} · {c.weight}%</h3>
              {desc ? (
                <ul className="mt-1 space-y-1">
                  {RUBRIC_LEVELS.map((l) => (
                    <li key={l.id} className="rounded-lg bg-surface-2 px-3 py-2 text-[15px] text-ink">
                      <b>{l.label} ({levelRange(l)}):</b> {desc[l.id]}
                    </li>
                  ))}
                </ul>
              ) : <p className="text-[15px] text-muted">Chấm 0–10.</p>}
            </section>
          );
        })}
        <p className="text-[15px] text-muted">Điểm nhóm (thang 10) = tổng điểm từng tiêu chí × tỉ lệ.</p>
      </div>
    </details>
  );
}

/** Đóng góp xây dựng bài khi nhóm khác trình bày — điểm kiểm tra thường xuyên, không phải điểm cộng (Quy chế Điều 4.1a). */
function MyContribution({ c, showScores }: { c: NonNullable<MyGroupView["myContrib"]>; showScores: boolean }) {
  const parts = CONTRIBUTION_KINDS.filter((k) => c.byKind[k.id]).map((k) => `${k.label} ${c.byKind[k.id]}`);
  return (
    <section className="rounded-2xl border border-line bg-panel p-4">
      <h2 className="text-base font-bold text-ink">Xây dựng bài</h2>
      <p className="mt-1 text-[15px] text-muted">
        Khi nhóm khác trình bày, mỗi lượt đặt câu hỏi, bổ sung, phản biện hoặc trả lời câu hỏi được giảng viên ghi nhận vào điểm xây dựng bài.
      </p>
      <p className="mt-2 text-[15px] text-ink">
        {c.count ? <>Đã ghi nhận <b>{c.count} lượt</b>{parts.length ? ` (${parts.join(", ")})` : ""}.</> : "Chưa có lượt nào được ghi nhận."}
      </p>
      {showScores && (
        <p className="mt-1 text-[15px] text-ink">
          {c.good ? `${c.good} lượt mức Tốt. ` : ""}Điểm xây dựng bài: <b>{c.score == null ? "chưa chốt" : `${formatScore(c.score)}/10`}</b>
        </p>
      )}
    </section>
  );
}
