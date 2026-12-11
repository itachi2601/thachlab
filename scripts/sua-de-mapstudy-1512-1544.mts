// Sửa các lỗi CHẮC đã soát trong 33 đề nháp MapStudy (exam 1512–1544, Ẩn, 0 lượt làm) — 11/12/2026.
//   npx tsx scripts/sua-de-mapstudy-1512-1544.mts            # DRY-RUN: in từng câu sẽ đổi, không tải ảnh, không ghi DB
//   npx tsx scripts/sua-de-mapstudy-1512-1544.mts --apply    # tải ảnh lên lesson-media/132/ + ghi DB
//   npx tsx scripts/sua-de-mapstudy-1512-1544.mts --rollback <file sao lưu>
//   --data <file.json trong thư mục dữ liệu>  (mặc định sua.json; cho-biet-1505-1511.json = đề đang Hiện, có "cho_phep_hien")
// Danh sách sửa: scripts/data/sua-de-mapstudy-1512-1544/sua.json (đáp án, đúng/sai, đoạn dẫn, hình, "(Cho biết …)")
// + tự động: `%` trong $…$ → `\%` (KaTeX coi % là chú thích) cho mọi câu đề 1512–1544.
// Ghi qua RPC bank_apply_question_fix (sửa question_bank + content_hash + mọi đề dùng câu đó). Câu không có trong
// ngân hàng thì thay thẳng trong đề. Dòng ngân hàng do trigger sync_exam_to_bank sinh lại trong lượt chạy → lưu trữ.
// Sao lưu: scripts/logs/sua-de-mapstudy-1512-1544-<giờ>.backup.json
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const env = (k: string) => process.env[k] ?? fs.readFileSync(path.resolve(scriptDir, "..", ".env.local"), "utf8").split("\n").find((l) => l.startsWith(k + "="))?.slice(k.length + 1).trim();
const url = env("NEXT_PUBLIC_SUPABASE_URL")!;
const sb = createClient(url, env("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const BUCKET = "lesson-media";
const PUBLIC = `${url}/storage/v1/object/public/${BUCKET}/`;
const APPLY = process.argv.includes("--apply");
const dataDir = path.join(scriptDir, "data", "sua-de-mapstudy-1512-1544");
type Q = Record<string, unknown> & { question: string; options?: string[]; statements?: { text: string; answer: boolean }[]; answer?: unknown };

const rb = process.argv.indexOf("--rollback");
if (rb >= 0) {
  const bk = JSON.parse(fs.readFileSync(process.argv[rb + 1], "utf8")) as { pairs: { old: Q; new: Q }[]; direct: { id: number; questions: unknown }[] };
  for (const p of bk.pairs.reverse()) { const { data, error } = await sb.rpc("bank_apply_question_fix", { p_old: p.new, p_new: p.old }); console.log(error?.message ?? JSON.stringify(data)); }
  for (const r of bk.direct) { const { error } = await sb.from("exams").update({ questions: r.questions }).eq("id", r.id); console.log("đề", r.id, error?.message ?? "ok"); }
  process.exit(0);
}

type Sua = { exam: number; cau: number; loai: string; text?: string; moc?: string; anh?: string; alt?: string; width?: number; tu?: string; cu?: unknown; moi?: unknown; y?: number; ly_do: string };
const di = process.argv.indexOf("--data");
const dataFile = di >= 0 ? process.argv[di + 1] : "sua.json";
const cfg = JSON.parse(fs.readFileSync(path.join(dataDir, dataFile), "utf8")) as { phan_tram_exam_tu: number; phan_tram_exam_den: number; cho_phep_hien?: boolean; doi_tieu_de?: { exam: number; cu: string; moi: string }[]; sua: Sua[] };
const stamp = Date.now();
const anhKey = (f: string) => `132/${stamp}-mapstudy-${f}`;
const anhUrl = new Map<string, string>();
for (const s of cfg.sua) if (s.anh && !anhUrl.has(s.anh)) anhUrl.set(s.anh, PUBLIC + anhKey(s.anh));
const imgTag = (src: string, alt: string, w: number) => `<img src="${src}" alt="${alt}" class="mx-auto my-2 max-w-full rounded-lg" style="width:${w}px;height:auto" />`;

// `%` chưa thoát trong $…$ → `\%`
const sua100 = (s: string) => s.replace(/\$[^$]*\$/g, (m) => m.replace(/(?<!\\)%/g, "\\%"));
const TRAILING_IMG = /((?:\s*<br>\s*)?(?:<img [^>]*\/?>\s*(?:<br>\s*)?)+)$/;

class Loi extends Error {}
function apSua(q0: Q, list: Sua[], exam: number): Q {
  const q = structuredClone(q0);
  const tx = (f: (s: string) => string) => {
    q.question = f(q.question);
    if (Array.isArray(q.options)) q.options = q.options.map(f);
    if (Array.isArray(q.statements)) q.statements = q.statements.map((s) => ({ ...s, text: f(s.text) }));
  };
  if (exam >= cfg.phan_tram_exam_tu && exam <= cfg.phan_tram_exam_den) tx(sua100);
  for (const s of list) {
    const tag = `${s.exam}/${s.cau} ${s.loai}`;
    switch (s.loai) {
      case "dap_an":
        if (JSON.stringify(q.answer) !== JSON.stringify(s.cu)) throw new Loi(`${tag}: đáp án đang là ${JSON.stringify(q.answer)}, chờ ${JSON.stringify(s.cu)}`);
        q.answer = s.moi;
        break;
      case "dung_sai": {
        const st = q.statements?.[s.y!];
        if (!st || st.answer !== s.cu) throw new Loi(`${tag}: ý ${s.y} đang là ${st?.answer}`);
        st.answer = s.moi as boolean;
        break;
      }
      case "chen_dau":
        if (q.question.includes(s.text!.slice(0, 40))) throw new Loi(`${tag}: đã có đoạn dẫn`);
        q.question = `${s.text} ${q.question}`;
        break;
      case "chen_truoc": {
        if (q.question.includes(s.text!.slice(0, 40))) throw new Loi(`${tag}: đã có đoạn chèn`);
        const i = q.question.indexOf(s.moc!);
        if (i < 0 || q.question.indexOf(s.moc!, i + 1) >= 0) throw new Loi(`${tag}: mốc không duy nhất`);
        q.question = q.question.slice(0, i) + s.text + q.question.slice(i);
        break;
      }
      case "them_anh":
        if (q.question.includes("<img")) throw new Loi(`${tag}: câu đã có hình`);
        q.question = `${q.question}<br>${imgTag(anhUrl.get(s.anh!)!, s.alt!, s.width!)}`;
        break;
      case "thay_anh": {
        const n = q.question.split(s.tu!).length - 1;
        if (n !== 1) throw new Loi(`${tag}: ảnh cũ xuất hiện ${n} lần`);
        q.question = q.question.replace(new RegExp(`src="[^"]*${s.tu!.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`), `src="${anhUrl.get(s.anh!)}"`);
        break;
      }
      case "cho_biet": {
        if (/\(Cho biết|làm tròn kết quả các phép tính trung gian/.test(q.question)) throw new Loi(`${tag}: đã có Cho biết`);
        const m = q.question.match(TRAILING_IMG);
        q.question = m ? `${q.question.slice(0, m.index)} ${s.text}${m[1]}` : `${q.question.replace(/\s+$/, "")} ${s.text}`;
        break;
      }
      case "thay_chu": {
        const cu = String(s.cu), moi = String(s.moi);
        const dem = (t: string) => t.split(cu).length - 1;
        const n = dem(q.question) + (q.options ?? []).reduce((a: number, o: string) => a + dem(o), 0) + (q.statements ?? []).reduce((a: number, o: { text: string }) => a + dem(o.text), 0);
        if (n !== 1) throw new Loi(`${tag}: "${cu}" xuất hiện ${n} lần`);
        tx((t) => t.replace(cu, moi));
        break;
      }
      case "thay_phuong_an":
        if (JSON.stringify(q.options) !== JSON.stringify(s.cu)) throw new Loi(`${tag}: phương án đang là ${JSON.stringify(q.options)}`);
        q.options = s.moi as string[];
        break;
      default:
        throw new Loi(`${tag}: loại sửa lạ`);
    }
  }
  return q;
}

// ---- đọc đề + lập kế hoạch ----
const examIds = [...new Set([...Array.from({ length: Math.max(0, cfg.phan_tram_exam_den - cfg.phan_tram_exam_tu + 1) }, (_, i) => cfg.phan_tram_exam_tu + i), ...cfg.sua.map((s) => s.exam)])];
const { data: exams, error: e0 } = await sb.from("exams").select("id, title, published, questions").in("id", examIds);
if (e0) throw e0;
const plan: { exam: number; idx: number; old: Q; nw: Q; ly_do: string[] }[] = [];
let loi = 0;
for (const ex of exams!.sort((a, b) => a.id - b.id)) {
  if (ex.published && !cfg.cho_phep_hien) { console.error(`DỪNG: đề ${ex.id} đang Hiện`); process.exit(1); }
  const qs = ex.questions as Q[];
  for (let i = 0; i < qs.length; i++) {
    const list = cfg.sua.filter((s) => s.exam === ex.id && s.cau === i + 1);
    try {
      const nw = apSua(qs[i], list, ex.id);
      if (JSON.stringify(nw) === JSON.stringify(qs[i])) { if (list.length) { console.error(`${ex.id}/${i + 1}: không đổi gì?`); loi++; } continue; }
      const ly = list.map((s) => `${s.loai}: ${s.ly_do}`);
      if (sua100(JSON.stringify(qs[i])) !== JSON.stringify(qs[i]) || ly.length === 0) ly.push("% → \\% trong công thức");
      plan.push({ exam: ex.id, idx: i, old: qs[i], nw, ly_do: ly });
    } catch (e) { if (e instanceof Loi) { console.error("LỖI", e.message); loi++; } else throw e; }
  }
}
for (const p of plan) {
  console.log(`\n# đề ${p.exam} câu ${p.idx + 1} — ${p.ly_do.join(" | ")}`);
  if (p.old.question !== p.nw.question) console.log(`  - ${p.old.question.slice(0, 160)}\n  + ${p.nw.question.slice(0, 400)}${p.nw.question.length > 400 ? "…" : ""}`);
  if (JSON.stringify(p.old.answer) !== JSON.stringify(p.nw.answer)) console.log(`  đáp án ${JSON.stringify(p.old.answer)} → ${JSON.stringify(p.nw.answer)}`);
  if (JSON.stringify(p.old.statements) !== JSON.stringify(p.nw.statements)) console.log(`  Đ/S ${JSON.stringify(p.old.statements?.map((s) => s.answer))} → ${JSON.stringify(p.nw.statements?.map((s) => s.answer))}`);
  if (JSON.stringify(p.old.options) !== JSON.stringify(p.nw.options)) console.log(`  options → ${JSON.stringify(p.nw.options)}`);
}
console.log(`\n${plan.length} câu sẽ đổi ở ${new Set(plan.map((p) => p.exam)).size} đề; ${loi} lỗi kế hoạch.`);
{
  const ids = [...new Set(plan.map((p) => p.exam))];
  const { count } = await sb.from("question_bank").select("id", { count: "exact", head: true }).in("source_exam_id", ids).eq("archived", false);
  console.log(`Ngân hàng (chưa lưu trữ) của ${ids.length} đề TRƯỚC khi ghi: ${count} dòng.`);
  for (const id of ids) {
    const { count: n, error } = await sb.from("exam_attempts").select("id", { count: "exact", head: true }).eq("exam_id", id);
    const { count: kq } = await sb.from("exam_results").select("id", { count: "exact", head: true }).eq("exam_id", id);
    console.log(`  đề ${id}: ${error ? error.message : n} lượt làm (exam_attempts), ${kq ?? "?"} kết quả (exam_results)`);
  }
}
for (const t of cfg.doi_tieu_de ?? []) {
  const ex = exams!.find((e) => e.id === t.exam);
  if (!ex || !ex.title.includes(t.cu)) { console.error(`tiêu đề ${t.exam}: không thấy "${t.cu}"`); loi++; }
  else console.log(`tiêu đề ${t.exam}: ${ex.title} → ${ex.title.replace(t.cu, t.moi)}`);
}
if (loi) { console.error("Có lỗi kế hoạch → không ghi."); process.exit(1); }
if (!APPLY) { console.log("DRY-RUN: chưa tải ảnh, chưa ghi DB."); process.exit(0); }

// ---- tải ảnh ----
for (const [f, u] of anhUrl) {
  const buf = fs.readFileSync(path.join(dataDir, f));
  if (buf.length > 150 * 1024) { console.error("ảnh >150 KB", f); process.exit(1); }
  const { error } = await sb.storage.from(BUCKET).upload(u.slice(PUBLIC.length), buf, { contentType: "image/webp", upsert: false });
  if (error) { console.error("tải lên", f, error.message); process.exit(1); }
  const r = await fetch(u, { method: "HEAD" });
  console.log("ảnh", u, r.status);
  if (!r.ok) process.exit(1);
}

// ---- sao lưu + ghi ----
const logDir = path.join(scriptDir, "logs"); fs.mkdirSync(logDir, { recursive: true });
const bkFile = path.join(logDir, `sua-de-mapstudy-${dataFile.replace(/\.json$/, "")}-${new Date().toISOString().replace(/[:.]/g, "-")}.backup.json`);
const touched = [...new Set(plan.map((p) => p.exam))];
const backup = { pairs: [] as { old: Q; new: Q; bank_id?: number }[], direct: [] as { id: number; questions: unknown }[], examsBefore: exams!.filter((e) => touched.includes(e.id)), archived: [] as number[] };
const save = () => fs.writeFileSync(bkFile, JSON.stringify(backup));
save();
const runStart = new Date(Date.now() - 5000).toISOString();
for (const t of cfg.doi_tieu_de ?? []) {
  const ex = exams!.find((e) => e.id === t.exam)!;
  const { error } = await sb.from("exams").update({ title: ex.title.replace(t.cu, t.moi) }).eq("id", t.exam);
  console.log(`tiêu đề ${t.exam}:`, error?.message ?? "ok");
}
const notInBank: typeof plan = [];
for (const p of plan) {
  const { data, error } = await sb.rpc("bank_apply_question_fix", { p_old: p.old, p_new: p.nw });
  if (error) { console.error(`RPC ${p.exam}/${p.idx + 1}:`, error.message); notInBank.push(p); continue; }
  const st = (data as { status: string; bank_id?: number }).status;
  if (st === "fixed") { backup.pairs.push({ old: p.old, new: p.nw, bank_id: (data as { bank_id: number }).bank_id }); save(); }
  else notInBank.push(p);
  console.log(`${p.exam}/${p.idx + 1}`, JSON.stringify(data));
}
// câu không sửa được qua ngân hàng → thay thẳng trong đề (theo chỉ số, kiểm đúng câu cũ)
for (const id of [...new Set(notInBank.map((p) => p.exam))]) {
  const { data } = await sb.from("exams").select("id, questions").eq("id", id).single();
  const qs = structuredClone(data!.questions) as Q[];
  backup.direct.push({ id, questions: data!.questions }); save();
  for (const p of notInBank.filter((x) => x.exam === id)) {
    if (JSON.stringify(qs[p.idx]?.question) !== JSON.stringify(p.old.question)) { console.error(`${id}/${p.idx + 1}: câu trong đề đã khác, bỏ qua`); continue; }
    qs[p.idx] = { ...qs[p.idx], ...p.nw };
  }
  const u = await sb.from("exams").update({ questions: qs }).eq("id", id);
  console.log(`đề ${id}: thay thẳng`, u.error?.message ?? "ok");
}
// dòng ngân hàng trigger sinh lại trong lượt chạy → lưu trữ
const { data: reborn } = await sb.from("question_bank").update({ archived: true, note: `${runStart.slice(0, 10)} sua-de-mapstudy-1512-1544: trigger sync sinh lại → lưu trữ` })
  .in("source_exam_id", touched).gte("created_at", runStart).select("id");
backup.archived = (reborn ?? []).map((r) => r.id); save();
console.log(`lưu trữ ${backup.archived.length} dòng trigger sinh lại`, backup.archived.join(", "));

// ---- kiểm lại ----
let sai = 0;
const { data: after } = await sb.from("exams").select("id, questions").in("id", touched);
const byId = new Map(after!.map((e) => [e.id, e.questions as Q[]]));
const keys = ["question", "options", "statements", "answer"] as const;
for (const p of plan) {
  const q = byId.get(p.exam)![p.idx];
  const bad = keys.filter((k) => JSON.stringify(q[k]) !== JSON.stringify(p.nw[k]));
  if (bad.length) { sai++; console.error(`KIỂM đề ${p.exam}/${p.idx + 1}: lệch ${bad.join(",")}`); }
}
for (const pr of backup.pairs) {
  const { data } = await sb.from("question_bank").select("question, archived").eq("id", pr.bank_id!).single();
  const bad = keys.filter((k) => JSON.stringify((data!.question as Q)[k]) !== JSON.stringify(pr.new[k]));
  if (bad.length || data!.archived) { sai++; console.error(`KIỂM ngân hàng ${pr.bank_id}: lệch ${bad.join(",")}${data!.archived ? " (archived)" : ""}`); }
}
const { count } = await sb.from("question_bank").select("id", { count: "exact", head: true }).in("source_exam_id", touched).eq("archived", false);
console.log(`\nKIỂM: ${plan.length} câu đề, ${backup.pairs.length} câu ngân hàng, ${sai} lệch. Ngân hàng (chưa lưu trữ) của ${touched.length} đề: ${count} dòng.`);
console.log(`Sao lưu: ${bkFile}`);
