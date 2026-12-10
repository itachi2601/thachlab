"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { BookOpenCheck, Copy, PlayCircle } from "lucide-react";
import ShcnWeekVideo from "@/components/dashboard/ShcnWeekVideo";
import { fetchShcnVideoStatus, type ShcnVideoStatusRow } from "@/services/shcn-video";
import { fetchBaiDocStatus, type BaiDocStatusRow } from "@/services/shcn-bai-doc";
import { baiDocHref, findBaiDoc } from "@/lib/shcn/bai-doc";

type Nhom = { key: string; ten: string; mau: string };
type Dong = { student_id: string; full_name: string; ghi_chu?: string };

const NHOM_VIDEO: Nhom[] = [
  { key: "dat", ten: "Đã nắm (đúng đủ 3 câu)", mau: "text-emerald-300" },
  { key: "chua_dung", ten: "Xem hết, chưa đúng đủ", mau: "text-amber-300" },
  { key: "chua_het", ten: "Mở video, chưa xem hết", mau: "text-orange-300" },
  { key: "chua_xem", ten: "Chưa mở video", mau: "text-red-300" },
];
const nhomVideo = (r: ShcnVideoStatusRow) =>
  r.passed_at ? "dat" : r.watched_end_at ? "chua_dung" : r.started_at ? "chua_het" : "chua_xem";

const NHOM_DOC: Nhom[] = [
  { key: "dat", ten: "Đã nắm (đúng đủ câu cuối bài)", mau: "text-emerald-300" },
  { key: "dang_lam", ten: "Đã làm, chưa đúng đủ", mau: "text-amber-300" },
  { key: "chua_lam", ten: "Chưa làm câu nào", mau: "text-red-300" },
];
const nhomDoc = (r: BaiDocStatusRow) => (r.passed_at ? "dat" : r.started_at ? "dang_lam" : "chua_lam");

/** GVCN: tuần nào có video / bài đọc có câu hỏi thì ai đã xem, ai đã nắm; chép nhanh danh sách chưa xong để nhắc trên Zalo. */
export default function HomeroomVideoReads({ courseId }: { courseId: number }) {
  const [video, setVideo] = useState<ShcnVideoStatusRow[] | null>(null);
  const [doc, setDoc] = useState<BaiDocStatusRow[] | null>(null);
  const [error, setError] = useState("");
  const [chonTuan, setWeek] = useState<number | null>(null);
  const [xemVideo, setXemVideo] = useState(false);

  useEffect(() => {
    fetchShcnVideoStatus(courseId)
      .then(setVideo)
      .catch((cause) => {
        setVideo([]);
        setError(cause instanceof Error ? cause.message : "Không tải được.");
      });
    // Migration 20261210150000 chưa chạy thì RPC chưa có: coi như chưa có bài đọc nào có câu hỏi.
    fetchBaiDocStatus(courseId)
      .then(setDoc)
      .catch(() => setDoc([]));
  }, [courseId]);

  const weeks = useMemo(
    () => [...new Set([...(video ?? []), ...(doc ?? [])].map((r) => r.week_no))].sort((a, b) => b - a),
    [video, doc],
  );

  if (video === null || doc === null) return <p className="text-sm text-slate-400">Đang tải…</p>;
  if (!weeks.length)
    return (
      <p className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-slate-500">
        {error || "Chưa tuần nào có video thông báo hoặc bài đọc có câu tự kiểm tra."}
      </p>
    );

  const week = chonTuan ?? weeks[0];
  const videoTuan = video.filter((r) => r.week_no === week);
  const docTuan = doc.filter((r) => r.week_no === week);
  const baiDoc = findBaiDoc(docTuan[0]?.lesson_key);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        {weeks.map((w) => (
          <button
            key={w}
            type="button"
            onClick={() => {
              setWeek(w);
              setXemVideo(false);
            }}
            className={`min-h-11 rounded-xl border px-4 py-2 text-sm font-bold ${w === week ? "border-blue-400/40 bg-blue-500/10 text-blue-200" : "border-white/10 text-slate-400"}`}
          >
            Tuần {w}
          </button>
        ))}
      </div>

      {videoTuan.length > 0 && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-base font-bold text-white">
              <PlayCircle size={16} className="text-orange-300" />
              Video thông báo
            </h3>
            <button type="button" onClick={() => setXemVideo((v) => !v)} className="min-h-11 rounded-xl border border-white/10 px-4 py-2 text-sm font-bold text-slate-200">
              {xemVideo ? "Ẩn video" : "Xem video + đáp án"}
            </button>
          </div>
          {xemVideo && <ShcnWeekVideo key={videoTuan[0].session_id} sessionId={videoTuan[0].session_id} weekNo={week} />}
          <BangNhom
            nhom={NHOM_VIDEO}
            rows={videoTuan.map((r) => ({
              key: nhomVideo(r),
              student_id: r.student_id,
              full_name: r.full_name,
              ghi_chu: r.attempts > 0 && !r.passed_at ? `${r.last_correct}/${r.total} câu, ${r.attempts} lượt` : undefined,
            }))}
            tieuDeChep={`Tuần ${week}: sinh viên chưa xem/chưa trả lời đúng video thông báo SHCN (tab Sinh hoạt lớp trên ThachLab):`}
          />
        </section>
      )}

      {docTuan.length > 0 && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-base font-bold text-white">
              <BookOpenCheck size={16} className="text-blue-300" />
              Bài đọc{baiDoc ? `: ${baiDoc.ten}` : ""}
            </h3>
            {baiDoc && (
              <Link href={baiDocHref(baiDoc.key)} className="inline-flex min-h-11 items-center rounded-xl border border-white/10 px-4 py-2 text-sm font-bold text-slate-200">
                Mở bài + đáp án
              </Link>
            )}
          </div>
          <BangNhom
            nhom={NHOM_DOC}
            rows={docTuan.map((r) => ({
              key: nhomDoc(r),
              student_id: r.student_id,
              full_name: r.full_name,
              ghi_chu: r.started_at && !r.passed_at ? `${r.so_dung_cuoi}/${r.tong_cuoi} câu cuối bài` : undefined,
            }))}
            tieuDeChep={`Tuần ${week}: sinh viên chưa nắm bài đọc SHCN${baiDoc ? ` "${baiDoc.ten}"` : ""} (tab Sinh hoạt lớp trên ThachLab):`}
          />
        </section>
      )}
    </div>
  );
}

