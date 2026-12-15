// Soát chất lượng ngân hàng câu hỏi CNC bằng Opus 5.5 qua Message Batches (giá -50%). CHỈ ĐỌC DB, không ghi DB.
//   npx tsx scripts/cnc/soat-ngan-hang-cnc.mts nop     đọc exams (cnc_key) + cnc_quiz_questions → nộp batch, ghi soat/batch-state.json
//   npx tsx scripts/cnc/soat-ngan-hang-cnc.mts thu     chờ batch xong → soat/ket-qua.json + soat/bang-soat.csv + in thống kê, chi phí
// Mỗi câu: đáp án có đúng không, có >1 phương án đúng không, phương án lộ đáp án, đề thiếu câu hỏi, mức độ, lời giải đạt chưa,
// kèm bản nháp sửa (đề / phương án / lời giải) cho câu chưa đạt. Bản nháp CHỈ để thầy duyệt; ghi DB làm bằng bước riêng.
import Anthropic from "@anthropic-ai/sdk";
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const L = fs.readFileSync(path.join(root, ".env.local"), "utf8").split("\n");
const env = (k: string) => L.find((l) => l.startsWith(k + "="))!.slice(k.length + 1).trim();
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL"), env("SUPABASE_SERVICE_ROLE_KEY"), { auth: { persistSession: false } });
const anth = new Anthropic({ apiKey: env("ANTHROPIC_API_KEY") });
const DIR = path.join(root, "scripts/data/cnc-kiem-tra/soat"), STATE = path.join(DIR, "batch-state.json");
const MODEL = "claude-opus-5-5";
const PRICE = { in: 2, out: 10 }; // Opus 5.5 qua Batch, $/1M token
const cmd = process.argv[2];

type Cau = { id: string; nguon: string; loai: "multiple_choice" | "short_answer"; de: string; pa: string[]; dap_an: number | null; tu_khoa: string[]; loi_giai: string };

async function layCau(): Promise<Cau[]> {
  const out: Cau[] = [];
  const { data: ex, error } = await sb.from("exams").select("id, cnc_key, title, questions").not("cnc_key", "is", null).order("cnc_key");
  if (error) throw new Error(error.message);
  for (const e of ex ?? []) (e.questions ?? []).forEach((q: any, i: number) => out.push({
    id: `${e.cnc_key}#${i + 1}`, nguon: `${e.cnc_key} — ${e.title}`, loai: q.type, de: q.question, pa: q.options ?? [],
    dap_an: q.answer ?? null, tu_khoa: [], loi_giai: q.explanation ?? "",
  }));
  const { data: qq, error: e2 } = await sb.from("cnc_quiz_questions").select("*").order("quiz_key").order("order_index");
  if (e2) throw new Error(e2.message);
  for (const q of qq ?? []) out.push({
    id: `quiz-${q.quiz_key}#${q.id}`, nguon: `quiz-${q.quiz_key}`, loai: q.question_type, de: q.question, pa: q.options ?? [],
    dap_an: q.correct_index ?? null, tu_khoa: q.keywords ?? [], loi_giai: q.explanation ?? "",
  });
  return out;
}

