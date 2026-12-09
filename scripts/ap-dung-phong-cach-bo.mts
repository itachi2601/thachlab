// Áp kết quả rà "phong cách đề Bộ" (kq-NN.json do agent ghi) vào question_bank + bản sao trong exams.questions.
// Skill: .claude/skills/cap-nhat-ngan-hang-phong-cach-bo/SKILL.md
//   npx tsx scripts/ap-dung-phong-cach-bo.mts <đợt>                 # DRY-RUN: kiểm máy, in thống kê, ghi <đợt>/duyet/items.json + ke-hoach.json
//   npx tsx scripts/ap-dung-phong-cach-bo.mts <đợt> --apply         # ghi nhóm CHẮC (ket_luan "sua", đáp án không đổi, qua kiểm máy)
//   npx tsx scripts/ap-dung-phong-cach-bo.mts <đợt> --apply --duyet # ghi các câu thầy chọn "Sửa theo đề xuất" trong <đợt>/duyet/phan-hoi.json
//   npx tsx scripts/ap-dung-phong-cach-bo.mts <đợt> --dong-bo-de    # chép lời giải/ghi chú nhiễu đang có ở ngân hàng sang bản sao trong đề
//   npx tsx scripts/ap-dung-phong-cach-bo.mts --rollback scripts/logs/phong-cach-bo-<đợt>-<giờ>.backup.json
// kq-NN.json: [{ id, ket_luan: "dat"|"sua"|"viet_lai"|"an"|"hoi_thay", tieu_chi: ["B6",…], ly_do, moi?: { question?, options?, answer?, statements?, explanation?, distractorNotes? } }]
//   "sua"      = chỉnh hình thức, KHÔNG đổi đáp án đúng → ghi thẳng sau khi qua kiểm máy (+ kiem-code soát mẫu).
//   "viet_lai" = đổi nội dung phương án/ý/số liệu → luôn đưa thầy duyệt.   "an"/"hoi_thay" → đưa thầy duyệt (Bỏ = ap-dung-duyet.mts).
// Ghi qua RPC bank_apply_question_fix (ngân hàng + content_hash + mọi đề dùng câu đó). Chỉ đổi lời giải/ghi chú nhiễu (hash không đổi)
// → RPC bank_apply_explanation_fix (ngân hàng + bản sao đề, không kích sync). --dong-bo-de: chép lời giải ngân hàng sang đề. Câu do trigger sync_exam_to_bank chép lại trong lúc chạy được lưu trữ ở cuối. --apply ngoài 22h–6h cần --ngay.
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import katex from "katex";

const d = path.dirname(fileURLToPath(import.meta.url));
const env = (k: string) =>
  process.env[k] ?? fs.readFileSync(path.resolve(d, "..", ".env.local"), "utf8").split("\n").find((l) => l.startsWith(`${k}=`))?.slice(k.length + 1).trim();
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL")!, env("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const APPLY = process.argv.includes("--apply"), DUYET = process.argv.includes("--duyet");
type Q = Record<string, any>;

const rb = process.argv.indexOf("--rollback");
if (rb >= 0) {
  const bk = JSON.parse(fs.readFileSync(process.argv[rb + 1], "utf8")) as { pairs: { id: number; old: Q; new: Q; cach: string }[] };
  for (const p of bk.pairs) {
    if (p.cach === "rpc") { const { data, error } = await sb.rpc("bank_apply_question_fix", { p_old: p.new, p_new: p.old }); console.log(p.id, error?.message ?? JSON.stringify(data)); }
    else if (p.cach === "loi_giai") { const { data, error } = await sb.rpc("bank_apply_explanation_fix", { p_bank_id: p.id, p_new: { explanation: p.old.explanation ?? "", distractorNotes: p.old.distractorNotes ?? null } }); console.log(p.id, error?.message ?? JSON.stringify(data)); }
    else { const { error } = await sb.from("question_bank").update({ question: p.old }).eq("id", p.id); console.log(p.id, error?.message ?? "ok (chỉ ngân hàng)"); }
  }
  process.exit(0);
}

