// Tạo chương "Luyện đề HSG & chuyên" (môn hsg-vat-ly, cuối khoá) + bài "Đề luyện số 1 — phong cách đề TP.HCM" (ẩn).
// Chương mới chép đúng các dòng chapter_classes của chương HSG đã có (để hiện cùng tab "Vật lí HSG & chuyên").
// Idempotent theo tiêu đề. Chạy trên Mac (service role): npx tsx scripts/tao-bai-luyen-de-hsg9.mts [--yes]
// Không --yes: chỉ in việc sẽ làm. Mục luyen_tap do upload-lesson.mts tạo khi đăng bundle.
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
const env = Object.fromEntries(
  fs.readFileSync(".env.local", "utf8").split("\n").filter((l) => l.includes("=")).map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).trim()]),
);
const sb = createClient(env.NEXT_PUBLIC_SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);
const YES = process.argv.includes("--yes");
const CH_TITLE = "Luyện đề HSG & chuyên";
const LESSONS = [
  {
    title: "Đề luyện số 1 — phong cách đề HSG KHTN 9 TP.HCM",
    description: "Bối cảnh thực tế, đọc hình – đồ thị – bảng số liệu, thí nghiệm theo mạch như đề thành phố 2024–2026.",
  },
];

const { data: hsgCh, error: e0 } = await sb.from("chapters").select("id, title, sort_order").eq("subject_code", "hsg-vat-ly").order("sort_order");
if (e0) throw e0;
let ch = hsgCh!.find((c) => c.title === CH_TITLE);
const ref = hsgCh!.find((c) => c.title !== CH_TITLE)!;
const { data: refCls } = await sb.from("chapter_classes").select("class_id").eq("chapter_id", ref.id);
const maxSort = Math.max(...hsgCh!.map((c) => c.sort_order ?? 0));
console.log("Chương HSG:", hsgCh!.map((c) => `${c.id}:${c.sort_order}`).join(" "), "· lớp của chương mẫu", ref.id, "=", refCls?.map((r) => r.class_id));
if (!YES) {
  console.log(ch ? `Đã có chương ${ch.id}` : `Sẽ tạo chương "${CH_TITLE}" sort ${maxSort + 1}`);
  console.log("Sẽ tạo (nếu chưa có):", LESSONS.map((l) => l.title));
  process.exit(0);
}
if (!ch) {
  const { data, error } = await sb.from("chapters").insert({ title: CH_TITLE, sort_order: maxSort + 1, subject_code: "hsg-vat-ly" }).select("id, title, sort_order").single();
  if (error) throw error;
  ch = data;
  if (refCls?.length) {
    const { error: e2 } = await sb.from("chapter_classes").insert(refCls.map((r) => ({ chapter_id: ch!.id, class_id: r.class_id })));
    if (e2) throw e2;
  }
  console.log("đã tạo chương", ch!.id);
}
for (const [i, l] of LESSONS.entries()) {
  const { data: ex } = await sb.from("lessons").select("id").eq("chapter_id", ch!.id).eq("title", l.title);
  if (ex?.length) { console.log("đã có bài", ex[0].id, l.title); continue; }
  const { data, error } = await sb.from("lessons").insert({
    chapter_id: ch!.id, title: l.title, description: l.description, sort_order: i + 1, published: false, lesson_kind: "bai_hoc",
  }).select("id").single();
  if (error) throw error;
  console.log("đã tạo bài", data.id, l.title);
}
