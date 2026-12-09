"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import LeHoiLogoIcon from "@/components/layout/LeHoiLogoIcon";
import RuyBangLe from "@/components/home/RuyBangLe";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronRight, ClipboardList, Dumbbell, Gamepad2, HeartPulse, ListChecks, KeyRound, LayoutDashboard, LogOut, Menu, QrCode, ShieldCheck, Target, User, Users, X } from "lucide-react";
import { canUseSucKhoe } from "@/lib/suc-khoe/modules";
import { useAuth, useAuthSnapshot } from "@/components/auth/auth-context";
import { tabBarShownOn } from "@/components/layout/MobileTabBar";
import ThemeToggle from "@/components/layout/ThemeToggle";
import NotificationBell from "@/components/layout/NotificationBell";
import Avatar from "@/components/ui/Avatar";

// các đường dẫn thuộc luồng CTTC (dưới /lop-hoc nhưng là hub riêng)
const CTTC_PATHS = ["/lop-hoc/cttc", "/lop-hoc/cnc", "/lop-hoc/tien-phay", "/lop-hoc/avcn"];

// Mục "Phụ huynh" chỉ hiện với khách và học sinh: phụ huynh đã có mục "Kết quả của con" trong menu
// tài khoản, giáo viên/admin không dùng trang đó — thêm cho mọi role sẽ chật thanh điều hướng.
type NavLink = { label: string; href: string; audience?: "guest-student" };

const links: NavLink[] = [
  { label: "THPT – THCS", href: "/lop-hoc" },
  { label: "Đề thi các năm", href: "/de-thi" },
  { label: "CTTC", href: "/lop-hoc/cttc" },
  { label: "Đăng ký học", href: "/khoa-hoc" },
  { label: "Phụ huynh", href: "/phu-huynh", audience: "guest-student" },
];

// Gom vào mục "Thêm" trên desktop (N2: ≤4 lựa chọn/vùng); menu mobile vẫn liệt kê đủ.
const MORE_LINKS: NavLink[] = [
  { label: "Thư viện mô phỏng", href: "/mo-phong" },
  { label: "Vật lý quanh ta", href: "/blog/#vat-ly-quanh-ta" },
  { label: "Tin tức", href: "/tin-tuc" },
  { label: "Giới thiệu", href: "/gioi-thieu" },
  { label: "Liên hệ", href: "/#contact" },
];

// Vào nhanh từng lớp (menu thả xuống dưới "THPT – THCS" trên desktop, hàng chip trong menu mobile) —
// học sinh quay lại hằng ngày vào thẳng lớp mình từ mọi trang, không qua /lop-hoc.
const THPT_QUICK_LINKS = [
  { label: "KHTN 9", href: "/lop-hoc/khtn-9" },
  { label: "Vật lý 10", href: "/lop-hoc/lop-10" },
  { label: "Vật lý 11", href: "/lop-hoc/lop-11" },
  { label: "Vật lý 12", href: "/lop-hoc/lop-12" },
  { label: "Thi chuyên & HSG", href: "/lop-hoc/khtn-9?subject=hsg-vat-ly" },
  { label: "Học sinh giỏi Giải toán trên máy tính cầm tay", href: "/lop-hoc/casio-vat-ly" },
];

