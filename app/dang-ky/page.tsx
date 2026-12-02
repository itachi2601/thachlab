"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getSupabase, supabaseConfigured } from "@/services/supabase";
import { useToast } from "@/components/ui/Toast";
import { APPROVAL_CLASS_SLUGS, fetchClasses, requestClassJoin } from "@/services/classes";
import type { SchoolClass } from "@/features/exams/types";

const inputCls = "w-full rounded-ui-md border border-white/10 bg-white/5 px-4 py-2.5 text-white focus:border-primary focus:outline-none placeholder:text-slate-600";

const searchSubscribe = () => () => {};
const getSearchSnapshot = () => (typeof window === "undefined" ? "" : window.location.search);
const getSearchServerSnapshot = () => "";

function extractInternalNext(search: string): string | null {
  const next = new URLSearchParams(search).get("next");
  if (next && /^\/(?!\/)/.test(next)) return next;
  return null;
}

function readInternalNext(): string | null {
  if (typeof window === "undefined") return null;
  return extractInternalNext(window.location.search);
}

export default function RegisterPage() {
  const router = useRouter();
  const toast = useToast();
  const [step, setStep] = useState<"form" | "confirm">("form");
  const [busy, setBusy] = useState(false);

  // Form state
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [parentPhone, setParentPhone] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [gender, setGender] = useState("");
  const [studentId, setStudentId] = useState("");
  const [classes, setClasses] = useState<SchoolClass[]>([]);
  // null = người dùng chưa tự chọn khối lớp (để áp dụng gợi ý từ ?lop=)
  const [pickedClassId, setPickedClassId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const search = useSyncExternalStore(searchSubscribe, getSearchSnapshot, getSearchServerSnapshot);

  const nextQuery = useMemo(() => {
    const next = extractInternalNext(search);
    return next ? `?next=${encodeURIComponent(next)}` : "";
  }, [search]);

  const lopParam = useMemo(() => new URLSearchParams(search).get("lop") ?? "", [search]);

  const defaultClassId = useMemo(() => {
    if (!lopParam || classes.length === 0) return "";
    const hit = classes.find((item) => item.slug === lopParam || item.name === lopParam);
    return hit ? String(hit.id) : "";
  }, [lopParam, classes]);

  const classId = pickedClassId ?? defaultClassId;
  const setClassId = (value: string) => setPickedClassId(value);

  useEffect(() => {
    fetchClasses().then(setClasses).catch(() => setClasses([]));
  }, []);

  const validateForm = (): boolean => {
    setError("");

    if (!fullName.trim()) {
      setError("Vui lòng nhập họ và tên đầy đủ");
      return false;
    }

    if (!username.trim()) {
      setError("Vui lòng nhập username");
      return false;
    }

    if (!classId) {
      setError("Vui lòng chọn khối lớp đăng ký");
      return false;
    }

    const usernameRegex = /^(?=.*[a-zA-Z])[a-zA-Z0-9_.\-]+$/;
    if (!usernameRegex.test(username)) {
      setError("Username chỉ chứa chữ, số, gạch chân (_), gạch ngang (-), dấu chấm (.) và phải có ít nhất 1 chữ");
      return false;
    }

    if (!password.trim()) {
      setError("Vui lòng nhập mật khẩu");
      return false;
    }

    if (password.length < 6) {
      setError("Mật khẩu phải dài tối thiểu 6 ký tự");
      return false;
    }

    if (password !== confirmPassword) {
      setError("Mật khẩu xác nhận không khớp");
      return false;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Email không hợp lệ");
      return false;
    }

    if (phone.trim() && !/^\d+$/.test(phone)) {
      setError("Số điện thoại chỉ chứa chữ số");
      return false;
    }

    if (parentPhone.trim() && !/^\d+$/.test(parentPhone)) {
      setError("Số điện thoại phụ huynh chỉ chứa chữ số");
      return false;
    }

    if (studentId.trim()) {
      const idNum = parseInt(studentId, 10);
      if (isNaN(idNum) || idNum <= 0 || studentId.length > 8) {
        setError("Số báo danh phải là số dương, tối đa 8 chữ số");
        return false;
      }
    }

    return true;
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setStep("confirm");
  }

  async function handleConfirm() {
    setBusy(true);
    setError("");

    try {
      const { data: authData, error: authError } = await getSupabase().auth.signUp({
        email: email || `${username}@thachlab.local`,
        password,
        options: {
          data: {
            full_name: fullName,
            class_name: classes.find((item) => String(item.id) === classId)?.name ?? "",
            class_id: classId,
            username,
            contact_email: email,
            phone,
            parent_phone: parentPhone,
            birth_date: birthDate,
            gender,
            student_code: studentId,
            // Nguồn đăng ký (?ref=… hoặc tên miền trang giới thiệu) — chỉ để phân nhóm người dùng alpha; ngày đăng ký đã có ở profiles.created_at.
            signup_source: signupSource(),
          },
        },
      });

      if (authError) {
        setError(authError.message);
        setBusy(false);
        return;
      }

      if (!authData.user) {
        setError("Không thể tạo tài khoản");
        setBusy(false);
        return;
      }

      if (authData.session && classId) {
        await requestClassJoin(Number(classId)).catch(() => undefined);
      }
      const needsApproval = APPROVAL_CLASS_SLUGS.includes(classes.find((item) => String(item.id) === classId)?.slug ?? "");

      const next = readInternalNext();
      if (authData.session && next && !needsApproval) {
        toast("success", "Đăng ký thành công! Đang vào lớp…");
        router.push(next);
        return;
      }
      toast(
        "success",
        next
          ? "Đăng ký thành công. Đăng nhập để vào học tiếp."
          : needsApproval
            ? "Đăng ký thành công! Yêu cầu vào lớp Học sinh giỏi & Chuyên đang chờ giáo viên duyệt."
            : "Đăng ký thành công! Hồ sơ đang chờ giáo viên duyệt vào lớp.",
      );

      setTimeout(() => {
        router.push(next ? `/dang-nhap?next=${encodeURIComponent(next)}` : "/dang-nhap");
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Đăng ký thất bại");
      setBusy(false);
    }
  }

  if (!supabaseConfigured) {
    return (
      <>
        <Navbar />
        <main className="mx-auto min-h-screen w-full max-w-md px-6 pt-32 pb-20">
          <p className="text-slate-400">Hệ thống đang được cấu hình, vui lòng quay lại sau.</p>
        </main>
        <Footer />
      </>
    );
  }

  if (step === "confirm") {
    return (
      <>
        <Navbar />
        <main className="mx-auto min-h-screen w-full max-w-md px-6 pt-32 pb-20">
          <h1 className="font-display text-3xl font-bold text-white">
            Xác <span className="text-gradient">nhận</span>
          </h1>

          <div className="mt-8 space-y-4 rounded-ui-md border border-white/10 bg-panel p-6">
            <p className="text-sm text-slate-300">
              <strong className="text-white">Họ và tên:</strong> {fullName}
            </p>
            <p className="text-sm text-slate-300">
              <strong className="text-white">Username:</strong> {username}
            </p>
            <p className="text-sm text-slate-300">
              <strong className="text-white">Khối lớp:</strong>{" "}
              {classes.find((item) => String(item.id) === classId)?.name ?? "—"}
            </p>
            {email && (
              <p className="text-sm text-slate-300">
                <strong className="text-white">Email:</strong> {email}
              </p>
            )}
            {phone && (
              <p className="text-sm text-slate-300">
                <strong className="text-white">Số điện thoại:</strong> {phone}
              </p>
            )}

            <div className="mt-4 rounded-lg border border-amber-500/30 bg-amber-500/5 p-3">
              <p className="text-xs text-amber-300">
                ℹ️ Sau khi xác nhận, hồ sơ sẽ được gửi đến giáo viên phụ trách khối lớp để duyệt.
              </p>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={() => setStep("form")}
              disabled={busy}
              className="flex-1 rounded-ui-md border border-white/15 px-5 py-3 text-sm font-semibold text-slate-300 hover:border-white/30"
            >
              Quay lại sửa
            </button>
            <button
              onClick={handleConfirm}
              disabled={busy}
              className="flex-1 rounded-ui-md bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-50"
            >
              {busy ? "Đang xử lý…" : "Xác nhận đăng ký"}
            </button>
          </div>

          {error && <p className="text-sm text-red-400">❌ {error}</p>}
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto min-h-screen w-full max-w-md px-6 pt-32 pb-20">
        <h1 className="font-display text-3xl font-bold text-white">
          Đăng <span className="text-gradient">ký</span>
        </h1>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-slate-300">
              Họ và tên <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Nguyễn Văn A"
              className={inputCls}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-300">
              Khối lớp <span className="text-red-400">*</span>
            </label>
            <select required value={classId} onChange={(event) => setClassId(event.target.value)} className={inputCls}>
              <option value="">-- Chọn khối lớp --</option>
              {classes.map((item) => <option key={item.id} value={item.id}>{item.icon ? `${item.icon} ` : ""}{item.name}</option>)}
            </select>
            {APPROVAL_CLASS_SLUGS.includes(classes.find((item) => String(item.id) === classId)?.slug ?? "") && (
              <p className="mt-2 text-sm text-amber-300">
                Lớp này duyệt từng học sinh. Sau khi đăng ký, cần chờ giáo viên duyệt mới vào học được.
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-300">
              Username <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              required
              value={username}
              onChange={(e) => setUsername(e.target.value.toLowerCase())}
              placeholder="nguyen_van_a"
              className={inputCls}
            />
            <p className="mt-1 text-xs text-slate-500">Chỉ chứa chữ, số, gạch chân, gạch ngang, dấu chấm</p>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-300">
              Mật khẩu <span className="text-red-400">*</span>
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Tối thiểu 6 ký tự"
              className={inputCls}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-300">
              Xác nhận mật khẩu <span className="text-red-400">*</span>
            </label>
            <input
              type="password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Nhập lại mật khẩu"
              className={inputCls}
            />
          </div>

          <div className="mt-6 border-t border-white/10 pt-4">
            <p className="text-xs font-semibold text-slate-400 mb-4">Thông tin bổ sung (tùy chọn)</p>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-300">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@gmail.com"
                className={inputCls}
              />
            </div>

            <div className="mt-3">
              <label className="mb-1 block text-sm font-medium text-slate-300">Số điện thoại</label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                placeholder="0123456789"
                className={inputCls}
              />
            </div>

            <div className="mt-3">
              <label className="mb-1 block text-sm font-medium text-slate-300">Số điện thoại phụ huynh</label>
              <input
                type="text"
                value={parentPhone}
                onChange={(e) => setParentPhone(e.target.value.replace(/\D/g, ""))}
                placeholder="0123456789"
                className={inputCls}
              />
            </div>

            <div className="mt-3">
              <label className="mb-1 block text-sm font-medium text-slate-300">Ngày sinh</label>
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className={inputCls}
              />
            </div>

            <div className="mt-3">
              <label className="mb-1 block text-sm font-medium text-slate-300">Giới tính</label>
              <select value={gender} onChange={(e) => setGender(e.target.value)} className={inputCls}>
                <option value="">-- Chọn --</option>
                <option value="1">Nam</option>
                <option value="0">Nữ</option>
              </select>
            </div>

            <div className="mt-3">
              <label className="mb-1 block text-sm font-medium text-slate-300">Số báo danh</label>
              <input
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value.replace(/\D/g, ""))}
                placeholder="Số từ 1-99999999"
                className={inputCls}
              />
            </div>
          </div>

          {error && <p className="text-sm text-red-400">❌ {error}</p>}

          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-ui-md bg-primary px-5 py-3 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-50"
          >
            {busy ? "Đang xử lý…" : "Tiếp tục"}
          </button>

          <p className="text-center text-sm text-slate-400">
            Đã có tài khoản?{" "}
            <Link href={`/dang-nhap${nextQuery}`} className="text-primary hover:underline">
              Đăng nhập
            </Link>
          </p>
        </form>
      </main>
      <Footer />
    </>
  );
}

function signupSource(): string {
  try {
    const ref = new URLSearchParams(window.location.search).get("ref");
    if (ref) return ref.slice(0, 40);
    return document.referrer ? new URL(document.referrer).hostname.slice(0, 60) : "truc-tiep";
  } catch {
    return "";
  }
}
