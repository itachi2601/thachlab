// Chỉ đọc: tải câu ngân hàng + đề dùng câu đó ra JSON để rà. npx tsx scripts/data/ve-lai-anh-xau/lay-cau.mts <ra.json> <bankId,...> <examId,...>
import { createClient } from "@supabase/supabase-js"; import fs from "node:fs";
const env = (k: string) => fs.readFileSync(".env.local", "utf8").split("\n").find((l) => l.startsWith(k + "="))?.slice(k.length + 1).trim();
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL")!, env("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const [out, b, e] = process.argv.slice(2);
const bank = (await sb.from("question_bank").select("*").in("id", b.split(",").map(Number))).data;
const exams = (await sb.from("exams").select("id, title, questions").in("id", e.split(",").map(Number))).data;
fs.writeFileSync(out, JSON.stringify({ bank, exams }, null, 1)); console.log("ok", bank?.length, exams?.length);
