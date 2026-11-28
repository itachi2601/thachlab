// Dựng SVG "hình dưới đề" (cong_cu của bài tập mẫu, lớp 0 = chỉ dữ kiện đề) cho sách in.
// Dùng: tsx book/hinh-de.tsx <file json vào> → in JSON {khoá: svg}. Đầu vào: {khoá: cong_cu}.
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Hinh } from "@/components/lessons/cong-cu/GiaiCungHinh";

const vao = JSON.parse(readFileSync(process.argv[2], "utf8")) as Record<string, unknown>;
const ra: Record<string, string> = {};
for (const [k, tool] of Object.entries(vao)) {
  try {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ra[k] = renderToStaticMarkup(createElement(Hinh, { tool: tool as any, layer: 0, step: 0 }));
  } catch (e) {
    ra[k] = "";
    console.error("! không dựng được hình", k, (e as Error).message);
  }
}
process.stdout.write(JSON.stringify(ra));