const SYSTEM = `Bạn là giảng viên Công nghệ CNC giàu kinh nghiệm, soát ngân hàng câu hỏi trắc nghiệm cho sinh viên cao đẳng cơ khí (CĐ Kỹ thuật Cao Thắng). Xưởng dùng máy tiện FANUC 21T và máy phay FANUC 0i-M; chương trình viết theo hệ FANUC, đơn vị mm.
Chuẩn mã G của đề = BẢNG MÃ Win-NC32 đã dạy trong Bài 2 (tiện, FANUC 21T) và Bài 3 (phay, FANUC 21M) — thầy chốt 11/12/2026. Đề nào hiểu theo hệ mã khác (FANUC hệ A: G20/G21 đơn vị, G70–G76 chu trình tiện, G98/G99 mm/phút–mm/vòng trên máy tiện…) là SAI với khoá học. Bảng mã:
- Chung tiện + phay: G90 tọa độ tuyệt đối, G91 tương đối (tiện còn dùng X/Z tuyệt đối, U/W tương đối); G17/G18/G19 mặt phẳng XY/XZ/YZ (tiện dùng G18, phay biên dạng G17); G70 inch, G71 hệ mét; G94 F mm/phút (thường dùng khi phay), G95 F mm/vòng (thường dùng khi tiện); G00 chạy nhanh; G01 cắt thẳng (thêm R bo góc, C vát góc); G02/G03 cung cùng/ngược chiều kim đồng hồ (I K hoặc R khi tiện; I J K hoặc R khi phay); G41/G42 bù bán kính trái/phải nhìn theo hướng chạy dao, G40 hủy; G96/G97 tốc độ cắt không đổi / số vòng không đổi.
- Tiện: G73 chu trình tiện THÔ theo biên dạng P–Q (chừa dư U, W), G72 chu trình tiện TINH theo cùng biên dạng P–Q; G77 chu trình cắt rãnh theo X (X(U) Z(W), sâu cắt P, bước Z là Q, dịch ngang R); G78 chu trình tiện ren (ren ngoài, ren lỗ, ren côn); G83 khoan sâu trên máy tiện (X(U) Z(W) R Q P F M K), G98 lùi về mặt phẳng đầu, G99 lùi về mặt phẳng R, G80 hủy chu trình. Thay dao bằng T (ví dụ T0404).
- Phay: G43/G44 bù chiều dài dao (địa chỉ H), G49 hủy; G81 khoan một lần, G83 khoan lỗ sâu (Q chiều sâu mỗi bước), G73 khoan bẻ phoi; G84 tarô ren phải, G74 tarô ren trái, G89 doa có dừng; G98 lùi về mặt phẳng đầu, G99 về R; G80 hủy chu trình; M06 thay dao.
Đề có thể ghi "theo bảng mã Win-NC32" — đó là cách ghi đúng; câu tiện chỉ hỏi mã G mà không nêu bảng mã thì đề xuất thêm cụm "theo bảng mã Win-NC32" vào thân câu (mục van_de, muc_nghiem_trong tối thiểu "nhe"), không coi là sai. Mã không có trong bảng trên thì dựa theo FANUC 21T/21M phổ biến và ghi rõ trong van_de là cần thầy xác nhận.

Soát MỘT câu theo các tiêu chí:
1. dap_an_dung: phương án đánh dấu đúng có thật sự đúng về kỹ thuật (theo FANUC) không. Nếu sai, dap_an_de_xuat = chỉ số 0–3 của phương án đúng, không thì -1.
2. nhieu_dap_an_dung: có từ hai phương án trở lên có thể bảo vệ là đúng không.
3. lo_dap_an: phương án tự để lộ đáp án (ghi mã lệnh trong ngoặc trùng thân câu, phương án đúng dài/chi tiết hẳn, phương án nhiễu vô lý ai cũng loại được, lặp từ khoá của đề).
4. de_thieu_cau_hoi: thân câu chỉ là một dòng lệnh/cụm từ, không có câu hỏi rõ ràng.
5. muc_do: "nho" (nhớ mã/định nghĩa), "hieu" (giải thích, phân biệt), "van_dung" (đọc chương trình, tính toạ độ, tìm lỗi).
6. loi_giai_dat: lời giải có nói vì sao đáp án đúng VÀ vì sao ít nhất các phương án nhiễu chính sai không. Lời giải chỉ nhắc lại đáp án là không đạt.
7. van_de: liệt kê ngắn từng vấn đề (tiếng Việt), rỗng nếu không có.
8. muc_nghiem_trong: "on" (giữ nguyên), "nhe" (chỉ cần viết lại lời giải hoặc chỉnh chữ), "can_sua" (đề/phương án có lỗi sư phạm), "sai" (đáp án sai hoặc nhiều đáp án đúng).

Nếu muc_nghiem_trong khác "on", viết bản nháp sửa:
- de_xuat_de: thân câu có câu hỏi rõ ràng (giữ nguyên ý, giữ mã lệnh gốc). Nếu không cần sửa, chép lại thân câu gốc.
- de_xuat_phuong_an: đúng 4 phương án, cùng độ dài và cùng kiểu, nhiễu phải hợp lý (lỗi sinh viên hay mắc), không ghi mã trong ngoặc để lộ đáp án. GIỮ phương án đúng ở vị trí dap_an_moi.
- dap_an_moi: chỉ số 0–3 của phương án đúng trong de_xuat_phuong_an.
- de_xuat_loi_giai: 2–4 câu ngắn: vì sao đáp án đúng; mỗi phương án nhiễu chính sai ở đâu (gọi bằng nội dung, KHÔNG gọi bằng chữ A/B/C/D vì phương án sẽ bị đảo).
Nếu muc_nghiem_trong là "on": de_xuat_de = "", de_xuat_phuong_an = [], dap_an_moi = -1, de_xuat_loi_giai = "".

Câu loại short_answer (chấm theo từ khoá): soát như trên; bản nháp chuyển thành câu trắc nghiệm 4 phương án cùng ý; muc_nghiem_trong tối thiểu "can_sua".

Văn phong: tiếng Việt chuẩn, câu ngắn, thuật ngữ quen ở xưởng (phôi, dao, gốc phôi, lượng chạy dao, bù bán kính dao). Không xưng "em", "bạn"; không thêm emoji. Không bịa thông số máy ngoài kiến thức FANUC phổ biến.`;

