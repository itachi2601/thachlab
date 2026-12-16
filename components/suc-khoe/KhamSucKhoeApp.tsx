"use client";
import { useEffect, useMemo, useState } from "react";
import { Pencil, Plus, Stethoscope } from "lucide-react";
import { LABS, STATUS_LABEL, bmiOf, deleteCheckup, fetchCheckups, labRange, labStatus, saveCheckup, type Checkup, type LabStatus } from "@/lib/suc-khoe/kham";
import { fetchProfile, targets } from "@/lib/suc-khoe/dinh-duong";
import { Card, NumInput, todayIso, vn } from "@/components/tap-luyen/ui";
import LuuYDinhDuong from "@/components/suc-khoe/LuuYDinhDuong";

const dmy = (iso: string) => `${iso.slice(8, 10)}/${iso.slice(5, 7)}/${iso.slice(0, 4)}`;
const TONE: Record<LabStatus, string> = {
  thap: "bg-danger/10 text-danger",
  cao: "bg-danger/10 text-danger",
  "sat-duoi": "bg-warn/15 text-warn",
  "sat-tren": "bg-warn/15 text-warn",
  "binh-thuong": "bg-ok/10 text-ok",
};
const GROUPS = ["Sinh hoá", "Mỡ máu", "Gan", "Huyết học"] as const;
const blank = (): Checkup => ({ checked_on: todayIso(), facility: "", classification: "I", conclusion: "", vitals: {}, labs: [], ref: {}, imaging: [], note: "" });
const rangeText = (r: [number | null, number | null]) =>
  r[0] != null && r[1] != null ? `${vn(r[0], 3)}–${vn(r[1], 3)}` : r[0] != null ? `≥ ${vn(r[0], 3)}` : r[1] != null ? `≤ ${vn(r[1], 3)}` : "";

