"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { RefreshCw } from "lucide-react";
import ExamQrPanel from "@/components/admin/ExamQrPanel";
import { EXAM_GROUP_CODE_RE } from "@/lib/exam-link";
import {
  listExamGroupAssignments,
  listExamGroups,
  parseExamIdList,
  upsertExamGroup,
  type ExamGroupAssignment,
  type ExamGroupRow,
} from "@/services/exam-groups";

/**
 * /quan-tri/nhom-de — nhóm đề "một mã QR, mỗi người một đề" (thầy chốt 10/12/2026).
 * Thầy tạo nhóm (mã + danh sách số đề), chiếu MỘT mã QR; học sinh quét được chia đề lần lượt
 * (RPC exam_group_take). Bảng dưới cho biết ai nhận đề nào, đã nộp chưa, điểm.
 */

function fmtTime(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit" });
}

function GroupDetail({ group, onChanged }: { group: ExamGroupRow; onChanged: () => void }) {
  const [rows, setRows] = useState<ExamGroupAssignment[] | null>(null);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    listExamGroupAssignments(group.id)
      .then((r) => {
        setErr("");
        setRows(r);
      })
      .catch((e: Error) => setErr(e.message));
  }, [group.id]);

  useEffect(() => {
    load();
  }, [load]);

  async function toggleActive() {
    setBusy(true);
    try {
      await upsertExamGroup({ code: group.code, title: group.title, examIds: group.exam_ids, active: !group.active });
      onChanged();
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  const submitted = rows?.filter((r) => r.submitted_at).length ?? 0;
  const n = group.exam_ids.length;

  return (
    <section className="admin-card space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="admin-h2">
            {group.title} <span className="font-mono text-slate-400">· {group.code}</span>
          </h2>
          <p className="admin-muted mt-1 text-sm">
            {n} đề (#{group.exam_ids[0]}
            {n > 1 ? `…#${group.exam_ids[n - 1]}` : ""}) · đã giao {group.assigned_count} · đã nộp {submitted}
            {" · "}người quét tiếp theo nhận đề #{group.exam_ids[group.next_index % n]}
          </p>
        </div>
        <div className="flex gap-2">
          <span className={`admin-badge ${group.active ? "admin-badge--ok" : "admin-badge--warn"}`}>
            {group.active ? "Đang mở" : "Đã đóng"}
          </span>
          <button type="button" className="admin-btn admin-btn--ghost admin-btn--sm" disabled={busy} onClick={toggleActive}>
            {group.active ? "Đóng nhóm" : "Mở lại"}
          </button>
        </div>
      </div>

      <ExamQrPanel
        groupCode={group.code}
        title={group.title}
        meta={`${n} đề · mỗi người một đề`}
        hint="Đóng nhóm: em chưa nhận đề không nhận được nữa; em đã nhận vẫn vào lại đúng đề cũ."
      />

      {err && <p className="text-sm text-red-300">{err}</p>}
      {rows && rows.length === 0 && <p className="admin-empty">Chưa có ai quét mã.</p>}
      {rows && rows.length > 0 && (
        <div className="admin-table-wrap">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-400">
                <th className="px-2 py-2">#</th>
                <th className="px-2 py-2">Họ tên</th>
                <th className="px-2 py-2">Đề</th>
                <th className="px-2 py-2">Nhận lúc</th>
                <th className="px-2 py-2">Nộp lúc</th>
                <th className="px-2 py-2 text-right">Điểm</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r, i) => (
                <tr key={r.student_id} className="border-t border-white/5">
                  <td className="px-2 py-2 text-slate-500">{i + 1}</td>
                  <td className="px-2 py-2">{r.full_name ?? "(chưa có tên)"}</td>
                  <td className="px-2 py-2 font-mono">#{r.exam_id}</td>
                  <td className="px-2 py-2 text-slate-400">{fmtTime(r.assigned_at)}</td>
                  <td className="px-2 py-2 text-slate-400">{fmtTime(r.submitted_at)}</td>
                  <td className="px-2 py-2 text-right font-semibold">{r.score == null ? "—" : r.score.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <button type="button" className="admin-btn admin-btn--ghost admin-btn--sm" onClick={load}>
        <RefreshCw size={14} /> Làm mới danh sách
      </button>
    </section>
  );
}

function CreateForm({ onCreated }: { onCreated: () => void }) {
  const [code, setCode] = useState("");
  const [title, setTitle] = useState("");
  const [ids, setIds] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const parsed = parseExamIdList(ids);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const c = code.trim().toUpperCase();
    if (!EXAM_GROUP_CODE_RE.test(c)) return setErr("Mã nhóm: bắt đầu bằng chữ cái, 3–12 ký tự chữ/số (ví dụ CNC01).");
    if (!title.trim()) return setErr("Nhập tên nhóm.");
    if (parsed.length < 2) return setErr("Cần ít nhất 2 số đề.");
    setBusy(true);
    setErr("");
    try {
      await upsertExamGroup({ code: c, title: title.trim(), examIds: parsed, active: true });
      setCode("");
      setTitle("");
      setIds("");
      onCreated();
    } catch (e2) {
      const m = (e2 as Error).message;
      setErr(m.includes("exam_not_found") ? `Không có đề số ${m.split(":").pop()}.` : m);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="admin-card space-y-3">
      <h2 className="admin-h2">Tạo nhóm đề mới</h2>
      <p className="admin-muted text-sm">Trùng mã nhóm đã có thì cập nhật tên và danh sách đề của nhóm đó; đề đã giao giữ nguyên.</p>
      <div className="grid gap-3 sm:grid-cols-[10rem_1fr]">
        <label className="space-y-1">
          <span className="admin-label">Mã nhóm</span>
          <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="CNC01" className="w-full rounded-lg border border-white/10 bg-black/20 px-3 py-2 font-mono uppercase" />
        </label>
        <label className="space-y-1">
          <span className="admin-label">Tên nhóm</span>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Kiểm tra giữa kỳ CNC" className="w-full rounded-lg border border-white/10 bg-black/20 px-3 py-2" />
        </label>
      </div>
      <label className="block space-y-1">
        <span className="admin-label">Số đề (theo thứ tự chia; được gõ khoảng, ví dụ 1449-1488, 1500)</span>
        <input value={ids} onChange={(e) => setIds(e.target.value)} className="w-full rounded-lg border border-white/10 bg-black/20 px-3 py-2 font-mono" />
      </label>
      <p className="admin-muted text-xs">{parsed.length} đề</p>
      {err && <p className="text-sm text-red-300">{err}</p>}
      <button type="submit" disabled={busy} className="admin-btn admin-btn--primary">
        Lưu nhóm
      </button>
    </form>
  );
}

export default function ExamGroupsAdmin() {
  const [groups, setGroups] = useState<ExamGroupRow[] | null>(null);
  const [err, setErr] = useState("");
  const [tick, setTick] = useState(0);

  useEffect(() => {
    listExamGroups()
      .then(setGroups)
      .catch((e: Error) => setErr(e.message));
  }, [tick]);

  const reload = () => setTick((t) => t + 1);

  return (
    <div className="space-y-5">
      <div>
        <p className="admin-eyebrow">Nhóm đề · một mã nhiều đề</p>
        <p className="admin-lead">
          Chiếu một mã QR cho cả lớp; mỗi người quét được chia một đề theo thứ tự quét. Người ngồi cạnh nhau quét liền nhau nên nhận đề khác nhau.
        </p>
      </div>
      {err && <p className="text-sm text-red-300">{err}</p>}
      {groups?.map((g) => <GroupDetail key={`${g.id}-${tick}`} group={g} onChanged={reload} />)}
      {groups && groups.length === 0 && <p className="admin-empty">Chưa có nhóm đề.</p>}
      <CreateForm onCreated={reload} />
    </div>
  );
}
