// Gửi thông báo (chuông) lịch học Vật lí dự kiến — 02/12/2026.
//   Học sinh khối 10, 11 (profiles.class_name): lịch của khối + giờ năm học sau, xin góp ý.
//   Trợ giảng đang hoạt động: lịch cả tuần, nhờ nhận buổi + hỏi ý kiến học sinh.
// Mặc định chỉ in bản nháp + danh sách người nhận (không ghi gì). Thêm --yes để gửi thật.
// Chạy lại sau khi đã gửi: bỏ qua người đã có thông báo cùng kind.
import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "node:fs";

const env = (k: string) => readFileSync(".env.local", "utf8").match(new RegExp(`^${k}=(.*)$`, "m"))?.[1]?.trim().replace(/^"|"$/g, "");
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL")!, env("SUPABASE_SERVICE_ROLE_KEY")!);
const YES = process.argv.includes("--yes");
const LINK = "https://claude.ai/artifact/SKsVBWVYScpeQDZBwBffzm";
const HAN = "09/12/2026";
const KIND_HS = "lich_hoc_du_kien";
const KIND_TG = "lich_tro_giang_du_kien";

// profiles.class_name chỉ ghi khối ("10", "11"), không ghi lớp nhỏ → mỗi khối một tin, nêu cả hai lớp.
const KHOI: Record<string, { lop: [string, string, string][]; namSau: string }> = {
  "10": { lop: [["10L3", "thứ 3", "thứ 7"], ["10L4", "thứ 4", "chủ nhật"]], namSau: "lên lớp 11: giữa tuần 17:30 – 19:30, cuối tuần 10:00 – 12:00" },
  "11": { lop: [["11L4", "thứ 2", "thứ 7"], ["11L5", "thứ 6", "chủ nhật"]], namSau: "lên lớp 12: giữa tuần 19:30 – 21:30, cuối tuần 14:00 – 16:00" },
};
const GIO_TG: Record<string, string> = { "10": "08:00 – 10:00", "11": "10:00 – 12:00" };

const bodyHS = (khoi: string) => {
  const k = KHOI[khoi];
  return [
    `Lịch học Vật lí dự kiến của lớp ${khoi}: mỗi tuần 2 buổi, mỗi buổi 2 giờ. Buổi giữa tuần học bài mới với giáo viên; buổi cuối tuần trả bài, sửa bài tập về nhà với trợ giảng.`,
    ...k.lop.map(([l, gv, tg]) => `• ${l}: ${gv} 17:30 – 19:30 · ${tg} ${GIO_TG[khoi]}.`),
    `• Phụ đạo: thứ 7, chủ nhật 16:00 – 18:00, dành cho học sinh được trợ giảng mời.`,
    `Năm học sau (${k.namSau}).`,
    `Thời gian áp dụng sẽ được thông báo. Học sinh có góp ý (trùng lịch học khác, không đi được cuối tuần, không kịp giờ) vui lòng báo trợ giảng của lớp trước ngày ${HAN}.`,
  ].join("\n");
};

const bodyTG = (ten: string) => [
  `${ten} ơi, thầy gửi con lịch dạy dự kiến để con góp ý. Thầy dạy bài mới thứ 2 – thứ 6; trợ giảng dạy thứ 7 – chủ nhật (trả bài, sửa bài tập về nhà); phụ đạo tách ca riêng.`,
  `Giữa tuần (thầy): T2 17:30 11L4 · T3 17:30 10L3 · T4 17:30 10L4, 19:30 12L1 · T5 19:30 12L1 · T6 17:30 11L5.`,
  `Thứ 7: 08:00 10L3 · 10:00 11L4 · 14:00 12L1 (nhóm thứ 4) · 16:00 – 18:00 phụ đạo.`,
  `Chủ nhật: 08:00 10L4 · 10:00 11L5 · 14:00 12L1 (nhóm thứ 5) · 16:00 – 18:00 phụ đạo.`,
  `Buổi trợ giảng 120′: trả bài 30′ → sửa bài tập về nhà 60′ → luyện lại dạng còn sai 30′. Phụ đạo: nhóm tối đa 4 em con mời, cuối ca bài 10 câu.`,
  `Thầy nhờ con: (1) cho thầy biết con nhận được những buổi nào; (2) hỏi các em lớp con phụ trách có vướng giờ không, nhất là đi học cuối tuần và tới kịp 17:30. Học sinh lớp 10, 11 đã nhận thông báo lịch (kèm giờ năm học sau) trong chuông — con nhắc các em góp ý. Con nhắn thầy trước ${HAN} nhé.`,
  `Trang lịch đầy đủ: ${LINK}`,
].join("\n");