const SCHEMA = {
  type: "object", additionalProperties: false,
  required: ["dap_an_dung", "dap_an_de_xuat", "nhieu_dap_an_dung", "lo_dap_an", "de_thieu_cau_hoi", "muc_do", "loi_giai_dat", "van_de",
    "muc_nghiem_trong", "de_xuat_de", "de_xuat_phuong_an", "dap_an_moi", "de_xuat_loi_giai"],
  properties: {
    dap_an_dung: { type: "boolean" }, dap_an_de_xuat: { type: "integer" }, nhieu_dap_an_dung: { type: "boolean" },
    lo_dap_an: { type: "boolean" }, de_thieu_cau_hoi: { type: "boolean" },
    muc_do: { type: "string", enum: ["nho", "hieu", "van_dung"] }, loi_giai_dat: { type: "boolean" },
    van_de: { type: "array", items: { type: "string" } },
    muc_nghiem_trong: { type: "string", enum: ["on", "nhe", "can_sua", "sai"] },
    de_xuat_de: { type: "string" }, de_xuat_phuong_an: { type: "array", items: { type: "string" } },
    dap_an_moi: { type: "integer" }, de_xuat_loi_giai: { type: "string" },
  },
};

const prompt = (c: Cau) => {
  const pa = c.pa.map((o, i) => `${"ABCD"[i]}. ${o}`).join("\n");
  return [`Nguồn: ${c.nguon}`, `Loại: ${c.loai}`, `Thân câu: ${c.de}`,
    c.loai === "multiple_choice" ? `Phương án:\n${pa}\nĐáp án đánh dấu: ${c.dap_an == null ? "?" : "ABCD"[c.dap_an]} (chỉ số ${c.dap_an})` : `Từ khoá chấm: ${c.tu_khoa.join(", ")}`,
    `Lời giải hiện có: ${c.loi_giai || "(trống)"}`].join("\n\n");
};

const csv = (v: unknown) => `"${String(v ?? "").replaceAll('"', '""')}"`;

