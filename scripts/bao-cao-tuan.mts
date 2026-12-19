// Báo cáo học tập tuần (skill bao-cao-hoc-tap-tuan) — CHỈ ĐỌC DB.
//   npx tsx scripts/bao-cao-tuan.mts --tuan 2026-12-14      (ngày bất kỳ trong tuần; tuần = Thứ Hai–Chủ nhật giờ VN)
//   thêm --json  : in JSON ra stdout thay cho Markdown
// Ghi: scripts/logs/hoc-tap-<thứ Hai>.md + .json (thư mục đã gitignore — có tên HS, không commit).
// In cuối cùng MỘT dòng "BA SỐ" (tab-separated) để dán vào bảng điều hành.
//
// Ba số (điều kiện gỡ đóng băng, AGENTS.md):
//  1. Tỉ lệ HS làm bài trong tuần = HS có ≥1 exam_results trong tuần / sĩ số (user_classes active, role student, không is_test).
//  2. Tiến bộ đầu–cuối chương (GIẢ ĐỊNH, chờ thầy chốt): mỗi cặp (HS, chương) có bài nộp trong tuần và có ≥2 bài nộp
//     ở chương đó (đề gắn vào lesson_items luyen_tap/kiem_tra của chương) → Δ = điểm bài nộp mới nhất trong tuần − điểm
//     bài nộp ĐẦU TIÊN của chương (thang 10). Số tuần = Δ trung bình các cặp (kèm trung vị, % cặp tăng, số cặp).
//  3. Phụ huynh giới thiệu = referrals (status ≠ void) tạo trong tuần + trial_requests trong tuần có source ≠ 'web'.
//     Kèm: phụ huynh đã nối TK (parent_links.claimed_at not null) — tổng tới hết tuần và mới trong tuần.
// Nhẹ IO: mỗi bảng một lượt quét theo cột cần dùng (exam_results ~6k, lesson_progress ~1.5k, theory_sessions ~2k dòng).
import { createClient } from "@supabase/supabase-js";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const d = path.dirname(fileURLToPath(import.meta.url));
const envFile = fs.readFileSync(path.resolve(d, "..", ".env.local"), "utf8");
const env = (k: string) => envFile.split("\n").find((l) => l.startsWith(`${k}=`))?.slice(k.length + 1).trim();
const sb = createClient(env("NEXT_PUBLIC_SUPABASE_URL")!, env("SUPABASE_SERVICE_ROLE_KEY")!, {
  auth: { persistSession: false },
});

const arg = (k: string) => {
  const i = process.argv.indexOf(k);
  return i >= 0 ? process.argv[i + 1] : undefined;
};
const AS_JSON = process.argv.includes("--json");
const LOP: Record<number, { ten: string; nhom: string }> = {
  18: { ten: "Lớp 12", nhom: "12L1" },
  17: { ten: "Lớp 11", nhom: "11L4/L5" },
  16: { ten: "Lớp 10", nhom: "10L3/L4" },
};

// ── Tuần (giờ VN, UTC+7) ──
const DAY = 86_400_000;
const vnNow = new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);
const tuanArg = arg("--tuan") ?? vnNow;
if (!/^\d{4}-\d{2}-\d{2}$/.test(tuanArg)) throw new Error("--tuan phải dạng YYYY-MM-DD");
const anyDay = new Date(`${tuanArg}T00:00:00+07:00`);
const dow = (new Date(`${tuanArg}T00:00:00Z`).getUTCDay() + 6) % 7; // 0 = Thứ Hai
const start = new Date(anyDay.getTime() - dow * DAY);
const end = new Date(start.getTime() + 7 * DAY); // loại trừ
const prevStart = new Date(start.getTime() - 7 * DAY);
const monday = new Date(start.getTime() + 7 * 3600_000).toISOString().slice(0, 10);
const sunday = new Date(end.getTime() - DAY + 7 * 3600_000).toISOString().slice(0, 10);
const inWeek = (t: string | null | undefined, s = start, e = end) => !!t && +new Date(t) >= +s && +new Date(t) < +e;
const vnDate = (t: string) => new Date(+new Date(t) + 7 * 3600_000).toISOString().slice(0, 10);

