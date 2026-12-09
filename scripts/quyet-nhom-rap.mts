// Ráp kết quả "quyết theo nhóm" (thư mục _quyet-nhom-<lớp>/: kc-NN.kq.json do kiem-code soát bản viết lại, ht-NN.kq.json do agent giải lại câu "hỏi thầy")
// vào các đợt phong-cach-bo, KHÔNG đụng DB:
//   npx tsx scripts/quyet-nhom-rap.mts _quyet-nhom-l12          # DRY: in thống kê + danh sách chặn
//   npx tsx scripts/quyet-nhom-rap.mts _quyet-nhom-l12 --ghi    # sửa <đợt>/kq-NN.json + <đợt>/duyet/phan-hoi.json, ghi <thư mục>/chan.json
// Sau đó mỗi đợt: ap-dung-phong-cach-bo.mts <đợt> (dry) → --apply --duyet (22h–6h).
// - kc "dat" → phan-hoi de_xuat; kc "che" → để thầy.
// - ht "giu" → kq đợt đổi thành "dat"; ht "sua" → kq đợt "viet_lai" + moi, phan-hoi de_xuat; ht "hoi_thay" → để thầy.
// - Sửa máy trong moi: ký tự điều khiển do JSON nuốt "\r \t \f \b" (\rightarrow, \times, \frac, \beta) và "\n" trước eq/u/abla/ot…;
//   khoá distractorNotes (MC "A".."D", Đ–S "0".."3").
// - Chặn (không de_xuat, đưa thầy): tên định luật khí cho đẳng tích, lệnh KaTeX thiếu "\", dấu < > trần trong $…$.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const d = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(d, "data", "phong-cach-bo");
const sub = process.argv[2];
const GHI = process.argv.includes("--ghi");
if (!sub) { console.error("Cần <thư mục _quyet-nhom-…>"); process.exit(1); }
const qd = path.join(root, sub);
const NGAY = new Date().toISOString().slice(0, 10);
type Q = Record<string, any>;
const CHO_PHEP = ["question", "options", "answer", "statements", "explanation", "distractorNotes"];
const rd = (f: string) => JSON.parse(fs.readFileSync(f, "utf8"));

const CTRL: Record<string, string> = { "\r": "\\r", "\t": "\\t", "\f": "\\f", "\b": "\\b", "\v": "\\v" };
let soSuaKyTu = 0;
function sachChuoi(s: string): string {
  let o = s.replace(/[\r\t\f\b\v]/g, (c) => { soSuaKyTu++; return CTRL[c]; });
  o = o.replace(/\n(?=(?:eq|u|abla|ot|ewline|parallel|exists|i|e)(?![a-zA-Z]))/g, () => { soSuaKyTu++; return "\\n"; });
  // Trong $…$: dấu < > trần → \lt \gt; lệnh KaTeX mất "\" → thêm lại.
  o = o.replace(/\$([^$]{1,400})\$/g, (all, m: string) => {
    if (/<\/?[a-z]/i.test(m)) return all;
    let x = m.replace(/</g, "\\lt ").replace(/>/g, "\\gt ");
    x = x.replace(/(?<![\\a-zA-Z])(frac|cdot|times|sqrt|Delta|lambda|alpha|beta|gamma|omega|rightarrow|approx|circ)(?![a-zA-Z])/g, "\\$1");
    if (x !== m) soSuaKyTu++;
    return `$${x}$`;
  });
  return o;
}
function sach(v: any): any {
  if (typeof v === "string") return sachChuoi(v);
  if (Array.isArray(v)) return v.map(sach);
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, sach(x)]));
  return v;
}
function khoaNhieu(moi: Q, cu: Q): Q {
  if (!moi.distractorNotes || typeof moi.distractorNotes !== "object") return moi;
  const ds = !!(moi.statements ?? cu.statements);
  const map = (k: string) => {
    const t = k.trim().replace(/[).]$/, "");
    if (ds) { const i = "abcd".indexOf(t.toLowerCase()); return i >= 0 ? String(i) : /^[1-4]$/.test(t) && !/^[0-3]$/.test(t) ? String(+t - 1) : t; }
    if (/^[0-3]$/.test(t)) return "ABCD"[+t];
    return t.toUpperCase();
  };
  return { ...moi, distractorNotes: Object.fromEntries(Object.entries(moi.distractorNotes).map(([k, v]) => [map(k), v])) };
}
function chan(moi: Q): string[] {
  const s = JSON.parse(JSON.stringify(moi, (_k, v) => v)) as Q;
  const txt = [s.question, s.explanation, ...(s.options ?? []), ...(s.statements ?? []).map((x: Q) => x?.text), ...Object.values(s.distractorNotes ?? {})].filter((x) => typeof x === "string").join("\n");
  const loi: string[] = [];
  if (/(Gay[- ]?Lussac|Sác[- ]?lơ|Charles|Saclơ)[^.]{0,60}đẳng tích|đẳng tích[^.]{0,60}(Gay[- ]?Lussac|Sác[- ]?lơ|Charles|Saclơ)/i.test(txt)) loi.push("tên định luật khí cho đẳng tích");
  for (const m of txt.matchAll(/\$([^$]{1,400})\$/g)) {
    if (/(?<![\\a-zA-Z])(frac|cdot|times|sqrt|Delta|lambda|alpha|beta|gamma|omega|rightarrow|approx|circ)(?![a-zA-Z])/.test(m[1])) { loi.push(`KaTeX thiếu "\\": $${m[1].slice(0, 40)}$`); break; }
  }
  for (const m of txt.matchAll(/\$([^$]{1,200})\$/g)) if (/[<>]/.test(m[1]) && !/<\/?[a-z]/i.test(m[1])) { loi.push(`dấu < > trần trong $…$`); break; }
  return loi;
}

