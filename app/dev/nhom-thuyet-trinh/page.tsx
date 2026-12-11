"use client";

import { useState } from "react";
import StudentGroupPicker from "@/components/lop-hoc/StudentGroupPicker";
import TeacherGroupPanel from "@/components/dashboard/TeacherGroupPanel";
import type { MyGroupView, RubricCriterion, TeacherGroupBoard } from "@/services/nhom-thuyet-trinh";

/** XEM THỬ nhóm thuyết trình — http://localhost:3000/dev/nhom-thuyet-trinh. Dữ liệu giả, chỉ để soát giao diện ở máy dev
 *  (nút bấm gọi RPC thật nên sẽ báo lỗi quyền). */
const RUBRIC: RubricCriterion[] = [
  { key: "nguyen_ly", label: "Đúng nguyên lý", weight: 40 },
  { key: "ung_dung", label: "Ví dụ ứng dụng", weight: 25 },
  { key: "so_sanh", label: "So sánh với phương pháp khác", weight: 20 },
  { key: "trinh_bay", label: "Trình bày", weight: 15 },
];
const SV = ["Sinh viên A", "Sinh viên B", "Sinh viên C", "Sinh viên D", "Sinh viên E", "Sinh viên F", "Sinh viên G", "Sinh viên H", "Sinh viên I", "Sinh viên K"];

const STUDENT: MyGroupView = {
  courseId: 13, courseName: "CĐ CK 25B", selectionOpen: true, maxMembers: 4, showScores: true, rubric: RUBRIC, myGroupId: 2,
  groups: [
    { id: 1, name: "Nhóm 1", members: SV.slice(0, 4).map((n, i) => ({ name: n, isLeader: i === 0, isMe: false })),
      presentations: [{ topic: "Bài 2. Gia công tia lửa điện (EDM)", presentsOn: "2026-12-10", total: null, scores: null, comment: null }] },
    { id: 2, name: "Nhóm 2", members: SV.slice(4, 7).map((n, i) => ({ name: n, isLeader: i === 1, isMe: i === 0 })),
      presentations: [{ topic: "Bài 5. Gia công bằng tia laser (LBM)", presentsOn: "2026-12-17", total: 7.5,
        scores: { nguyen_ly: 8, ung_dung: 7, so_sanh: 6, trinh_bay: 9 }, comment: "Sơ đồ nguyên lý rõ; phần so sánh với cắt plasma còn sơ sài." }] },
    { id: 3, name: "Nhóm 3", members: [{ name: SV[7], isLeader: false, isMe: false }], presentations: [] },
  ],
  myContrib: { count: 3, byKind: { hoi: 2, phan_bien: 1 }, good: 1, score: 4 },
};

const TEACHER: TeacherGroupBoard = {
  settings: { selectionOpen: true, maxMembers: 4, showScores: false, rubric: RUBRIC },
  roster: SV.map((n, i) => ({ id: `s${i}`, name: n, studentCode: `0306${2500 + i}` })),
  lessons: [{ id: 216, title: "Bài 1. Tổng quan gia công phi truyền thống" }, { id: 217, title: "Bài 2. Gia công tia lửa điện (EDM)" }, { id: 220, title: "Bài 5. Gia công bằng tia laser (LBM)" }],
  groups: [
    { id: 1, name: "Nhóm 1", sortOrder: 1, members: SV.slice(0, 4).map((n, i) => ({ id: `s${i}`, name: n, isLeader: i === 0, scoreOverride: i === 3 ? 5 : null, joinedAt: "", selfJoined: i !== 2, enrolled: true })),
      presentations: [{ id: 11, lessonId: 217, topic: "", presentsOn: "2026-12-10", scores: { nguyen_ly: 8, ung_dung: 7, so_sanh: 6, trinh_bay: 9 }, total: 7.5, comment: "Tốt", gradedAt: "2026-12-10" }] },
    { id: 2, name: "Nhóm 2", sortOrder: 2, members: SV.slice(4, 7).map((n, i) => ({ id: `s${i + 4}`, name: n, isLeader: false, scoreOverride: null, joinedAt: "", selfJoined: true, enrolled: i !== 2 })), presentations: [] },
  ],
  contributions: [
    { id: 1, presentationId: 11, studentId: "s4", kind: "hoi", quality: "tot", note: "Hỏi về độ nhám bề mặt sau EDM", createdAt: "" },
    { id: 2, presentationId: 11, studentId: "s5", kind: "bo_sung", quality: "dat", note: "", createdAt: "" },
    { id: 3, presentationId: 11, studentId: "s4", kind: "phan_bien", quality: "tot", note: "", createdAt: "" },
  ],
  contribScores: { s5: 1 },
};

export default function Page() {
  const [tab, setTab] = useState<"sv" | "gv">("sv");
  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-6">
      <div className="mb-4 flex gap-2">
        {(["sv", "gv"] as const).map((t) => (
          <button key={t} type="button" onClick={() => setTab(t)} className={`min-h-11 rounded-xl px-4 font-bold ${tab === t ? "bg-primary text-white" : "border border-line"}`}>
            {t === "sv" ? "Sinh viên" : "Giảng viên"}
          </button>
        ))}
      </div>
      {tab === "sv" ? <div className="mx-auto max-w-xl"><StudentGroupPicker subjectCode="gcpt" preview={STUDENT} /></div>
        : <TeacherGroupPanel courseId={13} courseLabel="CĐ CK 25B" preview={TEACHER} />}
    </main>
  );
}