// ── Đọc theo trang (PostgREST trả tối đa 1000 dòng/lượt) ──
async function all<T>(table: string, cols: string, f?: (q: any) => any): Promise<T[]> {
  const out: T[] = [];
  for (let from = 0; ; from += 1000) {
    let q = sb.from(table).select(cols).range(from, from + 999);
    if (f) q = f(q);
    const { data, error } = await q;
    if (error) throw new Error(`${table}: ${error.message}`);
    out.push(...((data ?? []) as T[]));
    if (!data || data.length < 1000) return out;
  }
}
const chunk = <T,>(a: T[], n = 200) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n));

// ── 1. Sĩ số ──
type UC = { user_id: string; class_id: number };
const uc = await all<UC>("user_classes", "user_id, class_id", (q) =>
  q.in("class_id", Object.keys(LOP).map(Number)).eq("status", "active"),
);
type Prof = { id: string; full_name: string | null; class_name: string | null; role: string; is_test: boolean | null; created_at: string };
const profs: Prof[] = [];
for (const ids of chunk([...new Set(uc.map((r) => r.user_id))]))
  profs.push(...(await all<Prof>("profiles", "id, full_name, class_name, role, is_test, created_at", (q) => q.in("id", ids))));
const pMap = new Map(profs.filter((p) => p.role === "student" && !p.is_test).map((p) => [p.id, p]));
const lopCua = new Map<string, number>(); // HS ghi danh nhiều lớp → lấy lớp cao nhất
for (const r of uc) if (pMap.has(r.user_id) && (lopCua.get(r.user_id) ?? 0) < r.class_id) lopCua.set(r.user_id, r.class_id);
const hs = [...lopCua.keys()];
const hsSet = new Set(hs);

// ── 2. Hoạt động (tới hết tuần) ──
type ER = { student_id: string; exam_id: number; score: number | null; created_at: string };
const er = (
  await all<ER>("exam_results", "student_id, exam_id, score, created_at", (q) =>
    q.is("course_id", null).lt("created_at", end.toISOString()).order("id"),
  )
).filter((r) => hsSet.has(r.student_id));
const lp = (
  await all<{ user_id: string; done_at: string }>("lesson_progress", "user_id, done_at", (q) =>
    q.not("done_at", "is", null).lt("done_at", end.toISOString()),
  )
).filter((r) => hsSet.has(r.user_id));
const ts = (
  await all<{ student_id: string; opened_at: string }>("theory_sessions", "student_id, opened_at", (q) =>
    q.lt("opened_at", end.toISOString()),
  )
).filter((r) => hsSet.has(r.student_id));
const pres = (
  await all<{ student_id: string; last_seen_at: string }>("student_learning_presence", "student_id, last_seen_at", (q) =>
    q.lt("last_seen_at", end.toISOString()),
  )
).filter((r) => hsSet.has(r.student_id));

const last = new Map<string, number>();
const lastTruoc = new Map<string, number>(); // hoạt động cuối TRƯỚC tuần → xác định "đang theo học" lúc đầu tuần
const bump = (id: string, t: string) => {
  const v = +new Date(t);
  last.set(id, Math.max(last.get(id) ?? 0, v));
  if (v < +start) lastTruoc.set(id, Math.max(lastTruoc.get(id) ?? 0, v));
};
// Đang theo học = có hoạt động trong 30 ngày trước đầu tuần, hoặc có hoạt động trong tuần (quay lại).
const dangHoc = (id: string) => (lastTruoc.get(id) ?? 0) >= +start - 30 * DAY || (last.get(id) ?? 0) >= +start;
for (const r of er) bump(r.student_id, r.created_at);
for (const r of lp) bump(r.user_id, r.done_at);
for (const r of ts) bump(r.student_id, r.opened_at);
for (const r of pres) bump(r.student_id, r.last_seen_at);
const daLamBai = new Set(er.map((r) => r.student_id)); // từng nộp ít nhất 1 bài

