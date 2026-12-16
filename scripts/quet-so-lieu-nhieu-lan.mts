// Quét question_bank (đang Hiện): câu có SỐ LIỆU ĐO NHIỀU LẦN viết dồn trong dòng chữ thay vì bảng (CHỈ ĐỌC, không ghi DB).
// Chạy SAU 22h (quét cả ngân hàng — AGENTS.md "Script ghi hàng loạt…"): đọc từng mẻ 1000 dòng, nghỉ 1,5 s giữa mẻ.
//   npx tsx scripts/quet-so-lieu-nhieu-lan.mts
// Ra: scripts/data/so-lieu-nhieu-lan/ung-vien.json + duyet.html (đề xuất bảng cho ca "chac", ca "nghi" để thầy xem).
// Kiểu bắt được:
//   chac — ≥2 dòng liền nhau dạng "Nhãn: a; b; c; d" (≥3 giá trị, cùng số giá trị)  →  dựng bảng dọc (mỗi lần đo một hàng)
//   nghi — 1 dòng "Nhãn: a; b; c; d" (≥4 giá trị) | "lần 1 … lần 2 … lần 3 …" có số | "lần lượt là/được a; b; c; d" (≥4 số)
// Bỏ qua câu đã có <table>, dòng có TAB (lib/question-table.ts tự dựng bảng) và \begin{tabular}.
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.dirname(fileURLToPath(import.meta.url));
const env = (k: string) => process.env[k] ?? fs.readFileSync(path.resolve(dir, "..", ".env.local"), "utf8").split("\n").find((l) => l.startsWith(`${k}=`))?.slice(k.length + 1).trim();
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL")!, env("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const out = path.join(dir, "data", "so-lieu-nhieu-lan");
fs.mkdirSync(out, { recursive: true });

const gio = new Date().getHours();
if (gio >= 6 && gio < 22 && !process.argv.includes("--ngay")) {
  console.error(`Đang ${gio}h — chỉ quét sau 22h hoặc trước 6h (thêm --ngay nếu thầy cho phép).`);
  process.exit(1);
}

const plain = (s: string) => s.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
// một "giá trị": số (có thể trong $…$, có dấu, phẩy thập phân, lũy thừa, ±) hoặc dấu "?"/"–" chỗ trống
const VAL = String.raw`\$?\s*[-−–+]?\s*(?:\d[\d.,{}\s]*(?:\\cdot\s*10\^\{?-?\d+\}?)?(?:\s*\\pm\s*[\d.,{}]+)?|\?)\s*\$?(?:\s*(?:[a-zA-Zµμ°Ω%]{1,4}(?:\/[a-zA-Z]{1,3})?|\$\^\\circ\$?\s*C))?`;
const SERIES = new RegExp(String.raw`^(.{1,80}?):\s*((?:${VAL}\s*[;；]\s*){2,}${VAL})\s*\.?\s*$`);
const LAN = /lần\s*(?:đo\s*)?(?:thứ\s*)?(?:1|một|I)\b[^]*?lần\s*(?:đo\s*)?(?:thứ\s*)?(?:2|hai|II)\b[^]*?lần\s*(?:đo\s*)?(?:thứ\s*)?(?:3|ba|III)\b/i;
const LUOT = new RegExp(String.raw`lần lượt (?:là|được|bằng|đo được)\s*:?\s*((?:${VAL}\s*[;,]\s*){3,}${VAL})`, "i");

type Hit = { id: number; grade: string | null; chude: string | null; truong: string; kieu: "chac" | "nghi"; ly_do: string; trich: string; bang?: { nhan: string[]; hang: string[][] } };
const hits: Hit[] = [];

