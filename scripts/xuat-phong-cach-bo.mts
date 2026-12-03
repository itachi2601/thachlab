// Xuất câu question_bank (chưa lưu trữ) của MỘT chương/chủ đề thành lô cho agent rà theo phong cách đề Bộ GD — CHỈ ĐỌC.
// Skill: .claude/skills/cap-nhat-ngan-hang-phong-cach-bo/SKILL.md
//   npx tsx scripts/xuat-phong-cach-bo.mts --lop=12 --liet-ke                    # liệt kê chương + chủ đề + số câu
//   npx tsx scripts/xuat-phong-cach-bo.mts <đợt> --lop=12 --chuong=4 [--chu-de=31,32] [--loai=multiple_choice] [--co-lo=30] [--toi-da=300]
// Ghi scripts/data/phong-cach-bo/<đợt>/{lo-NN.json, tom-tat.txt}. Câu đã nằm trong lô của đợt khác thì bỏ qua (không rà hai lần).
// Mỗi câu kèm `co_may`: cờ máy dò sơ bộ (gợi ý cho agent, KHÔNG phải kết luận).
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const d = path.dirname(fileURLToPath(import.meta.url));
const env = (k: string) =>
  process.env[k] ?? fs.readFileSync(path.resolve(d, "..", ".env.local"), "utf8").split("\n").find((l) => l.startsWith(`${k}=`))?.slice(k.length + 1).trim();
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL")!, env("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const flag = (n: string) => process.argv.find((x) => x.startsWith(`--${n}=`))?.slice(n.length + 3);
const dot = process.argv.slice(2).find((x) => !x.startsWith("--"));
const lop = flag("lop"), chuong = flag("chuong"), chuDe = flag("chu-de")?.split(",").map(Number), loai = flag("loai");
const coLo = +(flag("co-lo") ?? 30), toiDa = +(flag("toi-da") ?? 300);
if (!lop) { console.error("Thiếu --lop=10|11|12"); process.exit(1); }

type Q = Record<string, any>;
const plain = (h: unknown) => String(h ?? "").replace(/<[^>]+>/g, " ").replace(/\$[^$]*\$/g, " x ").replace(/\s+/g, " ").trim();

/** Cờ máy: dấu hiệu LỆCH phong cách đề Bộ dò được bằng chữ. Mã khớp bảng tiêu chí B1–B12 trong SKILL.md. */
function coMay(q: Q): string[] {
  const c: string[] = [], de = plain(q.question), blob = JSON.stringify(q);
  if (/<img|<svg/i.test(blob)) c.push("co_hinh");
  if (/\b(1[6-9]|20)\d\d\b/.test(de) && /(năm|phát hiện|công bố|tìm ra|phát minh)/i.test(de)) c.push("B1_nam_lich_su");
  if (/(nhà (bác học|vật lí|khoa học) nào|ai là người|ai đã)/i.test(de)) c.push("B1_hoi_ten_nguoi");
  if (q.type === "multiple_choice") {
    const o: string[] = (q.options ?? []).map(plain);
    if (o.length !== 4) c.push("B4_khac_4_phuong_an");
    if (o.some((x) => /^[A-D][.)]\s/.test(x))) c.push("B4_nhan_trong_phuong_an");
    if (o.some((x) => /(tất cả|cả (A|B|C|ba|bốn|hai)|A và B|B và C|đáp án khác|không có đáp án)/i.test(x))) c.push("B5_tat_ca_dap_an_khac");
    const len = o.map((x) => x.length), dung = len[q.answer] ?? 0, khac = len.filter((_, i) => i !== q.answer);
    if (o.length === 4 && dung >= 25 && dung > 1.6 * Math.max(...khac)) c.push("B6_dap_an_dai_nhat");
    if (/(không đúng|sai|không phải|ngoại trừ)/i.test(de) && !/<(b|strong|u)>\s*(không|sai|ngoại trừ)/i.test(String(q.question))) c.push("B7_phu_dinh_chua_nhan_manh");
    if (de.length > 420) c.push("B3_de_dai");
  }
  if (q.type === "true_false") {
    const s: { text: string; answer: boolean }[] = q.statements ?? [];
    if (s.length !== 4) c.push("B8_khac_4_y");
    const nDung = s.filter((x) => x.answer).length;
    if (s.length === 4 && (nDung === 0 || nDung === 4)) c.push("B8_bon_y_cung_dap_an");
    if (de.length < 40) c.push("B8_thieu_boi_canh");
  }
  if (q.type === "short_answer") {
    const a = String(q.answer ?? "");
    if (!/^-?[\d,]{1,4}$/.test(a) || a.length > 4) c.push("B10_dap_an_qua_4_ky_tu");
    if (/,/.test(a) && !/(làm tròn|lấy đến|chữ số)/i.test(de)) c.push("B10_thieu_yeu_cau_lam_tron");
    if (!/(đơn vị|bao nhiêu|theo|tính (theo|bằng|ra))/i.test(de)) c.push("B10_thieu_don_vi_ket_qua");
  }
  if (plain(q.explanation).length < 80) c.push("B12_loi_giai_ngan");
  return c;
}