// ── 3. Tiến bộ đầu–cuối chương ──
type LI = { lesson_id: number; exam_ids: number[] | null };
const li = await all<LI>("lesson_items", "lesson_id, exam_ids", (q) => q.in("kind", ["luyen_tap", "kiem_tra"]));
const lessons = await all<{ id: number; chapter_id: number | null }>("lessons", "id, chapter_id");
const chOfLesson = new Map(lessons.map((l) => [l.id, l.chapter_id]));
const chOfExam = new Map<number, number>();
for (const it of li)
  for (const e of it.exam_ids ?? []) {
    const ch = chOfLesson.get(it.lesson_id);
    if (ch && !chOfExam.has(e)) chOfExam.set(e, ch);
  }
const chapters = await all<{ id: number; title: string }>("chapters", "id, title");
const chTitle = new Map(chapters.map((c) => [c.id, c.title]));
const byPair = new Map<string, ER[]>(); // er đã sắp theo id (≈ thời gian)
for (const r of er) {
  const ch = chOfExam.get(r.exam_id);
  if (!ch || r.score == null) continue;
  const k = `${r.student_id}|${ch}`;
  (byPair.get(k) ?? byPair.set(k, []).get(k)!).push(r);
}
type Delta = { hs: string; lop: number; ch: number; dau: number; cuoi: number; delta: number; soBai: number };
const deltas: Delta[] = [];
for (const [k, rs] of byPair) {
  const trongTuan = rs.filter((r) => inWeek(r.created_at));
  if (rs.length < 2 || !trongTuan.length || rs[0] === trongTuan[trongTuan.length - 1]) continue;
  const [id, ch] = k.split("|");
  const dau = Number(rs[0].score), cuoi = Number(trongTuan[trongTuan.length - 1].score);
  deltas.push({ hs: id, lop: lopCua.get(id)!, ch: Number(ch), dau, cuoi, delta: +(cuoi - dau).toFixed(2), soBai: rs.length });
}
const r1 = (x: number) => Math.round(x * 10) / 10;
const tomDelta = (ds: Delta[]) => {
  if (!ds.length) return { soCap: 0, tb: null as number | null, trungVi: null as number | null, tiLeTang: null as number | null };
  const s = ds.map((x) => x.delta).sort((a, b) => a - b);
  const m = s.length % 2 ? s[(s.length - 1) / 2] : (s[s.length / 2 - 1] + s[s.length / 2]) / 2;
  return {
    soCap: ds.length,
    tb: r1(s.reduce((a, b) => a + b, 0) / s.length),
    trungVi: r1(m),
    tiLeTang: Math.round((100 * ds.filter((x) => x.delta > 0).length) / ds.length),
  };
};

// ── 4. Phụ huynh ──
const pl = await all<{ student_id: string; parent_id: string | null; created_at: string; claimed_at: string | null }>(
  "parent_links",
  "student_id, parent_id, created_at, claimed_at",
);
const daNoi = pl.filter((r) => r.claimed_at && +new Date(r.claimed_at) < +end);
const phDaNoi = new Set(daNoi.map((r) => r.parent_id ?? r.student_id));
const phMoi = new Set(daNoi.filter((r) => inWeek(r.claimed_at)).map((r) => r.parent_id ?? r.student_id));
const hsCoPH = new Set(daNoi.map((r) => r.student_id));
const maTaoTrongTuan = pl.filter((r) => inWeek(r.created_at)).length;
const ref = await all<{ status: string; created_at: string }>("referrals", "status, created_at", (q) =>
  q.gte("created_at", start.toISOString()).lt("created_at", end.toISOString()),
);
const trial = await all<{ source: string | null; created_at: string }>("trial_requests", "source, created_at", (q) =>
  q.gte("created_at", start.toISOString()).lt("created_at", end.toISOString()),
);
const gioiThieu = ref.filter((r) => r.status !== "void").length + trial.filter((t) => (t.source ?? "web") !== "web").length;

// ── 5. Tổng hợp theo lớp ──
const nhom = (days: number | null) =>
  days == null ? "chua" : days <= 7 ? "xanh" : days <= 14 ? "vang" : days <= 23 ? "cam" : days <= 29 ? "do" : "bo";