if (cmd === "mau") { // chạy thử 1 câu (không qua batch) để kiểm schema + prompt trước khi nộp
  const cau = await layCau();
  const c = cau.find((x) => x.id.startsWith(process.argv[3] ?? "quiz-")) ?? cau[0];
  const m = await anth.messages.create({ model: MODEL, max_tokens: 16000, output_config: { effort: "high", format: { type: "json_schema", schema: SCHEMA } },
    system: SYSTEM, messages: [{ role: "user", content: prompt(c) }] } as any) as Anthropic.Message;
  console.log(prompt(c), "\n---", m.stop_reason, m.usage);
  for (const b of m.content) if (b.type === "text") console.log(JSON.stringify(JSON.parse(b.text), null, 2));
} else if (cmd === "lai") { // soát lại (không qua batch, 8 luồng) các câu trong soat/soat-lai-ids.json, thay kết quả cũ trong ket-qua.json
  const ids: string[] = JSON.parse(fs.readFileSync(path.join(DIR, "soat-lai-ids.json"), "utf8"));
  const kq = JSON.parse(fs.readFileSync(path.join(DIR, "ket-qua.json"), "utf8"));
  const nhan = process.argv[3] ?? "lai";
  const viec = kq.filter((c: any) => ids.includes(c.id)); let tin = 0, tout = 0;
  const batch = await anth.messages.batches.create({ requests: viec.map((c: any, i: number) => ({ custom_id: `c${i}`, params: {
    model: MODEL, max_tokens: 16000, output_config: { effort: "high", format: { type: "json_schema", schema: SCHEMA } },
    system: SYSTEM, messages: [{ role: "user" as const, content: prompt(c) }] } as any })) });
  console.log(`Nộp ${viec.length} câu · batch ${batch.id}`);
  for (;;) { const b = await anth.messages.batches.retrieve(batch.id); if (b.processing_status === "ended") break; await new Promise((r) => setTimeout(r, 30_000)); }
  for await (const r of await anth.messages.batches.results(batch.id)) {
    const c = viec[Number(r.custom_id.slice(1))];
    if (r.result.type !== "succeeded") { console.log(c.id, r.result.type); continue; }
    const m = r.result.message; tin += m.usage.input_tokens; tout += m.usage.output_tokens;
    const t = m.content.find((x) => x.type === "text");
    if (m.stop_reason === "end_turn" && t?.type === "text") { c.soat_cu = c.soat; c.soat = JSON.parse(t.text); c.soat_lai = nhan; }
    else console.log(c.id, "lỗi", m.stop_reason);
  }
  fs.writeFileSync(path.join(DIR, "ket-qua.json"), JSON.stringify(kq, null, 2) + "\n");
  console.log(`Soát lại ${viec.length} câu · chi phí ≈ $${((tin * PRICE.in + tout * PRICE.out) / 1e6).toFixed(2)}`);
} else if (cmd === "nop") {
  fs.mkdirSync(DIR, { recursive: true });
  if (fs.existsSync(STATE)) { console.error("Đã có", STATE, "- xoá nếu muốn nộp lại."); process.exit(1); }
  const cau = await layCau();
  fs.writeFileSync(path.join(DIR, "cau-goc.json"), JSON.stringify(cau, null, 2) + "\n");
  const batch = await anth.messages.batches.create({
    requests: cau.map((c, i) => ({ custom_id: `c${i}`, params: {
      model: MODEL, max_tokens: 16000, output_config: { effort: "high", format: { type: "json_schema", schema: SCHEMA } },
      system: SYSTEM, messages: [{ role: "user" as const, content: prompt(c) }],
    } as any })),
  });
  fs.writeFileSync(STATE, JSON.stringify({ batch_id: batch.id, n: cau.length, at: new Date().toISOString() }));
  console.log(`Đã nộp ${cau.length} câu · batch ${batch.id}`);
} else if (cmd === "thu") {
  const st = JSON.parse(fs.readFileSync(STATE, "utf8"));
  const cau: Cau[] = JSON.parse(fs.readFileSync(path.join(DIR, "cau-goc.json"), "utf8"));
  for (;;) {
    const b = await anth.messages.batches.retrieve(st.batch_id);
    if (b.processing_status === "ended") break;
    console.log(new Date().toLocaleTimeString(), b.request_counts);
    await new Promise((r) => setTimeout(r, 30_000));
  }
  const kq: Record<string, any> = {}; let tin = 0, tout = 0; const loi: string[] = [];
  for await (const r of await anth.messages.batches.results(st.batch_id)) {
    const c = cau[Number(r.custom_id.slice(1))];
    if (r.result.type !== "succeeded") { loi.push(`${c.id}: ${r.result.type}`); continue; }
    const m = r.result.message; tin += m.usage.input_tokens; tout += m.usage.output_tokens;
    const t = m.content.find((x) => x.type === "text");
    if (m.stop_reason !== "end_turn" || !t || t.type !== "text") { loi.push(`${c.id}: stop ${m.stop_reason}`); continue; }
    try { kq[c.id] = JSON.parse(t.text); } catch { loi.push(`${c.id}: JSON hỏng`); }
  }
  fs.writeFileSync(path.join(DIR, "ket-qua.json"), JSON.stringify(cau.map((c) => ({ ...c, soat: kq[c.id] ?? null })), null, 2) + "\n");
  const cot = ["id", "nguon", "muc_nghiem_trong", "dap_an_dung", "nhieu_dap_an_dung", "lo_dap_an", "de_thieu_cau_hoi", "muc_do", "loi_giai_dat",
    "van_de", "de_goc", "phuong_an_goc", "dap_an_goc", "loi_giai_goc", "de_xuat_de", "de_xuat_phuong_an", "dap_an_moi", "de_xuat_loi_giai", "thay_duyet"];
  const dong = cau.map((c) => { const s = kq[c.id] ?? {}; return [c.id, c.nguon, s.muc_nghiem_trong, s.dap_an_dung, s.nhieu_dap_an_dung, s.lo_dap_an,
    s.de_thieu_cau_hoi, s.muc_do, s.loi_giai_dat, (s.van_de ?? []).join("; "), c.de, c.pa.map((o, i) => `${"ABCD"[i]}. ${o}`).join(" | "),
    c.dap_an == null ? "" : "ABCD"[c.dap_an], c.loi_giai, s.de_xuat_de, (s.de_xuat_phuong_an ?? []).map((o: string, i: number) => `${"ABCD"[i]}. ${o}`).join(" | "),
    s.dap_an_moi >= 0 ? "ABCD"[s.dap_an_moi] : "", s.de_xuat_loi_giai, ""].map(csv).join(","); });
  fs.writeFileSync(path.join(DIR, "bang-soat.csv"), "\uFEFF" + [cot.join(","), ...dong].join("\n") + "\n");
  const dem = (f: (s: any) => unknown) => Object.values(kq).filter(f).length;
  console.log(`Xong ${Object.keys(kq).length}/${cau.length} câu. Lỗi: ${loi.length}`); loi.forEach((l) => console.log("  ", l));
  for (const m of ["on", "nhe", "can_sua", "sai"]) console.log(`  ${m}: ${dem((s) => s.muc_nghiem_trong === m)}`);
  console.log(`  đáp án sai: ${dem((s) => !s.dap_an_dung)} · nhiều đáp án đúng: ${dem((s) => s.nhieu_dap_an_dung)} · lộ đáp án: ${dem((s) => s.lo_dap_an)}`
    + ` · thiếu câu hỏi: ${dem((s) => s.de_thieu_cau_hoi)} · lời giải chưa đạt: ${dem((s) => !s.loi_giai_dat)}`);
  console.log(`  mức độ: nhớ ${dem((s) => s.muc_do === "nho")} · hiểu ${dem((s) => s.muc_do === "hieu")} · vận dụng ${dem((s) => s.muc_do === "van_dung")}`);
  console.log(`  token vào ${tin} · ra ${tout} · chi phí ≈ $${((tin * PRICE.in + tout * PRICE.out) / 1e6).toFixed(2)}`);
} else {
  console.error("Dùng: nop | thu"); process.exit(1);
}
