"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Check, Mail } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useAuth } from "@/components/auth/AuthProvider";
import { useToast } from "@/components/ui/Toast";
import { claimStaffInvite, fetchGrantedStaffRole, signUpWithInvite } from "@/services/staff-invites";
import { claimParentLink, fetchClaimedChild, isParentCode, signUpParentWithCode } from "@/services/parent-links";

const inputCls =
  "w-full rounded-xl border border-line-strong bg-surface-2 px-4 py-2.5 text-ink placeholder:text-muted focus:border-primary focus:outline-none";

function errorMessage(error: unknown, fallback: string) {
  if (error instanceof Error) return error.message;
  return fallback;
}

function roleLabel(role: string, tier: string | null) {
  return role === "instructor" ? "Giảng viên" : `Trợ giảng${tier ? ` bậc ${tier}` : ""}`;
}

function Card({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-md rounded-3xl border border-line bg-panel p-8">{children}</div>;
}

function InviteContent() {
  const searchParams = useSearchParams();
  const code = (searchParams.get("ma") ?? "").trim();
  const { session, realProfile, loading } = useAuth();
  const toast = useToast();

  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const [failed, setFailed] = useState<string | null>(null);
  const [needConfirm, setNeedConfirm] = useState(false);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Mã PHxxxxxx là mã phụ huynh (supabase-migration-phu-huynh.sql) — cùng trang, khác RPC.
  // ?vai=phu-huynh (không mã, 15/10/2026): phụ huynh tạo tài khoản rồi tự nối con ở /phu-huynh bằng
  // họ tên + ngày sinh + SĐT (claim_parent_by_child_info) — không cần chờ thầy gửi link.
  const parentSelf = !code && searchParams.get("vai") === "phu-huynh";
  const parent = parentSelf || isParentCode(code);

  if (parentSelf && session && !loading) {
    return (
      <Card>
        <h1 className="font-display text-xl font-bold text-ink">Đã có tài khoản</h1>
        <p className="mt-2 text-sm text-muted">
          Đang đăng nhập bằng <strong className="text-ink">{session.user.email}</strong>. Vào trang phụ huynh để nối
          với con.
        </p>
        <Link href="/phu-huynh" className="mt-6 flex items-center justify-center rounded-xl bg-primary py-3 text-sm font-bold text-white">
          Vào trang phụ huynh
        </Link>
      </Card>
    );
  }

  if (!code && !parentSelf)
    return (
      <Card>
        <h1 className="font-display text-xl font-bold text-ink">Thiếu mã mời</h1>
        <p className="mt-2 text-sm text-muted">
          Vui lòng mở đúng đường dẫn do giáo viên gửi, dạng <code className="text-ink">/loi-moi?ma=ABC12345</code>.
        </p>
      </Card>
    );

  if (done)
    return (
      <Card>
        <Check className="mx-auto text-ok" size={40} />
        <h1 className="mt-4 text-center font-display text-xl font-bold text-ink">{parent ? "Đã nối với con" : "Đã nhận lời mời"}</h1>
        <p className="mt-2 text-center text-sm text-muted">{done}</p>
        <Link
          href={parent ? "/phu-huynh" : "/tai-khoan"}
          className="mt-6 flex items-center justify-center rounded-xl bg-primary py-3 text-sm font-bold text-white"
        >
          {parent ? "Xem kết quả của con" : "Vào tài khoản"}
        </Link>
      </Card>
    );

  if (failed)
    return (
      <Card>
        <Mail className="mx-auto text-warn" size={40} />
        <h1 className="mt-4 text-center font-display text-xl font-bold text-ink">{parent ? "Chưa nối được với con" : "Chưa nhận được lời mời"}</h1>
        <p className="mt-2 text-center text-sm text-muted">{failed}</p>
        {/* Đang đăng nhập rồi mà đẩy về trang đăng nhập thì chỉ làm người ta rối thêm. */}
        <Link
          href={session ? "/tai-khoan" : "/dang-nhap"}
          className="mt-6 flex items-center justify-center rounded-xl bg-primary py-3 text-sm font-bold text-white"
        >
          {session ? "Vào tài khoản" : "Đăng nhập"}
        </Link>
      </Card>
    );

  if (needConfirm)
    return (
      <Card>
        <Mail className="mx-auto text-primary" size={40} />
        <h1 className="mt-4 text-center font-display text-xl font-bold text-ink">Kiểm tra email</h1>
        <p className="mt-2 text-center text-sm text-muted">
          Tài khoản đã được tạo. Mở email <strong className="text-ink">{email}</strong> và bấm link xác nhận,
          sau đó đăng nhập là đã có sẵn quyền được cấp.
        </p>
      </Card>
    );

  async function claim() {
    setBusy(true);
    try {
      if (parent) {
        const child = await claimParentLink(code);
        setDone(`Đã nối với ${child.student_name}${child.class_name ? ` · lớp ${child.class_name}` : ""}. Mở "Kết quả của con" trong menu tài khoản để xem.`);
        return;
      }
      const result = await claimStaffInvite(code);
      setDone(
        `Đã được cấp quyền ${roleLabel(result.role, result.tier)}${result.class_name ? ` · lớp ${result.class_name}` : ""}.`,
      );
    } catch (error) {
      // Giữ lý do thật trên màn hình: toast biến mất sau vài giây, người dùng ở xa
      // không đọc kịp rồi lại nhắn "bấm mà không được" mà không biết vì sao.
      const reason = errorMessage(error, "Không nhận được lời mời.");
      toast("error", reason);
      setFailed(reason);
    } finally {
      setBusy(false);
    }
  }

  async function register(e: React.FormEvent) {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || password.length < 6) {
      toast("error", "Nhập họ tên, email và mật khẩu từ 6 ký tự trở lên.");
      return;
    }
    setBusy(true);
    try {
      if (parent) {
        const { needsEmailConfirm, userId } = await signUpParentWithCode({ email, password, fullName, code });
        if (needsEmailConfirm) {
          setNeedConfirm(true);
          return;
        }
        if (parentSelf) {
          window.location.assign("/phu-huynh");
          return;
        }
        const child = userId ? await fetchClaimedChild(userId) : null;
        if (child) {
          setDone(`Tài khoản đã tạo xong và đã nối với ${child.student_name}${child.class_name ? ` · lớp ${child.class_name}` : ""}.`);
        } else {
          setFailed(
            "Tài khoản đã được tạo nhưng mã phụ huynh không còn hiệu lực, nên chưa nối được với con. " +
              "Nhắn giáo viên tạo mã mới, đăng nhập rồi mở lại link để nối.",
          );
        }
        return;
      }
      const { needsEmailConfirm, userId } = await signUpWithInvite({ email, password, fullName, code });
      // Dự án đang tắt xác nhận email: không có thư nào được gửi, tài khoản dùng được ngay.
      // Chỉ hiện màn "kiểm tra email" khi Supabase thật sự bắt xác nhận (không trả session).
      if (needsEmailConfirm) {
        setNeedConfirm(true);
        return;
      }
      const granted = userId ? await fetchGrantedStaffRole(userId) : null;
      if (granted) {
        setDone(`Tài khoản đã tạo xong và đã được cấp quyền ${roleLabel(granted.role, granted.tier)}.`);
      } else {
        setFailed(
          "Tài khoản đã được tạo nhưng mã mời không còn hiệu lực, nên chưa có quyền nào được cấp. " +
            "Liên hệ giáo viên để nhận mã mới, đăng nhập rồi mở lại link mời để nhận quyền.",
        );
      }
    } catch (error) {
      toast("error", errorMessage(error, "Không tạo được tài khoản."));
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <Card><p className="text-center text-muted">Đang tải…</p></Card>;

  // Thầy/cô chủ trang bấm nhầm link mời thì nhận lời mời sẽ tự hạ quyền chính mình
  // (xem chặn ở apply_staff_invite). Nói rõ trước, đừng để chạm vào nút.
  if (session && realProfile?.role === "admin")
    return (
      <Card>
        <h1 className="font-display text-xl font-bold text-ink">{parent ? "Không cần mã phụ huynh" : "Không cần nhận lời mời"}</h1>
        <p className="mt-2 text-sm text-muted">
          <strong className="text-ink">{session.user.email}</strong> là tài khoản quản trị, đã có sẵn mọi quyền.
          Mã <strong className="font-mono text-ink">{code.toUpperCase()}</strong> vẫn còn nguyên — gửi link này
          cho đúng người được mời.
        </p>
        <Link
          href="/quan-tri/phan-cong-giang-vien"
          className="mt-6 flex items-center justify-center rounded-xl bg-primary py-3 text-sm font-bold text-white"
        >
          Về trang phân công
        </Link>
      </Card>
    );

  if (session)
    return (
      <Card>
        <h1 className="font-display text-xl font-bold text-ink">{parent ? "Nối với con" : "Nhận lời mời"}</h1>
        <p className="mt-2 text-sm text-muted">
          Đang đăng nhập bằng <strong className="text-ink">{session.user.email}</strong>. Bấm nút dưới để
          {parent ? " nối tài khoản này với con theo mã " : " nhận quyền theo mã "}
          <strong className="font-mono text-ink">{code.toUpperCase()}</strong>.
        </p>
        <button
          type="button"
          disabled={busy}
          onClick={claim}
          className="mt-6 w-full rounded-xl bg-primary py-3 text-sm font-bold text-white disabled:opacity-40"
        >
          {busy ? "Đang nhận…" : parent ? "Nối với con" : "Nhận lời mời"}
        </button>
      </Card>
    );

  return (
    <Card>
      <h1 className="font-display text-xl font-bold text-ink">{parent ? "Tạo tài khoản phụ huynh" : "Tạo tài khoản"}</h1>
      {parentSelf ? (
        <p className="mt-2 text-sm text-muted">
          Tạo tài khoản xong, phụ huynh nối với con bằng họ tên, ngày sinh của con và số điện thoại đã ghi khi đăng ký
          học.
        </p>
      ) : (
      <p className="mt-2 text-sm text-muted">
        {parent ? "Mã phụ huynh " : "Mã mời "}
        <strong className="font-mono text-ink">{code.toUpperCase()}</strong>
        {parent
          ? " — tạo tài khoản xong là xem được ngay kết quả học tập của con."
          : " — tạo tài khoản xong là có ngay quyền được cấp."}
      </p>
      )}
      <form onSubmit={register} className="mt-5 space-y-3">
        <input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Họ và tên" className={inputCls} />
        <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Email" className={inputCls} />
        <input
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type="password"
          placeholder="Mật khẩu (từ 6 ký tự)"
          className={inputCls}
        />
        <button
          type="submit"
          disabled={busy}
          className="w-full rounded-xl bg-primary py-3 text-sm font-bold text-white disabled:opacity-40"
        >
          {busy ? "Đang tạo…" : "Tạo tài khoản"}
        </button>
      </form>
      <p className="mt-4 text-center text-xs text-muted">
        Đã có tài khoản?{" "}
        <Link
          href={`/dang-nhap?next=${encodeURIComponent(parentSelf ? "/phu-huynh" : `/loi-moi?ma=${code}`)}`}
          className="text-primary"
        >
          Đăng nhập rồi quay lại đây
        </Link>
      </p>
    </Card>
  );
}

function InviteShell() {
  const params = useSearchParams();
  const code = (params.get("ma") ?? "").trim();
  const parent = isParentCode(code) || (!code && params.get("vai") === "phu-huynh");
  return (
    <>
      <Navbar />
      <main className={`${parent ? "parent-page " : ""}mx-auto min-h-screen w-full max-w-4xl px-5 pt-28 pb-16`}>
        <InviteContent />
      </main>
      <Footer variant={parent ? "parent" : "default"} />
    </>
  );
}

export default function InvitePage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto min-h-screen w-full max-w-4xl px-5 pt-28 pb-16">
          <Card><p className="text-center text-muted">Đang tải…</p></Card>
        </main>
      }
    >
      <InviteShell />
    </Suspense>
  );
}