const NHAN: Record<string, string> = {
  xanh: "🟢 đều (≤7 ngày)",
  vang: "🟡 chững (8–14)",
  cam: "🟠 nguy cơ bỏ (15–23)",
  do: "🔴 sắp bị dọn (24–29)",
  bo: "⚫ đã bỏ ≥30 ngày",
  chua: "⚪ chưa từng hoạt động",
};
type HsRow = { ten: string; lopCon: string; cuoi: string | null; ngay: number | null; nhom: string; tungLamBai: boolean; coPH: boolean };
const lop = Object.keys(LOP)
  .map(Number)
  .map((cid) => {
    const ids = hs.filter((id) => lopCua.get(id) === cid);
    const erW = er.filter((r) => lopCua.get(r.student_id) === cid && inWeek(r.created_at));
    const erP = er.filter((r) => lopCua.get(r.student_id) === cid && inWeek(r.created_at, prevStart, start));
    const lamBai = new Set(erW.map((r) => r.student_id));
    const lamBaiTruoc = new Set(erP.map((r) => r.student_id));
    const hoatDong = ids.filter((id) => (last.get(id) ?? 0) >= +start);
    const tb = (rs: ER[]) => {
      const s = rs.filter((r) => r.score != null).map((r) => Number(r.score));
      return s.length ? r1(s.reduce((a, b) => a + b, 0) / s.length) : null;
    };
    const rows: HsRow[] = ids.map((id) => {
      const t = last.get(id);
      const ngay = t ? Math.floor((+end - t) / DAY) : null;
      const p = pMap.get(id)!;
      return {
        ten: p.full_name ?? "(chưa có tên)",
        lopCon: p.class_name?.trim() || "",
        cuoi: t ? vnDate(new Date(t).toISOString()) : null,
        ngay,
        nhom: nhom(ngay),
        tungLamBai: daLamBai.has(id),
        coPH: hsCoPH.has(id),
      };
    });
    const lopCon: Record<string, { siSo: number; lamBai: number }> = {};
    for (const id of ids) {
      const k = pMap.get(id)!.class_name?.trim() || "(chưa ghi lớp)";
      lopCon[k] ??= { siSo: 0, lamBai: 0 };
      lopCon[k].siSo++;
      if (lamBai.has(id)) lopCon[k].lamBai++;
    }
    return {
      classId: cid,
      ten: LOP[cid].ten,
      nhom: LOP[cid].nhom,
      siSo: ids.length,
      dangHoc: ids.filter(dangHoc).length,
      lamBai: lamBai.size,
      tiLe: ids.length ? Math.round((100 * lamBai.size) / ids.length) : 0,
      lamBaiTuanTruoc: lamBaiTruoc.size,
      hoatDong: hoatDong.length,
      soBaiNop: erW.length,
      diemTB: tb(erW),
      diemTBTuanTruoc: tb(erP),
      hsCoPhuHuynh: ids.filter((id) => hsCoPH.has(id)).length,
      tienBo: tomDelta(deltas.filter((x) => x.lop === cid)),
      lopCon,
      hocSinh: rows.sort((a, b) => (b.ngay ?? 1e9) - (a.ngay ?? 1e9)),
    };
  });

