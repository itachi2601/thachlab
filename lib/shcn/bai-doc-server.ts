// Đọc bản sinh viên của bài SHCN lúc build (Server Component) — chỉ file .sv.md.
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { findBaiDoc, type BaiDoc } from "./bai-doc";

const SRC = join(process.cwd(), "content", "shcn-3-nam");

/** Loại thẻ theo tiêu đề "## …" — khung chung của 95 bài: Chuyện → 3 điều → Làm ngay → Việc tuần này → Tự kiểm tra. */
export type LoaiDoan = "chuyen" | "nho" | "lam" | "viec" | "tu_kiem_tra" | "doc_them" | "giup" | "khac";

export function loaiDoan(tieuDe: string, thuTu: number): LoaiDoan {
  const t = tieuDe.trim();
  if (/^Chuyện/i.test(t)) return "chuyen";
  if (/^3 điều/i.test(t)) return "nho";
  if (/^Làm ngay/i.test(t)) return "lam";
  if (/^Việc tuần này/i.test(t)) return "viec";
  if (/^Tự kiểm tra/i.test(t)) return "tu_kiem_tra";
  if (/^Đọc thêm/i.test(t)) return "doc_them";
  if (/^Cần giúp/i.test(t)) return "giup";
  return thuTu === 0 ? "chuyen" : "khac";
}

export interface DoanBai {
  /** id neo trong trang ("chuyen", "nho"…); trùng loại thì thêm số. */
  id: string;
  loai: LoaiDoan;
  tieu_de: string;
  html: string;
}

/** Bảng Markdown → gắn data-label cho từng ô để CSS xếp dọc ở màn hẹp (H2). */
function ganNhanBang(html: string): string {
  return html.replace(/<table>([\s\S]*?)<\/table>/g, (whole, inner: string) => {
    const heads = [...inner.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => m[1].replace(/<[^>]+>/g, "").trim());
    const body = inner.replace(/<tr>([\s\S]*?)<\/tr>/g, (row, cells: string) => {
      if (!cells.includes("<td")) return row;
      let i = 0;
      return `<tr>${cells.replace(/<td([^>]*)>/g, (_m, attrs: string) => {
        const label = (heads[i++] ?? "").replace(/"/g, "&quot;");
        return `<td${attrs} data-label="${label}">`;
      })}</tr>`;
    });
    return `<div class="shcn-table-wrap"><table class="shcn-table-stack">${body}</table></div>`;
  });
}

function toHtml(md: string): string {
  return ganNhanBang(marked.parse(md, { gfm: true, breaks: false }) as string);
}

export function coCauHoi(hk: string, bai: string): boolean {
  return existsSync(join(SRC, hk, `${bai}.cau-hoi.json`));
}

export function readBaiDoc(
  hk: string,
  bai: string,
): (BaiDoc & { muc_tieu: string; doan: DoanBai[] }) | null {
  const meta = findBaiDoc(`${hk}/${bai}`);
  if (!meta || !/^hk\d$/.test(hk) || !/^b\d\d$/.test(bai)) return null;
  const { content } = matter(readFileSync(join(SRC, hk, `${bai}.sv.md`), "utf8"));
  // Bỏ tiêu đề "# …" (trang tự in tiêu đề — N4) và tách câu mục tiêu in nghiêng ngay sau nó.
  let body = content.replace(/^\s*# .*\n/, "");
  let muc_tieu = "";
  const goal = body.match(/^\s*\*([^*\n]+)\*\s*\n/);
  if (goal) {
    muc_tieu = goal[1].trim();
    body = body.slice(goal[0].length);
  }
  // Cắt theo "## …" thành từng thẻ (N5, C4); phần trước tiêu đề đầu tiên (nếu có) gộp vào thẻ đầu.
  const parts = body.split(/^## +/m);
  const truoc = parts.shift()?.trim() ?? "";
  const dem = new Map<string, number>();
  const doan: DoanBai[] = parts.map((part, idx) => {
    const nl = part.indexOf("\n");
    const tieu_de = (nl < 0 ? part : part.slice(0, nl)).trim();
    const md = (idx === 0 && truoc ? `${truoc}\n\n` : "") + (nl < 0 ? "" : part.slice(nl + 1));
    const loai = loaiDoan(tieu_de, idx);
    const n = (dem.get(loai) ?? 0) + 1;
    dem.set(loai, n);
    return { id: n === 1 ? loai : `${loai}-${n}`, loai, tieu_de, html: toHtml(md) };
  });
  return { ...meta, muc_tieu, doan };
}
