// Đăng video thông báo SHCN tuần + 3 câu kiểm tra lên ThachLab (skill video-thong-bao-shcn).
//
//   npx tsx scripts/video-shcn/dang-video-shcn.mts content/shcn-video/<lop>-tuan-NN.json            # xem thử
//   npx tsx scripts/video-shcn/dang-video-shcn.mts content/shcn-video/<lop>-tuan-NN.json --apply    # tải + ghi DB
//       [--course-id <id>] [--ban 2]   (--ban: dựng lại trong ngày, bucket không ghi đè)
//
// Cần: đã render (scripts/video-thi-nghiem/ra/<id>.mp4 + <id>.meta.json), tuần đó đã có dòng
// homeroom_weekly_sessions (đăng nội dung tuần bằng skill bien-ban-shcn trước), migration
// 20261130120000_shcn_video_kiem_tra đã chạy. Chạy trên Mac trong tab terminal (sandbox chặn *.supabase.co).
// Ghi lại cùng tuần = thay video + câu hỏi; lượt xem cũ của SV GIỮ NGUYÊN (đã đạt vẫn là đã đạt).
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { createClient } from "@supabase/supabase-js";

const argv = process.argv.slice(2);
const opt = (n: string) => {
  const i = argv.indexOf(n);
  return i >= 0 ? argv[i + 1] : undefined;
};
const APPLY = argv.includes("--apply");
const kbFile = argv.find((a) => a.endsWith(".json"));
if (!kbFile || !fs.existsSync(kbFile)) {
  console.error("Dùng: npx tsx scripts/video-shcn/dang-video-shcn.mts <kich-ban.json> [--apply]");
  process.exit(1);
}
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const kb = JSON.parse(fs.readFileSync(kbFile, "utf8"));
const ra = path.join(root, "scripts/video-thi-nghiem/ra");
const mp4 = path.join(ra, `${kb.id}.mp4`);
const metaFile = path.join(ra, `${kb.id}.meta.json`);
if (!fs.existsSync(mp4) || !fs.existsSync(metaFile)) {
  console.error(`✗ Chưa render: thiếu ${path.relative(root, mp4)} hoặc .meta.json — chạy scripts/video-shcn/dung.py trước`);
  process.exit(1);
}
const meta = JSON.parse(fs.readFileSync(metaFile, "utf8"));

function readEnv(name: string): string | undefined {
  if (process.env[name]) return process.env[name];
  const common = path.resolve(root, execFileSync("git", ["rev-parse", "--git-common-dir"], { cwd: root }).toString().trim());
  for (const dir of [root, path.dirname(common)]) {
    const p = path.join(dir, ".env.local");
    if (!fs.existsSync(p)) continue;
    const m = new RegExp(`^${name}=(.*)$`, "m").exec(fs.readFileSync(p, "utf8"));
    if (m) return m[1].trim().replace(/^["']|["']$/g, "");
  }
}
const ffmpeg = (() => {
  for (const py of [path.join(os.homedir(), ".venvs/video-thi-nghiem/bin/python"), "python3"]) {
    try {
      return execFileSync(py, ["-c", "import imageio_ffmpeg;print(imageio_ffmpeg.get_ffmpeg_exe())"]).toString().trim();
    } catch {}
  }
  return "ffmpeg";
})();

// ---- kiểm file + câu hỏi ----
const kbSize = Math.round(fs.statSync(mp4).size / 1024);
const loi: string[] = [];
if (kbSize > 6144) loi.push(`${kbSize} KB > 6 MB — nén lại`);
if (!(meta.duration_s >= 20 && meta.duration_s <= 95)) loi.push(`thời lượng ${meta.duration_s} s ngoài 20–95 s`);
if (!Array.isArray(meta.questions) || meta.questions.length !== 3) loi.push("cần đúng 3 câu hỏi");
for (const [i, q] of (meta.questions ?? []).entries()) {
  if (q.lua_chon?.length !== 4 || !(q.dap_an >= 0 && q.dap_an <= 3) || !(q.giay >= 0 && q.giay < meta.duration_s))
    loi.push(`câu ${i + 1} sai cấu trúc`);
}
console.log(`video: ${path.basename(mp4)} · ${meta.duration_s} s · ${kbSize} KB · lớp ${kb.lop} · tuần ${kb.tuan}`);
meta.questions?.forEach((q: { hoi: string; lua_chon: string[]; dap_an: number; giay: number }, i: number) =>
  console.log(`  câu ${i + 1} (xem lại ${q.giay}s): ${q.hoi} → ${"ABCD"[q.dap_an]}. ${q.lua_chon[q.dap_an]}`),
);
if (loi.length) {
  for (const l of loi) console.error("✗ " + l);
  process.exit(1);
}

// ---- ảnh bìa: khung mở đầu (giây 2), không lộ nội dung câu hỏi ----
const bia = path.join(os.tmpdir(), `${kb.id}-bia.webp`);
try {
  execFileSync(ffmpeg, ["-y", "-loglevel", "error", "-ss", "2", "-i", mp4, "-frames:v", "1", "-vf", "scale=720:-2", "-quality", "70", bia], {
    stdio: ["ignore", "ignore", "pipe"],
  });
} catch {
  const png = bia.replace(/\.webp$/, ".png");
  execFileSync(ffmpeg, ["-y", "-loglevel", "error", "-ss", "2", "-i", mp4, "-frames:v", "1", "-vf", "scale=720:-2", png]);
  execFileSync("cwebp", ["-quiet", "-q", "70", png, "-o", bia]);
}
const ngay = new Date().toISOString().slice(0, 10).replace(/-/g, "");
const ten = `${kb.id}-${ngay}${opt("--ban") ? `-${opt("--ban")}` : ""}`;
const BUCKET = "lesson-clips";
console.log(`đích: ${BUCKET}/shcn/${ten}.mp4 + .webp (ảnh bìa ${Math.round(fs.statSync(bia).size / 1024)} KB)`);

const url = readEnv("NEXT_PUBLIC_SUPABASE_URL");
const key = readEnv("SUPABASE_SERVICE_ROLE_KEY");
if (!url || !key) {
  console.error("✗ thiếu NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY trong .env.local");
  process.exit(1);
}
const sb = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });

// ---- tìm khoá chủ nhiệm + dòng tuần ----
let courseId = Number(opt("--course-id") ?? NaN);
if (!courseId) {
  const { data, error } = await sb
    .from("course_offerings")
    .select("id, name, class_label, subjects!inner(code)")
    .eq("subjects.code", "gddd-ptnn");
  if (error) throw error;
  const k = String(kb.lop).trim().toLowerCase();
  const m = (data ?? []).filter((r) => r.class_label?.toLowerCase() === k || r.name?.toLowerCase() === k);
  if (m.length !== 1) {
    console.error(`✗ ${m.length} lớp khớp "${kb.lop}" — dùng --course-id (${(data ?? []).map((r) => `${r.class_label || r.name}=${r.id}`).join(", ")})`);
    process.exit(1);
  }
  courseId = m[0].id;
}
const { data: ses, error: sesErr } = await sb
  .from("homeroom_weekly_sessions")
  .select("id, week_no, met_on")
  .eq("course_id", courseId)
  .eq("week_no", Number(kb.tuan))
  .maybeSingle();
if (sesErr) throw sesErr;
if (!ses) {
  console.error(`✗ Khoá ${courseId} chưa có tuần ${kb.tuan} trong homeroom_weekly_sessions — đăng nội dung tuần (bien-ban-shcn) trước`);
  process.exit(1);
}
console.log(`khoá ${courseId} · tuần ${ses.week_no} · session ${ses.id}`);
if (!APPLY) {
  console.log("(xem thử — thêm --apply để tải lên và ghi DB)");
  process.exit(0);
}

async function tai(local: string, dst: string, contentType: string): Promise<string> {
  const { error } = await sb.storage.from(BUCKET).upload(dst, fs.readFileSync(local), { contentType, cacheControl: "31536000", upsert: false });
  if (error) throw new Error(`${dst}: ${error.message}`);
  return sb.storage.from(BUCKET).getPublicUrl(dst).data.publicUrl;
}
const videoUrl = await tai(mp4, `shcn/${ten}.mp4`, "video/mp4");
const posterUrl = await tai(bia, `shcn/${ten}.webp`, "image/webp");
const head = await fetch(videoUrl, { method: "HEAD" });
const { error: upErr } = await sb.from("homeroom_week_videos").upsert(
  { session_id: ses.id, video_url: videoUrl, poster_url: posterUrl, duration_s: meta.duration_s, questions: meta.questions, updated_at: new Date().toISOString() },
  { onConflict: "session_id" },
);
if (upErr) throw upErr;
const { data: lai } = await sb.from("homeroom_week_videos").select("session_id, video_url, questions").eq("session_id", ses.id).single();
console.log(`✓ video: ${videoUrl} (HEAD ${head.status})`);
console.log(`✓ ghi homeroom_week_videos session ${lai?.session_id}: ${lai?.questions?.length} câu`);
