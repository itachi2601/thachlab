"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import RequireAuth from "@/components/auth/RequireAuth";
import QuestionCard from "@/components/exams/QuestionCard";
import { emptyResponses, type ExamQuestion } from "@/features/exams/types";
import { getSupabase } from "@/services/supabase";

// Trợ giảng duyệt câu ngân hàng còn treo (bảng bank_review_items, migration 20261207100000).
// Lựa chọn lưu qua RPC bank_review_decide; giáo viên chạy script ở Mac để áp dụng vào ngân hàng + đề.
const BATCH = "_quyet-nhom-l12";

type Action = "giu" | "bo" | "de_xuat" | "y_thay";
type Row = { id: number; question_id: number; chuong: string; action: Action | null };
type Item = Row & { nhom: string; ghi_chu: string | null; cu: ExamQuestion; de_xuat: ExamQuestion | null; note: string | null };

const ACTIONS: { value: Action; label: string; tone: string }[] = [
  { value: "giu", label: "Giữ nguyên — không có lỗi", tone: "border-emerald-500/50" },
  { value: "de_xuat", label: "Dùng bản viết lại", tone: "border-blue-500/50" },
  { value: "y_thay", label: "Cần sửa khác (ghi cách sửa)", tone: "border-amber-500/50" },
  { value: "bo", label: "Ẩn câu khỏi ngân hàng", tone: "border-red-500/50" },
];

/** Ghi chú máy dạng "[nhóm] lý do · nhãn · tiêu chí · MÁY BÁO: …" → bỏ phần nhóm đã hiện riêng. */
function lyDo(g: string | null) {
  return (g ?? "").replace(/^\[[^\]]+\]\s*/, "").split(" · ").filter(Boolean);
}

