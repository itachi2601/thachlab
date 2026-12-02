// Xuất đề (rút gọn) các câu ngân hàng theo topic_id để xem dạng đã có — CHỈ ĐỌC.
//   npx tsx scripts/data/nap-ngan-hang-vl12/xuat-de-theo-chu-de.mts <out.json> 231 232 222 228
import fs from "node:fs";
const L = fs.readFileSync(".env.local", "utf8").split("\n");
const env = (k: string) => L.find((l) => l.startsWith(k + "="))!.slice(k.length + 1).trim();
const U = env("NEXT_PUBLIC_SUPABASE_URL"), K = env("SUPABASE_SERVICE_ROLE_KEY");
const [out, ...ids] = process.argv.slice(2);
const res: Record<string, any[]> = {};
for (const t of ids) {
  const r = await (await fetch(`${U}/rest/v1/question_bank?topic_id=eq.${t}&archived=eq.false&select=id,qtype,question&order=id&limit=1000`, { headers: { apikey: K, Authorization: `Bearer ${K}` } })).json();
  if (!Array.isArray(r)) throw new Error(JSON.stringify(r));
  res[t] = r.map((x: any) => ({ id: x.id, t: x.qtype, q: String(x.question?.question ?? "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").slice(0, 260), s: (x.question?.statements ?? []).map((s: any) => String(s.text).slice(0, 120)) }));
}
fs.writeFileSync(out, JSON.stringify(res, null, 1));
console.log(Object.entries(res).map(([k, v]) => `${k}:${v.length}`).join(" "));
