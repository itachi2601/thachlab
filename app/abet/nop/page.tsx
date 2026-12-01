"use client";

/**
 * Module ABET đã chuyển sang web Khoa Cơ khí (repo ck-caothang) ngày 01/12/2026.
 * Trang này chỉ giữ để link /abet/nop/?ma=<mã> đã gửi giáo viên qua Zalo vẫn mở được: chuyển sang đúng mã bên web khoa
 * (script chuyển dữ liệu bên đó giữ nguyên mã). Bảng abet_* trong CSDL ThachLab chỉ còn để đối chiếu, không ai ghi nữa.
 */
import { useEffect } from "react";

const WEB_KHOA = "https://ck.thachlab.id.vn";

export default function AbetChuyenHuong() {
  useEffect(() => {
    window.location.replace(`${WEB_KHOA}/abet/nop/${window.location.search}`);
  }, []);
  return (
    <main className="mx-auto max-w-xl px-4 py-10 text-[17px] leading-relaxed">
      <p>Trang nộp dữ liệu ABET đã chuyển sang website Khoa Cơ khí. Đang mở…</p>
      <p className="mt-3">
        Nếu trang không tự mở, bấm{" "}
        <a className="font-semibold underline" href={`${WEB_KHOA}/abet/nop/`}>
          vào đây
        </a>{" "}
        rồi dán lại link được gửi.
      </p>
    </main>
  );
}