const siSo = lop.reduce((a, l) => a + l.siSo, 0);
const dangHocTong = lop.reduce((a, l) => a + l.dangHoc, 0);
const pct = (a: number, b: number) => (b ? Math.round((100 * a) / b) : 0);
const lamBai = lop.reduce((a, l) => a + l.lamBai, 0);
const tienBo = tomDelta(deltas);
const baSo = {
  tuan: `${monday}..${sunday}`,
  tiLeLamBai: `${lamBai}/${dangHocTong} đang theo học (${pct(lamBai, dangHocTong)}%) · ${lamBai}/${siSo} ghi danh (${pct(lamBai, siSo)}%)`,
  tiLeTheoLop: lop.map((l) => `${l.nhom} ${l.lamBai}/${l.dangHoc}`).join(", "),
  tienBoDauCuoiChuong: tienBo.tb == null ? "—" : `${tienBo.tb >= 0 ? "+" : ""}${tienBo.tb} điểm (${tienBo.soCap} cặp HS-chương, ${tienBo.tiLeTang}% tăng)`,
  phuHuynhGioiThieu: gioiThieu,
  phuHuynhDaNoi: `${phDaNoi.size} (+${phMoi.size} trong tuần)`,
};
const report = {
  baSo,
  tuan: { tu: monday, den: sunday },
  lop: lop.map(({ hocSinh, ...l }) => ({ ...l, hocSinh })),
  tienBoChiTiet: Object.entries(
    deltas.reduce<Record<string, Delta[]>>((a, x) => ((a[x.ch] ??= []).push(x), a), {}),
  ).map(([ch, ds]) => ({ chuong: chTitle.get(Number(ch)) ?? ch, ...tomDelta(ds) })),
  phuHuynh: {
    daNoiTong: phDaNoi.size,
    daNoiMoiTrongTuan: phMoi.size,
    hsCoPhuHuynh: hsCoPH.size,
    maMoiTaoTrongTuan: maTaoTrongTuan,
    gioiThieu,
    referrals: ref.length,
    donHocThu: trial.length,
  },
  giaDinh: [
    "Làm bài = có exam_results (không tính khoá CTTC) trong tuần; hoạt động = làm bài, xong mục bài học, mở lý thuyết hoặc presence.",
    "Tiến bộ đầu–cuối chương: Δ = điểm bài nộp mới nhất trong tuần − điểm bài nộp đầu tiên của chương, chỉ cặp (HS, chương) có ≥2 bài; chờ thầy chốt.",
    "Mẫu số chính = HS đang theo học (hoạt động trong 30 ngày trước đầu tuần, hoặc quay lại trong tuần); kèm tỉ lệ trên toàn bộ ghi danh. Chạy giữa tuần thì số tuần này chưa đủ 7 ngày.",
    "HS ghi danh nhiều lớp được tính vào lớp cao nhất. Lớp con (12L1, 11L4…) lấy từ profiles.class_name, phần lớn rỗng.",
  ],
};

