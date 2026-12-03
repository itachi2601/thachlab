// Bật Hiện (exams.published = true) cho danh sách đề nháp sau khi thầy duyệt.
//   npx tsx scripts/bat-hien-de.mts 1431-1441 1489-1504          # xem trước
//   npx tsx scripts/bat-hien-de.mts 1431-1441 1489-1504 --apply  # ghi
// In mỗi đề: id · tiêu đề · số câu · trạng thái · có nằm trong lesson_items.exam_ids nào (mục + đã mở chưa).
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const apply = process.argv.includes("--apply");
const ids: number[] = [];
for (const a of process.argv.slice(2).filter((x) => !x.startsWith("--"))) {
  const m = a.match(/^(\d+)(?:-(\d+))?$/);
  if (!m) throw new Error("tham số lạ: " + a);
  for (let i = +m[1]; i <= +(m[2] ?? m[1]); i++) ids.push(i);
}
if (!ids.length) throw new Error("cần danh sách id");

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const env = Object.fromEntries(
  fs.readFileSync(path.join(root, ".env.local"), "utf8").split("\n").filter((l) => l.includes("=") && !l.startsWith("#"))
    .map((l) => { const i = l.indexOf("="); return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^"|"$/g, "")]; }),
);
const supabase = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const show = async () => {
  const { data: ex, error } = await supabase.from("exams").select("id,title,published,question_count").in("id", ids).order("id");
  if (error) throw error;
  const { data: items, error: e2 } = await supabase.from("lesson_items").select("id,lesson_id,title,published_at,exam_ids").overlaps("exam_ids", ids);
  if (e2) throw e2;
  for (const e of ex ?? []) {
    const it = (items ?? []).filter((i) => (i.exam_ids ?? []).map(Number).includes(e.id));
    const where = it.map((i) => `mục ${i.id}${i.published_at ? "" : " (MỤC CHƯA MỞ)"}`).join(", ") || "KHÔNG GẮN MỤC";
    console.log(`${e.id} · ${e.published ? "HIỆN" : "nháp"} · ${e.question_count} câu · ${where} · ${e.title}`);
  }
  const missing = ids.filter((i) => !(ex ?? []).some((e) => e.id === i));
  if (missing.length) console.log("KHÔNG TÌM THẤY: " + missing.join(", "));
  return ex ?? [];
};

const ex = await show();
if (!apply) { console.log(`\n(xem trước) ${ex.filter((e) => !e.published).length} đề sẽ bật Hiện — thêm --apply để ghi`); process.exit(0); }
const todo = ex.filter((e) => !e.published).map((e) => e.id);
if (todo.length) {
  const { error } = await supabase.from("exams").update({ published: true }).in("id", todo);
  if (error) throw error;
}
console.log(`\nĐã bật Hiện ${todo.length} đề. Kiểm lại:`);
await show();
