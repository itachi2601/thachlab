"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getSupabase, supabaseConfigured } from "@/services/supabase";
import { useAuth } from "@/components/auth/AuthProvider";
import { useToast } from "@/components/ui/Toast";
import { pathAfterLogin, safeNextPath } from "@/lib/after-login";
import { CHANGE_PASSWORD_PATH, isDefaultPassword, markMustChangePassword, mustChangePassword } from "@/lib/mat-khau-mac-dinh";

type UserType = "student" | "teacher";

function subscribeLocationSearch(onStoreChange: () => void) {
  window.addEventListener("popstate", onStoreChange);
  return () => window.removeEventListener("popstate", onStoreChange);
}

function getLocationSearch() {
  return typeof window === "undefined" ? "" : window.location.search;
}

function getServerLocationSearch() {
  return "";
}

function buildNextQuery(next: string | null | undefined) {
  if (!next) return "";
  const lop = /^\/lop-hoc\/([a-z0-9-]+)/.exec(next)?.[1] ?? (/[?&]ma=AVCN-/i.test(next) ? "avcn" : undefined);
  return `?next=${encodeURIComponent(next)}${lop ? `&lop=${lop}` : ""}`;
}

export default function LoginPage() {
  const router = useRouter();
  const toast = useToast();
  const { session, realProfile, loading: authLoading } = useAuth();
  const [userType, setUserType] = useState<UserType>("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const search = useSyncExternalStore(subscribeLocationSearch, getLocationSearch, getServerLocationSearch);
  const nextPath = safeNextPath(new URLSearchParams(search).get("next"));
  const nextQuery = buildNextQuery(nextPath);
  const [busy, setBusy] = useState(false);

  // Đã đăng nhập rồi (vd bấm Back, hoặc mở lại tab cũ) -> đưa thẳng vào đúng không gian, không hiện lại form.
  // ?next= (đường nội bộ) được giữ. Không có next: admin về trang chủ, giảng viên vào /quan-tri,
  // phụ huynh vào /phu-huynh, học sinh vào /tai-khoan.
  const destination = nextPath ?? pathAfterLogin(realProfile?.role);
  useEffect(() => {
    if (authLoading || !session) return;
    const dest = safeNextPath(new URLSearchParams(window.location.search).get("next")) ?? pathAfterLogin(realProfile?.role);
    // Mật khẩu vẫn là mã số HS → đổi mật khẩu trước, xong mới tới đích.
    const to = mustChangePassword(session.user.id)
      ? `${CHANGE_PASSWORD_PATH}/?next=${encodeURIComponent(dest)}`
      : dest;
    router.replace(to);
    // WebView cũ / mạng yếu đôi khi router.replace không chạy (kẹt "đang chuyển hướng"): sau 2,5s chuyển cứng.
    const t = window.setTimeout(() => window.location.assign(to), 2500);
    return () => window.clearTimeout(t);
  }, [authLoading, session, realProfile, router]);

  async function handleEmailLogin(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);

    const typed = email.trim().toLowerCase();
    let loginEmail = typed;
    if (!typed.includes("@")) {
      // Em đăng ký kèm email thật thì tài khoản auth dùng email đó — tra theo username; chưa có hàm/không khớp thì dùng email nội bộ.
      const { data: resolved } = await getSupabase().rpc("resolve_login_email", { p_login: typed });
      loginEmail = typeof resolved === "string" && resolved ? resolved : `${typed}@thachlab.local`;
    }
    const { data: signIn, error } = await getSupabase().auth.signInWithPassword({
      email: loginEmail,
      password,
    });
    if (!error && signIn.user && isDefaultPassword(typed, password)) markMustChangePassword(signIn.user.id, typed);

    setBusy(false);
    if (error) {
      setError(
        error.message === "Invalid login credentials"
          ? "Email hoặc mật khẩu không đúng."
          : error.message,
      );
      return;
    }
    toast("success", "Đăng nhập thành công!");
  }

  async function handleGoogleLogin() {
    setError("");
    setBusy(true);

    const { error } = await getSupabase().auth.signInWithOAuth({
      provider: "google",
      options: {
        // Giữ ?next= qua Google (12/2026): thiếu nó, học sinh quét QR đề → đăng nhập Google → bị thả về /tai-khoan.
        redirectTo: `${window.location.origin}/auth/callback?type=${userType}${nextPath ? `&next=${encodeURIComponent(nextPath)}` : ""}`,
      },
    });

    if (error) {
      setError(error.message);
      setBusy(false);
    }
  }

  const inputCls = "w-full rounded-ui-md border border-line-strong bg-surface-2 px-4 py-2.5 text-ink focus:border-primary focus:outline-none";
  const btnCls = "w-full rounded-ui-md px-5 py-3 text-sm font-semibold transition-all disabled:opacity-50";

  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-screen w-full max-w-md px-6 pt-32 pb-20">
        <h1 className="font-display text-3xl font-bold text-ink">
          Đăng <span className="text-gradient">nhập</span>
        </h1>

        {authLoading || session ? (
          <p className="mt-6 text-muted">
            {session ? "Đã đăng nhập — đang chuyển hướng…" : "Đang kiểm tra đăng nhập…"}
            {session && !authLoading && (
              <>
                {" "}
                <a href={destination} className="font-semibold text-primary underline">Bấm vào đây nếu không tự chuyển</a>
              </>
            )}
          </p>
        ) : !supabaseConfigured ? (
          <p className="mt-6 text-muted">
            Hệ thống đang được cấu hình, vui lòng quay lại sau.
          </p>
        ) : (
          <div className="mt-8">
            {/* User Type Tabs */}
            <div className="mb-6 flex gap-2 border-b border-line">
              <button
                onClick={() => setUserType("student")}
                className={`flex-1 px-4 py-3 text-sm font-semibold transition-colors ${
                  userType === "student"
                    ? "border-b-2 border-primary text-ink"
                    : "text-muted hover:text-ink"
                }`}
              >
                👨‍🎓 Học sinh
              </button>
              <button
                onClick={() => setUserType("teacher")}
                className={`flex-1 px-4 py-3 text-sm font-semibold transition-colors ${
                  userType === "teacher"
                    ? "border-b-2 border-primary text-ink"
                    : "text-muted hover:text-ink"
                }`}
              >
                👨‍🏫 Giáo viên
              </button>
            </div>

            {/* Google Login */}
            <button
              onClick={handleGoogleLogin}
              disabled={busy}
              className={`${btnCls} mb-4 border border-line-strong bg-panel text-ink hover:bg-primary-soft`}
            >
              {busy ? "Đang xử lý…" : "🔐 Đăng nhập với Google"}
            </button>

            {/* Divider */}
            <div className="mb-4 flex items-center gap-3">
              <div className="flex-1 border-t border-line" />
              <span className="text-xs text-muted">Hoặc</span>
              <div className="flex-1 border-t border-line" />
            </div>

            {/* Email/Password Form */}
            <form onSubmit={handleEmailLogin} className="space-y-4">
              <div>
                <label
                  htmlFor="email"
                  className="mb-1 block text-sm font-medium text-ink"
                >
                  Email hoặc tên đăng nhập
                </label>
                <input
                  id="email"
                  type="text"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={inputCls}
                />
              </div>
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label htmlFor="password" className="block text-sm font-medium text-ink">
                    Mật khẩu
                  </label>
                  {userType === "student" && (
                    <Link href="/quen-mat-khau" className="text-xs text-primary hover:underline">
                      Quên mật khẩu?
                    </Link>
                  )}
                </div>
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={inputCls}
                />
              </div>
              {error && <p className="text-sm text-danger">❌ {error}</p>}
              <button
                type="submit"
                disabled={busy}
                className={`${btnCls} bg-primary text-white hover:bg-primary-dark`}
              >
                {busy ? "Đang đăng nhập…" : "Đăng nhập"}
              </button>
            </form>

            {/* Signup Link */}
            {userType === "student" && (
              <p className="mt-4 text-center text-sm text-muted">
                Chưa có tài khoản?{" "}
                <Link href={`/dang-ky${nextQuery}`} className="text-primary hover:underline">
                  Đăng ký ngay
                </Link>
              </p>
            )}

            {userType === "teacher" && (
              <p className="mt-4 text-center text-xs text-muted">
                Liên hệ quản trị viên để được cấp tài khoản giáo viên
              </p>
            )}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