// ── Markdown ──
const md: string[] = [];
md.push(`# Báo cáo học tập tuần ${monday} → ${sunday}`, "");
md.push("## Ba số tuần", "");
md.push(`| Số | Giá trị |`, `|---|---|`);
md.push(`| 1. HS làm bài trong tuần | **${baSo.tiLeLamBai}** — ${baSo.tiLeTheoLop} |`);
md.push(`| 2. Tiến bộ đầu–cuối chương | **${baSo.tienBoDauCuoiChuong}** |`);
md.push(`| 3. Phụ huynh giới thiệu | **${gioiThieu}** (referrals ${ref.length}, đơn học thử ${trial.length}) |`);
md.push(`| Phụ huynh đã nối TK | **${baSo.phuHuynhDaNoi}** · HS có phụ huynh nối: ${hsCoPH.size} · mã mời tạo trong tuần: ${maTaoTrongTuan} |`, "");
for (const l of lop) {
  md.push(`## ${l.ten} (${l.nhom}) — sĩ số ${l.siSo}`, "");
  md.push(
    `- Làm bài: **${l.lamBai}/${l.dangHoc} đang theo học (${pct(l.lamBai, l.dangHoc)}%)** · ${l.lamBai}/${l.siSo} ghi danh (${l.tiLe}%) · tuần trước ${l.lamBaiTuanTruoc} · hoạt động (kể cả mở bài) ${l.hoatDong}`,
    `- Bài nộp ${l.soBaiNop} · điểm TB ${l.diemTB ?? "—"} (tuần trước ${l.diemTBTuanTruoc ?? "—"})`,
    `- Tiến bộ đầu–cuối chương: ${l.tienBo.tb == null ? "—" : `TB ${l.tienBo.tb}, trung vị ${l.tienBo.trungVi}, ${l.tienBo.tiLeTang}% tăng (${l.tienBo.soCap} cặp)`}`,
    `- HS có phụ huynh đã nối TK: ${l.hsCoPhuHuynh}/${l.siSo}`,
  );
  const lc = Object.entries(l.lopCon);
  if (lc.length > 1 || lc[0]?.[0] !== "(chưa ghi lớp)")
    md.push(`- Theo lớp con: ${lc.map(([k, v]) => `${k} ${v.lamBai}/${v.siSo}`).join(" · ")}`);
  const dem = Object.keys(NHAN).map((k) => `${NHAN[k]}: ${l.hocSinh.filter((h) => h.nhom === k).length}`);
  md.push(`- Phân nhóm: ${dem.join(" · ")}`, "");
  const canNhac = l.hocSinh.filter((h) => h.nhom !== "xanh");
  if (canNhac.length) {
    md.push(`### Cần nhắc (${canNhac.length} em)`, "", "| Em | Lớp con | Nhóm | Hoạt động cuối | Loại | Phụ huynh nối | Gợi ý |", "|---|---|---|---|---|---|---|");
    for (const h of canNhac) {
      const loai = h.tungLamBai ? "học rồi dừng" : h.ngay == null ? "chưa từng vào" : "chưa từng nộp bài";
      const goiY =
        h.nhom === "vang" ? "nhắc trong web" : h.nhom === "cam" ? "trợ giảng gọi" : h.coPH ? "trợ giảng gọi + phụ huynh (khi thầy đồng ý)" : "trợ giảng gọi";
      md.push(`| ${h.ten} | ${h.lopCon || "—"} | ${NHAN[h.nhom].split(" ")[0]} | ${h.cuoi ? `${h.cuoi} (${h.ngay} ngày)` : "—"} | ${loai} | ${h.coPH ? "có" : "—"} | ${goiY} |`);
    }
    md.push("");
  }
}
if (report.tienBoChiTiet.length) {
  md.push("## Tiến bộ theo chương (chương có bài nộp trong tuần)", "", "| Chương | Cặp | TB Δ | Trung vị | % tăng |", "|---|---|---|---|---|");
  for (const c of report.tienBoChiTiet.sort((a, b) => b.soCap - a.soCap)) md.push(`| ${c.chuong} | ${c.soCap} | ${c.tb} | ${c.trungVi} | ${c.tiLeTang}% |`);
  md.push("");
}
md.push("## Giả định", "", ...report.giaDinh.map((g) => `- ${g}`), "");
const dong = [monday, `${lamBai}/${dangHocTong}`, `${pct(lamBai, dangHocTong)}%`, ...lop.map((l) => `${l.nhom} ${pct(l.lamBai, l.dangHoc)}%`), tienBo.tb ?? "—", gioiThieu, phDaNoi.size, `+${phMoi.size}`].join("\t");
md.push("## Dòng dán bảng điều hành", "", "Tuần · làm bài/đang theo học · % · theo lớp · Δ chương · PH giới thiệu · PH đã nối · mới", "", "```", dong, "```", "");

// Dòng cho tab "Ba số tuần" của Sheet bảng điều hành (cột A–H, L–P, R; I, J, K, Q là công thức — skill ghi).
const L = (cid: number) => lop.find((x) => x.classId === cid)!;
const sheetRow = {
  "A-H": [monday, vnNow, L(16).lamBai, L(16).dangHoc, L(17).lamBai, L(17).dangHoc, L(18).lamBai, L(18).dangHoc],
  "L-P": [tienBo.tb ?? "", tienBo.soCap, gioiThieu, phDaNoi.size, phMoi.size],
  R: `Ghi danh ${siSo}, đang theo học ${dangHocTong}. ${pl.length} mã mời phụ huynh.${vnNow <= sunday ? " Chạy khi tuần chưa hết." : ""}`,
};
(report as Record<string, unknown>).sheetRow = sheetRow;

const logDir = path.resolve(d, "logs");
fs.mkdirSync(logDir, { recursive: true });
const base = path.join(logDir, `hoc-tap-${monday}`);
fs.writeFileSync(`${base}.json`, JSON.stringify(report, null, 1));
fs.writeFileSync(`${base}.md`, md.join("\n"));
console.log(AS_JSON ? JSON.stringify(report, null, 1) : md.join("\n"));
console.error(`\nĐã ghi ${base}.md và .json`);
console.error(`BA SỐ\t${dong}`);
console.error(`SHEET\t${JSON.stringify(sheetRow)}`);