// Người nhận
const { data: hs, error: e1 } = await sb.from("profiles").select("id,full_name,class_name,role,is_test")
  .in("class_name", Object.keys(KHOI)).eq("role", "student");
if (e1) throw e1;
const hocSinh = (hs ?? []).filter((p) => !p.is_test);
const { data: tg, error: e2 } = await sb.from("ta_assistants").select("id,user_id,full_name,short_name").eq("active", true);
if (e2) throw e2;
const troGiang = (tg ?? []).filter((t) => t.user_id && !/test/i.test(t.full_name ?? ""));
const thieu = (tg ?? []).filter((t) => !t.user_id).map((t) => t.full_name);

const ids = [...hocSinh.map((p) => p.id), ...troGiang.map((t) => t.user_id)];
const { data: daGui } = await sb.from("notifications").select("user_id,kind").in("kind", [KIND_HS, KIND_TG]).in("user_id", ids);
const da = new Set((daGui ?? []).map((n) => `${n.user_id}|${n.kind}`));

const rows: { user_id: string; kind: string; title: string; body: string; href: string }[] = [];
for (const p of hocSinh) if (!da.has(`${p.id}|${KIND_HS}`))
  rows.push({ user_id: p.id, kind: KIND_HS, title: "Lịch học Vật lí dự kiến – xin ý kiến", body: bodyHS(p.class_name), href: "/thong-bao" });
for (const t of troGiang) if (!da.has(`${t.user_id}|${KIND_TG}`))
  rows.push({ user_id: t.user_id, kind: KIND_TG, title: "Lịch dạy dự kiến – thầy xin ý kiến con", body: bodyTG(t.short_name || t.full_name), href: "/tro-giang" });

const dem: Record<string, number> = {};
for (const p of hocSinh) dem[p.class_name] = (dem[p.class_name] ?? 0) + 1;
console.log("Học sinh theo lớp:", dem, "· tổng", hocSinh.length);
console.log("Trợ giảng:", troGiang.map((t) => t.short_name || t.full_name).join(", "), thieu.length ? `· THIẾU user_id: ${thieu.join(", ")}` : "");
console.log(`Đã gửi trước đó (bỏ qua): ${da.size} · Sẽ gửi: ${rows.length}\n`);
console.log("── Mẫu học sinh lớp 10 ──\n" + bodyHS("10") + "\n\n── Mẫu học sinh lớp 11 ──\n" + bodyHS("11"));
console.log("\n── Mẫu trợ giảng ──\n" + bodyTG(troGiang[0]?.short_name || "Tên"));

if (!YES) { console.log("\n(Chạy thử — chưa gửi. Thêm --yes để gửi thật.)"); process.exit(0); }
for (let i = 0; i < rows.length; i += 200) {
  const { error } = await sb.from("notifications").insert(rows.slice(i, i + 200));
  if (error) { console.log(`✗ Lỗi ở mẻ ${i / 200 + 1}: ${error.message} — đã gửi ${i} thông báo`); process.exit(1); }
}
console.log(`\n✓ Đã gửi ${rows.length} thông báo.`);