// Đọc kết quả.
const lo = new Map<number, { dot: string; cu: Q; moi?: Q }>();
for (const f of fs.readdirSync(qd).filter((x) => /^(kc|ht)-\d+\.json$/.test(x))) for (const r of rd(path.join(qd, f))) lo.set(r.id, r);
type Viec = { id: number; dot: string; loai: "kc_dat" | "ht_sua" | "ht_giu"; moi?: Q };
const viec: Viec[] = [];
const thay: { id: number; dot: string; nguon: string; ly_do: string }[] = [];
const thieu: string[] = [];
for (const f of fs.readdirSync(qd).filter((x) => /^(kc|ht)-\d+\.kq\.json$/.test(x)).sort()) {
  const isKc = f.startsWith("kc");
  for (const r of rd(path.join(qd, f))) {
    const l = lo.get(r.id);
    if (!l) { thieu.push(`${f}#${r.id}`); continue; }
    if (isKc) {
      if (r.ket_qua === "dat") viec.push({ id: r.id, dot: l.dot, loai: "kc_dat", moi: l.moi });
      else thay.push({ id: r.id, dot: l.dot, nguon: "kiem-code chê bản viết lại", ly_do: r.ly_do });
    } else if (r.ket_luan === "giu") viec.push({ id: r.id, dot: l.dot, loai: "ht_giu" });
    else if (r.ket_luan === "sua" && r.moi) viec.push({ id: r.id, dot: l.dot, loai: "ht_sua", moi: r.moi });
    else thay.push({ id: r.id, dot: l.dot, nguon: r.ket_luan === "sua" ? "giải lại: sua thiếu moi" : "giải lại vẫn cần thầy", ly_do: r.ly_do });
  }
}
// Sửa máy + chặn.
const ok: Viec[] = [];
for (const v of viec) {
  if (!v.moi) { ok.push(v); continue; }
  // kc-NN.json giữ "moi" là cả câu đề xuất → chỉ lấy các khoá ap-dung cho phép, bỏ khoá không đổi.
  const cu = lo.get(v.id)!.cu;
  v.moi = Object.fromEntries(Object.entries(v.moi).filter(([k, x]) => CHO_PHEP.includes(k) && JSON.stringify(x) !== JSON.stringify(cu[k])));
  v.moi = khoaNhieu(sach(v.moi), cu);
  const c = chan(v.moi);
  if (c.length) thay.push({ id: v.id, dot: v.dot, nguon: v.loai === "kc_dat" ? "kiem-code đạt nhưng máy chặn" : "giải lại sua nhưng máy chặn", ly_do: c.join("; ") });
  else ok.push(v);
}
const dem = (a: Viec[], l: string) => a.filter((x) => x.loai === l).length;
console.log(`kc đạt ${dem(viec, "kc_dat")} · ht sửa ${dem(viec, "ht_sua")} · ht giữ ${dem(viec, "ht_giu")} · sửa ký tự điều khiển ${soSuaKyTu}`);
console.log(`→ ghi được: kc ${dem(ok, "kc_dat")} · ht sửa ${dem(ok, "ht_sua")} · ht giữ ${dem(ok, "ht_giu")} · đưa thầy ${thay.length}${thieu.length ? ` · id không có trong lô: ${thieu.join(", ")}` : ""}`);
const chanMay = thay.filter((x) => x.nguon.includes("máy chặn"));
if (chanMay.length) console.log("Máy chặn:\n" + chanMay.map((x) => `  #${x.id} ${x.dot}: ${x.ly_do}`).join("\n"));
if (!GHI) process.exit(0);

