// Đếm câu ngân hàng lớp 12 (không lưu trữ) theo chủ đề + loại câu, chỉ đọc.
//   npx tsx scripts/data/nap-ngan-hang-vl12/dem-theo-chu-de.mts [> out.json]
import fs from "node:fs";
const L = fs.readFileSync(".env.local", "utf8").split("\n");
const env = (k: string) => L.find((l) => l.startsWith(k + "="))!.slice(k.length + 1).trim();
const U = env("NEXT_PUBLIC_SUPABASE_URL"), K = env("SUPABASE_SERVICE_ROLE_KEY");
const rows: any[] = [];
for (let o = 0; ; o += 1000) {
  const r = await (await fetch(`${U}/rest/v1/question_bank?grade=eq.12&archived=eq.false&select=id,topic_id,topic_name,qtype&order=id`, { headers: { apikey: K, Authorization: `Bearer ${K}`, Range: `${o}-${o + 999}` } })).json();
  if (!Array.isArray(r)) throw new Error(JSON.stringify(r));
  rows.push(...r); if (r.length < 1000) break;
}
const m = new Map<string, Record<string, number>>();
for (const r of rows) { const k = `${r.topic_id ?? "-"}\t${r.topic_name ?? "(trống)"}`; const c = m.get(k) ?? {}; c[r.qtype] = (c[r.qtype] ?? 0) + 1; c.tong = (c.tong ?? 0) + 1; m.set(k, c); }
const out = [...m].map(([k, c]) => ({ k, ...c })).sort((a: any, b: any) => a.tong - b.tong);
fs.writeFileSync(process.argv[2] ?? "/dev/stdout", JSON.stringify({ tong: rows.length, theo_chu_de: out }, null, 1));
