// Tra lesson_id theo target.lesson_title trong bundle.json (CHỈ ĐỌC DB).
//   npx tsx scripts/tra-id-bai-theo-bundle.mts content/lesson-samples/<slug> [...]
// In: slug | id | tiêu đề DB | published. Khớp 0 hoặc >1 dòng → in "??" để người chạy tự chọn, không đoán.
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";
import { basename } from "node:path";
for (const l of readFileSync(".env.local", "utf8").split("\n")) {
  const m = l.match(/^([A-Z_]+)=(.*)$/);
  if (m) process.env[m[1]] ??= m[2].trim().replace(/^"|"$/g, "");
}
const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
for (const dir of process.argv.slice(2)) {
  const slug = basename(dir.replace(/\/$/, ""));
  let title = "";
  try {
    title = JSON.parse(readFileSync(`${dir}/bundle.json`, "utf8")).target?.lesson_title ?? "";
  } catch {
    console.log(`${slug} | ?? | (không có bundle.json)`);
    continue;
  }
  const { data, error } = await sb.from("lessons").select("id,title,published").eq("title", title);
  if (error) { console.log(`${slug} | ?? | lỗi: ${error.message}`); continue; }
  if (!data || data.length !== 1) {
    console.log(`${slug} | ?? | "${title}" khớp ${data?.length ?? 0}: ${(data ?? []).map((r) => r.id).join(",")}`);
    continue;
  }
  console.log(`${slug} | ${data[0].id} | ${data[0].title} | ${data[0].published}`);
}
