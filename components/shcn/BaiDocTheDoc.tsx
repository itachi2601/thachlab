"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ChevronDown, RotateCcw } from "lucide-react";
import { hasStoredSupabaseSession } from "@/lib/supabase-env";
import type { BaiDocCau, BaiDocCauHoi, BaiDocTraLoi } from "@/services/shcn-bai-doc";

// Bài đọc SHCN dạng thẻ (thầy duyệt 10/12/2026):
//   Chuyện mở đầu → 3 điều cần nhớ → Làm ngay → Việc tuần này, mỗi thẻ một phần, bấm "Tiếp" để mở thẻ sau (N5, C4, B8);
//   sau mỗi phần có 1 câu A–D tự chấm, sai thì không lộ đáp án — chỉ "Đọc lại đoạn này" (L1, L4);
//   cuối bài 3 câu, đúng đủ hiện "Đã nắm", không điểm, không xếp hạng (L3); nhãn A. B. C. D. như đề thật (E1–E3).
// Chấm ở server (RPC shcn_bai_doc_tra_loi); giáo viên nhận kèm đáp án để duyệt, thấy cả bài ngay.

export interface TheDoan {
  id: string;
  loai: string;
  tieu_de: string;
  html: string;
}

const LETTERS = ["A", "B", "C", "D"]; // cùng bảng nhãn với components/exams/QuestionCard.tsx (E2)
const CHINH = new Set(["chuyen", "nho", "lam", "viec", "khac"]);

type KetQua = { dung: boolean; giai_thich: string | null };

/** API tách ra để trang /dev/shcn-bai-doc thử được không cần DB (mặc định gọi RPC). */
export interface BaiDocApi {
  tai: () => Promise<BaiDocCauHoi | null>;
  traLoi: (cauId: string, chon: number) => Promise<BaiDocTraLoi>;
}

function rpcApi(lessonKey: string): BaiDocApi {
  return {
    tai: () => import("@/services/shcn-bai-doc").then((m) => m.fetchBaiDocCauHoi(lessonKey)),
    traLoi: (cauId, chon) => import("@/services/shcn-bai-doc").then((m) => m.traLoiBaiDoc(lessonKey, cauId, chon)),
  };
}

