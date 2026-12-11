// Sửa đáp án 6 câu đề Cuối HK1 2025–2026 (thầy chốt 11/12/2026) + ghi lời giải cho 7 câu (kể cả 1573617 giữ đáp án gốc).
// Qua RPC bank_apply_question_fix(p_old, p_new): sửa question_bank + mọi exams.questions cùng hash.
//   npx tsx scripts/sua-dap-an-ck1-2526.mts           dry-run (in thay đổi, đề chứa câu)
//   npx tsx scripts/sua-dap-an-ck1-2526.mts --apply   ghi + sao lưu scripts/logs/sua-dap-an-ck1-2526-*.json
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
const env = (k: string) => process.env[k] ?? fs.readFileSync(".env.local", "utf8").split("\n").find((l) => l.startsWith(k + "="))?.slice(k.length + 1).trim();
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL")!, env("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const APPLY = process.argv.includes("--apply");
const DIR = "scripts/data/phong-cach-bo/ck1-2526-lg/";
const P = (s: string) => `<p class="text-base leading-relaxed my-2">${s}</p>`;
// id → hàm đổi đáp án (null = giữ đáp án)
const DOI: Record<number, ((q: any) => void) | null> = {
  1566810: (q) => { q.answer = 3; },
  1573625: (q) => { q.answer = 3; },
  1573733: (q) => { q.answer = "4,5"; },
  1573580: (q) => { q.statements[3].answer = false; },
  1573754: (q) => { q.statements[3].answer = false; },
  1573544: (q) => { q.statements[2].answer = false; },
  1573617: null,
};
const kq = new Map<number, any>();
for (const f of fs.readdirSync(DIR)) if (/^kq-\d+\.json$/.test(f)) JSON.parse(fs.readFileSync(DIR + f, "utf8")).forEach((x: any) => kq.set(x.id, x));
// 1573617 ý b: viết lại theo đáp án gốc (Sai)
const e617 = kq.get(1573617).moi.explanation as string;
const b617 = e617.match(/<p[^>]*>b\) Đúng[\s\S]*?<\/p>/)![0];
kq.get(1573617).moi.explanation = e617.replace(b617, P("b) Sai. Âm to nhất (sóng dừng ổn định, cộng hưởng) chỉ xảy ra khi chiều dài cột khí thoả mãn điều kiện sóng dừng; ở các vị trí khác của nút cao su không hình thành hệ sóng dừng ổn định, nên không phải lúc nào cũng quan sát được hiện tượng giao thoa (âm to nhất)."));

const CHI = process.argv.find((a) => a.startsWith("--chi="))?.slice(6).split(",").map(Number);
const { data: rows, error } = await sb.from("question_bank").select("id,archived,question").in("id", CHI ?? Object.keys(DOI).map(Number));
if (error) throw error;
const exams: any[] = [];
for (let f = 0; ; f += 50) { const { data, error } = await sb.from("exams").select("id,questions").order("id").range(f, f + 49); if (error) throw error; exams.push(...data!); if (data!.length < 50) break; }
const sao: any[] = []; const ketQua: any[] = [];
for (const r of rows!) {
  const old = r.question, nw = structuredClone(old);
  DOI[r.id]?.(nw);
  nw.explanation = kq.get(r.id).moi.explanation;
  const chua = exams.filter((e) => (e.questions ?? []).some((q: any) => q.question === old.question)).map((e) => e.id);
  const ans = (q: any) => JSON.stringify(q.type === "true_false" ? q.statements.map((s: any) => s.answer) : q.answer);
  console.log(r.id, r.archived ? "ARCHIVED" : "", ans(old), "→", ans(nw), "· đề:", chua.join(","));
  sao.push({ id: r.id, truoc: old, sau: nw, de: chua });
  if (APPLY) { const { data, error } = await sb.rpc("bank_apply_question_fix", { p_old: old, p_new: nw }); if (error) throw error; ketQua.push({ id: r.id, kq: data }); console.log("   ", JSON.stringify(data));
    if ((data as any)?.status === "unchanged") { const x = await sb.rpc("bank_apply_explanation_fix", { p_bank_id: r.id, p_new: { explanation: nw.explanation } }); if (x.error) throw x.error; console.log("    lời giải:", JSON.stringify(x.data)); } }
}
const tg = new Date().toISOString().replace(/[:.]/g, "-");
fs.writeFileSync(`scripts/logs/sua-dap-an-ck1-2526-${APPLY ? "apply" : "dry"}-${tg}.json`, JSON.stringify({ sao, ketQua }, null, 1));
console.log(APPLY ? "Đã ghi." : "DRY-RUN.", "Đề bị ảnh hưởng:", [...new Set(sao.flatMap((s) => s.de))].join(","));
