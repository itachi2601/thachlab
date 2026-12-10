"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, PlayCircle, RotateCcw } from "lucide-react";
import {
  fetchShcnVideo,
  logShcnVideo,
  submitShcnVideo,
  type ShcnVideo,
  type ShcnVideoResult,
} from "@/services/shcn-video";

/** API tách ra để trang /dev/shcn-video thử được không cần DB. */
export interface ShcnVideoApi {
  load: () => Promise<ShcnVideo | null>;
  log: (event: "bat_dau" | "xem_het") => Promise<void>;
  submit: (answers: number[]) => Promise<ShcnVideoResult>;
}

const NHAN = ["A.", "B.", "C.", "D."];

function mmss(s: number) {
  const n = Math.max(0, Math.floor(s));
  return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, "0")}`;
}

/** Video thông báo tuần + 3 câu kiểm tra: xem hết mới mở câu hỏi; câu sai → xem lại đúng đoạn rồi chọn lại. */
export default function ShcnWeekVideo({ sessionId, weekNo, api }: { sessionId: number; weekNo: number; api?: ShcnVideoApi }) {
  const apiRef = useRef<ShcnVideoApi>(
    api ?? {
      load: () => fetchShcnVideo(sessionId),
      log: (e) => logShcnVideo(sessionId, e),
      submit: (a) => submitShcnVideo(sessionId, a),
    },
  );
  const videoRef = useRef<HTMLVideoElement>(null);
  const maxSeen = useRef(0);
  const started = useRef(false);
  const questionsRef = useRef<HTMLDivElement>(null);
  const endLog = useRef<Promise<void> | null>(null);
  const [blockedSeek, setBlockedSeek] = useState(false);
  const storeKey = `shcn-video-xem-${sessionId}-${weekNo}`;
  const [video, setVideo] = useState<ShcnVideo | null | undefined>(undefined);
  const [watched, setWatched] = useState(false);
  const [passed, setPassed] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [result, setResult] = useState<ShcnVideoResult | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    apiRef.current
      .load()
      .then((v) => {
        if (cancelled) return;
        setVideo(v);
        if (v) {
          setAnswers(v.questions.map(() => null));
          setWatched(Boolean(v.cua_em?.watched_end_at));
          setPassed(Boolean(v.cua_em?.passed_at));
          started.current = Boolean(v.cua_em);
          // Đoạn đã xem ở lần mở trước (tải lại trang, rời đi giữa chừng) vẫn được tính.
          try {
            maxSeen.current = Math.max(maxSeen.current, Number(window.localStorage.getItem(storeKey)) || 0);
          } catch {}
        }
      })
      .catch(() => !cancelled && setVideo(null));
    return () => {
      cancelled = true;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!video) return null; // chưa tải / tuần này không có video: không chiếm chỗ

  const total = video.duration_s ?? 0;
  // GVCN/admin: server trả kèm đáp án — hiện câu hỏi ngay để duyệt, không phải xem hết video, không nộp.
  const laGv = Boolean(video.la_gv);

  // Mở câu hỏi: không chỉ dựa vào sự kiện "ended" (iOS/toàn màn hình, dừng sát cuối có khi không phát ra).
  const unlock = () => {
    if (watched) return;
    setWatched(true);
    endLog.current = apiRef.current.log("xem_het").catch(() => {});
    const el = videoRef.current as (HTMLVideoElement & { webkitExitFullscreen?: () => void }) | null;
    try {
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
      else el?.webkitExitFullscreen?.();
    } catch {}
    window.setTimeout(() => questionsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 350);
  };
  const reachedEnd = () => {
    const d = videoRef.current?.duration;
    const len = d && Number.isFinite(d) ? d : total;
    return !len || maxSeen.current >= len - Math.min(3, len * 0.1);
  };

  const onPlay = () => {
    if (started.current) return;
    started.current = true;
    apiRef.current.log("bat_dau").catch(() => {});
  };
  // Lần đầu: không tua vượt đoạn chưa xem (tua lùi thoải mái). Xem hết rồi thì tua tự do.
  // Chỉ chặn khi TUA (seeking), không chặn lúc phát nhanh 1,5×–2×.
  const onTimeUpdate = () => {
    const el = videoRef.current;
    if (!el || el.seeking || el.currentTime <= maxSeen.current) return;
    maxSeen.current = el.currentTime;
    try {
      window.localStorage.setItem(storeKey, String(Math.floor(maxSeen.current)));
    } catch {}
    if (!watched && reachedEnd()) unlock();
  };
  const onSeeking = () => {
    const el = videoRef.current;
    if (el && !watched && !laGv && el.currentTime > maxSeen.current + 1) {
      el.currentTime = maxSeen.current;
      setBlockedSeek(true);
    }
  };
  const onEnded = () => {
    if (!watched && reachedEnd()) unlock();
  };
  const seek = (giay: number) => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = giay;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    void el.play().catch(() => {});
  };

  const submit = async () => {
    if (answers.some((a) => a === null)) return;
    setBusy(true);
    setError("");
    try {
      await endLog.current; // chờ ghi "xem hết" xong, tránh lỗi "chưa xem hết video"
      const r = await apiRef.current.submit(answers as number[]);
      setResult(r);
      if (r.dat) setPassed(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Chưa gửi được. Vui lòng thử lại.");
    } finally {
      setBusy(false);
    }
  };
  const retry = () => {
    // giữ câu đã đúng, xoá câu sai để em chọn lại sau khi xem lại
    setAnswers((prev) => prev.map((a, i) => (result?.ket_qua[i]?.dung ? a : null)));
    setResult(null);
  };

  return (
    <section className="mt-4 rounded-xl border border-white/10 bg-[#080d1d] p-3 sm:p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="flex items-center gap-2 text-sm font-bold text-white">
          <PlayCircle size={16} className="text-orange-300" />
          Video tuần {weekNo}
          {total > 0 && <span className="font-medium text-slate-500">· {mmss(total)}</span>}
        </span>
        {passed && (
          <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-300">
            <CheckCircle2 size={14} />
            Đã nắm
          </span>
        )}
      </div>

      <video
        ref={videoRef}
        src={video.video_url}
        poster={video.poster_url ?? undefined}
        controls
        playsInline
        preload="none"
        onPlay={onPlay}
        onTimeUpdate={onTimeUpdate}
        onSeeking={onSeeking}
        onEnded={onEnded}
        className="mx-auto aspect-[9/16] max-h-[70vh] w-auto max-w-full rounded-lg bg-black"
      />

      {laGv && (
        <p className="mt-3 rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-300">
          Chế độ giáo viên: câu hỏi hiện kèm đáp án để duyệt. Sinh viên phải xem hết video mới thấy câu hỏi; chọn sai chỉ có nút xem lại đoạn.
        </p>
      )}

      {!watched && !passed && !laGv && (
        <p className="mt-3 text-sm text-slate-400">
          {blockedSeek
            ? "Lần đầu chưa tua qua đoạn chưa xem được. Xem tiếp tới cuối, 3 câu kiểm tra sẽ hiện ngay bên dưới."
            : "Xem hết video, 3 câu kiểm tra sẽ hiện ngay bên dưới."}
        </p>
      )}

      {(watched || passed || laGv) && (
        <div ref={questionsRef} className="mt-4 scroll-mt-24 space-y-4">
          {video.questions.map((q, i) => {
            const kq = result?.ket_qua[i];
            return (
              <fieldset key={i} className="rounded-xl border border-white/10 p-3">
                <legend className="px-1 text-sm font-bold text-white">
                  Câu {i + 1}. {q.hoi}
                </legend>
                <div className="mt-1 grid gap-2">
                  {q.lua_chon.map((lc, j) => {
                    const chon = answers[i] === j;
                    const mau = laGv && q.dap_an === j ? "border-emerald-400/60 bg-emerald-500/10" : kq && chon ? (kq.dung ? "border-emerald-400/60 bg-emerald-500/10" : "border-red-400/60 bg-red-500/10") : chon ? "border-blue-400/60 bg-blue-500/10" : "border-white/10";
                    return (
                      <button
                        key={j}
                        type="button"
                        disabled={laGv || Boolean(result) || busy}
                        onClick={() => setAnswers((prev) => prev.map((a, k) => (k === i ? j : a)))}
                        className={`flex min-h-11 items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm text-slate-200 ${mau}`}
                      >
                        <span className="shrink-0 font-bold text-slate-400">{NHAN[j]}</span>
                        {lc}
                      </button>
                    );
                  })}
                </div>
                {laGv && q.dap_an !== undefined && (
                  <div className="mt-2 text-sm text-emerald-300">
                    <p>
                      Đáp án {NHAN[q.dap_an]} {q.giai_thich ?? ""}
                    </p>
                    <button type="button" onClick={() => seek(q.giay)} className="mt-1 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-orange-300">
                      <RotateCcw size={14} />
                      Đoạn sinh viên được xem lại ({mmss(q.giay)})
                    </button>
                  </div>
                )}
                {kq && kq.dung && kq.giai_thich && <p className="mt-2 text-sm text-emerald-300">{kq.giai_thich}</p>}
                {kq && !kq.dung && (
                  <button
                    type="button"
                    onClick={() => seek(kq.giay)}
                    className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-lg bg-orange-500/10 px-3 py-2 text-sm font-bold text-orange-300"
                  >
                    <RotateCcw size={14} />
                    Chưa khớp — xem lại đoạn này ({mmss(kq.giay)})
                  </button>
                )}
              </fieldset>
            );
          })}

          {error && <p className="text-sm text-red-300">{error}</p>}
          {!result && !laGv && (
            <button
              type="button"
              onClick={submit}
              disabled={busy || answers.some((a) => a === null)}
              className="min-h-11 w-full rounded-xl bg-blue-600 px-4 py-2 text-sm font-bold text-white disabled:opacity-40"
            >
              {busy ? "Đang gửi…" : "Gửi câu trả lời"}
            </button>
          )}
          {result && !result.dat && (
            <button type="button" onClick={retry} className="min-h-11 w-full rounded-xl border border-blue-400/40 px-4 py-2 text-sm font-bold text-blue-200">
              Xem lại xong — chọn lại câu chưa khớp ({result.dung}/{result.tong} câu đã đúng)
            </button>
          )}
          {result?.dat && (
            <p className="rounded-xl bg-emerald-500/10 p-3 text-sm font-bold text-emerald-300">Đã nắm đủ thông báo tuần {weekNo}. Giáo viên chủ nhiệm đã nhận kết quả này.</p>
          )}
        </div>
      )}
    </section>
  );
}
