import { readFileSync } from "node:fs";
import { join } from "node:path";
import { readBaiDoc } from "@/lib/shcn/bai-doc-server";
import DevBaiDoc from "./DevBaiDoc";

// Xem thử bài đọc SHCN dạng thẻ + câu tự chấm, không cần DB (chấm giả ngay trên máy).
//   /dev/shcn-bai-doc?bai=hk1/b02        sinh viên
//   /dev/shcn-bai-doc?bai=hk1/b02&gv=1   giáo viên (hiện đáp án)
// Đáp án chỉ đọc lúc chạy `npm run dev`: bản build (site tĩnh, /dev cũng được xuất ra) KHÔNG chứa file câu hỏi.
export default function Page() {
  if (process.env.NODE_ENV !== "development") return <main className="p-6 text-sm">Trang chỉ dùng ở máy dev.</main>;
  const docs = ["hk1/b02"].map((key) => {
    const [hk, bai] = key.split("/");
    const doc = readBaiDoc(hk, bai)!;
    const cau = JSON.parse(readFileSync(join(process.cwd(), "content", "shcn-3-nam", hk, `${bai}.cau-hoi.json`), "utf8")).cau_hoi;
    return { key, ten: doc.ten, doan: doc.doan, cau };
  });
  return <DevBaiDoc docs={docs} />;
}