export default function Navbar() {
  const live = useAuth();
  const snap = useAuthSnapshot();
  // Trang công khai không có Provider cho đến khi PublicAuthGate nạp xong:
  // dùng ảnh phiên vừa đăng nhập để thanh hiện tên ngay, không nháy nút "Đăng nhập".
  const session = live.session ?? snap.session;
  const profile =
    live.profile ??
    (live.session && snap.session && live.session.user.id !== snap.session.user.id ? null : snap.profile);
  const signOut = live.session ? live.signOut : snap.signOut;
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  // Lưu pathname trước đó để đóng menu ngay trong render khi đổi trang (không dùng effect).
  const [prevPathname, setPrevPathname] = useState(pathname);
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const mobileToggleRef = useRef<HTMLButtonElement>(null);
  const moreRef = useRef<HTMLLIElement>(null);
  const isStaff = profile?.role === "admin" || profile?.role === "instructor";
  const isTa = profile?.role === "tro_giang";
  const showParentLink = !session || profile?.role === "student";
  const navLinks = links.filter((link) => link.audience !== "guest-student" || showParentLink);
  // Thanh đáy đã có Lớp học: khi nó hiện thì menu ☰ bỏ hàng "THPT – THCS" (giữ chip vào nhanh từng lớp).
  const tabBarShown = tabBarShownOn(pathname);
  const mobileLinks = [...navLinks.slice(0, 3), ...MORE_LINKS.slice(0, 2), ...navLinks.slice(3), ...MORE_LINKS.slice(2)];

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
  }

  useEffect(() => {
    if (!accountMenuOpen) return;
    function onClickOutside(event: MouseEvent) {
      if (accountMenuRef.current && !accountMenuRef.current.contains(event.target as Node)) setAccountMenuOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [accountMenuOpen]);

  // Menu mobile: đóng khi bấm ra ngoài, nhấn Escape, hoặc đổi trang.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    function onClickOutside(event: MouseEvent) {
      const t = event.target as Node;
      if (mobileMenuRef.current?.contains(t) || mobileToggleRef.current?.contains(t)) return;
      setMobileMenuOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [mobileMenuOpen]);

  // Escape đóng mọi menu; với dropdown "Thêm" (mở bằng hover/focus) thì bỏ focus để đóng.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setMobileMenuOpen(false);
      setAccountMenuOpen(false);
      const active = document.activeElement as HTMLElement | null;
      if (active && (moreRef.current?.contains(active))) active.blur();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header data-site-navbar className="fixed inset-x-0 top-0 z-50 border-b border-line bg-panel-deep/90 backdrop-blur-md">
      <RuyBangLe />
      <nav className="relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4 lg:px-8">
        <Link prefetch={false} href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-bold text-white font-display">
            T
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-ink">
            Thach<span className="text-[#3B82F6]">Lab</span>
          </span>
          <LeHoiLogoIcon />
        </Link>

        <ul className="hidden items-center gap-5 lg:flex xl:gap-8">
          {navLinks.map((link) => {
            const hasQuick = link.href === "/lop-hoc";
            return (
              <li key={link.href} className={hasQuick ? "group relative" : undefined}>
                <Link prefetch={false}
                  href={link.href}
                  className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium text-ink transition-colors hover:text-primary"
                >
                  {link.label}
                  {hasQuick && (
                    <ChevronDown size={14} className="text-slate-500 transition-transform group-hover:rotate-180" />
                  )}
                </Link>
                {hasQuick && (
                  // pt-3 làm "cầu" để chuột đi từ chữ xuống menu không bị đóng; hiện khi hover hoặc focus (bàn phím).
                  <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    <ul className="w-52 overflow-hidden rounded-ui-md border border-line bg-panel/95 p-1.5 shadow-2xl shadow-black/50">
                      {THPT_QUICK_LINKS.map((q) => (
                        <li key={q.href}>
                          <Link prefetch={false}
                            href={q.href}
                            className="flex items-center justify-between rounded-ui-md px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-2 hover:text-primary"
                          >
                            {q.label}
                            <ChevronRight size={15} className="text-slate-500" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </li>
            );
          })}
          <li ref={moreRef} className="group relative">
            <button
              type="button"
              aria-haspopup="menu"
              className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-medium text-ink transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]"
            >
              Thêm
              <ChevronDown size={14} className="text-slate-500 transition-transform group-hover:rotate-180 group-focus-within:rotate-180" />
            </button>
            <div className="invisible absolute right-0 top-full pt-3 opacity-0 transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="w-48 overflow-hidden rounded-ui-md border border-line bg-panel/95 p-1.5 shadow-2xl shadow-black/50">
                {MORE_LINKS.map((q) => (
                  <li key={q.href}>
                    <Link prefetch={false}
                      href={q.href}
                      className="flex items-center justify-between whitespace-nowrap rounded-ui-md px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-2 hover:text-primary"
                    >
                      {q.label}
                      <ChevronRight size={15} className="text-slate-500" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden sm:inline-flex">
            <ThemeToggle />
          </span>
          {/* Mọi học sinh/sinh viên (THPT và CTTC) đều quét mã được — đề kiểm tra chương của
              CTTC (AVCN) cũng có mã QR chiếu ở trang bài (22/10/2026). */}
          {profile?.role === "student" && (
            <Link prefetch={false}
              href="/quet-ma"
              aria-label="Quét mã QR vào lớp"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface-2 hover:text-primary"
            >
              <QrCode size={20} />
            </Link>
          )}
          <NotificationBell />
          {session ? (
            <div className="relative" ref={accountMenuRef}>
              <button
                type="button"
                aria-expanded={accountMenuOpen}
                aria-haspopup="menu"
                aria-label="Tài khoản"
                onClick={() => setAccountMenuOpen((open) => !open)}
                className="flex h-11 w-11 items-center justify-center gap-2 rounded-full bg-primary/15 text-sm font-semibold text-[#3B82F6] transition-colors hover:bg-primary/25 sm:w-auto sm:py-1.5 sm:pl-1.5 sm:pr-4"
              >
                <Avatar url={profile?.avatar_url} name={profile?.full_name} size={26} />
                <span className="hidden sm:inline">{profile?.full_name?.split(" ").pop() ?? "Tài khoản"}</span>
                <ChevronDown size={15} className={`hidden transition-transform sm:inline ${accountMenuOpen ? "rotate-180" : ""}`} />
              </button>
              {accountMenuOpen && (
                <div
                  role="menu"
                  className="absolute right-0 top-[calc(100%+8px)] w-56 overflow-hidden rounded-ui-md border border-line bg-panel/95 p-1.5 shadow-2xl shadow-black/50"
                >
                  <Link prefetch={false}
                    href="/tai-khoan"
                    onClick={() => setAccountMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-ui-md px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-2 hover:text-primary"
                  >
                    {/* Cùng tên với tab "Hôm nay" trên thanh đáy điện thoại (17/10/2026, N1). */}
                    <User size={16} /> {profile?.role === "student" && profile.track !== "cttc" ? "Hôm nay" : "Tài khoản của tôi"}
                  </Link>
                  {profile?.role === "student" && (
                    <Link prefetch={false}
                      href="/tai-khoan/them"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-ui-md px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-2 hover:text-primary"
                    >
                      <User size={16} /> {profile.track === "cttc" ? "Hồ sơ tài khoản" : "Hồ sơ và nhắc học"}
                    </Link>
                  )}
                  {profile?.role === "parent" && (
                    <Link prefetch={false}
                      href="/phu-huynh"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-ui-md px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-2 hover:text-primary"
                    >
                      <Users size={16} /> Kết quả của con
                    </Link>
                  )}
                  {profile?.role === "student" && profile.track !== "cttc" && (
                    <Link prefetch={false}
                      href="/luyen-tap"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-ui-md px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-2 hover:text-primary"
                    >
                      <Dumbbell size={16} /> Luyện tập
                    </Link>
                  )}
                  {!isStaff && profile?.role !== "parent" && (
                    <Link prefetch={false}
                      href="/lop-hoc/ket-qua"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-ui-md px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-2 hover:text-primary"
                    >
                      <Target size={16} /> Bài đã làm & kết quả
                    </Link>
                  )}
                  {isStaff && profile?.admin_area !== "thpt" && (
                    <Link prefetch={false}
                      href="/dashboard"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-ui-md px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-2 hover:text-primary"
                    >
                      <LayoutDashboard size={16} /> Dashboard giáo viên · CTTC
                    </Link>
                  )}
                  {isStaff && profile?.admin_area !== "cttc" && (
                    <Link prefetch={false}
                      href="/dashboard-thpt"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-ui-md px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-2 hover:text-primary"
                    >
                      <LayoutDashboard size={16} /> Dashboard giáo viên · THPT
                    </Link>
                  )}
                  {/* Mục Sức khỏe — bản thử, vai trò được mở ở lib/suc-khoe/modules.ts */}
                  {canUseSucKhoe(profile?.role) && (
                    <Link prefetch={false}
                      href="/suc-khoe"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-ui-md px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-2 hover:text-primary"
                    >
                      <HeartPulse size={16} /> Sức khỏe
                    </Link>
                  )}
                  {/* Trợ giảng trước đây phải tự gõ /tro-giang mới vào được khu làm việc của mình. */}
                  {isTa && (
                    <Link prefetch={false}
                      href="/dashboard-thpt"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-ui-md px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-2 hover:text-primary"
                    >
                      <LayoutDashboard size={16} /> Quản lớp · THPT
                    </Link>
                  )}
                  {profile?.role === "tro_giang" && (
                    <Link prefetch={false}
                      href="/tro-giang"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-ui-md px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-2 hover:text-primary"
                    >
                      <ClipboardList size={16} /> Khu trợ giảng
                    </Link>
                  )}
                  {(isStaff || isTa) && (
                    <Link prefetch={false}
                      href="/tro-giang/do-vui"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-ui-md px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-2 hover:text-primary"
                    >
                      <Gamepad2 size={16} /> Hoạt động lớp học
                    </Link>
                  )}
                  {(isStaff || isTa) && (
                    <Link prefetch={false}
                      href="/tro-giang/on-tap"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-ui-md px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-2 hover:text-primary"
                    >
                      <ListChecks size={16} /> Ôn tập theo chặng
                    </Link>
                  )}
                  {profile?.role === "admin" && (
                    <Link prefetch={false}
                      href="/quan-tri"
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-ui-md px-3.5 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary-soft"
                    >
                      <ShieldCheck size={16} /> Quản trị
                    </Link>
                  )}
                  <Link prefetch={false}
                    href="/tai-khoan/doi-mat-khau"
                    onClick={() => setAccountMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-ui-md px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-2 hover:text-primary"
                  >
                    <KeyRound size={16} /> Đổi mật khẩu
                  </Link>
                  <button
                    type="button"
                    onClick={() => { setAccountMenuOpen(false); void signOut().then(() => router.push("/")); }}
                    className="flex w-full items-center gap-2.5 rounded-ui-md px-3.5 py-2.5 text-left text-sm font-semibold text-red-300 transition-colors hover:bg-red-500/10"
                  >
                    <LogOut size={16} /> Đăng xuất
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link prefetch={false}
                href="/dang-nhap"
                className="inline-flex min-h-11 shrink-0 items-center justify-center whitespace-nowrap rounded-ui-md border border-blue-400/40 bg-blue-500/10 px-3.5 py-2 text-sm font-semibold text-ink transition-colors hover:border-blue-400/70 hover:bg-blue-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] sm:px-4"
              >
                Đăng nhập
              </Link>
              <Link prefetch={false}
                href="/dang-ky"
                className="hidden min-h-11 items-center whitespace-nowrap rounded-ui-md bg-primary px-3.5 text-sm font-semibold text-white shadow-sm shadow-blue-900/30 transition-transform hover:-translate-y-0.5 hover:bg-primary-dark sm:inline-flex sm:px-5"
              >
                Đăng ký
              </Link>
            </>
          )}

          <button
            type="button"
            ref={mobileToggleRef}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-main-navigation"
            aria-label={mobileMenuOpen ? "Đóng menu điều hướng" : "Mở menu điều hướng"}
            onClick={() => setMobileMenuOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-ui-md border border-line bg-surface-2 text-ink transition-colors hover:bg-primary-soft hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] lg:hidden"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div
            id="mobile-main-navigation"
            ref={mobileMenuRef}
            className="absolute left-3 right-3 top-[calc(100%+8px)] max-h-[calc(100dvh-80px)] overflow-y-auto rounded-ui-md border border-line bg-panel p-2 shadow-2xl shadow-black/50 lg:hidden"
          >
            <ul className="grid gap-1">
              {mobileLinks.map((link) => {
                const inCttc = CTTC_PATHS.some((path) => pathname.startsWith(path));
                const isActive =
                  link.href !== "/" &&
                  !link.href.startsWith("/#") &&
                  pathname.startsWith(link.href) &&
                  // hai luồng riêng: /lop-hoc/cttc, /cnc, /tien-phay không tính cho mục THPT
                  (link.href !== "/lop-hoc" || !inCttc);

                return (
                  <li key={link.href}>
                    {!(link.href === "/lop-hoc" && tabBarShown) && (
                    <Link prefetch={false}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex min-h-12 items-center justify-between rounded-ui-md px-4 py-3 text-[15px] font-semibold transition-colors ${
                        isActive
                          ? "bg-primary/20 text-primary"
                          : "text-ink hover:bg-surface-2 hover:text-primary"
                      }`}
                    >
                      {link.label}
                      <ChevronRight size={18} className="text-slate-500" />
                    </Link>
                    )}
                    {link.href === "/lop-hoc" && (
                      <div className="flex flex-wrap gap-1.5 px-4 pb-2 pt-1">
                        {THPT_QUICK_LINKS.map((q) => (
                          <Link prefetch={false}
                            key={q.href}
                            href={q.href}
                            onClick={() => setMobileMenuOpen(false)}
                            className="inline-flex min-h-11 items-center rounded-full border border-line px-3.5 text-xs font-semibold text-ink transition-colors hover:bg-surface-2 hover:text-primary"
                          >
                            {q.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                );
              })}
              <li className="border-t border-line pt-1 sm:hidden">
                <div className="flex min-h-12 items-center justify-between rounded-ui-md px-4 text-[15px] font-semibold text-ink">
                  Giao diện sáng/tối
                  <ThemeToggle />
                </div>
              </li>
              {!session && (
                <li className="border-t border-line pt-1 sm:hidden">
                  <Link prefetch={false}
                    href="/dang-ky"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex min-h-12 items-center justify-between rounded-ui-md px-4 py-3 text-[15px] font-semibold text-blue-300 transition-colors hover:bg-blue-500/10"
                  >
                    Đăng ký
                    <ChevronRight size={18} />
                  </Link>
                </li>
              )}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