export default function KhamSucKhoeApp() {
  const [list, setList] = useState<Checkup[] | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [sel, setSel] = useState(0);
  const [edit, setEdit] = useState<Checkup | null>(null);
  const [proteinG, setProteinG] = useState<number | null>(null);

  const load = () =>
    fetchCheckups()
      .then((l) => {
        setList(l);
        setErr(null);
      })
      .catch(() => setErr("Không tải được kết quả khám. Vui lòng thử lại sau."));
  useEffect(() => {
    load();
  }, []);

  const c = list?.[sel] ?? null;
  useEffect(() => {
    if (!c?.vitals.weight_kg || !c.vitals.height_cm) return;
    const { weight_kg: kg, height_cm: cm } = c.vitals;
    fetchProfile().then((p) => setProteinG(targets(p, kg, cm, new Date().getFullYear())?.p ?? null));
  }, [c]);

  if (edit) return <Form value={edit} onCancel={() => setEdit(null)} onSaved={() => { setEdit(null); setSel(0); load(); }} />;
  if (err) return <Card><p className="text-sm text-danger">{err}</p></Card>;
  if (!list) return <p className="h-40 animate-pulse rounded-2xl bg-surface-2" aria-label="Đang tải" />;
  if (!c)
    return (
      <Card className="text-center">
        <Stethoscope className="mx-auto text-primary" size={32} />
        <p className="mt-2 font-semibold text-ink">Chưa có kết quả khám nào.</p>
        <p className="mt-1 text-sm text-muted">Nhập số liệu từ giấy khám sức khoẻ để xem chỉ số nào cần để ý và lưu ý ăn uống.</p>
        <button type="button" onClick={() => setEdit(blank())} className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-white">
          <Plus size={18} /> Nhập lần khám
        </button>
      </Card>
    );

  const bmi = bmiOf(c.vitals);
  const flagged = c.labs.filter((l) => labStatus(c, l.key, l.value) !== "binh-thuong").length;

  return (
    <div className="space-y-3">
      {list.length > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {list.map((x, i) => (
            <button key={x.checked_on} type="button" onClick={() => setSel(i)} className={`min-h-10 shrink-0 rounded-full px-4 text-sm font-semibold ${i === sel ? "bg-primary text-white" : "bg-surface-2 text-muted"}`}>
              {dmy(x.checked_on)}
            </button>
          ))}
        </div>
      )}

      {/* tóm tắt */}
      <Card>
        <div className="flex items-start gap-3">
          <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ok/10 text-center">
            <span className="text-[10px] font-semibold text-ok">Loại</span>
            <span className="-mt-1 text-xl font-bold text-ok">{c.classification ?? "–"}</span>
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-bold text-ink">Khám ngày {dmy(c.checked_on)}</p>
            {c.facility && <p className="text-sm text-muted">{c.facility}</p>}
            {c.conclusion && <p className="mt-1 text-sm text-ink">{c.conclusion}</p>}
          </div>
          <button type="button" aria-label="Sửa lần khám" onClick={() => setEdit(c)} className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-muted hover:bg-surface-2">
            <Pencil size={18} />
          </button>
        </div>
        <dl className="mt-3 grid grid-cols-3 gap-2 text-center">
          {[
            ["Cân nặng", c.vitals.weight_kg ? `${vn(c.vitals.weight_kg, 1)} kg` : "–"],
            ["BMI", bmi ? vn(bmi, 1) : "–"],
            ["Huyết áp", c.vitals.bp_sys ? `${c.vitals.bp_sys}/${c.vitals.bp_dia ?? "–"}` : "–"],
          ].map(([k, v]) => (
            <div key={k} className="rounded-xl bg-surface-2 p-2">
              <dt className="text-xs text-muted">{k}</dt>
              <dd className="font-bold tabular-nums text-ink">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-sm text-muted">
          {c.labs.length} chỉ số xét nghiệm · {flagged ? <b className="text-warn">{flagged} chỉ số cần để ý</b> : <b className="text-ok">tất cả trong ngưỡng</b>}
        </p>
      </Card>

      <LuuYDinhDuong checkup={c} proteinG={proteinG} />

      {/* xét nghiệm */}
      {GROUPS.map((g) => {
        const rows = LABS.filter((d) => d.group === g)
          .map((d) => ({ d, v: c.labs.find((l) => l.key === d.key)?.value }))
          .filter((r) => r.v != null) as { d: (typeof LABS)[number]; v: number }[];
        if (!rows.length) return null;
        return (
          <Card key={g}>
            <h2 className="mb-1 font-bold text-ink">{g}</h2>
            <ul className="divide-y divide-line">
              {rows.map(({ d, v }) => {
                const s = labStatus(c, d.key, v);
                return (
                  <li key={d.key} className="flex items-center gap-2 py-2">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-ink">{d.name}</p>
                      <p className="text-xs text-muted">
                        Ngưỡng {rangeText(labRange(c, d.key))} {d.unit}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold tabular-nums text-ink">{vn(v, d.d ?? 2)}</p>
                      {s !== "binh-thuong" && <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${TONE[s]}`}>{STATUS_LABEL[s]}</span>}
                    </div>
                  </li>
                );
              })}
            </ul>
          </Card>
        );
      })}

      {c.imaging.length > 0 && (
        <Card>
          <h2 className="mb-1 font-bold text-ink">Kết quả khác</h2>
          <ul className="divide-y divide-line">
            {c.imaging.map((x) => (
              <li key={x.name} className="py-2">
                <p className="text-sm font-semibold text-ink">{x.name}</p>
                <p className="text-sm text-muted">{x.result}</p>
              </li>
            ))}
          </ul>
        </Card>
      )}
      {c.note && (
        <Card>
          <h2 className="mb-1 font-bold text-ink">Ghi chú</h2>
          <p className="whitespace-pre-line text-sm text-ink">{c.note}</p>
        </Card>
      )}

      <button type="button" onClick={() => setEdit(blank())} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-line bg-panel text-sm font-bold text-primary">
        <Plus size={18} /> Nhập lần khám mới
      </button>
      <p className="text-center text-xs text-muted">Kết quả khám chỉ tài khoản này xem được.</p>
    </div>
  );
}

function Form({ value, onCancel, onSaved }: { value: Checkup; onCancel: () => void; onSaved: () => void }) {
  const [c, setC] = useState<Checkup>(value);
  const [other, setOther] = useState(() => value.imaging.map((x) => `${x.name}: ${x.result}`).join("\n"));
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const labMap = useMemo(() => Object.fromEntries(c.labs.map((l) => [l.key, l.value])), [c.labs]);
  const setLab = (key: string, n: number | null) =>
    setC((x) => ({ ...x, labs: [...x.labs.filter((l) => l.key !== key), ...(n == null ? [] : [{ key, value: n }])] }));
  const setVital = (k: keyof Checkup["vitals"], n: number | null) => setC((x) => ({ ...x, vitals: { ...x.vitals, [k]: n } }));

  const submit = async () => {
    setBusy(true);
    setErr(null);
    const imaging = other
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => {
        const i = l.indexOf(":");
        return i > 0 ? { name: l.slice(0, i).trim(), result: l.slice(i + 1).trim() } : { name: l, result: "" };
      });
    try {
      await saveCheckup({ ...c, imaging, facility: c.facility?.trim() || null, conclusion: c.conclusion?.trim() || null, note: c.note?.trim() || null });
      onSaved();
    } catch {
      setErr("Không lưu được. Vui lòng kiểm tra ngày khám (mỗi ngày một lần khám) rồi thử lại.");
      setBusy(false);
    }
  };
  const remove = async () => {
    if (!c.id || !confirm(`Xoá lần khám ngày ${dmy(c.checked_on)}? Không khôi phục được.`)) return;
    await deleteCheckup(c.id);
    onSaved();
  };

  const field = "h-11 w-full rounded-lg border border-line bg-surface-2 px-3 text-base text-ink focus:border-primary focus:outline-none";
  return (
    <div className="space-y-3">
      <Card>
        <h2 className="mb-2 font-bold text-ink">{c.id ? "Sửa lần khám" : "Nhập lần khám"}</h2>
        <label className="block text-sm text-muted">
          Ngày khám
          <input type="date" value={c.checked_on} onChange={(e) => setC({ ...c, checked_on: e.target.value })} className={field} />
        </label>
        <label className="mt-2 block text-sm text-muted">
          Nơi khám
          <input value={c.facility ?? ""} onChange={(e) => setC({ ...c, facility: e.target.value })} className={field} />
        </label>
        <p className="mt-2 text-sm text-muted">Phân loại sức khoẻ</p>
        <div className="flex gap-1 rounded-xl bg-surface-2 p-1">
          {(["I", "II", "III", "IV", "V"] as const).map((k) => (
            <button key={k} type="button" onClick={() => setC({ ...c, classification: k })} className={`min-h-10 flex-1 rounded-lg text-sm font-semibold ${c.classification === k ? "bg-panel text-ink shadow-sm" : "text-muted"}`}>
              {k}
            </button>
          ))}
        </div>
        <label className="mt-2 block text-sm text-muted">
          Kết luận của bác sĩ
          <textarea value={c.conclusion ?? ""} onChange={(e) => setC({ ...c, conclusion: e.target.value })} rows={2} className={`${field} h-auto py-2`} />
        </label>
      </Card>

      <Card>
        <h2 className="mb-2 font-bold text-ink">Thể lực</h2>
        <div className="grid grid-cols-2 gap-2 text-sm text-muted">
          {(
            [
              ["height_cm", "Chiều cao (cm)"],
              ["weight_kg", "Cân nặng (kg)"],
              ["pulse", "Mạch (lần/phút)"],
              ["bp_sys", "Huyết áp tâm thu"],
              ["bp_dia", "Huyết áp tâm trương"],
            ] as const
          ).map(([k, label]) => (
            <label key={k}>
              {label}
              <NumInput label={label} value={c.vitals[k] ?? null} onChange={(n) => setVital(k, n)} />
            </label>
          ))}
        </div>
      </Card>

      <Card>
        <h2 className="mb-1 font-bold text-ink">Xét nghiệm máu</h2>
        <p className="mb-2 text-xs text-muted">Bỏ trống chỉ số không làm.</p>
        <ul className="divide-y divide-line">
          {LABS.map((d) => (
            <li key={d.key} className="flex items-center gap-2 py-1.5">
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink">{d.name}</p>
                <p className="text-xs text-muted">{d.unit}</p>
              </div>
              <NumInput label={d.name} value={labMap[d.key] ?? null} onChange={(n) => setLab(d.key, n)} className="w-24" />
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <label className="block text-sm text-muted">
          Kết quả khác (mỗi dòng “Tên: kết quả”, vd “X-quang ngực: bình thường”)
          <textarea value={other} onChange={(e) => setOther(e.target.value)} rows={4} className={`${field} h-auto py-2`} />
        </label>
        <label className="mt-2 block text-sm text-muted">
          Ghi chú
          <textarea value={c.note ?? ""} onChange={(e) => setC({ ...c, note: e.target.value })} rows={2} className={`${field} h-auto py-2`} />
        </label>
      </Card>

      {err && <p className="text-sm text-danger">{err}</p>}
      <div className="flex gap-2">
        <button type="button" onClick={onCancel} className="min-h-12 flex-1 rounded-xl border border-line bg-panel text-sm font-bold text-ink">
          Huỷ
        </button>
        <button type="button" disabled={busy || !c.checked_on} onClick={submit} className="min-h-12 flex-1 rounded-xl bg-primary text-sm font-bold text-white disabled:opacity-50">
          {busy ? "Đang lưu…" : "Lưu"}
        </button>
      </div>
      {c.id && (
        <button type="button" onClick={remove} className="min-h-11 w-full rounded-xl text-sm font-semibold text-danger">
          Xoá lần khám này
        </button>
      )}
    </div>
  );
}
