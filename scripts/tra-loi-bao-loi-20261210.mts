// 10/12/2026: đóng #215 sau khi deploy "Xem lời giải" ở Câu sai nhiều nhất.
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
const env = (k: string) => fs.readFileSync(".env.local", "utf8").split("\n").find((l) => l.startsWith(k + "="))!.slice(k.length + 1).trim().replace(/^"|"$/g, "");
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"));
const { error } = await sb.from("bug_reports").update({ status: "da_xu_ly", admin_note: "Đã thêm mục \"Xem lời giải\" cho từng câu ở khối Câu sai nhiều nhất (tab Phân tích), cập nhật lên web ngày 10/12/2026. Vui lòng tải lại trang.", updated_at: new Date().toISOString() }).eq("id", 215);
console.log(error ? "LỖI " + error.message : "ok 215");
