// Quét ngân hàng câu hỏi: phương án còn nhãn A. B. C. D. (hoặc a) b) c) d) ở Phần II) lặp trong chính nội dung đáp án.
// CHỈ ĐỌC. Luật dùng chung lib/question-lint.ts (phuongAnConNhan, phuongAnNhanNhung, phuongAnLanDe) + thêm Phần II còn nhãn a)/b).
//   npx tsx scripts/quet-nhan-abcd-dap-an.mts 3000   # thử mẫu 3000 câu đầu (nhẹ, ban ngày được)
//   npx tsx scripts/quet-nhan-abcd-dap-an.mts        # toàn bộ ~33k câu — chạy sau 22h
// Ghi scripts/data/quet-nhan-abcd/<ts>/ket-qua.json + tom-tat.txt.
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { lintQuestion } from "../lib/question-lint";

const d = path.dirname(fileURLToPath(import.meta.url));
const env = (k: string) =>
  fs.readFileSync(path.resolve(d, "..", ".env.local"), "utf8").split("\n").find((l) => l.startsWith(`${k}=`))?.slice(k.length + 1).trim();
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL")!, env("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const gioiHan = Number(process.argv[2]) || Infinity;
const CODES = new Set(["phuongAnConNhan", "phuongAnNhanNhung", "phuongAnLanDe"]);
const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));
const strip = (s: unknown) => String(s ?? "").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();

type Hit = { id: number; qtype: string; code: string; ctx: string };
const hits: Hit[] = [];
let n = 0;
for (let from = 0; n < gioiHan; from += 500) {
  const { data, error } = await sb.from("question_bank").select("id, qtype, question").eq("archived", false).order("id").range(from, from + 499);
  if (error) throw error;
  if (!data?.length) break;
  for (const r of data) {
    n++;
    for (const f of lintQuestion(r.question, r.qtype)) if (CODES.has(f.code)) hits.push({ id: r.id, qtype: r.qtype, code: f.code, ctx: f.ctx });
    const q: any = r.question ?? {};
    if (r.qtype === "true_false") {
      const st = q.statements ?? q.items ?? q.options;
      if (Array.isArray(st))
        st.forEach((z: any) => {
          const t = strip(typeof z === "string" ? z : z?.text ?? z?.statement ?? "");
          if (/^[a-d]\s*[.)]\s/i.test(t)) hits.push({ id: r.id, qtype: r.qtype, code: "phanIINhan", ctx: t.slice(0, 80) });
        });
    }
  }
  process.stdout.write(`\rđã quét ${n}`);
  await pause(400);
}
console.log();
const out = path.join(d, "data", "quet-nhan-abcd", new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-"));
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "ket-qua.json"), JSON.stringify(hits, null, 1));
const m: Record<string, Set<number>> = {};
for (const h of hits) (m[h.code] ??= new Set()).add(h.id);
const tt = `Quét ${n} câu (không lưu trữ)\n` + Object.entries(m).map(([k, s]) => `  ${k.padEnd(18)} ${s.size} câu`).join("\n") +
  `\n\nVí dụ:\n` + hits.slice(0, 15).map((h) => `  #${h.id} [${h.code}] ${h.ctx}`).join("\n");
fs.writeFileSync(path.join(out, "tom-tat.txt"), tt);
console.log(tt, "\n→", out);