function BangNhom({ nhom, rows, tieuDeChep }: { nhom: Nhom[]; rows: (Dong & { key: string })[]; tieuDeChep: string }) {
  const [copied, setCopied] = useState(false);
  const theoNhom = (k: string) => rows.filter((r) => r.key === k);
  const chuaXong = rows.filter((r) => r.key !== "dat");
  const copy = async () => {
    const text = `${tieuDeChep}\n` + chuaXong.map((r, i) => `${i + 1}. ${r.full_name}`).join("\n");
    await navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <>
      <div className={`grid grid-cols-2 gap-2 ${nhom.length === 4 ? "sm:grid-cols-4" : "sm:grid-cols-3"}`}>
        {nhom.map((n) => (
          <div key={n.key} className="rounded-xl border border-white/10 bg-[#0B1020] p-3">
            <div className={`text-2xl font-bold ${n.mau}`}>{theoNhom(n.key).length}</div>
            <div className="text-xs text-slate-400">{n.ten}</div>
          </div>
        ))}
      </div>
      {chuaXong.length > 0 && (
        <button type="button" onClick={copy} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm font-bold text-slate-200">
          <Copy size={14} />
          {copied ? "Đã chép" : `Chép danh sách ${chuaXong.length} SV chưa xong để nhắc`}
        </button>
      )}
      {[...nhom.slice(1).reverse(), nhom[0]].map(
        (n) =>
          theoNhom(n.key).length > 0 && (
            <div key={n.key}>
              <h4 className={`text-sm font-bold ${n.mau}`}>
                {n.ten} · {theoNhom(n.key).length}
              </h4>
              <ul className="mt-1 grid gap-x-4 text-sm text-slate-300 sm:grid-cols-2">
                {theoNhom(n.key).map((r) => (
                  <li key={r.student_id}>
                    {r.full_name}
                    {r.ghi_chu && <span className="text-slate-500"> · {r.ghi_chu}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ),
      )}
    </>
  );
}