export default function BaiDocTheDoc({
  lessonKey,
  doan,
  coCauHoi,
  api,
}: {
  lessonKey: string;
  api?: BaiDocApi;
  doan: TheDoan[];
  /** Bài đã soạn file bNN.cau-hoi.json: bỏ mục "Tự kiểm tra" tĩnh, dùng câu tự chấm. */
  coCauHoi: boolean;
}) {
  const hien = coCauHoi ? doan.filter((d) => d.loai !== "tu_kiem_tra") : doan;
  const chinh = hien.filter((d) => CHINH.has(d.loai) || (!coCauHoi && d.loai === "tu_kiem_tra"));
  const phu = hien.filter((d) => !chinh.includes(d));
  const tenDoan = useMemo(() => new Map(doan.map((d) => [d.id, d.tieu_de])), [doan]);

  const [goi] = useState<BaiDocApi>(() => api ?? rpcApi(lessonKey));
  const storeKey = `shcn-doc-mo-${lessonKey}`;
  const [mo, setMo] = useState(1);
  const [data, setData] = useState<BaiDocCauHoi | null>(null);
  const [trangThai, setTrangThai] = useState<"dang_tai" | "khach" | "xong">(coCauHoi ? "dang_tai" : "xong");
  const [ketQua, setKetQua] = useState<Record<string, KetQua>>({});
  const [daNam, setDaNam] = useState(false);

  /* eslint-disable react-hooks/set-state-in-effect -- đọc localStorage + phiên đúng 1 lần sau khi gắn (trang tĩnh, SSR không có window) */
  useEffect(() => {
    try {
      const n = Number(window.localStorage.getItem(storeKey));
      if (n > 1) setMo(n);
    } catch {}
    if (!coCauHoi) return;
    if (!api && !hasStoredSupabaseSession()) {
      setTrangThai("khach");
      return;
    }
    let cancelled = false;
    goi
      .tai()
      .then((d) => {
        if (cancelled) return;
        setData(d);
        setTrangThai(d ? "xong" : "khach");
        if (!d) return;
        const kq: Record<string, KetQua> = {};
        for (const q of d.questions) {
          if (d.cua_toi?.ket_qua[q.id]) kq[q.id] = { dung: true, giai_thich: q.giai_thich ?? null };
        }
        setKetQua(kq);
        setDaNam(Boolean(d.cua_toi?.passed_at));
        if (d.la_gv || d.cua_toi?.passed_at) setMo(Number.MAX_SAFE_INTEGER);
      })
      .catch(() => !cancelled && setTrangThai("khach"));
    return () => {
      cancelled = true;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  /* eslint-enable react-hooks/set-state-in-effect */

  const tiep = (n: number) => {
    setMo(n);
    try {
      window.localStorage.setItem(storeKey, String(n));
    } catch {}
    window.setTimeout(() => {
      const el = document.getElementById(`the-${chinh[n - 1]?.id}`);
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
      el?.focus({ preventScroll: true });
    }, 50);
  };
  const docLai = (doanId: string) => {
    const el = document.getElementById(`the-${doanId}`);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    el.focus({ preventScroll: true });
  };

  const laGv = Boolean(data?.la_gv);
  const cauNhanh = (id: string) => data?.questions.filter((q) => q.nhom === "nhanh" && q.doan === id) ?? [];
  const cauCuoi = data?.questions.filter((q) => q.nhom === "cuoi") ?? [];
  const hetChinh = mo >= chinh.length;

  const onKetQua = (id: string, kq: KetQua, nam: boolean) => {
    setKetQua((prev) => ({ ...prev, [id]: kq }));
    if (nam) setDaNam(true);
  };

  return (
    <div className="mt-6 space-y-4">
      {laGv && (
        <p className="rounded-xl border border-line bg-primary-soft px-4 py-3 text-sm text-ink">
          Chế độ giáo viên: câu hỏi hiện kèm đáp án để duyệt. Sinh viên không thấy đáp án; chọn sai chỉ có nút đọc lại đoạn.
        </p>
      )}

      {chinh.slice(0, mo).map((d, i) => (
        <section key={d.id} id={`the-${d.id}`} tabIndex={-1} className="shcn-the" aria-labelledby={`tt-${d.id}`}>
          <p className="text-xs font-semibold uppercase tracking-wide text-muted">
            Phần {i + 1}/{chinh.length}
          </p>
          <h2 id={`tt-${d.id}`} className="mt-1 font-display text-xl font-bold leading-snug text-ink">
            {d.tieu_de}
          </h2>
          <div className="blog-prose shcn-prose mt-3" dangerouslySetInnerHTML={{ __html: d.html }} />
          {cauNhanh(d.id).map((q) => (
            <CauTuCham
              key={q.id}
              api={goi}
              cau={q}
              laGv={laGv}
              ketQua={ketQua[q.id]}
              tenDoan={tenDoan.get(q.doan) ?? "đoạn trên"}
              onKetQua={onKetQua}
              onDocLai={docLai}
              tieuDe="Kiểm tra nhanh"
            />
          ))}
          {i === mo - 1 && i < chinh.length - 1 && (
            <button type="button" onClick={() => tiep(i + 2)} className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2 text-sm font-bold text-white">
              Tiếp: {chinh[i + 1].tieu_de.replace(/:.*$/, "")}
              <ChevronDown size={16} />
            </button>
          )}
        </section>
      ))}

      {hetChinh && coCauHoi && (
        <section id="the-tu-kiem-tra" className="shcn-the" aria-labelledby="tt-tu-kiem-tra">
          <h2 id="tt-tu-kiem-tra" className="font-display text-xl font-bold leading-snug text-ink">
            Tự kiểm tra cuối bài
          </h2>
          {trangThai === "dang_tai" && <p className="mt-2 text-sm text-muted">Đang tải câu hỏi…</p>}
          {trangThai === "khach" && (
            <p className="mt-2 text-base text-ink">
              Câu tự kiểm tra dành cho sinh viên của lớp.{" "}
              <Link href={`/dang-nhap?next=${encodeURIComponent(`/sinh-hoat/${lessonKey}`)}`} className="font-semibold text-primary underline">
                Đăng nhập
              </Link>{" "}
              để làm và lưu kết quả.
            </p>
          )}
          {trangThai === "xong" && (
            <>
              <p className="mt-1 text-sm text-muted">Trả lời đúng cả {cauCuoi.length} câu là nắm được bài. Không tính điểm.</p>
              {cauCuoi.map((q, k) => (
                <CauTuCham
                  key={q.id}
                  api={goi}
                  cau={q}
                  laGv={laGv}
                  ketQua={ketQua[q.id]}
                  tenDoan={tenDoan.get(q.doan) ?? "đoạn trên"}
                  onKetQua={onKetQua}
                  onDocLai={docLai}
                  tieuDe={`Câu ${k + 1}`}
                />
              ))}
              {daNam && !laGv && (
                <p className="mt-4 flex items-center gap-2 rounded-xl border border-ok/40 bg-ok/10 p-3 text-base font-bold text-ok" role="status">
                  <CheckCircle2 size={18} />
                  Đã nắm bài này. Giáo viên chủ nhiệm đã nhận kết quả.
                </p>
              )}
            </>
          )}
        </section>
      )}

      {hetChinh &&
        phu.map((d) => (
          <section key={d.id} id={`the-${d.id}`} tabIndex={-1} className="shcn-the shcn-the--phu" aria-labelledby={`tt-${d.id}`}>
            <h2 id={`tt-${d.id}`} className="font-display text-lg font-bold leading-snug text-ink">
              {d.tieu_de}
            </h2>
            <div className="blog-prose shcn-prose mt-2" dangerouslySetInnerHTML={{ __html: d.html }} />
          </section>
        ))}
    </div>
  );
}

function CauTuCham({
  api,
  cau,
  laGv,
  ketQua,
  tenDoan,
  onKetQua,
  onDocLai,
  tieuDe,
}: {
  api: BaiDocApi;
  cau: BaiDocCau;
  laGv: boolean;
  ketQua?: KetQua;
  tenDoan: string;
  onKetQua: (id: string, kq: KetQua, daNam: boolean) => void;
  onDocLai: (doan: string) => void;
  tieuDe: string;
}) {
  const [chon, setChon] = useState<number | null>(null);
  const [sai, setSai] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);
  const [loi, setLoi] = useState("");
  const daDung = Boolean(ketQua?.dung);
  // Câu đã đúng (lần trước): server trả kèm dap_an để tô lại phương án đúng.
  const dung = laGv || daDung ? cau.dap_an ?? null : null;
  const vuaSai = chon !== null && sai.includes(chon) && !daDung;

  const pick = async (j: number) => {
    if (laGv || daDung || busy || sai.includes(j)) return;
    setChon(j);
    setBusy(true);
    setLoi("");
    try {
      const r = await api.traLoi(cau.id, j);
      if (r.dung) onKetQua(cau.id, { dung: true, giai_thich: r.giai_thich }, r.da_nam);
      else setSai((prev) => [...prev, j]);
    } catch (cause) {
      setChon(null);
      setLoi(cause instanceof Error ? cause.message : "Chưa gửi được. Vui lòng thử lại.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <fieldset className="exam-paper mt-4 rounded-xl border border-line bg-surface-2 p-3">
      <legend className="sr-only">{tieuDe}</legend>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{tieuDe}</p>
      <p className="exam-content mt-1 font-semibold text-ink">{cau.hoi}</p>
      <div className="mt-2 grid gap-2">
        {cau.lua_chon.map((lc, j) => {
          const laDung = dung === j || (daDung && chon === j);
          const laSai = sai.includes(j);
          const mau = laDung ? "border-ok bg-ok/10" : laSai ? "border-danger/60 bg-danger/5 opacity-70" : chon === j && busy ? "border-primary bg-primary-soft" : "border-line-strong bg-panel";
          return (
            <button
              key={j}
              type="button"
              disabled={laGv || daDung || busy || laSai}
              aria-pressed={chon === j}
              onClick={() => pick(j)}
              className={`exam-content flex min-h-11 items-start gap-2 rounded-lg border px-3 py-2 text-left text-ink disabled:cursor-default ${mau}`}
            >
              <span className="shrink-0 font-bold">{LETTERS[j]}.</span>
              <span>{lc}</span>
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {(daDung || laGv) && (ketQua?.giai_thich ?? cau.giai_thich) && (
          <p className="mt-2 text-sm text-ok">
            {laGv && dung !== null ? `Đáp án ${LETTERS[dung]}. ` : "Đúng. "}
            {ketQua?.giai_thich ?? cau.giai_thich}
          </p>
        )}
        {vuaSai && (
          <div className="mt-2">
            <p className="text-sm text-ink">Chưa khớp. Đọc lại đoạn “{tenDoan}” rồi chọn lại.</p>
            <button
              type="button"
              onClick={() => onDocLai(cau.doan)}
              className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-lg border border-line-strong bg-panel px-3 py-2 text-sm font-bold text-primary"
            >
              <RotateCcw size={14} />
              Đọc lại đoạn này
            </button>
          </div>
        )}
        {loi && <p className="mt-2 text-sm text-danger">{loi}</p>}
      </div>
    </fieldset>
  );
}
