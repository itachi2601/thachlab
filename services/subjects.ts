export interface SubjectDefinition {
  code: string;
  label: string;
  joinPrefix: string;
  /** Whether teacher-dashboard curriculum data (lessons, competencies, assessment plan) exists for this subject yet. */
  hasCurriculum: boolean;
  /** Workshop code (`machines.workshop`) whose machines this subject's attendance/máy picker uses. */
  workshop: string;
  /** Môn thực tập/thực hành xưởng — chỉ các môn này mới xuất hiện trong dashboard của giảng viên được phân công. */
  isPracticum: boolean;
}

export const SUBJECTS: SubjectDefinition[] = [
  { code: "cnc", label: "Gia công CNC", joinPrefix: "CNC", hasCurriculum: true, workshop: "C1.2", isPracticum: true },
  { code: "tien-phay", label: "Tiện – Phay truyền thống", joinPrefix: "TP", hasCurriculum: false, workshop: "C1.1", isPracticum: true },
  { code: "avcn", label: "Anh văn chuyên ngành", joinPrefix: "AVCN", hasCurriculum: false, workshop: "", isPracticum: false },
  // Học phần "Các phương pháp gia công phi truyền thống" (27/11/2026, CĐ CK 25B): nội dung ở /lop-hoc/gcpt,
  // lớp học phần có mã tham gia riêng; thêm vào danh mục môn để tạo/chọn lớp trong dashboard GV.
  { code: "gcpt", label: "Các phương pháp gia công phi truyền thống", joinPrefix: "GCPT", hasCurriculum: false, workshop: "", isPracticum: false },
  // Học phần "Công nghệ chế tạo máy 1" (27/11/2026, CĐ CK 25C): nội dung ở /lop-hoc/cnctm; cùng lý do —
  // thiếu mã môn thì lớp học phần tạo trong dashboard rơi vào "Môn khác (lý thuyết)".
  { code: "cnctm", label: "Công nghệ chế tạo máy 1", joinPrefix: "CNCTM", hasCurriculum: false, workshop: "", isPracticum: false },
  { code: "khac", label: "Môn khác (lý thuyết)", joinPrefix: "LOP", hasCurriculum: false, workshop: "", isPracticum: false },
  { code: "gddd-ptnn", label: "Giáo dục đạo đức & phát triển nghề nghiệp", joinPrefix: "GDDD", hasCurriculum: false, workshop: "", isPracticum: false },
];

/** Môn của giáo viên chủ nhiệm — có trang "Lớp chủ nhiệm" riêng (điểm danh + bảng điểm + hạnh kiểm). */
export const HOMEROOM_SUBJECT_CODE = "gddd-ptnn";

/** Môn có trong danh mục, hoặc undefined — khác getSubject (rơi về CNC), tránh xếp nhầm SV môn lý thuyết chưa khai báo (vd. cnctm2) vào bảng học CNC. */
export function findSubject(code: string): SubjectDefinition | undefined {
  return SUBJECTS.find((item) => item.code === code);
}

export function getSubject(code: string): SubjectDefinition {
  return SUBJECTS.find((item) => item.code === code) ?? SUBJECTS[0];
}

/** Trang học tập của từng môn CTTC (nút "Học tiếp" ở trang chủ, hub CTTC). Môn chưa có trang riêng → /tai-khoan. */
const LEARNING_HREF_BY_SUBJECT: Record<string, string> = {
  cnc: "/lop-hoc/cnc",
  "tien-phay": "/lop-hoc/tien-phay",
  avcn: "/lop-hoc/avcn",
  gcpt: "/lop-hoc/gcpt",
  cnctm: "/lop-hoc/cnctm",
};

export function learningHrefOf(subjectCode: string): string {
  return LEARNING_HREF_BY_SUBJECT[subjectCode] ?? "/tai-khoan";
}
