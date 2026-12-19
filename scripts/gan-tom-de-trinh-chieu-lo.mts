// Bản chạy lô của gan-tom-de-trinh-chieu.mts: một tiến trình cho nhiều bài (mỗi lần npx tsx + kết nối mất ~1–2 phút).
// Gán CHỈ `trinh_chieu` từ scripts/data/bai-tap-mau/<id>.json vào lesson_items (kind=bai_tap_mau), khớp theo label,
// sao lưu từng bài vào scripts/logs/ trước khi ghi.
//   npx tsx scripts/gan-tom-de-trinh-chieu-lo.mts <id> <id> ...          # xem thử
//   npx tsx scripts/gan-tom-de-trinh-chieu-lo.mts <id> ... --apply      # ghi (nghỉ 1 s giữa các bài)
//   --nguon <thư mục con>: đọc scripts/data/bai-tap-mau/<thư mục con>/<id>.json (bài không có file nguồn đầy đủ,
//   vd. trinh-chieu-bo-sung/ chỉ chứa label + trinh_chieu)
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

const root = path.resolve(import.meta.dirname, "..");
const envTxt = fs.readFileSync(path.join(root, ".env.local"), "utf8");
const env = (k: string) => envTxt.match(new RegExp(`^${k}=(.*)$`, "m"))?.[1]?.trim().replace(/^["']|["']$/g, "");
const apply = process.argv.includes("--apply");
const iNguon = process.argv.indexOf("--nguon");
const nguon = iNguon > 0 ? process.argv[iNguon + 1] : "";
const ids = process.argv.slice(2).filter((a) => /^\d+$/.test(a)).map(Number);
if (!ids.length) throw new Error("thiếu lesson_id");

type Dang = { label?: string; trinh_chieu?: Record<string, unknown> };
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL")!, env("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
const tong = { bai: 0, dang: 0, loi: [] as string[] };

for (const id of ids) {
  const t0 = Date.now();
  try {
    const src = JSON.parse(fs.readFileSync(path.join(root, "scripts/data/bai-tap-mau", nguon, `${id}.json`), "utf8")) as { dang_bai: Dang[] };
    const moi = new Map(src.dang_bai.filter((d) => d.trinh_chieu && d.label).map((d) => [d.label!, d.trinh_chieu!]));
    const { data: rows, error } = await sb.from("lesson_items").select("id, questions").eq("lesson_id", id).eq("kind", "bai_tap_mau");
    if (error) throw error;
    if (rows?.length !== 1) throw new Error(`cần đúng 1 mục bai_tap_mau, có ${rows?.length}`);
    const item = rows[0] as { id: number; questions: Dang[] };
    let doi = 0;
    const ra = item.questions.map((q) => {
      const tc = q.label ? moi.get(q.label) : undefined;
      if (!tc) return q;
      const gop = { ...(q.trinh_chieu ?? {}), ...tc };
      if (JSON.stringify(gop) === JSON.stringify(q.trinh_chieu ?? null)) return q;
      doi++;
      return { ...q, trinh_chieu: gop };
    });
    const thieu = [...moi.keys()].filter((l) => !item.questions.some((q) => q.label === l));
    if (thieu.length) tong.loi.push(`${id}: không khớp label trên DB: ${thieu.join(" | ")}`);
    let ghi = "";
    if (apply && doi) {
      const log = path.join(root, `scripts/logs/trinh-chieu-${id}-${Date.now()}.json`);
      fs.mkdirSync(path.dirname(log), { recursive: true });
      fs.writeFileSync(log, JSON.stringify(item.questions));
      const upd = await sb.from("lesson_items").update({ questions: ra }).eq("id", item.id).eq("kind", "bai_tap_mau").select("id, questions");
      if (upd.error) throw upd.error;
      const kiem = (upd.data?.[0]?.questions as Dang[]).filter((q) => q.label && moi.has(q.label) && q.trinh_chieu).length;
      ghi = ` · đã ghi, kiểm lại ${kiem}/${moi.size}`;
      await new Promise((r) => setTimeout(r, 1000));
    }
    tong.bai++; tong.dang += doi;
    console.log(`Bài ${id}: ${doi} dạng đổi${ghi} (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
  } catch (e) {
    tong.loi.push(`${id}: ${(e as Error).message}`);
    console.log(`Bài ${id}: LỖI ${(e as Error).message}`);
  }
}
console.log(`\n${apply ? "ĐÃ GHI" : "[XEM-THU]"} ${tong.bai}/${ids.length} bài, ${tong.dang} dạng đổi.`);
if (tong.loi.length) console.log("Lỗi/cảnh báo:\n  " + tong.loi.join("\n  "));
