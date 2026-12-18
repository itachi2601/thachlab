// Gán CHỈ `trinh_chieu` (tóm đề kí hiệu cho bản chiếu, features/lessons/btm-trinh-chieu) từ scripts/data/bai-tap-mau/<id>.json
// vào lesson_items.questions (kind=bai_tap_mau) của bài đã đăng — không đè phần khác của dạng (khác publish-bai-tap-mau.mts
// ghi lại toàn bộ). Khớp dạng theo `label`. Sao lưu bản cũ vào scripts/logs/ trước khi ghi.
//   npx tsx scripts/gan-tom-de-trinh-chieu.mts <lesson_id>          # xem thử: dạng nào khớp, khác gì
//   npx tsx scripts/gan-tom-de-trinh-chieu.mts <lesson_id> --apply  # ghi
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const root = path.resolve(import.meta.dirname, "..");
const envTxt = fs.readFileSync(path.join(root, ".env.local"), "utf8");
const env = (k: string) => envTxt.match(new RegExp(`^${k}=(.*)$`, "m"))?.[1]?.trim().replace(/^["']|["']$/g, "");
const id = Number(process.argv[2]);
const apply = process.argv.includes("--apply");
if (!id) throw new Error("thiếu lesson_id");

type Dang = { label?: string; trinh_chieu?: Record<string, unknown> };
const src = JSON.parse(fs.readFileSync(path.join(root, `scripts/data/bai-tap-mau/${id}.json`), "utf8")) as { dang_bai: Dang[] };
const moi = new Map(src.dang_bai.filter((d) => d.trinh_chieu && d.label).map((d) => [d.label!, d.trinh_chieu!]));

const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL")!, env("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const { data: rows, error } = await sb.from("lesson_items").select("id, questions").eq("lesson_id", id).eq("kind", "bai_tap_mau");
if (error) throw error;
if (rows?.length !== 1) throw new Error(`cần đúng 1 mục bai_tap_mau, có ${rows?.length}`);
const item = rows[0] as { id: number; questions: Dang[] };

let doi = 0;
const ra = item.questions.map((q) => {
  const tc = q.label ? moi.get(q.label) : undefined;
  if (!tc) return q;
  const cu = JSON.stringify(q.trinh_chieu ?? null);
  const gop = { ...(q.trinh_chieu ?? {}), ...tc };
  if (JSON.stringify(gop) === cu) return q;
  doi++;
  console.log(`  ~ ${q.label}\n    cũ: ${cu}\n    mới: ${JSON.stringify(gop)}`);
  return { ...q, trinh_chieu: gop };
});
const thieu = [...moi.keys()].filter((l) => !item.questions.some((q) => q.label === l));
if (thieu.length) console.log(`  ! không khớp label trên DB: ${thieu.join(" | ")}`);
console.log(`Bài ${id}: ${doi} dạng đổi trinh_chieu.`);
if (!apply || !doi) {
  console.log(apply ? "Không có gì để ghi." : "[XEM-THU] chưa ghi — thêm --apply.");
  process.exit(0);
}
const log = path.join(root, `scripts/logs/trinh-chieu-${id}-${Date.now()}.json`);
fs.mkdirSync(path.dirname(log), { recursive: true });
fs.writeFileSync(log, JSON.stringify(item.questions));
const upd = await sb.from("lesson_items").update({ questions: ra }).eq("id", item.id).eq("kind", "bai_tap_mau").select("id, questions");
if (upd.error) throw upd.error;
const kiem = (upd.data?.[0]?.questions as Dang[]).filter((q) => q.label && moi.has(q.label) && q.trinh_chieu).length;
console.log(`Đã ghi (sao lưu: ${path.relative(root, log)}). Kiểm lại: ${kiem}/${moi.size} dạng có trinh_chieu.`);
