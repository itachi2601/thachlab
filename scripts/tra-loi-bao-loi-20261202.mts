// 02/12/2026: đóng 7 góp ý Sách tập 3 lớp 11 (#183–189) sau khi sửa ruột tập VL11 Ch.3 (commit 9c944dc92a). Chỉ UPDATE bug_reports theo id.
// Chạy từ checkout chính (cần .env.local): cd /Users/MAC/Projects/thachlab && npx tsx <đường dẫn file này>
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
const env = (k: string) => fs.readFileSync(".env.local", "utf8").split("\n").find((l) => l.startsWith(k + "="))!.slice(k.length + 1).trim();
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"));
const note =
  "Cảm ơn góp ý của các em. Thầy đã sửa Sách tập 3 lớp 11 cho lần in sau: chữ to hơn (10,5 pt), thêm chỗ Ghi chép trên nền ô ly (có trang Ghi chép riêng trong bài), bớt khung và chữ in đậm cho đỡ rối, mục lục ở đầu quyển ghi rõ trang từng phần của mỗi bài, và cuối quyển có 2 trang Tổng hợp kiến thức trọng tâm. Sách vẫn in đen trắng để giữ giá in thấp.";
for (const id of [183, 184, 185, 186, 187, 188, 189]) {
  const { error } = await sb.from("bug_reports").update({ status: "da_xu_ly", admin_note: note, updated_at: new Date().toISOString() }).eq("id", id);
  console.log(id, error ? "LỖI " + error.message : "ok");
}
const { data } = await sb.from("bug_reports").select("id,status").in("id", [183, 184, 185, 186, 187, 188, 189]);
console.log("kiểm lại:", JSON.stringify(data));
