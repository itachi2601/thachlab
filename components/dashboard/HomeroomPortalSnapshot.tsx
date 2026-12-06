"use client";

import { useEffect, useMemo, useState } from "react";
import { ExternalLink } from "lucide-react";
import { fetchLatestPortalSnapshot, PORTAL_GV_BASE, type PortalSnapshot, type PortalSv } from "@/services/homeroom-portal";
import { fetchStudentCodes } from "@/services/student-profile";

type Student = { id: string; name: string; className: string };

const fmtNgay = (iso: string) => {
  const [y, m, d] = iso.slice(0, 10).split("-");
  return `${d}/${m}/${y}`;
};
const thangTen = (k: string) => `T${Number(k.slice(5))}/${k.slice(0, 4)}`;

/** Các vấn đề của một SV, kèm điểm ưu tiên (cao = cần quan tâm trước). Nợ chứng nhận TA/TH bỏ qua vì gần như cả lớp đều nợ năm nhất. */
function vanDe(sv: PortalSv, thangMoi: string | null) {
  const ds: string[] = [];
  let diem = 0;
  if (sv.ghi_chu) {
    ds.push(sv.ghi_chu);
    diem += 5;
  }
  const rl = thangMoi ? sv.rl?.[thangMoi] : undefined;
  if (rl === "D" || rl === "C") {
    ds.push(`Rèn luyện ${rl}`);
    diem += rl === "D" ? 3 : 2;
  }
  if (sv.no_mon) {
    ds.push(`Nợ ${sv.no_mon} môn`);
    diem += 2 * sv.no_mon;
  }
  if (sv.bhyt) {
    ds.push("Nợ BHYT");
    diem += 2;
  }
  const hpNo = Object.entries(sv.hoc_phi ?? {}).filter(([, v]) => !/đã đóng/i.test(v));
  if (hpNo.length) {
    ds.push(`Học phí ${hpNo.map(([k, v]) => `${k}: ${v}`).join(", ")}`);
    diem += 2;
  }
  return { ds, diem };
}