function xet(id: number, grade: string | null, chude: string | null, truong: string, html: string) {
  if (!html || /<table|\t|\\begin\{tabular\}/.test(html)) return;
  // tách thành dòng theo <p>/<br>
  const lines = html.split(/<\/p>|<br\s*\/?>/i).map(plain).filter(Boolean);
  const ser = lines.map((l) => {
    const m = l.match(SERIES);
    if (!m) return null;
    return { nhan: m[1].trim(), gt: m[2].split(/[;；]/).map((x) => x.trim().replace(/\.$/, "")) };
  });
  let co = false;
  for (let i = 0; i < ser.length; i++) {
    if (!ser[i]) continue;
    let j = i;
    while (j + 1 < ser.length && ser[j + 1] && ser[j + 1]!.gt.length === ser[i]!.gt.length) j++;
    const grp = ser.slice(i, j + 1) as { nhan: string; gt: string[] }[];
    if (grp.length >= 2) {
      const n = grp[0].gt.length;
      hits.push({ id, grade, chude, truong, kieu: "chac", ly_do: `${grp.length} dãy × ${n} giá trị`, trich: lines.slice(i, j + 1).join(" | ").slice(0, 400), bang: { nhan: grp.map((g) => g.nhan), hang: Array.from({ length: n }, (_, k) => grp.map((g) => g.gt[k])) } });
      co = true;
    } else if (grp[0].gt.length >= 4) {
      hits.push({ id, grade, chude, truong, kieu: "nghi", ly_do: `1 dãy ${grp[0].gt.length} giá trị`, trich: lines[i].slice(0, 400) });
      co = true;
    }
    i = j;
  }
  if (co) return;
  const t = plain(html);
  if (LAN.test(t) && /\d/.test(t)) hits.push({ id, grade, chude, truong, kieu: "nghi", ly_do: "lần 1/2/3 viết liền", trich: t.slice(0, 400) });
  else if (LUOT.test(t)) hits.push({ id, grade, chude, truong, kieu: "nghi", ly_do: "“lần lượt là” ≥4 số", trich: t.slice(0, 400) });
}

let tong = 0;
for (let from = 0; ; from += 1000) {
  const { data, error } = await sb.from("question_bank").select("id, grade, topic_name, question").eq("archived", false).order("id").range(from, from + 999);
  if (error) { console.error(error.message); process.exit(1); }
  if (!data?.length) break;
  tong += data.length;
  for (const r of data) {
    const q = r.question ?? {};
    xet(r.id, r.grade, r.topic_name, "question", String(q.question ?? ""));
    if (q.dan) xet(r.id, r.grade, r.topic_name, "dan", String(q.dan));
  }
  process.stdout.write(`\r${tong} câu · ${hits.length} ứng viên`);
  await new Promise((s) => setTimeout(s, 1500));
}
console.log();
fs.writeFileSync(path.join(out, "ung-vien.json"), JSON.stringify(hits, null, 1));

const e = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const bangHtml = (b: NonNullable<Hit["bang"]>) => `<table><tr>${b.nhan.map((x) => `<th>${e(x)}</th>`).join("")}</tr>${b.hang.map((h) => `<tr>${h.map((c) => `<td>${e(c ?? "")}</td>`).join("")}</tr>`).join("")}</table>`;
const dem = (k: string) => hits.filter((h) => h.kieu === k).length;
const page = `<!doctype html><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Số liệu đo nhiều lần → bảng</title>
<link rel=stylesheet href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js" onload="renderMathInElement(document.body,{delimiters:[{left:'$',right:'$',display:false}]})"></script>
<style>body{font:16px/1.55 system-ui;max-width:860px;margin:auto;padding:16px}.c{border:1px solid #ccc;border-radius:8px;padding:10px 14px;margin:12px 0}.chac{border-left:5px solid #16a34a}.nghi{border-left:5px solid #d97706}table{border-collapse:collapse;margin:8px 0}th,td{border:1px solid #888;padding:4px 12px;text-align:center}small{color:#666}</style>
<h1>Số liệu đo nhiều lần viết dồn dòng — ${hits.length} ứng viên / ${tong} câu đang Hiện</h1>
<p>Xanh = chắc (≥2 dãy cùng số giá trị, có bảng đề xuất): ${dem("chac")} · Cam = nghi, cần thầy xem: ${dem("nghi")}</p>
${hits.map((h) => `<div class="c ${h.kieu}"><small>#${h.id} · lớp ${h.grade ?? "?"} · ${e(h.chude ?? "")} · ${h.truong} · ${h.ly_do}</small><p>${e(h.trich)}</p>${h.bang ? bangHtml(h.bang) : ""}</div>`).join("")}`;
fs.writeFileSync(path.join(out, "duyet.html"), page);
console.log(JSON.stringify({ tong, ung_vien: hits.length, chac: dem("chac"), nghi: dem("nghi"), theo_lop: hits.reduce((a: Record<string, number>, h) => ((a[h.grade ?? "?"] = (a[h.grade ?? "?"] ?? 0) + 1), a), {}) }));