const dot = process.argv.slice(2).find((x) => !x.startsWith("--"));
if (!dot) { console.error("Thiếu <đợt>"); process.exit(1); }
const dir = path.join(d, "data", "phong-cach-bo", dot);
type KQ = { id: number; ket_luan: string; tieu_chi?: string[]; ly_do?: string; moi?: Q };
const kq: KQ[] = fs.readdirSync(dir).filter((f) => /^kq-\d+\.json$/.test(f)).flatMap((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")));
const xuat = new Set<number>(fs.readdirSync(dir).filter((f) => /^lo-\d+\.json$/.test(f)).flatMap((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")).map((x: { id: number }) => x.id)));
const thieu = [...xuat].filter((id) => !kq.some((k) => k.id === id));
const la = kq.filter((k) => !xuat.has(k.id));
if (la.length) { console.error(`kq có ${la.length} id KHÔNG nằm trong lô đã xuất (agent bịa id?): ${la.map((k) => k.id).join(", ")}`); process.exit(1); }

const cur = new Map<number, { question: Q; source_exam_id: number | null; archived: boolean }>();
for (let i = 0; i < kq.length; i += 200) {
  const { data, error } = await sb.from("question_bank").select("id, question, source_exam_id, archived").in("id", kq.slice(i, i + 200).map((k) => k.id));
  if (error) { console.error(error.message); process.exit(1); }
  for (const r of data!) cur.set(r.id, r);
}

const plain = (h: unknown) => String(h ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const imgs = (q: Q) => [...JSON.stringify(q).matchAll(/<img[^>]*src=\\?"([^"\\]+)/g)].map((m) => m[1]).sort().join("|");
const svgN = (q: Q) => (JSON.stringify(q).match(/<svg/g) ?? []).length;
function katexLoi(q: Q): string | null {
  const s = [q.question, ...(q.options ?? []), ...(q.statements ?? []).map((x: Q) => x.text), q.explanation, ...Object.values(q.distractorNotes ?? {})].join("\n");
  for (const m of String(s).matchAll(/\$\$([^$]+)\$\$|\$([^$\n]+)\$/g)) {
    try { katex.renderToString(m[1] ?? m[2], { throwOnError: true, strict: false }); } catch (e) { return `KaTeX: ${(m[1] ?? m[2]).slice(0, 60)} — ${(e as Error).message.slice(0, 80)}`; }
  }
  if ((String(s).replace(/\$\$/g, "").match(/\$/g) ?? []).length % 2) return "số dấu $ lẻ";
  return null;
}
const KHOA = ["question", "options", "answer", "statements", "explanation", "distractorNotes"];
/** Kiểm máy bản mới; trả danh sách lỗi (rỗng = qua). */
function kiem(old: Q, nw: Q, moi: Q): string[] {
  const e: string[] = [];
  const thua = Object.keys(moi).filter((k) => !KHOA.includes(k));
  if (thua.length) e.push(`khoá lạ trong "moi": ${thua.join(",")}`);
  if (nw.type !== old.type) e.push("đổi loại câu");
  if (!plain(nw.question)) e.push("đề rỗng");
  if (/<script|javascript:|on[a-z]+\s*=|<foreignObject/i.test(JSON.stringify(nw))) e.push("HTML không hợp lệ");
  if (imgs(nw) !== imgs(old) || svgN(nw) !== svgN(old)) e.push("mất/đổi hình");
  if (nw.type === "multiple_choice") {
    if (!Array.isArray(nw.options) || nw.options.length !== 4) e.push("không đủ 4 phương án");
    else {
      if (nw.options.some((o: string) => /^\s*(<[^>]+>)*\s*[A-D][.)]\s/.test(o))) e.push("phương án mang nhãn A./B. (E1: nhãn do giao diện sinh)");
      if (new Set(nw.options.map(plain)).size !== 4) e.push("phương án trùng nhau");
    }
    if (!Number.isInteger(nw.answer) || nw.answer < 0 || nw.answer > 3) e.push("answer phải 0–3");
    if (/Chọn\s+[A-D]\b/.test(plain(nw.explanation)) && !new RegExp(`Chọn\\s+${"ABCD"[nw.answer]}\\b`).test(plain(nw.explanation))) e.push("lời giải 'Chọn X' lệch answer");
  }
  if (nw.type === "true_false") {
    if (!Array.isArray(nw.statements) || nw.statements.length !== 4 || nw.statements.some((s: Q) => typeof s.answer !== "boolean" || !plain(s.text))) e.push("cần đúng 4 ý có text + answer boolean");
    else if (nw.statements.some((s: Q) => /^\s*[a-d]\)\s/.test(plain(s.text)))) e.push("ý mang nhãn a) (E2: nhãn do giao diện sinh)");
  }
  if (nw.type === "short_answer" && (!/^-?[\d,]{1,4}$/.test(String(nw.answer)) || String(nw.answer).length > 4)) e.push("đáp số phải ≤4 ký tự (chữ số, dấu trừ, dấu phẩy)");
  if (plain(nw.explanation).length < 80) e.push("lời giải <80 ký tự (docs/QUY-TAC-LOI-GIAI.md)");
  const k = katexLoi(nw); if (k) e.push(k);
  return e;
}
/** Đáp án ĐÚNG có giữ nguyên không (so theo nội dung, cho phép đổi chỗ phương án). */
function giuDapAn(old: Q, nw: Q): boolean {
  if (old.type === "multiple_choice") return plain(old.options?.[old.answer]) === plain(nw.options?.[nw.answer]);
  if (old.type === "true_false") return JSON.stringify((old.statements ?? []).map((s: Q) => s.answer)) === JSON.stringify((nw.statements ?? []).map((s: Q) => s.answer));
  return String(old.answer) === String(nw.answer);
}

type Viec = { id: number; old: Q; nw: Q; k: KQ };
const chac: Viec[] = [], duyet: (KQ & { deXuatQ?: Q; loiMay?: string[] })[] = [], hong: string[] = [];
const dem: Record<string, number> = {};
for (const k of kq) {
  dem[k.ket_luan] = (dem[k.ket_luan] ?? 0) + 1;
  const c = cur.get(k.id);
  if (!c) { hong.push(`#${k.id}: không còn trong ngân hàng`); continue; }
  if (c.archived) { hong.push(`#${k.id}: đã lưu trữ từ lúc xuất → bỏ qua`); continue; }
  if (k.ket_luan === "dat") continue;
  if (k.ket_luan === "an" || k.ket_luan === "hoi_thay") { duyet.push(k); continue; }
  if (!k.moi || !["sua", "viet_lai"].includes(k.ket_luan)) { hong.push(`#${k.id}: ket_luan "${k.ket_luan}" thiếu "moi" hoặc không hợp lệ`); continue; }
  const nw = { ...c.question, ...k.moi };
  const loi = kiem(c.question, nw, k.moi);
  if (JSON.stringify(nw) === JSON.stringify(c.question)) continue; // đã ghi ở lượt trước
  if (k.ket_luan === "sua" && !loi.length && giuDapAn(c.question, nw)) chac.push({ id: k.id, old: c.question, nw, k });
  else duyet.push({ ...k, deXuatQ: nw, loiMay: [...loi, ...(k.ket_luan === "sua" && !giuDapAn(c.question, nw) ? ["'sua' nhưng đáp án đúng đổi"] : [])] });
}

const dDuyet = path.join(dir, "duyet");
fs.mkdirSync(dDuyet, { recursive: true });
const nhan: Record<string, string> = { an: "ĐỀ NGHỊ BỎ (ẩn)", hoi_thay: "HỎI THẦY", viet_lai: "VIẾT LẠI", sua: "SỬA (máy chưa cho qua)" };
fs.writeFileSync(path.join(dDuyet, "items.json"), JSON.stringify(duyet.map((k) => ({ id: k.id, ghiChu: `${nhan[k.ket_luan] ?? k.ket_luan} · ${(k.tieu_chi ?? []).join(", ")} · ${k.ly_do ?? ""}${k.loiMay?.length ? ` · MÁY BÁO: ${k.loiMay.join("; ")}` : ""}`, deXuat: k.deXuatQ ? "xem bản viết lại bên dưới" : undefined, deXuatQ: k.deXuatQ })), null, 1));
fs.writeFileSync(path.join(dir, "ke-hoach.json"), JSON.stringify({ chac: chac.map((v) => ({ id: v.id, tieu_chi: v.k.tieu_chi, ly_do: v.k.ly_do, old: v.old, new: v.nw })), hong }, null, 1));
const tc: Record<string, number> = {};
for (const k of kq) for (const t of k.tieu_chi ?? []) tc[t] = (tc[t] ?? 0) + 1;
console.log(`Đợt ${dot}: ${kq.length} kết luận / ${xuat.size} câu đã xuất${thieu.length ? ` — THIẾU ${thieu.length} câu chưa có kết luận` : ""}`);
console.log(Object.entries(dem).map(([a, b]) => `${a} ${b}`).join(" · "));
console.log("Tiêu chí lệch:", Object.entries(tc).sort((a, b) => b[1] - a[1]).map(([a, b]) => `${a} ${b}`).join(" · ") || "—");
console.log(`Nhóm CHẮC (ghi thẳng): ${chac.length} · Đưa thầy duyệt: ${duyet.length} (${path.relative(process.cwd(), dDuyet)}/items.json) · Hỏng/bỏ qua: ${hong.length}`);
hong.forEach((h) => console.log("  " + h));

let ghi: Viec[] = chac;
if (DUYET) {
  const fb = JSON.parse(fs.readFileSync(path.join(dDuyet, "phan-hoi.json"), "utf8")).items as Record<string, { action?: string; note?: string }>;
  ghi = [];
  for (const k of duyet) {
    const f = fb[k.id];
    if (f?.action !== "de_xuat" || !k.deXuatQ) continue;
    if (k.loiMay?.length) { console.log(`#${k.id}: thầy chọn đề xuất nhưng máy còn báo [${k.loiMay.filter((x) => !x.startsWith("'sua'")).join("; ") || "chỉ đổi đáp án"}]`); if (k.loiMay.some((x) => !x.startsWith("'sua'"))) continue; }
    ghi.push({ id: k.id, old: cur.get(k.id)!.question, nw: k.deXuatQ, k });
  }
  const yThay = duyet.filter((k) => fb[k.id]?.action === "y_thay").map((k) => `#${k.id}: ${fb[k.id].note ?? ""}`);
  console.log(`Theo phản hồi: ghi ${ghi.length} câu "Sửa theo đề xuất"; "Bỏ" chạy scripts/ap-dung-duyet.mts ${path.relative(process.cwd(), dDuyet)}; chưa quyết ${duyet.filter((k) => !fb[k.id]?.action).length}`);
  if (yThay.length) console.log("Sửa theo ý thầy (Claude sửa tay rồi chạy lại):\n  " + yThay.join("\n  "));
}
// --dong-bo-de: chép lời giải + ghi chú nhiễu ĐANG CÓ trong ngân hàng sang mọi bản sao trong đề cho mọi câu của đợt (chữa các câu
// trước đây chỉ ghi question_bank). Không đổi dòng ngân hàng; chạy lại bao nhiêu lần cũng được.
if (process.argv.includes("--dong-bo-de")) {
  let de = 0, loi = 0;
  for (const [id, r] of cur) {
    if (r.archived) continue;
    const p_new: Q = { explanation: r.question.explanation ?? "" };
    if (r.question.distractorNotes && typeof r.question.distractorNotes === "object") p_new.distractorNotes = r.question.distractorNotes;
    const { data, error } = await sb.rpc("bank_apply_explanation_fix", { p_bank_id: id, p_new });
    if (error) { console.error(`#${id}`, error.message); loi++; continue; }
    const d = data as { status: string; exams: number };
    if (d.exams) { de += d.exams; console.log(`#${id}: sửa ${d.exams} bản sao trong đề`); }
  }
  console.log(`Đồng bộ lời giải sang đề: ${de} bản sao đã sửa, ${loi} lỗi.`);
  process.exit(loi ? 1 : 0);
}
if (!APPLY) { console.log(`\nDRY-RUN: chưa ghi DB. Sẽ ghi ${ghi.length} câu.`); process.exit(0); }
const gio = new Date().getHours();
if (gio >= 6 && gio < 22 && ghi.length > 200 && !process.argv.includes("--ngay")) { console.error(`Đang ${gio}h, ${ghi.length} câu: RPC quét mọi đề → chạy sau 22h, hoặc thêm --ngay khi thầy cho phép.`); process.exit(1); }

const logDir = path.join(d, "logs"); fs.mkdirSync(logDir, { recursive: true });
const bkFile = path.join(logDir, `phong-cach-bo-${dot}-${new Date().toISOString().replace(/[:.]/g, "-")}.backup.json`);
const backup = { dot, pairs: [] as { id: number; old: Q; new: Q; cach: string }[] };
const runStart = new Date().toISOString(), deNguon = new Set<number>(), kqGhi: Record<string, number> = {};
const chiBank: Viec[] = [];
for (const [i, v] of ghi.entries()) {
  const { data, error } = await sb.rpc("bank_apply_question_fix", { p_old: v.old, p_new: v.nw });
  const st = error ? "loi" : (data as { status: string }).status, cach = "rpc";
  if (st === "unchanged") { chiBank.push(v); continue; } // chỉ đổi lời giải / ghi chú nhiễu → ghi ngân hàng SAU CÙNG (xem dưới)
  if (error) console.error(`#${v.id} RPC:`, error.message);
  if (st === "fixed") { backup.pairs.push({ id: v.id, old: v.old, new: v.nw, cach }); fs.writeFileSync(bkFile, JSON.stringify(backup)); const s = cur.get(v.id)!.source_exam_id; if (s) deNguon.add(s); }
  else console.log(`#${v.id}: ${st} ${JSON.stringify(data ?? "")}`);
  kqGhi[st] = (kqGhi[st] ?? 0) + 1;
  if ((i + 1) % 25 === 0) console.log(`… ${i + 1}/${ghi.length}`);
}
// Hash không đổi (chỉ đổi lời giải / ghi chú nhiễu) → RPC bank_apply_explanation_fix ghi ngân hàng + mọi bản sao trong đề, không kích
// trigger sync (migration 20261205090000). Trước 5/12/2026 chỉ ghi question_bank nên lần lưu đề sau chép lời giải cũ đè lại.
for (const v of chiBank) {
  const { data, error } = await sb.rpc("bank_apply_explanation_fix", { p_bank_id: v.id, p_new: v.nw });
  const st = error ? "loi" : (data as { status: string }).status;
  if (error || !["fixed", "unchanged"].includes(st)) { console.error(`#${v.id} loi giai: ${error?.message ?? JSON.stringify(data)}`); kqGhi.loi = (kqGhi.loi ?? 0) + 1; continue; }
  backup.pairs.push({ id: v.id, old: v.old, new: v.nw, cach: "loi_giai" }); fs.writeFileSync(bkFile, JSON.stringify(backup));
  kqGhi.chi_loi_giai = (kqGhi.chi_loi_giai ?? 0) + 1;
}
console.log("Kết quả ghi:", JSON.stringify(kqGhi));
// đối chiếu lại bản đã ghi
let lech = 0;
for (let i = 0; i < backup.pairs.length; i += 200) {
  const lo = backup.pairs.slice(i, i + 200);
  const { data } = await sb.from("question_bank").select("id, question").in("id", lo.map((p) => p.id));
  for (const p of lo) { const q = data?.find((r) => r.id === p.id)?.question as Q | undefined; if (!q || KHOA.some((k) => JSON.stringify(q[k]) !== JSON.stringify(p.new[k]))) { lech++; console.log(`#${p.id}: bản trong DB KHÁC bản định ghi`); } }
}
console.log(`Đối chiếu: ${backup.pairs.length - lech}/${backup.pairs.length} khớp.`);
if (deNguon.size) {
  const { data: reborn } = await sb.from("question_bank").update({ archived: true, note: `${runStart.slice(0, 10)} phong-cach-bo ${dot}: trigger sync chép lại câu đã dọn → lưu trữ` })
    .in("source_exam_id", [...deNguon]).gte("created_at", runStart).eq("archived", false).select("id");
  console.log(`Lưu trữ ${reborn?.length ?? 0} câu trigger chép lại: ${(reborn ?? []).map((r) => r.id).join(", ") || "—"}`);
}
const { data: moiSinh } = await sb.from("question_bank").select("id, source_exam_id").gte("created_at", runStart).eq("archived", false);
if (moiSinh?.length) console.log(`CHÚ Ý: ${moiSinh.length} dòng ngân hàng mới sinh trong lúc chạy (đề nguồn khác — có thể phiên khác đang đăng đề): ${moiSinh.map((r) => `${r.id}←đề ${r.source_exam_id}`).join(", ")}`);
console.log(`Sao lưu: ${bkFile}`);