let tq = sb.from("question_topics").select("id, name, chapter_id, lesson_id, sort_order").eq("grade", lop).order("chapter_id").order("sort_order");
if (chuong) tq = tq.eq("chapter_id", +chuong);
const { data: topics, error: te } = await tq;
if (te) { console.error(te.message); process.exit(1); }
const ids = (chuDe ?? topics!.map((t) => t.id));
if (!ids.length) { console.error("Không có chủ đề nào khớp."); process.exit(1); }

const rows: { id: number; topic_id: number; topic_name: string; qtype: string; difficulty: string; form: string; question: Q }[] = [];
for (let from = 0; ; from += 500) {
  let q = sb.from("question_bank").select("id, topic_id, topic_name, qtype, difficulty, form, question").eq("archived", false).eq("grade", lop).in("topic_id", ids).order("id").range(from, from + 499);
  if (loai) q = q.eq("qtype", loai);
  const { data, error } = await q;
  if (error) { console.error(error.message); process.exit(1); }
  rows.push(...(data as typeof rows));
  if (data!.length < 500) break;
}

if (process.argv.includes("--liet-ke") || !dot) {
  const { data: ch } = await sb.from("chapters").select("id, title").in("id", [...new Set(topics!.map((t) => t.chapter_id).filter(Boolean))]);
  for (const t of topics!) {
    const r = rows.filter((x) => x.topic_id === t.id);
    const n = (k: string) => r.filter((x) => x.qtype === k).length;
    console.log(`chương ${t.chapter_id} (${ch?.find((c) => c.id === t.chapter_id)?.title ?? "?"}) · chủ đề ${t.id} ${t.name}: ${r.length} câu (TN ${n("multiple_choice")}, Đ–S ${n("true_false")}, TLN ${n("short_answer")})`);
  }
  console.log(`Tổng ${rows.length} câu chưa lưu trữ. Thêm <đợt> để xuất lô.`);
  process.exit(0);
}

const goc = path.join(d, "data", "phong-cach-bo");
const daXong = new Set<number>();
if (fs.existsSync(goc))
  for (const dd of fs.readdirSync(goc)) {
    if (dd === dot || !fs.statSync(path.join(goc, dd)).isDirectory()) continue;
    for (const f of fs.readdirSync(path.join(goc, dd)).filter((f) => /^lo-\d+\.json$/.test(f)))
      for (const x of JSON.parse(fs.readFileSync(path.join(goc, dd, f), "utf8"))) daXong.add(x.id);
  }
const chon = rows.filter((r) => !daXong.has(r.id) && ["multiple_choice", "true_false", "short_answer"].includes(r.question?.type)).slice(0, toiDa)
  .map((r) => ({ id: r.id, chu_de: r.topic_name, dang: r.form, muc_do: r.difficulty, co_may: coMay(r.question), cau: r.question }));
const out = path.join(goc, dot);
fs.mkdirSync(out, { recursive: true });
let n = 0;
for (let i = 0; i < chon.length; i += coLo) fs.writeFileSync(path.join(out, `lo-${String(++n).padStart(2, "0")}.json`), JSON.stringify(chon.slice(i, i + coLo), null, 1));
const dem: Record<string, number> = {};
for (const c of chon) for (const k of c.co_may) dem[k] = (dem[k] ?? 0) + 1;
const tt = [`Đợt ${dot} · lớp ${lop}${chuong ? ` · chương ${chuong}` : ""} · chủ đề ${ids.join(",")}`,
  `${rows.length} câu khớp, ${rows.length - chon.length} bỏ (đã rà ở đợt khác / loại câu khác / vượt --toi-da=${toiDa}), xuất ${chon.length} câu thành ${n} lô × ${coLo}`,
  `Câu không cờ máy nào: ${chon.filter((c) => !c.co_may.length).length}`, ...Object.entries(dem).sort((a, b) => b[1] - a[1]).map(([k, v]) => `  ${k}: ${v}`)].join("\n");
fs.writeFileSync(path.join(out, "tom-tat.txt"), tt + "\n");
console.log(tt);
