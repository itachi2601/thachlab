import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SemesterReviewBrowser from "@/components/de-thi/SemesterReviewBrowser";
import { readExamIndex } from "@/components/de-thi/exam-index.server";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Đề ôn tập học kì Vật lý theo lớp",
  description:
    "Đề giữa kì, cuối kì môn Vật lý lớp 10, 11, 12 xếp theo học kì. Mỗi đề có mã đề để giáo viên giao bài, học sinh nhập mã là vào làm.",
  alternates: { canonical: "/de-thi/on-hoc-ki" },
  openGraph: {
    title: "Đề ôn tập học kì Vật lý — ThachLab",
    description: "Đề giữa kì, cuối kì Vật lý theo lớp và học kì, có mã đề để giao bài.",
    url: `${SITE_URL}/de-thi/on-hoc-ki`,
    type: "website",
  },
};

export default function OnHocKiPage() {
  // Chỉ đề giữa kì / cuối kì có ghi học kì; đề thi thử tốt nghiệp vẫn ở /de-thi. Đề không ghi học kì
  // (8 đề lớp 11 lúc làm: "Kiểm tra nhanh — Bài 16…", "Đề kiểm tra") là đề kiểm tra bài lọt kệ, không phải đề ôn kì.
  const exams = readExamIndex().filter((e) => (e.shelf === "giua-ki" || e.shelf === "cuoi-ki") && e.term);
  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-screen w-full max-w-5xl px-4 pb-20 pt-28 sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">Đề ôn tập học kì</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink">
          Chọn lớp và học kì. Mỗi đề có một <strong>mã đề</strong>: học sinh vào mục{" "}
          <Link href="/quet-ma" className="font-semibold text-primary underline underline-offset-2">
            Quét mã
          </Link>
          , nhập mã đề để mở đúng đề được giao.
        </p>
        <div className="mt-8">
          {exams.length > 0 ? (
            <SemesterReviewBrowser exams={exams} />
          ) : (
            <p className="text-base text-ink">Danh sách đề đang được cập nhật. Vui lòng quay lại sau.</p>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