const theoDot = new Map<string, Viec[]>();
for (const v of ok) theoDot.set(v.dot, [...(theoDot.get(v.dot) ?? []), v]);
for (const [dot, ds] of theoDot) {
  const dir = path.join(root, dot);
  const byId = new Map(ds.map((v) => [v.id, v]));
  const daGap = new Set<number>();
  for (const f of fs.readdirSync(dir).filter((x) => /^kq-\d+\.json$/.test(x))) {
    const fp = path.join(dir, f);
    const arr = rd(fp) as Q[];
    let doi = false;
    for (const k of arr) {
      const v = byId.get(k.id);
      if (!v) continue;
      daGap.add(v.id);
      if (v.loai === "ht_giu") { if (k.ket_luan !== "dat") { k.ket_luan = "dat"; k.ly_do = `${k.ly_do ?? ""} · ${NGAY} giải lại: giữ nguyên`; doi = true; } }
      else {
        const moiCu = JSON.stringify(k.moi);
        if (v.loai === "ht_sua") { k.ket_luan = "viet_lai"; if (!String(k.ly_do ?? "").includes("giải lại")) k.ly_do = `${k.ly_do ?? ""} · ${NGAY} giải lại: sửa`; }
        k.moi = v.moi;
        if (JSON.stringify(k.moi) !== moiCu || v.loai === "ht_sua") doi = true;
      }
    }
    if (doi) fs.writeFileSync(fp, JSON.stringify(arr, null, 1));
  }
  const vang = ds.filter((v) => !daGap.has(v.id));
  if (vang.length) console.log(`${dot}: ${vang.length} id không thấy trong kq-*.json: ${vang.map((v) => v.id).join(", ")}`);
  const fp = path.join(dir, "duyet", "phan-hoi.json");
  const pf = fs.existsSync(fp) ? rd(fp) : { batch: "duyet", items: {} };
  pf.nguon ??= `Thầy quyết theo nhóm ${NGAY}: chỉ ẩn câu trùng ý; viết lại/sửa qua kiem-code rồi ghi; hỏi thầy → agent xem hình giải lại; tên định luật khí theo SGK 2018`;
  pf.savedAt = new Date().toISOString();
  for (const v of ds) if (v.loai !== "ht_giu" && daGap.has(v.id)) pf.items[v.id] = { action: "de_xuat", note: `${NGAY}: quyết theo nhóm — ${v.loai === "kc_dat" ? "kiem-code soát đạt" : "giải lại, sửa chắc"}` };
  fs.mkdirSync(path.dirname(fp), { recursive: true });
  fs.writeFileSync(fp, JSON.stringify(pf, null, 1));
}
fs.writeFileSync(path.join(qd, "chan.json"), JSON.stringify(thay, null, 1));
console.log(`Đã ghi ${theoDot.size} đợt; danh sách đưa thầy: ${path.relative(process.cwd(), path.join(qd, "chan.json"))}`);
