import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Cog, Factory, Medal, NotebookPen, Sigma, Wrench, Zap, type LucideIcon } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import duLieu from "@/public/du-lieu/cttc-hoc-phan.json";

export const metadata: Metadata = {
  title: "CTTC — Không gian học tập",
  description: "Gia công CNC, Tiện – Phay truyền thống và các học phần cơ khí dành cho sinh viên CTTC.",
};

// Luồng CTTC tách riêng khỏi THPT, màu nhấn cam như thẻ "Sinh viên CTTC" ở trang chủ.
// Danh sách học phần lấy từ public/du-lieu/cttc-hoc-phan.json — nguồn duy nhất, web Khoa Cơ khí đọc cùng file (30/11/2026).
const ICON: Record<string, LucideIcon> = {
  cog: Cog,
  wrench: Wrench,
  factory: Factory,
  zap: Zap,
  book: BookOpen,
  sigma: Sigma,
  medal: Medal,
  notebook: NotebookPen,
};

type HocPhan = (typeof duLieu.hocPhan)[number] & { sapMo?: boolean };

/** Học phần đang mở trước, "Sắp mở" xuống cuối nhóm. */
function hocPhanCuaNhom(id: string): HocPhan[] {
  const ds = (duLieu.hocPhan as HocPhan[]).filter((h) => h.nhom === id);
  return [...ds.filter((h) => !h.sapMo), ...ds.filter((h) => h.sapMo)];
}

function TheHocPhan({ h }: { h: HocPhan }) {
  const Icon = ICON[h.icon] ?? BookOpen;
  const body = (
    <>
      <span className="hub-tile">
        <Icon size={22} />
      </span>
      <span className="hub-card-body">
        <span className="hub-card-title">
          {h.ten}
          {h.sapMo && <span className="hub-tag">Sắp mở</span>}
          {!h.sapMo && h.vaoHoc === "co-duyet" && <span className="hub-tag hub-tag--duyet">Có duyệt</span>}
        </span>
        <span className="hub-card-desc">{h.moTa}</span>
      </span>
      <ArrowRight size={18} />
    </>
  );
  return h.duongDan && !h.sapMo ? (
    <Link href={h.duongDan} className="hub-card">
      {body}
    </Link>
  ) : (
    <div className="hub-card is-soon" aria-disabled>
      {body}
    </div>
  );
}

export default function CttcHubPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen w-full pt-[76px]">
        <div className="lesson-shell lesson-shell--cttc">
          <div className="lesson-main lesson-main--single">
            <header className="lesson-head">
              <p className="lesson-eyebrow">Sinh viên CTTC</p>
              <h1>
                Chọn học phần để <span className="text-gradient--warm">vào xưởng.</span>
              </h1>
              <p className="lesson-lead">
                Đăng nhập bằng tài khoản sinh viên để điểm danh, làm bài và theo dõi tiến độ. Học phần ghi “Có duyệt”:
                gửi yêu cầu vào lớp, giảng viên duyệt rồi mới vào học.
              </p>
            </header>
            {duLieu.nhom.map((n) => {
              const ds = hocPhanCuaNhom(n.id);
              if (ds.length === 0) return null;
              return (
                <section key={n.id} className="hub-group" aria-labelledby={`nhom-${n.id}`}>
                  <h2 id={`nhom-${n.id}`} className="hub-group-title">
                    {n.ten}
                  </h2>
                  <p className="hub-group-sub">{n.moTa}</p>
                  <div className="hub-grid">
                    {ds.map((h) => (
                      <TheHocPhan key={h.ma} h={h} />
                    ))}
                  </div>
                </section>
              );
            })}
            <p className="hub-switch">
              Bạn là học sinh THPT · THCS?
              <Link href="/lop-hoc" className="lesson-link">
                Sang không gian THPT <ArrowRight size={14} />
              </Link>
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
