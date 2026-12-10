import type { RubricExamAttempt } from "@/services/cnc-rubric-exam";
import type { AttendanceRecord } from "@/services/course-attendance";
import type { CourseGradeOverride } from "@/services/course-grade-overrides";
import { lamTron1, tranDiemChuyenCan, xepLoai, type KetQuaChuyenCan } from "@/services/quy-che-diem";

/** Công thức điểm tổng kết học phần Gia công CNC — chuẩn quy chế đào tạo từ 10/12/2026:
 *  Thi Tiện GV 45% + Thi Phay GV 45% + Chuyên cần 10%, làm tròn 1 chữ số (tỉ lệ theo đề cương học phần).
 *  - Chuyên cần theo bảng mức Điều 4.1a (services/quy-che-diem.ts): máy tính TRẦN từ số buổi nghỉ/muộn;
 *    giảng viên nhập điểm thấp hơn (thái độ, tinh thần) — nhập cao hơn trần sẽ bị giữ ở trần.
 *  - Nghỉ > 20% → chuyên cần 0 và KHÔNG đủ điều kiện dự thi (Điều 5.1).
 *  - Bỏ "điểm cộng/trừ" (quy chế không có); điểm cộng ở điểm danh chỉ còn là ghi nhận quá trình.
 *  Dùng chung cho bảng điểm giảng viên, thẻ điểm SV và file xuất cuối kỳ — không lặp công thức nơi khác. */
export const CNC_FINAL_WEIGHTS = { tien: 0.45, phay: 0.45, chuyenCan: 0.1 } as const;

export interface CncFinalGrade {
  turnSelf: number | null;
  turnTeacher: number | null;
  millSelf: number | null;
  millTeacher: number | null;
  attendanceScore: number;
  attendance: KetQuaChuyenCan;
  /** Có đủ điểm GV cho cả Tiện và Phay. */
  complete: boolean;
  total: number;
  xepLoai: string;
}

type AttendanceLike = Pick<AttendanceRecord, "status">;

function rubricScore(attempts: RubricExamAttempt[], machine: "tien" | "phay", role: "self" | "teacher") {
  return attempts.find((attempt) => attempt.machine === machine && attempt.role === role)?.total_score ?? null;
}

/** Tính cho MỘT sinh viên: attempts/overrides/attendance đã lọc đúng SV; sessionCount = số buổi điểm danh của lớp
 *  (buổi không có dòng điểm danh tính là vắng không phép). */
export function computeCncFinalGradeFor(
  attempts: RubricExamAttempt[],
  ownAttendance: AttendanceLike[],
  sessionCount: number,
  overrides: Pick<CourseGradeOverride, "grade_key" | "score">[],
): CncFinalGrade {
  const override = (key: string, fallback: number | null) => overrides.find((item) => item.grade_key === key)?.score ?? fallback;
  const turnSelf = override("rubric:tien:self", rubricScore(attempts, "tien", "self"));
  const turnTeacher = override("rubric:tien:teacher", rubricScore(attempts, "tien", "teacher"));
  const millSelf = override("rubric:phay:self", rubricScore(attempts, "phay", "self"));
  const millTeacher = override("rubric:phay:teacher", rubricScore(attempts, "phay", "teacher"));

  const present = ownAttendance.filter((r) => r.status === "present").length;
  const late = ownAttendance.filter((r) => r.status === "late").length;
  const excused = ownAttendance.filter((r) => r.status === "excused").length;
  const soBuoi = Math.max(sessionCount, ownAttendance.length);
  const attendance = tranDiemChuyenCan({ soBuoi, vangKhongPhep: Math.max(0, soBuoi - present - late - excused), vangCoPhep: excused, diMuon: late });
  const attendanceScore = Math.min(attendance.tran, override("attendance", attendance.tran) ?? attendance.tran);

  const total = lamTron1(Math.min(10, Math.max(0,
    (turnTeacher ?? 0) * CNC_FINAL_WEIGHTS.tien + (millTeacher ?? 0) * CNC_FINAL_WEIGHTS.phay + attendanceScore * CNC_FINAL_WEIGHTS.chuyenCan)));
  return {
    turnSelf, turnTeacher, millSelf, millTeacher, attendanceScore, attendance,
    complete: turnTeacher !== null && millTeacher !== null, total, xepLoai: xepLoai(total),
  };
}

export function computeCncFinalGrade(
  studentId: string,
  attempts: RubricExamAttempt[],
  attendanceRecords: AttendanceRecord[],
  sessionCount: number,
  overrides: CourseGradeOverride[],
): CncFinalGrade {
  return computeCncFinalGradeFor(
    attempts.filter((a) => a.student_id === studentId),
    attendanceRecords.filter((r) => r.student_id === studentId),
    sessionCount,
    overrides.filter((o) => o.student_id === studentId),
  );
}