/** GVCN: bản chụp số liệu lớp từ portal Cao Thắng (đồng bộ bằng skill /dong-bo-portal-gvcn) ghép với danh sách lớp trên web. */
export default function HomeroomPortalSnapshot({ courseId, students }: { courseId: number; students: Student[] }) {
  const [snap, setSnap] = useState<PortalSnapshot | null | undefined>(undefined);
  const [codes, setCodes] = useState<Map<string, string>>(new Map());
  const [error, setError] = useState("");

  // students là mảng mới mỗi lần cha render → theo dõi bằng chuỗi id để không tải lại thừa.
  const idsKey = students.map((s) => s.id).join(",");
  useEffect(() => {
    let alive = true;
    Promise.all([fetchLatestPortalSnapshot(courseId), fetchStudentCodes(idsKey ? idsKey.split(",") : [])])
      .then(([s, c]) => {
        if (!alive) return;
        setSnap(s);
        setCodes(c);
      })
      .catch((cause) => {
        if (!alive) return;
        setSnap(null);
        setError(cause instanceof Error ? cause.message : "Không tải được số liệu portal.");
      });
    return () => {
      alive = false;
    };
  }, [courseId, idsKey]);

  const view = useMemo(() => {
    if (!snap) return null;
    const sv = snap.data.sv ?? {};
    const tenTheoMssv = new Map<string, string>();
    for (const s of students) {
      const c = codes.get(s.id);
      if (c) tenTheoMssv.set(c, s.name);
    }
    const thang = [...new Set(Object.values(sv).flatMap((x) => Object.keys(x.rl ?? {})))].sort();
    const thangMoi = thang.at(-1) ?? null;
    const canQuanTam = Object.entries(sv)
      .map(([mssv, x]) => ({ mssv, ten: tenTheoMssv.get(mssv) ?? "", ...vanDe(x, thangMoi) }))
      .filter((r) => r.ds.length)
      .sort((a, b) => b.diem - a.diem || a.mssv.localeCompare(b.mssv));
    const all = Object.values(sv);
    const dem = {
      sv: all.length,
      cd: thangMoi ? all.filter((x) => x.rl?.[thangMoi] === "C" || x.rl?.[thangMoi] === "D").length : 0,
      noMon: all.filter((x) => x.no_mon).length,
      bhyt: all.filter((x) => x.bhyt).length,
      hocPhi: all.filter((x) => Object.values(x.hoc_phi ?? {}).some((v) => !/đã đóng/i.test(v))).length,
      ccTa: all.filter((x) => x.no_cc_ta).length,
      ccTh: all.filter((x) => x.no_cc_th).length,
    };
    const chiPortal = Object.keys(sv).filter((m) => !tenTheoMssv.has(m));
    const chiWeb = students.filter((s) => {
      const c = codes.get(s.id);
      return !c || !sv[c];
    });
    return { thangMoi, canQuanTam, dem, chiPortal, chiWeb, bb: snap.data.bb_shcn ?? [] };
  }, [snap, codes, students]);

  if (snap === undefined) return <p className="text-sm text-slate-400">Đang tải…</p>;
  if (!snap || !view)
    return (
      <p className="rounded-2xl border border-dashed border-white/10 p-8 text-center text-sm text-slate-500">
        {error || "Chưa có số liệu portal cho lớp này. Đồng bộ bằng skill /dong-bo-portal-gvcn (giáo viên đăng nhập portal trước)."}
      </p>
    );

  const o = [
    { so: view.dem.sv, ten: "Sinh viên trên portal", mau: "text-slate-100" },
    { so: view.dem.cd, ten: `Rèn luyện C/D ${view.thangMoi ? thangTen(view.thangMoi) : ""}`, mau: view.dem.cd ? "text-amber-300" : "text-emerald-300" },
    { so: view.dem.noMon, ten: "Nợ học phần", mau: view.dem.noMon ? "text-amber-300" : "text-emerald-300" },
    { so: view.dem.hocPhi + view.dem.bhyt, ten: "Nợ học phí / BHYT", mau: view.dem.hocPhi + view.dem.bhyt ? "text-red-300" : "text-emerald-300" },
  ];

  return (
    <div className="space-y-5">
      <p className="text-sm text-slate-400">
        Số liệu portal Cao Thắng · lớp {snap.data.lop_ten ?? snap.portal_lop} · cập nhật{" "}
        {new Date(snap.captured_at).toLocaleString("vi-VN", { hour: "2-digit", minute: "2-digit", day: "2-digit", month: "2-digit", year: "numeric" })}
        {" · "}
        <a href={`${PORTAL_GV_BASE}dashboard_gvcn.php?lop=${snap.portal_lop}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-blue-300 underline">
          Mở portal <ExternalLink size={12} />
        </a>
      </p>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {o.map((x) => (
          <div key={x.ten} className="rounded-xl border border-white/10 bg-[#0B1020] p-3">
            <div className={`text-2xl font-bold ${x.mau}`}>{x.so}</div>
            <div className="text-xs text-slate-400">{x.ten}</div>
          </div>
        ))}
      </div>
      {(view.dem.ccTa > 0 || view.dem.ccTh > 0) && (
        <p className="text-xs text-slate-500">
          Chưa có chứng nhận: tiếng Anh {view.dem.ccTa}, tin học {view.dem.ccTh} sinh viên (không đưa vào danh sách bên dưới).
        </p>
      )}

      <section className="space-y-2">
        <h3 className="text-sm font-bold text-slate-200">Sinh viên cần quan tâm ({view.canQuanTam.length})</h3>
        {view.canQuanTam.length ? (
          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-sm">
              <thead className="bg-white/5 text-left text-xs text-slate-400">
                <tr>
                  <th className="px-3 py-2 font-semibold">MSSV</th>
                  <th className="px-3 py-2 font-semibold">Họ tên</th>
                  <th className="px-3 py-2 font-semibold">Vấn đề</th>
                </tr>
              </thead>
              <tbody>
                {view.canQuanTam.map((r) => (
                  <tr key={r.mssv} className="border-t border-white/5">
                    <td className="whitespace-nowrap px-3 py-2 font-mono text-xs text-slate-400">{r.mssv}</td>
                    <td className="px-3 py-2 text-slate-100">{r.ten || <span className="text-slate-500">(chưa có trên web)</span>}</td>
                    <td className="px-3 py-2 text-slate-300">{r.ds.join(" · ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-emerald-300">Không có sinh viên rèn luyện C/D, nợ môn, nợ học phí hay BHYT.</p>
        )}
      </section>

      {(view.chiPortal.length > 0 || view.chiWeb.length > 0) && (
        <section className="space-y-1 rounded-xl border border-amber-400/20 bg-amber-500/5 p-3 text-sm">
          <h3 className="font-bold text-amber-200">Danh sách lớp lệch giữa portal và web</h3>
          {view.chiPortal.length > 0 && <p className="text-slate-300">Chỉ có trên portal (MSSV): {view.chiPortal.join(", ")}</p>}
          {view.chiWeb.length > 0 && (
            <p className="text-slate-300">
              Chỉ có trên web: {view.chiWeb.map((s) => `${s.name}${codes.get(s.id) ? ` (${codes.get(s.id)})` : " (chưa có MSSV)"}`).join(", ")}
            </p>
          )}
        </section>
      )}

      {view.bb.length > 0 && (
        <section className="space-y-2">
          <h3 className="text-sm font-bold text-slate-200">Biên bản SHCN đã nộp trên portal ({view.bb.length})</h3>
          <div className="overflow-x-auto rounded-xl border border-white/10">
            <table className="w-full text-sm">
              <thead className="bg-white/5 text-left text-xs text-slate-400">
                <tr>
                  <th className="px-3 py-2 font-semibold">Ngày</th>
                  <th className="px-3 py-2 text-right font-semibold">Sĩ số</th>
                  <th className="px-3 py-2 text-right font-semibold">Có mặt</th>
                  <th className="px-3 py-2 font-semibold">File</th>
                </tr>
              </thead>
              <tbody>
                {view.bb.map((b) => {
                  const nguoc = b.si_so !== null && b.co_mat !== null && b.co_mat > b.si_so;
                  return (
                    <tr key={b.ngay + (b.file ?? "")} className="border-t border-white/5">
                      <td className="whitespace-nowrap px-3 py-2 text-slate-200">{fmtNgay(b.ngay)}</td>
                      <td className="px-3 py-2 text-right text-slate-300">{b.si_so ?? "—"}</td>
                      <td className={`px-3 py-2 text-right ${nguoc ? "font-bold text-amber-300" : "text-slate-300"}`}>
                        {b.co_mat ?? "—"}
                        {nguoc && <span className="block text-[11px] font-normal">lớn hơn sĩ số</span>}
                      </td>
                      <td className="px-3 py-2">
                        {b.file ? (
                          <a href={PORTAL_GV_BASE + b.file} target="_blank" rel="noreferrer" className="text-blue-300 underline">
                            PDF
                          </a>
                        ) : (
                          "—"
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
