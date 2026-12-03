/**
 * Lấy hình của một câu để gửi kèm cho AI kiểm đề (`check-exam`). Trước đây AI chỉ nhận chữ, hình bị thay bằng
 * "[có hình]" nên câu đọc số liệu từ đồ thị luôn bị báo "không thấy hình".
 *
 * Mọi hình (ảnh Storage, data URI, `<svg>` nội tuyến) được vẽ lại trên canvas trong trình duyệt thành PNG/JPEG
 * rộng ≤ MAX_W — API của Claude không nhận SVG. Ảnh https không vẽ được (CORS) thì gửi URL để API tự tải.
 * Bỏ ảnh công thức (`class="eq"`, rộng < 120px) vì nội dung đã có trong chữ.
 */
import type { ExamQuestion } from "@/features/exams/types";

export type AiImage = { mediaType: "image/png" | "image/jpeg"; data: string } | { url: string };

const MAX_PER_QUESTION = 3;
const MAX_W = 1000;
const MIN_SVG_W = 800; // SVG nhỏ phóng lên cho nét/chữ đọc rõ
const MAX_B64 = 600_000; // PNG lớn hơn thì chuyển JPEG

function figureSources(html: string): string[] {
  if (!html || !/<(img|svg)\b/i.test(html)) return [];
  const doc = new DOMParser().parseFromString(`<div>${html}</div>`, "text/html");
  const out: string[] = [];
  for (const el of Array.from(doc.querySelectorAll("img, svg"))) {
    if (el.tagName.toLowerCase() === "svg") {
      if (el.parentElement?.closest("svg")) continue;
      const svg = el.cloneNode(true) as Element;
      if (!svg.getAttribute("xmlns")) svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      // currentColor không có màu cha khi vẽ riêng → ép đen
      const xml = new XMLSerializer().serializeToString(svg).replace(/currentColor/g, "#000");
      out.push(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}`);
    } else {
      const src = el.getAttribute("src") ?? "";
      const w = Number(el.getAttribute("width") ?? "");
      if (!src || /\beq\b/.test(el.getAttribute("class") ?? "") || (w > 0 && w < 120)) continue;
      out.push(src);
    }
  }
  return out;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (/^https?:/i.test(src)) img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("không tải được hình"));
    img.src = src;
  });
}

async function rasterize(src: string): Promise<AiImage | null> {
  const isSvg = src.startsWith("data:image/svg") || /\.svg(\?|$)/i.test(src);
  try {
    const img = await loadImage(src);
    let w = img.naturalWidth || 600;
    let h = img.naturalHeight || 400;
    const scale = Math.min(MAX_W / w, isSvg ? Math.max(1, MIN_SVG_W / w) : 1);
    w = Math.round(w * scale);
    h = Math.round(h * scale);
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
    let url = canvas.toDataURL("image/png");
    let mediaType: "image/png" | "image/jpeg" = "image/png";
    if (url.length > MAX_B64) {
      url = canvas.toDataURL("image/jpeg", 0.85);
      mediaType = "image/jpeg";
    }
    return { mediaType, data: url.slice(url.indexOf(",") + 1) };
  } catch {
    // canvas bị "tainted" (ảnh ngoài không cho CORS) → để API tự tải URL
    return /^https:/i.test(src) && !isSvg ? { url: src } : null;
  }
}

/** Hình của câu `q` theo thứ tự xuất hiện (đề → phương án/ý → lời giải), tối đa MAX_PER_QUESTION. */
export async function questionImagesForAi(q: ExamQuestion, fixSrc: (html: string) => string = (h) => h): Promise<AiImage[]> {
  const parts = q.dan ? [q.dan, q.question] : [q.question];
  if (q.type === "multiple_choice") parts.push(...q.options);
  else if (q.type === "true_false") parts.push(...q.statements.map((s) => s.text));
  parts.push(q.explanation);
  const srcs = parts.flatMap((p) => figureSources(fixSrc(p ?? ""))).slice(0, MAX_PER_QUESTION);
  const imgs = await Promise.all(srcs.map(rasterize));
  return imgs.filter((x): x is AiImage => x !== null);
}
