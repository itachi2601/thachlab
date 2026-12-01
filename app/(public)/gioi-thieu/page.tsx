import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ParentIntro from "@/components/home/ParentIntro";
import AboutFounder from "@/components/home/AboutFounder";
import Features from "@/components/home/Features";
import ExamSamples from "@/components/home/ExamSamples";
import Testimonials from "@/components/home/Testimonials";
import TrialSignup from "@/components/home/TrialSignup";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Thầy Thạch dạy Vật lí lớp 10, 11, 12 tại TP.HCM",
  description:
    "Học thêm Vật lí lớp 10 11 12 TP.HCM cùng thầy Thạch: con dự đoán trước khi học, giáo viên chữa bài từng bước, trợ giảng theo dõi từng học sinh. Đăng ký học thử 2 buổi miễn phí.",
  alternates: { canonical: "/gioi-thieu" },
  openGraph: {
    title: "Thầy Thạch dạy Vật lí lớp 10, 11, 12 tại TP.HCM | ThachLab",
    description:
      "Học thêm Vật lí lớp 10 11 12 TP.HCM: cách thầy Thạch dạy, lời nhắn từ học trò và đăng ký học thử 2 buổi miễn phí.",
    url: `${SITE_URL}/gioi-thieu`,
    type: "website",
  },
};

// Các khối giới thiệu tách khỏi trang chủ (K1, 14/10/2026): trang chủ chỉ giữ việc HS/phụ huynh cần làm ngay (N2, B2).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Vật lí lớp 10–12 — thầy Thạch",
  description: "Học thêm Vật lí THPT theo chương trình 2018, có trợ giảng theo dõi từng học sinh trên ThachLab.",
  provider: { "@type": "Person", name: "Ngô Diệu Thạch", url: `${SITE_URL}/gioi-thieu` },
  areaServed: "TP.HCM",
  inLanguage: "vi",
};

export default function GioiThieuPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Navbar />
      {/* parent-page (P1, P2): nâng sàn cỡ chữ + tương phản cho cả trang; 5 khối dưới chỉ dùng ở trang này. */}
      <main className="parent-page pt-16">
        <ParentIntro />
        <AboutFounder />
        <Testimonials />
        <TrialSignup />
        <Features />
        <ExamSamples />
      </main>
      <Footer />
    </>
  );
}
