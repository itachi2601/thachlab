"use client";

import { useEffect, useState } from "react";
import { getSupabase } from "@/services/supabase";

/**
 * Tab "Học thử" của /dashboard-thpt: đơn đăng ký học thử gửi từ /gioi-thieu (bảng trial_requests).
 * Chỉ admin/giảng viên thấy tab (trợ giảng không) — RLS của bảng mới là lớp chặn thật, UI chỉ ẩn cho gọn.
 * Thẻ xếp dọc (không bảng) để dùng trên điện thoại 375px; SĐT là link tel: để thầy gọi lại một chạm.
 * Không log tên/SĐT ra console.
 */

type TrialStatus = "new" | "called" | "trial_scheduled" | "enrolled" | "declined";

interface TrialRequest {
  id: number;
  created_at: string;
  parent_name: string;
  phone: string;
  grade: number | null;
  school: string | null;
  preferred_evenings: string[] | null;
  note: string | null;
  source: string | null;
  status: TrialStatus;
  handled_at: string | null;
}

const STATUS_LABEL: Record<TrialStatus, string> = {
  new: "Mới — chưa gọi",
  called: "Đã gọi",
  trial_scheduled: "Đã hẹn học thử",
  enrolled: "Đã vào lớp",
  declined: "Không học",
};

const EVENING_LABEL: Record<string, string> = { t2: "T2", t3: "T3", t4: "T4", t5: "T5", t6: "T6", t7: "T7", cn: "CN" };
const EVENING_ORDER = ["t2", "t3", "t4", "t5", "t6", "t7", "cn"];

const dateFmt = new Intl.DateTimeFormat("vi-VN", {
  weekday: "short",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Ho_Chi_Minh",
});

function phoneSpaced(p: string): string {
  return p.replace(/^(\d{4})(\d{3})(\d{3})$/, "$1 $2 $3");
}

function evenings(list: string[] | null): string {
  if (!list || list.length === 0) return "";
  return EVENING_ORDER.filter((e) => list.includes(e))
    .map((e) => EVENING_LABEL[e])
    .join(", ");
}

export default function TeacherTrialRequests({ onNewCount }: { onNewCount?: (n: number) => void }) {
  const [rows, setRows] = useState<TrialRequest[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [savingId, setSavingId] = useState<number | null>(null);
  const [saveErrorId, setSaveErrorId] = useState<number | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const { data, error } = await getSupabase()
        .from("trial_requests")
        .select(
          "id, created_at, parent_name, phone, grade, school, preferred_evenings, note, source, status, handled_at",
        )
        .order("created_at", { ascending: false })
        .limit(100);
      if (!alive) return;
      if (error) {
        setLoadError(true);
        return;
      }
      setRows((data ?? []) as TrialRequest[]);
    })();
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    // Đủ 100 dòng thì danh sách có thể bị cắt → giữ số đếm toàn bảng của dashboard.
    if (rows && rows.length < 100) onNewCount?.(rows.filter((r) => r.status === "new").length);
  }, [rows, onNewCount]);

  async function changeStatus(row: TrialRequest, status: TrialStatus) {
    if (status === row.status || savingId !== null) return;
    setSavingId(row.id);
    setSaveErrorId(null);
    const sb = getSupabase();
    const { data: auth } = await sb.auth.getUser();
    const handledAt = status === "new" ? null : new Date().toISOString();
    const { data, error } = await sb
      .from("trial_requests")
      .update({ status, handled_by: status === "new" ? null : (auth.user?.id ?? null), handled_at: handledAt })
      .eq("id", row.id)
      .select("id");
    setSavingId(null);
    // RLS chặn thì update trả 0 dòng mà không báo lỗi → coi như chưa lưu.
    if (error || !data || data.length === 0) {
      setSaveErrorId(row.id);
      return;
    }
    setRows((cur) => (cur ?? []).map((r) => (r.id === row.id ? { ...r, status, handled_at: handledAt } : r)));
  }

  if (loadError) {
    return (
      <p role="alert" className="rounded-2xl border border-line bg-panel p-6 text-base text-ink">
        Chưa tải được danh sách học thử. Thầy tải lại trang giúp; nếu vẫn lỗi thì tài khoản này chưa có quyền xem.
      </p>
    );
  }
  if (!rows) return <div className="min-h-[24rem] animate-pulse rounded-2xl bg-surface-2" aria-hidden />;
  if (rows.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-line p-10 text-center text-base text-muted">
        Chưa có đăng ký học thử
      </p>
    );
  }

  const newCount = rows.filter((r) => r.status === "new").length;
  return (
    <section>
      <h2 className="font-display text-xl font-bold text-ink">Đăng ký học thử</h2>
      <p className="mt-1 text-sm text-muted">
        {rows.length} đơn gần nhất · {newCount} đơn chưa gọi. Bấm số điện thoại để gọi lại.
      </p>
      <ul className="mt-4 space-y-3">
        {rows.map((r) => {
          const ev = evenings(r.preferred_evenings);
          return (
            <li key={r.id} className="rounded-2xl border border-line bg-panel p-4 sm:p-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="text-lg font-bold text-ink">{r.parent_name}</p>
                <p className="text-sm text-muted">{dateFmt.format(new Date(r.created_at))}</p>
              </div>
              <a
                href={`tel:${r.phone}`}
                className="mt-2 inline-flex min-h-11 items-center rounded-xl border border-line-strong px-4 text-lg font-bold tabular-nums text-primary"
              >
                Gọi {phoneSpaced(r.phone)}
              </a>
              <dl className="mt-3 space-y-1 text-base text-ink">
                <div>
                  <dt className="inline text-muted">Khối: </dt>
                  <dd className="inline">{r.grade ?? "—"}</dd>
                </div>
                {r.school && (
                  <div>
                    <dt className="inline text-muted">Trường: </dt>
                    <dd className="inline break-words">{r.school}</dd>
                  </div>
                )}
                {ev && (
                  <div>
                    <dt className="inline text-muted">Tối rảnh: </dt>
                    <dd className="inline">{ev}</dd>
                  </div>
                )}
                {r.note && (
                  <div>
                    <dt className="inline text-muted">Ghi chú: </dt>
                    <dd className="inline whitespace-pre-line break-words">{r.note}</dd>
                  </div>
                )}
                {r.source && r.source !== "web" && (
                  <div>
                    <dt className="inline text-muted">Nguồn: </dt>
                    <dd className="inline break-words">{r.source}</dd>
                  </div>
                )}
              </dl>
              <label className="mt-3 block text-sm font-bold text-ink">
                Trạng thái
                <select
                  value={r.status}
                  disabled={savingId !== null}
                  onChange={(e) => changeStatus(r, e.target.value as TrialStatus)}
                  className="mt-1 block min-h-11 w-full rounded-xl border border-line-strong bg-panel px-3 text-base font-normal text-ink sm:w-64"
                >
                  {(Object.keys(STATUS_LABEL) as TrialStatus[]).map((s) => (
                    <option key={s} value={s}>
                      {STATUS_LABEL[s]}
                    </option>
                  ))}
                </select>
              </label>
              {savingId === r.id && <p className="mt-1 text-sm text-muted">Đang lưu…</p>}
              {saveErrorId === r.id && (
                <p role="alert" className="mt-1 text-sm font-medium text-danger">
                  Chưa lưu được trạng thái. Thầy thử lại giúp.
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
