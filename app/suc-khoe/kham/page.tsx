"use client";
import dynamic from "next/dynamic";
import SucKhoeShell from "@/components/suc-khoe/SucKhoeShell";
import { LazyErrorBoundary } from "@/components/ui/LazyErrorBoundary";

// Khám sức khoẻ: kết quả khám định kỳ (chỉ chủ tài khoản xem) + lưu ý ăn uống rút từ chỉ số.
const KhamSucKhoeApp = dynamic(() => import("@/components/suc-khoe/KhamSucKhoeApp"), { ssr: false });

export default function KhamSucKhoePage() {
  return (
    <SucKhoeShell title="Khám sức khoẻ" staffOnly back={{ href: "/suc-khoe", label: "Về Sức khỏe" }}>
      <LazyErrorBoundary>
        <KhamSucKhoeApp />
      </LazyErrorBoundary>
    </SucKhoeShell>
  );
}