function Review() {
  const sb = getSupabase();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");
  const [chuong, setChuong] = useState("");
  const [onlyOpen, setOnlyOpen] = useState(true);
  const [pos, setPos] = useState(0);
  const [item, setItem] = useState<Item | null>(null);
  const [note, setNote] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    sb.from("bank_review_items")
      .select("id, question_id, chuong, action")
      .eq("batch", BATCH)
      .order("chuong")
      .order("id")
      .then(({ data, error: e }) => {
        if (e) return setError("Không tải được danh sách câu. Chỉ giáo viên và trợ giảng mở được trang này.");
        const r = (data ?? []) as Row[];
        setRows(r);
        if (r.length) setChuong(r[0].chuong);
      });
  }, [sb]);

  const chuongs = useMemo(() => {
    const m = new Map<string, { total: number; done: number }>();
    for (const r of rows ?? []) {
      const c = m.get(r.chuong) ?? { total: 0, done: 0 };
      c.total++;
      if (r.action) c.done++;
      m.set(r.chuong, c);
    }
    return [...m];
  }, [rows]);
  const list = useMemo(
    () => (rows ?? []).filter((r) => r.chuong === chuong && (!onlyOpen || !r.action)),
    [rows, chuong, onlyOpen],
  );
  const cur = list[Math.min(pos, Math.max(0, list.length - 1))];

  const load = useCallback(
    (id: number) => {
      sb.from("bank_review_items")
        .select("id, question_id, chuong, action, nhom, ghi_chu, cu, de_xuat, note")
        .eq("id", id)
        .single()
        .then(({ data, error: e }) => {
          if (e || !data) return setError("Không tải được câu này.");
          setItem(data as Item);
          setNote((data as Item).note ?? "");
          setMsg("");
          window.scrollTo({ top: 0 });
        });
    },
    [sb],
  );
  useEffect(() => {
    if (cur) load(cur.id);
  }, [cur?.id, load]); // eslint-disable-line react-hooks/exhaustive-deps

  async function decide(a: Action) {
    if (!item) return;
    if (a === "y_thay" && !note.trim()) return setMsg("Vui lòng ghi cách sửa vào ô bên dưới trước.");
    setSaving(true);
    const { error: e } = await sb.rpc("bank_review_decide", { p_id: item.id, p_action: a, p_note: note });
    setSaving(false);
    if (e) return setMsg(e.message || "Không lưu được, thử lại.");
    setRows((rs) => (rs ?? []).map((r) => (r.id === item.id ? { ...r, action: a } : r)));
    // Đang lọc "chưa duyệt": câu vừa duyệt rời danh sách nên giữ nguyên vị trí là sang câu kế.
    if (!onlyOpen) setPos((p) => Math.min(p + 1, list.length - 1));
  }

  if (error) return <p className="text-red-400">{error}</p>;
  if (!rows) return <p className="text-slate-400">Đang tải…</p>;
  if (!rows.length) return <p className="text-slate-400">Hiện không có câu nào cần duyệt.</p>;

  const resp = item ? emptyResponses([item.cu]) : [];
  return (
    <div className="space-y-5">
      <Link href="/tro-giang" className="text-sm text-blue-300 underline">← Trang trợ giảng</Link>
      <h1 className="font-display text-2xl font-bold text-white">Duyệt câu hỏi ngân hàng</h1>
      <p className="text-sm text-slate-400">
        Mỗi câu đã được máy rà và còn điểm nghi ngờ. Đọc lý do, giải lại câu, rồi chọn một cách xử lý. Lựa chọn lưu ngay;
        giáo viên áp dụng vào ngân hàng sau.
      </p>

      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Chương">
        {chuongs.map(([c, n]) => (
          <button
            key={c}
            role="tab"
            aria-selected={c === chuong}
            onClick={() => (setChuong(c), setPos(0))}
            className={`min-h-11 rounded-xl border px-3 py-2 text-sm ${c === chuong ? "border-blue-500 bg-blue-600 text-white" : "border-white/15 text-slate-200"}`}
          >
            {c} · {n.done}/{n.total}
          </button>
        ))}
      </div>
      <label className="flex min-h-11 items-center gap-2 text-sm text-slate-300">
        <input type="checkbox" checked={onlyOpen} onChange={(e) => (setOnlyOpen(e.target.checked), setPos(0))} className="size-5" />
        Chỉ hiện câu chưa duyệt
      </label>

      {!cur ? (
        <p className="rounded-2xl border border-dashed border-white/10 p-6 text-center text-sm text-slate-400">
          Chương này đã duyệt hết.
        </p>
      ) : !item || item.id !== cur.id ? (
        <p className="text-slate-400">Đang tải câu…</p>
      ) : (
        <>
          <div className="flex items-center justify-between text-sm text-slate-400">
            <span>
              Câu {Math.min(pos, list.length - 1) + 1}/{list.length} · mã #{item.question_id}
            </span>
            {item.action && <span className="text-emerald-300">Đã chọn: {ACTIONS.find((x) => x.value === item.action)?.label}</span>}
          </div>
          <div className="rounded-2xl border border-amber-500/30 bg-warn/5 p-4 text-sm text-slate-200">
            <p className="font-semibold text-white">Vì sao cần xem: {item.nhom}</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              {lyDo(item.ghi_chu).map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ul>
          </div>
          <h2 className="text-lg font-bold text-white">Câu hiện tại</h2>
          <QuestionCard index={1} question={item.cu} response={resp[0]} review selfCheck />
          {item.de_xuat && (
            <>
              <h2 className="text-lg font-bold text-white">Bản viết lại đề xuất</h2>
              <QuestionCard index={1} question={{ ...item.cu, ...item.de_xuat }} response={resp[0]} review selfCheck />
            </>
          )}
          <label className="block text-sm text-slate-300">
            Ghi chú / cách sửa
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              className="mt-1 w-full rounded-xl border border-white/15 bg-panel p-3 text-base text-white"
              placeholder="Ví dụ: đáp án đúng là C vì …"
            />
          </label>
          {msg && <p role="alert" className="text-sm text-red-300">{msg}</p>}
          <div className="grid gap-2 sm:grid-cols-2">
            {ACTIONS.filter((a) => a.value !== "de_xuat" || item.de_xuat).map((a) => (
              <button
                key={a.value}
                disabled={saving}
                onClick={() => decide(a.value)}
                className={`min-h-12 rounded-xl border-2 px-4 py-3 text-left text-white disabled:opacity-50 ${a.tone} ${item.action === a.value ? "bg-white/10" : ""}`}
              >
                {a.label}
              </button>
            ))}
          </div>
          <div className="flex justify-between">
            <button disabled={pos <= 0} onClick={() => setPos((p) => p - 1)} className="min-h-11 px-2 text-blue-300 disabled:opacity-40">
              ← Câu trước
            </button>
            <button
              disabled={pos >= list.length - 1}
              onClick={() => setPos((p) => p + 1)}
              className="min-h-11 px-2 text-blue-300 disabled:opacity-40"
            >
              Câu sau →
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default function TroGiangDuyetCauPage() {
  return (
    <RequireAuth>
      <Navbar />
      <main className="mx-auto min-h-screen w-full max-w-2xl px-5 pt-28 pb-16">
        <Review />
      </main>
      <Footer variant="app" />
    </RequireAuth>
  );
}
