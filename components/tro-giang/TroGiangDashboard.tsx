"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Gamepad2, Megaphone, PenLine, Sparkles, Video, LifeBuoy, CalendarPlus, Tv, ClipboardCheck, MessagesSquare } from "lucide-react";
import ScoreRing from "./ScoreRing";
import { SESSION_TYPE_META, STATUS_META } from "@/lib/tro-giang/constants";
import TaSessionQuickEdit from "@/components/tro-giang/TaSessionQuickEdit";
import { demoAccruedHours, demoMonthlyScore, demoSessions, isDemoAssistant } from "@/lib/tro-giang/demo";
import { formatHours, formatVnd, buildNextTierMessage } from "@/lib/tro-giang/format";
import {
  fetchRecentSessions,
  canTaEditSession,
  getAccruedHours,
  getMonthlyScore,
  type TaAssistant,
  type TaMonthlyScore,
  type TaSessionListItem,
} from "@/lib/tro-giang/queries";

import PolicyStudentMonth from "./PolicyStudentMonth";

function currentMonthStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-01`;
}

function ScoreBar({ label, value, max }: { label: string; value: number; max: number }) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="font-medium text-slate-300">{label}</span>
        <span className="font-mono font-bold tabular-nums text-white">
          {value.toFixed(1)}<span className="text-slate-500">/{max}</span>
        </span>
      </div>
      <div className="h-2 rounded-full bg-white/10">
        <div className="h-2 rounded-full bg-blue-500 transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function StatTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-1.5 font-mono text-lg font-bold tabular-nums text-white">{value}</p>
    </div>
  );
}

export default function TroGiangDashboard({ assistant }: { assistant: TaAssistant }) {
  const [month,setMonth]=useState(currentMonthStr().slice(0,7));
  return <div className="space-y-5"><div className="flex flex-wrap items-center gap-3"><label className="text-sm text-slate-300">Tháng <input aria-label="Tháng hiệu suất" type="month" value={month} onChange={e=>setMonth(e.target.value)} className="rounded-xl border border-white/15 bg-panel px-3 py-2 text-white"/></label><Link href="/tro-giang/ban-giao" className="text-sm font-semibold text-amber-300 underline">Bàn giao buổi trước</Link><Link href="/tro-giang/quy-che" className="text-sm text-blue-300 underline">Quy chế từ 01/10/2026</Link><Link href="/tro-giang/viec-can-lam" className="text-sm text-blue-300 underline">Việc của trợ giảng</Link><Link href="/tro-giang/tien-trinh" className="text-sm text-blue-300 underline">Tiến trình bài dạy</Link><Link href="/tro-giang/xem-truoc" className="text-sm text-blue-300 underline">Làm thử đề có đáp án</Link><Link href="/tro-giang/duyet-cau" className="text-sm font-semibold text-amber-300 underline">Duyệt câu hỏi ngân hàng</Link></div>{month >= "2026-10" ? <PolicyStudentMonth key={month} assistant={assistant} month={`${month}-01`}/> : <LegacyDashboard key={month} assistant={assistant} month={`${month}-01`}/>}</div>;
}
function LegacyDashboard({ assistant, month }: { assistant: TaAssistant; month: string }) {
  // Bản giả lập cho giáo viên xem trước — số liệu mẫu, không gọi Supabase (lib/tro-giang/demo.ts).
  const demo = isDemoAssistant(assistant);
  const [score, setScore] = useState<TaMonthlyScore | null>(() => (demo ? demoMonthlyScore(month) : null));
  const [accruedHours, setAccruedHours] = useState<number | null>(() => (demo ? demoAccruedHours() : null));
  const [sessions, setSessions] = useState<TaSessionListItem[] | null>(() => (demo ? demoSessions() : null));
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    if (demo) return;
    
    getMonthlyScore(assistant.id, month).then(setScore).catch(() => setScore(null));
    getAccruedHours(assistant.id).then(setAccruedHours).catch(() => setAccruedHours(null));
    fetchRecentSessions(assistant.id, 10).then(setSessions).catch(() => setSessions([]));
  }, [assistant.id, demo, month]);

  const hasActivity = !!score && (score.lop_sessions > 0 || score.phudao_sessions > 0 || score.converted_hours > 0 || score.papers_graded > 0);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-white">Chào {assistant.short_name}</h1>
        <p className="mt-1 text-sm text-slate-400">Bậc {assistant.tier} · Hiệu suất tháng này</p>
      </div>

      <section className="rounded-3xl border border-white/10 bg-panel p-6">
        {!score ? (
          <p className="text-slate-500">Đang tải điểm hiệu suất…</p>
        ) : !hasActivity ? (
          <div className="flex flex-col items-center gap-3 py-4 text-center">
            <Sparkles className="text-blue-300" size={30} />
            <p className="font-display text-lg font-bold text-white">Chưa có buổi nào trong tháng này</p>
            <p className="text-sm text-slate-400">Ghi buổi đầu tiên để bắt đầu tính điểm hiệu suất.</p>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-6">
              <ScoreRing score={score.total_score} />
              <div className="flex min-w-[220px] flex-1 flex-col gap-3">
                <ScoreBar label="Chạm học sinh" value={score.touches_score} max={40} />
                <ScoreBar label="Nộp phiếu lỗi đúng hạn" value={score.error_note_score} max={20} />
                <ScoreBar label="Hồ sơ phụ đạo" value={score.phudao_score} max={20} />
                <ScoreBar label="Tập trung trong giờ" value={score.focus_score} max={20} />
              </div>
            </div>
            <p className="mt-5 rounded-xl bg-blue-500/10 px-4 py-3 text-sm text-blue-100">
              {buildNextTierMessage(score)}
            </p>
          </>
        )}
      </section>

      {score && (
        <section className="grid grid-cols-2 gap-3">
          <StatTile label="Giờ quy đổi tháng này" value={`${formatHours(score.converted_hours)} giờ`} />
          <StatTile label="Tiền nền" value={formatVnd(score.base_pay)} />
          <StatTile label="Thưởng dự kiến" value={formatVnd(score.bonus_pay)} />
          <StatTile label="Thực nhận dự kiến" value={formatVnd(score.total_pay)} />
        </section>
      )}

      {accruedHours !== null && (
        <p className="text-center text-xs text-slate-500">
          Giờ tích lũy xét lên bậc (trọn đời): <span className="font-mono font-semibold text-slate-300">{formatHours(accruedHours)} giờ</span>
        </p>
      )}

      <Link
        href="/tro-giang/ghi"
        className="flex items-center justify-center gap-2 rounded-2xl bg-blue-600 py-4 text-base font-bold text-white shadow-lg shadow-blue-600/20"
      >
        <PenLine size={18} />
        Ghi buổi hôm nay
      </Link>

      <Link
        href="/tro-giang/xem-truoc"
        className="flex items-center justify-center gap-2 rounded-2xl border border-white/15 py-3 text-sm font-bold text-slate-200"
      >
        <ClipboardCheck size={16} />
        Đề giáo viên gửi · làm thử có đáp án
      </Link>

      <Link
        href="/tro-giang/chua-bai"
        className="flex items-center justify-center gap-2 rounded-2xl border border-white/15 py-3 text-sm font-bold text-slate-200"
      >
        <Tv size={16} />
        Chữa bài · xem đáp án
      </Link>

      <Link
        href="/tro-giang/phu-dao"
        className="flex items-center justify-center gap-2 rounded-2xl border border-white/15 py-3 text-sm font-bold text-slate-200"
      >
        <LifeBuoy size={16} />
        Cần phụ đạo
      </Link>

      <Link
        href="/tro-giang/phu-dao?tab=slots"
        className="flex items-center justify-center gap-2 rounded-2xl border border-blue-400/40 bg-blue-500/10 py-3 text-sm font-bold text-blue-100"
      >
        <CalendarPlus size={16} />
        Đăng lịch phụ đạo cho học sinh đặt
      </Link>

      <Link
        href="/tro-giang/phong-van"
        className="flex items-center justify-center gap-2 rounded-2xl border border-white/15 py-3 text-sm font-bold text-slate-200"
      >
        <MessagesSquare size={16} />
        Phỏng vấn học sinh
      </Link>

      <Link
        href="/tro-giang/thong-bao"
        className="flex items-center justify-center gap-2 rounded-2xl border border-white/15 py-3 text-sm font-bold text-slate-200"
      >
        <Megaphone size={16} />
        Thông báo lớp
      </Link>

      <Link
        href="/tro-giang/do-vui"
        className="flex items-center justify-center gap-2 rounded-2xl border border-white/15 py-3 text-sm font-bold text-slate-200"
      >
        <Gamepad2 size={16} />
        Hoạt động lớp học
      </Link>

      <Link
        href="/tro-giang/video"
        className="flex items-center justify-center gap-2 rounded-2xl border border-white/15 py-3 text-sm font-bold text-slate-200"
      >
        <Video size={16} />
        Mảng video TikTok
      </Link>

      <section>
        <h2 className="mb-3 font-display text-lg font-bold text-white">Buổi gần đây</h2>
        {sessions === null ? (
          <p className="text-slate-500">Đang tải…</p>
        ) : sessions.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-white/10 p-6 text-center text-sm text-slate-500">
            Chưa ghi buổi nào. Bấm &quot;Ghi buổi hôm nay&quot; ở trên để bắt đầu.
          </p>
        ) : (
          <div className="flex flex-col gap-2.5">
            {sessions.map((s) => {
              const typeMeta = SESSION_TYPE_META[s.session_type];
              const statusMeta = STATUS_META[s.status];
              const TypeIcon = typeMeta.icon;
              const StatusIcon = statusMeta.icon;
              return (
                <div key={s.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-slate-300">
                    <TypeIcon size={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-white">
                      {typeMeta.label}
                      {s.phudao_students?.length
                        ? ` · ${s.phudao_students.length} HS: ${s.phudao_students.join(", ")}`
                        : s.class_label
                          ? ` · ${s.class_label}`
                          : ""}
                    </p>
                    <p className="text-xs text-slate-400">
                      {new Date(s.work_date).toLocaleDateString("vi-VN")}
                      {s.hours ? ` · ${formatHours(s.hours)} giờ` : ""}
                      {s.papers_graded ? ` · ${s.papers_graded} bài` : ""}
                    </p>
                    {s.status === "rejected" && s.reject_reason && (
                      <p className="mt-1 text-xs text-red-300">Lý do: {s.reject_reason}</p>
                    )}
                  </div>
                  <span className={`flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ${statusMeta.className}`}>
                    <StatusIcon size={13} />
                    {statusMeta.label}
                  </span>
                  </div>
                  {!demo && canTaEditSession(s) && editingId !== s.id && (
                    <button type="button" onClick={() => setEditingId(s.id)} className="mt-2 min-h-11 text-sm font-semibold text-blue-300 underline">
                      Sửa buổi này
                    </button>
                  )}
                  {editingId === s.id && (
                    <TaSessionQuickEdit
                      session={s}
                      onCancel={() => setEditingId(null)}
                      onSaved={() => {
                        setEditingId(null);
                        fetchRecentSessions(assistant.id, 10).then(setSessions).catch(() => {});
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
