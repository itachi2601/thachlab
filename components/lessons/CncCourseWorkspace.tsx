"use client";

import { Fragment, useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Download,
  FileQuestion,
  FileText,
  GraduationCap,
  LockKeyhole,
  MonitorPlay,
  Paperclip,
  Search,
  Send,
  ShieldCheck,
  UploadCloud,
  Users,
} from "lucide-react";
import { useAuth } from "@/components/auth/AuthProvider";
import CrossCheckChecklist from "@/components/lessons/CrossCheckChecklist";
import RubricSelfAssessment from "@/components/lessons/RubricSelfAssessment";
import CncCourseAnnouncements from "@/components/lessons/CncCourseAnnouncements";
import dynamic from "next/dynamic";
import { LazyErrorBoundary } from "@/components/ui/LazyErrorBoundary";
import ContentHtml from "@/components/exams/ContentHtml";
import { fetchCncLessons, type CncLesson } from "@/services/cnc-lessons";
import { hasCncWorkedExamples } from "@/services/cnc-worked-examples";
import { fetchCncQuizBanks, type CncQuizQuestion } from "@/services/cnc-exam-bank";

const CncPrepQuiz = dynamic(() => import("@/components/lessons/CncPrepQuiz"), { ssr: false });
const CncWorkedExamples = dynamic(() => import("@/components/lessons/CncWorkedExamples"), { ssr: false });

const CNC_ACTIVE_QUIZ_BANK_KEYS = [
  "lesson-1", "lesson-2", "lesson-3",
  "turn-translate", "mill-translate",
  "operation-turn", "operation-mill",
  "tool-setup-turn", "tool-setup-mill",
  "test-2", "test-3", "mill-program-2", "test-4-turn", "test-4-mill", "test-5", "test-6",
];
import {
  fetchCncLessonFiles,
  formatFileSize,
  type CncLessonFile,
} from "@/services/cnc-lesson-files";
import {
  fetchCncLessonVideos,
  getYouTubeEmbedUrl,
  type CncLessonVideo,
} from "@/services/cnc-lesson-videos";
import {
  fetchMyCncDrawingSubmission,
  submitCncDrawing,
  type CncDrawingSubmission,
} from "@/services/cnc-drawing-submissions";
import { saveCncMillingQuizAttempt } from "@/services/cnc-milling-quiz-attempts";
import { fetchCncLearningRecords, recordCncLearningResult, submitCncQuiz } from "@/services/cnc-learning-records";
import turningExercises from "@/data/cnc/tien_bai345.json";
import millingExercises from "@/data/cnc/phay_bai345.json";
import { CNC_CHAPTERS, CNC_FINAL_TEST_BANK, CNC_LESSON_COUNT, CNC_TOTAL_ASSESSMENTS, cncChapterOf, cncGateStates, cncLessonSections, completedCncLessons, passedAssessmentKeys } from "@/services/cnc-progress";
import CncGateStrip from "@/components/lessons/CncGateStrip";
import "./class-overview.css"; // khuôn trang lớp (rail chương, dòng bài) dùng chung với các môn khác
import { cncCompetencyStates, fetchCourseCompetencyPermissions, type CompetencyId, type CompetencyPermission } from "@/services/cnc-competencies";
import { fetchOpenCncLessons } from "@/services/course-lesson-release";

const subscribeStorageNoop = () => () => {};
const readBaiParam = () => new URLSearchParams(window.location.search).get("bai") ?? "";
function readSavedLiveName() {
  try { return window.localStorage.getItem("cnc-live-name") ?? ""; } catch { return ""; }
}
function readSavedLiveClass() {
  try { return window.localStorage.getItem("cnc-live-class") ?? ""; } catch { return ""; }
}

const lessonMeta: Record<string, { theory: number; practice: number; test: number; operation?: boolean; safetyGate?: boolean }> = {
  "lesson-1": { theory: 2, practice: 0, test: 0 },
  "lesson-2": { theory: 2, practice: 6, test: 1 },
  "lesson-3": { theory: 2, practice: 6, test: 1 },
  "lesson-4-turn": { theory: 1, practice: 7, test: 1, operation: true, safetyGate: true },
  "lesson-4-mill": { theory: 1, practice: 7, test: 1, operation: true, safetyGate: true },
  "lesson-5": { theory: 1, practice: 15, test: 1, operation: true },
  "lesson-6": { theory: 1, practice: 15, test: 1, operation: true },
};

// Khuôn tab chung với các môn khác (SECTION_ORDER của /lop-hoc/bai): Lý thuyết → Video → Luyện tập → BTVN → Kiểm tra.
// Bài mẫu (chương trình giải sẵn, N6) chỉ hiện ở bài có ví dụ — Bài 2, 3 (N3: không hiện tab rỗng). Khoá đánh giá → tab: CNC_ASSESSMENT_SECTION.
const tabs = [
  { id: "ly_thuyet", label: "Lý thuyết", description: "Mục tiêu, nội dung bài, chuẩn bị trước buổi, tài liệu", icon: BookOpen },
  { id: "video", label: "Video", description: "Video bài giảng của giảng viên", icon: MonitorPlay },
  { id: "bai_tap_mau", label: "Bài mẫu", description: "Chương trình giải sẵn từng block", icon: FileText },
  { id: "luyen_tap", label: "Luyện tập", description: "Làm lại nhiều lần; cần đạt để mở bước sau", icon: ClipboardCheck },
  { id: "bai_tap_ve_nha", label: "BTVN", description: "Điền khuyết, viết chương trình, mô phỏng", icon: FileText },
  { id: "kiem_tra", label: "Kiểm tra", description: "Kiểm tra cuối bài, chấm tại xưởng", icon: FileQuestion },
] as const;

const lessonTabs = (lessonId: string) => {
  const kinds = new Set<string>(["ly_thuyet", "video", ...(hasCncWorkedExamples(lessonId) ? ["bai_tap_mau"] : []), ...cncLessonSections(lessonId)]);
  return tabs.filter((item) => kinds.has(item.id));
};
// Tên bài trong DB có thể còn tiền tố số cũ ("Bài 4T: …"); số bài hiển thị lấy theo thứ tự 1–7.
const plainLessonTitle = (title: string) => title.replace(/^Bài\s+\S+?\s*[:·.–-]\s*/, "");

export const millingChecklistSections: MillingChecklistSection[] = [
  {
    id: "prep",
    title: "I. Chuẩn bị và gá lắp",
    maxScore: 1,
    items: [
      { id: "1", label: "Chuẩn bị đầy đủ đầu dò cơ khí lệch tâm (Edge Finder / wiggler, gồm 2 phần trụ nối bằng lò xo) Ø8 mm và Z-Setter đồng hồ có chiều cao chuẩn 50 mm.", score: 0.5, note: "Thiếu dụng cụ: không có điểm." },
      { id: "2", label: "Gá phôi lên ê-tô chắc chắn, đúng kỹ thuật; sử dụng tấm kê (parallels) nếu cần và xác định rõ cao độ.", score: 0.5, note: "Phôi lỏng hoặc lệch: không đạt." },
    ],
  },
  {
    id: "xy",
    title: "II. Xác định tọa độ biên phôi (trục X, Y)",
    maxScore: 3,
    items: [
      { id: "3.1", label: "Chuyển sang JOG/HANDLE; cho trục chính quay tốc độ thấp khi dùng đầu dò cơ khí hoặc đứng yên khi dùng đầu dò quang.", score: 0.5, note: "Chạy sai chế độ vận hành: 0 điểm." },
      { id: "3.2", label: "Đưa đầu dò tới biên trái phôi theo X; dùng tay quay vi sai (X10 rồi X1) tiến từ từ đến khi đầu dò nhảy từ lệch tâm về đồng tâm và dừng ngay.", score: 0.5, note: "Ép quá chặt hoặc không chuyển nấc xung nhỏ khi cách phôi dưới 5 mm: không đạt." },
      { id: "3.3", label: "Đọc X_M đúng thời điểm đầu dò nhảy tâm; tính X_thực = X_M ± D/2 (D = 10 mm, dấu tùy biên trái/phải) và nhập vào X của G54 bằng [INPUT].", score: 0.5, note: "Sai dấu hoặc quên bán kính đầu dò: không đạt." },
      { id: "4.1", label: "Nâng dao an toàn theo trục Z rồi di chuyển sang biên trước phôi theo phương Y.", score: 0.5, note: "Không nâng Z gây va chạm: lỗi an toàn nặng.", critical: true },
      { id: "4.2", label: "Hạ Z xuống cao độ dò; cho trục chính quay và tiến dò biên Y bằng đầu dò cơ khí lệch tâm đến khi đầu dò nhảy về đồng tâm.", score: 0.5, note: "Dò từ từ, không ép đầu dò vào phôi." },
      { id: "4.3", label: "Đọc Y_M tại thời điểm nhảy tâm; tính Y_thực = Y_M ± D/2, nhập vào Y của G54 bằng [INPUT] và xác lập X0Y0 tại đúng đỉnh góc đã chọn.", score: 0.5, note: "Kiểm tra đúng dấu và đúng ô tọa độ." },
    ],
  },
  {
    id: "tool",
    title: "III. Cài đặt thông số chiều dài dao (Tool Offset)",
    maxScore: 2.5,
    items: [
      { id: "5", label: "Đặt Z-Setter tại vị trí tham chiếu chuẩn trên bàn máy và gọi đúng dao cần cài đặt ra trục chính bằng T… M06.", score: 0.5, note: "Kiểm tra đúng dụng cụ trước khi đo." },
      { id: "6", label: "Dùng HANDLE đưa trục Z xuống từ từ đến khi mũi dao chạm Z-Setter và kim về đúng vạch 0.", score: 1, note: "Lao dao quá nhanh làm hỏng Z-Setter: không đạt.", critical: true },
      { id: "7", label: "Vào OFFSET → GEOMETRY, chọn đúng H của dao; nhập chiều cao Z-Setter (ví dụ Z50.0) và [MEASURE].", score: 1, note: "Nhập nhầm hàng/cột dao khác: 0 điểm." },
    ],
  },
  {
    id: "z",
    title: "IV. Cài đặt gốc phôi trục Z (Work Offset G54)",
    maxScore: 1.5,
    items: [
      { id: "8", label: "Gọi dao chuẩn và dùng tay quay đưa mũi dao tiếp xúc nhẹ với bề mặt làm việc mong muốn của phôi.", score: 0.5, note: "Tiếp xúc nhẹ, không ép dao." },
      { id: "9", label: "Tại WORK OFFSET, nhập Z_M vào G54 cột Z và cộng/trừ đúng chiều cao ê-tô/tấm kê nếu gốc ở đáy.", score: 1, note: "Sai dấu cao độ đồ gá: không đạt." },
    ],
  },
  {
    id: "test",
    title: "V. Kiểm tra an toàn và chạy thử (Test Offset – MDI)",
    maxScore: 2,
    items: [
      { id: "10", label: "Nâng Z lên vị trí cao an toàn; chuyển MDI và nhập đúng: G90 G54; T1 M06; M3 S800; G43 H01 G00 X0 Y0; Z10; Z0; M5.", score: 1, note: "Thiếu G43 H01: 0 điểm.", critical: true },
      { id: "11", label: "Bật SBL, nhấn CYCLE START để chạy từng lệnh; xác nhận dao tới đúng X/Y, dừng tại Z10 và chạm đúng mặt phôi ở Z0.", score: 1, note: "Dao đâm phôi hoặc dừng sai khoảng cách: không đạt.", critical: true },
    ],
  },
];

export const millingZeroTolerance = [
  "Không nâng trục Z lên cao khi di chuyển dao giữa các biên phôi, gây va đập hoặc cọ xát dao vào phôi.",
  "Để xảy ra đâm dao vào phôi, ê-tô hoặc Z-Setter do bấm nhầm nút hoặc di chuyển sai hướng.",
  "Cho trục chính quay quá tốc độ cho phép khi dò biên bằng đầu dò cơ khí lệch tâm, gây văng hoặc gãy đầu dò.",
  "Không chạy thử Test Offset ở chế độ MDI trước khi vận hành tự động.",
] as const;

export const turningChecklistSections: MillingChecklistSection[] = [
  {
    id: "turn-prep",
    title: "I. Chuẩn bị và gá lắp",
    maxScore: 1,
    items: [
      { id: "T1", label: "Chuẩn bị đầy đủ thước cặp đo phôi, lục giác mở chấu mâm cặp và dao tiện cần dùng.", score: 0.3, note: "Thiếu dụng cụ hoặc dùng sai loại thước đo: không đạt." },
      { id: "T2", label: "Kiểm tra chiều dài phôi bằng thước cặp trước khi gá và ghi lại giá trị H_phôi.", score: 0.3, note: "Đo sau khi đã kẹp hoặc sai vị trí chuẩn: không đạt." },
      { id: "T3", label: "Dùng lục giác mở chấu mâm cặp, gá phôi và siết với lực kẹp vừa đủ, đúng kỹ thuật.", score: 0.4, note: "Phôi lỏng hoặc lệch tâm: không đạt.", critical: true },
    ],
  },
  {
    id: "turn-work-offset",
    title: "II. Cài đặt thông số phôi",
    maxScore: 2,
    items: [
      { id: "T4.1", label: "Nhấn OFFSET, vào bảng Work Shift; nhấn DEL đưa dữ liệu X, Z về 0.", score: 0.5, note: "Không xóa dữ liệu cũ có thể gây chồng lấn offset." },
      { id: "T4.2", label: "Lấy khoảng cách MA (khoảng cách từ điểm chuẩn máy M đến mặt đầu mâm cặp A), thêm dấu âm và nhập vào ô Z cột Shift Value.", score: 0.5, note: "Sai dấu hoặc nhập nhầm cột: không đạt." },
      { id: "T4.3", label: "Lấy chiều dài phôi AW (khoảng cách từ mặt đầu mâm cặp A đến gốc toạ độ phôi W) đã đo, thêm dấu âm và nhập vào Z cột Measurement.", score: 0.5, note: "Phải dùng số đo của phôi thực tế đang gá." },
      { id: "T4.4", label: "Kiểm tra lại Z Work Shift và xác nhận không dùng phương pháp chạm dao vào phôi để lấy gốc Z.", score: 0.5, note: "Dùng lại phương pháp cũ: không đạt.", critical: true },
    ],
  },
  {
    id: "turn-tool-setup",
    title: "III. Cài đặt thông số dao (Tool Geometry)",
    maxScore: 3.5,
    items: [
      { id: "T5.1", label: "Nhấn OFFSET, vào Geometry; nhấn DEL đưa toàn bộ dữ liệu cột X, Z về 0.", score: 0.5, note: "Không xóa offset dao cũ: không đạt." },
      { id: "T5.2", label: "Chuyển sang MDI, nhấn PROGRM, chọn dao cần cài và gọi T0202.", score: 0.5, note: "Gọi sai mã dao hoặc offset: không đạt." },
      { id: "T5.3", label: "Cho trục chính quay bằng lệnh M03 S800 trên máy TURN 55.", score: 0.5, note: "Sai chiều quay hoặc tốc độ quá cao: lỗi an toàn.", critical: true },
      { id: "T5.4", label: "Chuyển sang JOG và nhấn POS để mở màn hình Position.", score: 0.5, note: "Xác nhận đúng chế độ trước khi di chuyển dao." },
      { id: "T5.5", label: "Đặt bước tiến 40%, đưa dao cách mặt đầu khoảng 5 mm theo Z rồi giảm xuống 2% trước khi tiếp cận.", score: 0.5, note: "Giữ 40% khi cách phôi dưới 5 mm: lỗi an toàn nặng.", critical: true },
      { id: "T5.6", label: "Ở bước tiến 2%, chạm nhẹ mặt đầu phôi và ghi vị trí Z trên màn hình Position Absolute.", score: 0.5, note: "Chạm quá mạnh gây xước phôi hoặc mẻ dao: không đạt." },
      { id: "T5.7", label: "Nhấn OFFSET vào Geometry và nhập giá trị Z vừa ghi vào ô nhớ 02 cột Z.", score: 0.5, note: "Nhập nhầm ô nhớ hoặc dao khác: không đạt." },
    ],
  },
  {
    id: "turn-x",
    title: "IV. Xác định X dao — tiện thử đo đường kính",
    maxScore: 2.5,
    items: [
      { id: "T6.1", label: "Đưa dao cách mặt trụ khoảng 5 mm theo X rồi tiến từ từ cho dao chạm mặt trụ.", score: 0.5, note: "Tiến bước lớn khi dao cách phôi dưới 5 mm: không đạt." },
      { id: "T6.2", label: "Đưa dao theo Z ra ngoài mặt đầu khoảng 5 mm và lấy chiều sâu cắt khoảng 1 mm.", score: 0.5, note: "Kiểm tra hướng trục trước khi di chuyển." },
      { id: "T6.3", label: "Tiện đoạn trụ ngắn L = 10 mm rồi lùi dao theo Z ra ngoài mặt đầu khoảng 50 mm.", score: 0.5, note: "Không lùi dao an toàn trước khi dừng trục chính: lỗi an toàn.", critical: true },
      { id: "T6.4", label: "Dừng hẳn trục chính, mở cửa và đo đường kính đoạn trụ vừa tiện bằng thước cặp; ghi lại kết quả.", score: 0.5, note: "Mở cửa khi trục chính chưa dừng hẳn: lỗi an toàn nặng.", critical: true },
      { id: "T6.5", label: "Mở OFFSET → Geometry, chọn ô nhớ 02 cột X; nhập X cộng đường kính vừa đo và nhấn F4 MEASURE.", score: 0.5, note: "Nhập bán kính thay vì đường kính hoặc sai cấu trúc: không đạt." },
    ],
  },
  {
    id: "turn-test",
    title: "V. Kiểm tra an toàn và hoàn tất (Test Offset)",
    maxScore: 1,
    items: [
      { id: "T7.1", label: "Đóng cửa máy, chuyển sang MDI, bật Single Block (SBL), gọi T0202 và chạy thử kiểm tra dao di chuyển đúng theo offset vừa cài.", score: 0.5, note: "Không chạy Test Offset bằng MDI + SBL: không đạt.", critical: true },
      { id: "T7.2", label: "Hoàn thành cài đặt dao, phôi; vệ sinh khu vực, tắt trục chính và đưa máy về trạng thái an toàn.", score: 0.5, note: "Bàn giao máy sạch và ở trạng thái an toàn." },
    ],
  },
];

export const turningZeroTolerance = [
  "Không để xảy ra đâm dao vào phôi, mâm cặp hoặc bộ phận máy do bấm nhầm nút hay di chuyển sai hướng.",
  "Không mở cửa khi trục chính chưa dừng hẳn và không vận hành khi cửa an toàn chưa đóng.",
  "Không dùng phương pháp chạm dao vào phôi để lấy gốc Z; phải dùng thước cặp đo H_phôi.",
  "Phải chạy thử Test Offset ở chế độ MDI + Single Block trước khi vận hành tự động.",
] as const;

type TabId = (typeof tabs)[number]["id"];

export type MillingChecklistItem = {
  id: string;
  label: string;
  score: number;
  note: string;
  critical?: boolean;
};

export type MillingChecklistSection = {
  id: string;
  title: string;
  maxScore: number;
  items: MillingChecklistItem[];
};

export const turningMachiningChecklistSections: MillingChecklistSection[] = [
  {
    id: "turn-machining-prep",
    title: "I. Chuẩn bị và an toàn trước khi gia công",
    maxScore: 1.5,
    items: [
      { id: "M1", label: "Đọc kỹ bản vẽ chi tiết, xác định đúng trình tự nguyên công (tiện thô → tiện tinh → cắt rãnh/ren nếu có).", score: 0.5, note: "Không xác định được trình tự nguyên công: không đạt." },
      { id: "M2", label: "Chuẩn bị đủ phôi, dao, dụng cụ đo (thước cặp/panme) theo đúng quy trình công nghệ đã lập.", score: 0.5, note: "Thiếu dao hoặc dụng cụ đo cần thiết: không đạt." },
      { id: "M3", label: "Mặc đầy đủ bảo hộ lao động, không đeo găng tay khi máy đang chạy, đóng cửa an toàn trước khi vận hành tự động.", score: 0.5, note: "Vi phạm an toàn cá nhân cơ bản: lỗi loại trực tiếp.", critical: true },
    ],
  },
  {
    id: "turn-machining-setup",
    title: "II. Gá đặt phôi, dao và cài đặt gốc tọa độ",
    maxScore: 2,
    items: [
      { id: "M4", label: "Gá phôi đúng kỹ thuật, đủ chiều dài kẹp, kiểm tra độ đảo trước khi cho trục chính quay.", score: 0.5, note: "Phôi lỏng hoặc lệch tâm: lỗi an toàn nặng.", critical: true },
      { id: "M5", label: "Gá dao đúng thứ tự trên đài dao, đủ cứng vững, không vướng hành trình khi gia công.", score: 0.5, note: "Dao gá lỏng hoặc sai thứ tự: không đạt." },
      { id: "M6", label: "Cài đặt lại gốc phôi G54 và bù dao (Geometry) đúng theo quy trình, không dùng lại offset của bài trước.", score: 0.5, note: "Dùng lại offset cũ chưa kiểm tra: lỗi nghiêm trọng.", critical: true },
      { id: "M7", label: "Nhập đúng chương trình NC đã được giảng viên duyệt; không tự ý sửa chương trình khi chưa mô phỏng lại.", score: 0.5, note: "Sửa chương trình mà không mô phỏng lại: không đạt." },
    ],
  },
  {
    id: "turn-machining-run",
    title: "III. Chạy thử và gia công",
    maxScore: 2.5,
    items: [
      { id: "M8", label: "Chạy mô phỏng, Dry Run hoặc Single Block kết hợp Feed Override thấp trước khi cắt thật toàn bộ chương trình.", score: 1, note: "Chạy thẳng AUTO 100% khi chưa kiểm tra: lỗi loại trực tiếp.", critical: true },
      { id: "M9", label: "Theo dõi sát quá trình gia công, sẵn sàng Feed Hold hoặc dừng khẩn khi có rung động, tiếng kêu hay phoi bất thường.", score: 1, note: "Rời vị trí máy hoặc không quan sát khi máy đang chạy: không đạt." },
      { id: "M10", label: "Đổi dao đúng trình tự (tiện thô → tiện tinh…), dừng hẳn trục chính trước khi thao tác tay vào vùng dao.", score: 0.5, note: "Thao tác tay khi trục chính còn quay: lỗi an toàn nặng." },
    ],
  },
  {
    id: "turn-machining-inspect",
    title: "IV. Đo kiểm sản phẩm sau gia công",
    maxScore: 2.5,
    items: [
      { id: "M11", label: "Dừng hẳn máy, tháo phôi an toàn, dùng thước cặp/panme đo đúng các kích thước chính theo bản vẽ.", score: 1, note: "Đo khi trục chính chưa dừng hẳn: lỗi an toàn nặng." },
      { id: "M12", label: "Các kích thước đo được nằm trong dung sai cho phép theo bản vẽ hoặc theo yêu cầu của giảng viên.", score: 1, note: "Sai kích thước ngoài dung sai: không đạt." },
      { id: "M13", label: "Bề mặt gia công không còn vết dao rõ, không bavia lớn, độ bóng đạt yêu cầu.", score: 0.5, note: "Bề mặt còn bavia lớn hoặc vết dao rõ: không đạt." },
    ],
  },
  {
    id: "turn-machining-finish",
    title: "V. Kết thúc ca và vệ sinh 5S",
    maxScore: 1.5,
    items: [
      { id: "M14", label: "Đưa bàn dao về vị trí an toàn, tắt trục chính, tắt dung dịch làm mát đúng trình tự trước khi rời máy.", score: 0.5, note: "Bỏ máy ở trạng thái chưa an toàn: không đạt." },
      { id: "M15", label: "Vệ sinh phoi, lau máy, sắp xếp dao và dụng cụ đúng nơi quy định theo 5S.", score: 0.5, note: "Không vệ sinh khu vực làm việc: không đạt." },
      { id: "M16", label: "Ghi nhận kết quả đo, lỗi (nếu có) và nguyên nhân vào phiếu thực hành hoặc nộp minh chứng cho giảng viên.", score: 0.5, note: "Không ghi nhận kết quả đo kiểm: không đạt." },
    ],
  },
];

export const turningMachiningZeroTolerance = [
  "Không xử lý ngay (Feed Hold/dừng khẩn) khi xảy ra va chạm dao–phôi hoặc phôi có nguy cơ văng ra khi đang quay.",
  "Chạy chương trình ở chế độ AUTO tốc độ 100% khi chưa mô phỏng hoặc chưa chạy Single Block kiểm tra trước.",
  "Mở cửa an toàn hoặc đưa tay vào vùng mâm cặp/dao khi trục chính còn đang quay.",
  "Tự công bố sản phẩm đạt yêu cầu mà không đo kiểm bằng dụng cụ đo thực tế.",
] as const;

export const millingMachiningChecklistSections: MillingChecklistSection[] = [
  {
    id: "mill-machining-prep",
    title: "I. Chuẩn bị và an toàn trước khi gia công",
    maxScore: 1.5,
    items: [
      { id: "P1", label: "Đọc kỹ bản vẽ chi tiết, xác định đúng trình tự nguyên công (phay thô → phay tinh → khoan/tarô nếu có).", score: 0.5, note: "Không xác định được trình tự nguyên công: không đạt." },
      { id: "P2", label: "Chuẩn bị đủ dao, ê-tô, phôi và dụng cụ đo theo đúng quy trình công nghệ đã lập.", score: 0.5, note: "Thiếu dao hoặc dụng cụ đo cần thiết: không đạt." },
      { id: "P3", label: "Mặc đầy đủ bảo hộ lao động, không đeo găng tay khi máy đang chạy, đóng cửa an toàn trước khi vận hành tự động.", score: 0.5, note: "Vi phạm an toàn cá nhân cơ bản: lỗi loại trực tiếp.", critical: true },
    ],
  },
  {
    id: "mill-machining-setup",
    title: "II. Gá đặt phôi, dao và cài đặt gốc tọa độ",
    maxScore: 2,
    items: [
      { id: "P4", label: "Gá phôi trên ê-tô chắc chắn, kiểm tra độ song song với bàn máy bằng đồng hồ so nếu cần.", score: 0.5, note: "Phôi lỏng hoặc lệch mặt phẳng: lỗi an toàn nặng.", critical: true },
      { id: "P5", label: "Gá dao đúng, đủ chiều dài kẹp, kiểm tra độ đảo (runout) trước khi gia công.", score: 0.5, note: "Dao gá lỏng hoặc lệch tâm: không đạt." },
      { id: "P6", label: "Cài đặt lại G54 và bù chiều dài/bán kính dao (H/D) đúng cho từng dao, không dùng lại offset của bài trước.", score: 0.5, note: "Dùng lại offset cũ chưa kiểm tra: lỗi nghiêm trọng.", critical: true },
      { id: "P7", label: "Nhập đúng chương trình NC đã được giảng viên duyệt; không tự ý sửa chương trình khi chưa mô phỏng lại.", score: 0.5, note: "Sửa chương trình mà không mô phỏng lại: không đạt." },
    ],
  },
  {
    id: "mill-machining-run",
    title: "III. Chạy thử và gia công",
    maxScore: 2.5,
    items: [
      { id: "P8", label: "Chạy mô phỏng, Dry Run hoặc Single Block kết hợp Feed Override thấp trước khi cắt thật toàn bộ chương trình.", score: 1, note: "Chạy thẳng AUTO 100% khi chưa kiểm tra: lỗi loại trực tiếp.", critical: true },
      { id: "P9", label: "Theo dõi sát quá trình gia công, xử lý kịp thời khi rung động, tiếng kêu bất thường hoặc gãy dao.", score: 1, note: "Rời vị trí máy hoặc không quan sát khi máy đang chạy: không đạt." },
      { id: "P10", label: "Đổi dao đúng trình tự, kiểm tra lại offset (H/D) mỗi khi thay dao mới.", score: 0.5, note: "Đổi dao không kiểm tra lại offset: không đạt." },
    ],
  },
  {
    id: "mill-machining-inspect",
    title: "IV. Đo kiểm sản phẩm sau gia công",
    maxScore: 2.5,
    items: [
      { id: "P11", label: "Dừng hẳn máy, tháo phôi an toàn, dùng thước cặp/panme đo đúng các kích thước biên dạng/lỗ/rãnh chính theo bản vẽ.", score: 1, note: "Đo khi trục chính chưa dừng hẳn: lỗi an toàn nặng." },
      { id: "P12", label: "Các kích thước đo được nằm trong dung sai cho phép theo bản vẽ hoặc theo yêu cầu của giảng viên.", score: 1, note: "Sai kích thước ngoài dung sai: không đạt." },
      { id: "P13", label: "Bề mặt gia công phẳng, không bavia lớn, các góc/lỗ đúng vị trí theo bản vẽ.", score: 0.5, note: "Bề mặt còn bavia lớn hoặc sai vị trí: không đạt." },
    ],
  },
  {
    id: "mill-machining-finish",
    title: "V. Kết thúc ca và vệ sinh 5S",
    maxScore: 1.5,
    items: [
      { id: "P14", label: "Đưa bàn máy/dao về vị trí an toàn, dừng trục chính, tắt dung dịch làm mát đúng trình tự trước khi rời máy.", score: 0.5, note: "Bỏ máy ở trạng thái chưa an toàn: không đạt." },
      { id: "P15", label: "Vệ sinh phoi, lau máy, sắp xếp dao và dụng cụ đúng nơi quy định theo 5S.", score: 0.5, note: "Không vệ sinh khu vực làm việc: không đạt." },
      { id: "P16", label: "Ghi nhận kết quả đo, lỗi (nếu có) và nguyên nhân vào phiếu thực hành hoặc nộp minh chứng cho giảng viên.", score: 0.5, note: "Không ghi nhận kết quả đo kiểm: không đạt." },
    ],
  },
];

export const millingMachiningZeroTolerance = [
  "Không xử lý ngay (Feed Hold/dừng khẩn) khi xảy ra va chạm dao–phôi hoặc gãy dao văng mảnh.",
  "Chạy chương trình ở chế độ AUTO tốc độ 100% khi chưa mô phỏng hoặc chưa chạy Single Block kiểm tra trước.",
  "Mở cửa an toàn hoặc đưa tay vào vùng dao khi trục chính còn đang quay.",
  "Tự công bố sản phẩm đạt yêu cầu mà không đo kiểm bằng dụng cụ đo thực tế.",
] as const;

export type PracticalChecklistLessonId = "lesson-4-turn" | "lesson-4-mill" | "lesson-5" | "lesson-6";

export const cncChecklistConfig: Record<
  PracticalChecklistLessonId,
  { sections: MillingChecklistSection[]; zeroTolerance: readonly string[]; title: string; description: string }
> = {
  "lesson-4-turn": { sections: turningChecklistSections, zeroTolerance: turningZeroTolerance, title: "Check list kỹ năng thực hành", description: "Gá phôi, cài đặt offset phôi và dao trên máy tiện CNC." },
  "lesson-4-mill": { sections: millingChecklistSections, zeroTolerance: millingZeroTolerance, title: "Check list kỹ năng thực hành", description: "Cài đặt dao, phôi trên máy phay CNC và kiểm tra Test Offset." },
  "lesson-5": { sections: turningMachiningChecklistSections, zeroTolerance: turningMachiningZeroTolerance, title: "Check list kiểm tra thực hành gia công tiện", description: "An toàn, quy trình gia công và đo kiểm sản phẩm trên bài tập tổng hợp tiện CNC." },
  "lesson-6": { sections: millingMachiningChecklistSections, zeroTolerance: millingMachiningZeroTolerance, title: "Check list kiểm tra thực hành gia công phay", description: "An toàn, quy trình gia công và đo kiểm sản phẩm trên bài tập tổng hợp phay CNC." },
};

// demo: chỉ dùng ở trang xem thử /dev (không courseId) để thấy dải cổng ở các trạng thái đạt / chờ duyệt / đang làm.
export default function CncCourseWorkspace({ embedded = false, courseId, initialLessonId, demo }: { embedded?: boolean; courseId?: number; initialLessonId?: string; demo?: { passed: string[]; approved: CompetencyId[] } }) {
  const { profile: viewerProfile, session } = useAuth();
  const [lessons, setLessons] = useState<CncLesson[]>([]);
  useEffect(() => {
    let cancelled = false;
    fetchCncLessons()
      .then((rows) => {
        if (!cancelled) setLessons(rows.filter((row) => row.id !== "intro" && !row.id.startsWith("flip-"))); // flip-N = phiếu buổi, trang /lop-hoc/cnc/buoi
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, []);
  // Bài đang mở: prop (trang /lop-hoc/cnc/<id>) hoặc ?bai= trên URL (server trả "" để không lệch hydrate).
  const urlLessonId = useSyncExternalStore(subscribeStorageNoop, readBaiParam, () => "");
  const requestedLessonId = initialLessonId || urlLessonId;
  const validInitialLessonId = requestedLessonId && lessons.some((item) => item.id === requestedLessonId) ? requestedLessonId : undefined;
  const [lessonId, setLessonId] = useState(validInitialLessonId ?? "lesson-1");
  const [expandedLessonId, setExpandedLessonId] = useState<string | null>(validInitialLessonId ?? null);
  const [tab, setTab] = useState<TabId | null>(validInitialLessonId ? "ly_thuyet" : null);
  const [lessonSearch, setLessonSearch] = useState("");
  // Trang khoá học theo khuôn trang lớp các môn khác: chương đang chọn (≥640) + chương đang gấp (<640).
  const [pickedChapter, setPickedChapter] = useState(0);
  const [collapsedChapters, setCollapsedChapters] = useState<Set<number>>(() => new Set());
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [passedAssessments, setPassedAssessments] = useState<Set<string>>(() => new Set(demo?.passed ?? []));
  const [assessmentAttempts, setAssessmentAttempts] = useState<Record<string, number>>({});
  const [competencyPermissions, setCompetencyPermissions] = useState<CompetencyPermission[]>(() => (demo?.approved ?? []).map((competency_id) => ({ course_id: 0, student_id: "", competency_id, status: "approved", note: "", approved_at: null, updated_at: "", approved_by: null })));
  const [openLessonIds, setOpenLessonIds] = useState<string[]>([]);
  // Dải cổng chỉ hiện khi đã tải xong kết quả + quyền năng lực (tránh nháy "Chưa làm").
  const [gateDataLoaded, setGateDataLoaded] = useState({ records: false, permissions: false });
  const [lessonFiles, setLessonFiles] = useState<CncLessonFile[]>([]);
  const [lessonVideos, setLessonVideos] = useState<CncLessonVideo[]>([]);
  const [quizBanks, setQuizBanks] = useState<Record<string, CncQuizQuestion[]>>({});
  useEffect(() => {
    let cancelled = false;
    fetchCncQuizBanks(CNC_ACTIVE_QUIZ_BANK_KEYS).then((map) => { if (!cancelled) setQuizBanks(map); }).catch(() => undefined);
    return () => { cancelled = true; };
  }, []);
  const markCompleted = useCallback((completedLessonId: string) => {
    setCompleted((current) => current[completedLessonId] ? current : ({ ...current, [completedLessonId]: true }));
    setPassedAssessments((current) => new Set(current).add(`${completedLessonId}:final`));
    if (courseId && session?.user.id && viewerProfile?.role !== "admin" && !CNC_FINAL_TEST_BANK[completedLessonId]) void recordCncLearningResult({ courseId, lessonId: completedLessonId, completed: true });
  }, [courseId, session?.user.id, viewerProfile?.role]);

  const recordQuiz = useCallback((quizLessonId: string, assessmentId: string, quizScore: number, total: number, didPass: boolean, answers?: QuizAnswers) => {
    if (didPass) setPassedAssessments((current) => new Set(current).add(`${quizLessonId}:${assessmentId}`));
    setAssessmentAttempts((current) => { const key = `${quizLessonId}:${assessmentId}`; return { ...current, [key]: (current[key] ?? 0) + 1 }; });
    if (!courseId || !session?.user.id || viewerProfile?.role === "admin") return;
    // Quiz trắc nghiệm có ngân hàng: gửi BÀI LÀM, server chấm và ghi điểm (cnc_quiz_submit). Bài khác vẫn gửi điểm như cũ.
    if (answers) { void submitCncQuiz({ courseId, lessonId: quizLessonId, assessmentId, answers: quizAnswersByIndex(answers) }).catch(() => undefined); return; }
    void recordCncLearningResult({ courseId, lessonId: quizLessonId, assessmentId, score: quizScore, total, completed: didPass });
  }, [courseId, session?.user.id, viewerProfile?.role]);

  const lesson = lessons.find((item) => item.id === lessonId) ?? lessons[0];
  const matchingLessons = lessons.filter((item) =>
    `${item.title} ${item.shortTitle}`.toLocaleLowerCase("vi-VN").includes(
      lessonSearch.trim().toLocaleLowerCase("vi-VN"),
    ),
  );
  const visibleLessons = validInitialLessonId
    ? matchingLessons.filter((item) => item.id === validInitialLessonId)
    : matchingLessons;

  useEffect(() => {
    if (!courseId || !session?.user.id || viewerProfile?.role === "admin") return;
    let cancelled = false;
    fetchCncLearningRecords(courseId, session.user.id).then((rows) => {
      if (!cancelled) {
        setCompleted(Object.fromEntries([...completedCncLessons(rows)].map((id) => [id, true])));
        setPassedAssessments(passedAssessmentKeys(rows));
        setAssessmentAttempts(Object.fromEntries(rows.map((row) => [`${row.lesson_id}:${row.assessment_id}`, row.attempt_count])));
      }
    }).catch(() => undefined).finally(() => { if (!cancelled) setGateDataLoaded((current) => ({ ...current, records: true })); });
    return () => { cancelled = true; };
  }, [courseId, session?.user.id, viewerProfile?.role]);

  useEffect(() => {
    if (!courseId || viewerProfile?.role === "admin") return;
    void fetchOpenCncLessons(courseId).then((ids) => {
      setOpenLessonIds(ids);
      // Mặc định mở chương có bài giảng viên mới mở (chương cuối còn bài mở) để SV không phải tự bấm tìm.
      let last = 0;
      CNC_CHAPTERS.forEach((chapter, index) => { if (chapter.lessonIds.some((id) => ids.includes(id))) last = index; });
      setPickedChapter(last);
    }).catch(() => setOpenLessonIds([]));
  }, [courseId, viewerProfile?.role]);

  useEffect(() => {
    if (!courseId || !session?.user.id || viewerProfile?.role === "admin") return;
    void fetchCourseCompetencyPermissions(courseId, session.user.id).then(setCompetencyPermissions).catch(() => setCompetencyPermissions([])).finally(() => setGateDataLoaded((current) => ({ ...current, permissions: true })));
  }, [courseId, session?.user.id, viewerProfile?.role]);

  useEffect(() => {
    const requestedLesson = validInitialLessonId;
    if (!requestedLesson) return;
    // ?bai=…#tab-luyen_tap (dải cổng ở trang khoá học): mở thẳng tab đó rồi cuộn tới.
    const hash = decodeURIComponent(window.location.hash.slice(1));
    const tabHash = /^tab-([a-z_]+)$/.exec(hash)?.[1];
    const openTab = lessonTabs(requestedLesson).find((t) => t.id === tabHash)?.id;
    const timer = window.setTimeout(() => {
      setLessonId(requestedLesson);
      setExpandedLessonId(requestedLesson);
      setTab(openTab ?? "ly_thuyet");
    }, 0);
    // ?bai=…#muc-N (link quiz chuẩn bị / phiếu buổi): đợi tab Lý thuyết vẽ xong body_html rồi cuộn tới mục (tối đa ~10 s).
    const anchor = openTab ? `cnc-section-${requestedLesson}-${openTab}` : hash;
    let tries = 0;
    const poll = /^[\w-]+$/.test(anchor) ? window.setInterval(() => {
      const target = document.getElementById(anchor);
      if (target || ++tries > 66) window.clearInterval(poll);
      // window.scrollTo (không scrollIntoView: nó cuộn ngang cả khung bài overflow); "instant" vì html có scroll-behavior smooth.
      if (target) window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 92, behavior: "instant" });
    }, 150) : 0;
    return () => { window.clearTimeout(timer); window.clearInterval(poll); };
  }, [validInitialLessonId, lessons]);

  useEffect(() => {
    let cancelled = false;
    fetchCncLessonFiles(lessonId)
      .then((files) => {
        if (!cancelled) setLessonFiles(files);
      })
      .catch(() => {
        if (!cancelled) setLessonFiles([]);
      });
    return () => {
      cancelled = true;
    };
  }, [lessonId]);

  useEffect(() => {
    let cancelled = false;
    fetchCncLessonVideos(lessonId)
      .then((videos) => {
        if (!cancelled) setLessonVideos(videos);
      })
      .catch(() => {
        if (!cancelled) setLessonVideos([]);
      });
    return () => {
      cancelled = true;
    };
  }, [lessonId]);

  const competencyStates = cncCompetencyStates(Array.from(passedAssessments).map(key => { const separator=key.lastIndexOf(":"); return {course_id:courseId??0,student_id:session?.user.id??"",lesson_id:key.slice(0,separator),assessment_id:key.slice(separator+1),completed:true,latest_score:null,best_score:null,total_questions:null,attempt_count:1,last_activity_at:""}; }),competencyPermissions);

  if (!lesson) {
    return (
      <div className={`cnc-shell lesson-shell lesson-shell--cttc ${embedded ? "cnc-embedded" : ""}`}>
        <p style={{ padding: 24 }}>Đang tải bài học…</p>
      </div>
    );
  }
  const meta = lessonMeta[lesson.id] ?? { theory: 0, practice: 0, test: 0 };


  const isLessonLocked = (id: string) => {
    const teacherLocked = openLessonIds.length>0&&!openLessonIds.includes(id);
    return viewerProfile?.role !== "admin" && (teacherLocked||(id === "lesson-5" && !competencyStates["turn-machining"].approved) || (id === "lesson-6" && !competencyStates["mill-machining"].approved));
  };
  // Bài 6–7 chỉ khoá vì chưa duyệt năng lực (giảng viên đã mở bài): vẫn cho đọc tab Lý thuyết để chuẩn bị buổi 8–11
  // (thầy chốt 9/11/2026); các tab thực hành/kiểm tra mở khi được duyệt.
  const isTheoryOnly = (id: string) => isLessonLocked(id) && !(openLessonIds.length>0&&!openLessonIds.includes(id));
  // Giảng viên (admin) không có tiến độ riêng → không hiện dải; trang /dev không courseId thì hiện ngay.
  const showGates = viewerProfile?.role !== "admin" && (!courseId || (gateDataLoaded.records && gateDataLoaded.permissions));
  const gateStates = cncGateStates(passedAssessments, (id) => competencyStates[id].approved, isLessonLocked);

  const record = (assessmentId: string, value: number, total: number, didPass: boolean, answers?: QuizAnswers) => recordQuiz(lesson.id, assessmentId, value, total, didPass, answers);
  const isProgramming = lesson.id === "lesson-2" || lesson.id === "lesson-3";
  const isOperation = lesson.id === "lesson-4-turn" || lesson.id === "lesson-4-mill";
  const isMachining = lesson.id === "lesson-5" || lesson.id === "lesson-6";
  const machineName = lesson.id === "lesson-4-turn" || lesson.id === "lesson-5" ? "tiện" : "phay";
  const showPrep = Boolean(courseId && session?.user.id && viewerProfile?.role !== "admin");

  const renderSectionContent = (sectionId: TabId) => {
    if (sectionId === "ly_thuyet") return <>
      <Outcomes lesson={lesson} meta={meta} />
      <LessonBody lesson={lesson} />
      {showPrep && courseId && session && <LazyErrorBoundary fallback={null}><div id="cnc-chuan-bi" className="mt-8"><CncPrepQuiz courseId={courseId} studentId={session.user.id} lessonId={lesson.id} /></div></LazyErrorBoundary>}
      <Resources lesson={lesson} files={lessonFiles.filter((file) => file.kind === "material")} />
    </>;
    if (sectionId === "video") return <Video lesson={lesson} videos={lessonVideos} />;
    if (sectionId === "bai_tap_mau") return <LazyErrorBoundary fallback={null}><CncWorkedExamples lessonId={lesson.id} onDone={() => setTab("luyen_tap")} /></LazyErrorBoundary>;
    if (sectionId === "luyen_tap") {
      if (isProgramming) return <ProgrammingTestSuite key={`${lesson.id}-lt`} lessonId={lesson.id as "lesson-2" | "lesson-3"} lessonTitle={lesson.shortTitle} courseId={courseId} quizBanks={quizBanks} only={["exercise-1", "exercise-2", "exercise-3-short"]} kicker="LUYỆN TẬP · LÀM LẠI NHIỀU LẦN" title="Nhận biết và dịch lệnh" description="Mỗi lượt rút câu ngẫu nhiên; làm tới khi đạt rồi chuyển sang BTVN." onResult={record} onPassed={() => undefined} passed={passedAssessments} attempts={assessmentAttempts} />;
      if (isOperation) {
        const enabled = viewerProfile?.role === "admin" || ["machine-operation", "tool-setup"].every((assessmentId) => passedAssessments.has(`${lesson.id}:${assessmentId}`));
        return <>
          <OperationTestSuite key={lesson.id} machine={machineName} courseId={courseId} quizBanks={quizBanks} onResult={record} onCompleted={() => setCompleted(current=>({...current,[lesson.id]:true}))} passed={passedAssessments} attempts={assessmentAttempts} />
          <h3 className="cnc-subheading">Checklist tự luyện</h3>
          <PracticalChecklistPanel fixedMode="practice" machine={machineName} lessonId={lesson.id as "lesson-4-turn" | "lesson-4-mill"} enabled={enabled} lockedMessage={`Đạt cả hai bài Vận hành máy và Cài đặt dao ${machineName} ở trên để mở checklist tự luyện.`} courseId={courseId} onResult={record} />
        </>;
      }
      if (isMachining) return <PracticalChecklistPanel fixedMode="practice" machine={machineName} lessonId={lesson.id as "lesson-5" | "lesson-6"} enabled lockedMessage="" courseId={courseId} onResult={record} />;
      return null;
    }
    if (sectionId === "bai_tap_ve_nha") {
      if (isProgramming) return <ProgrammingTestSuite key={`${lesson.id}-btvn`} lessonId={lesson.id as "lesson-2" | "lesson-3"} lessonTitle={lesson.shortTitle} courseId={courseId} quizBanks={quizBanks} only={["exercise-3", "exercise-4", "exercise-5"]} kicker="BÀI TẬP VỀ NHÀ" title="Viết và kiểm chứng chương trình" description="Điền khuyết, viết chương trình từ bản vẽ, mô phỏng rồi nộp minh chứng cho giảng viên." onResult={record} onPassed={() => undefined} passed={passedAssessments} attempts={assessmentAttempts} />;
      return null;
    }
    const finalTest = (heading: boolean, completesLesson: boolean) => <StandardTest key={lesson.id} lessonId={lesson.id} lessonTitle={lesson.shortTitle} quizBanks={quizBanks} showHeading={heading} onResult={(value,total,didPass,answers)=>record("final",value,total,didPass,answers)} onPassed={() => { if (completesLesson) markCompleted(lesson.id); }} />;
    if (isOperation) return <>
      {finalTest(true, false)}
      <h3 className="cnc-subheading">Checklist thực hành (chấm chéo)</h3>
      <PracticalChecklistPanel fixedMode="cross-check" machine={machineName} lessonId={lesson.id as "lesson-4-turn" | "lesson-4-mill"} enabled lockedMessage="" courseId={courseId} onResult={record} />
    </>;
    if (isMachining) return <>
      {finalTest(true, false)}
      <h3 className="cnc-subheading">Checklist thực hành (chấm chéo)</h3>
      <PracticalChecklistPanel fixedMode="cross-check" machine={machineName} lessonId={lesson.id as "lesson-5" | "lesson-6"} enabled lockedMessage="" courseId={courseId} onResult={record} />
      <SectionHeading icon={FileQuestion} kicker="THI THỰC HÀNH" title="Thi thực hành tổng hợp" description="Tự đánh giá theo rubric mà giảng viên sẽ dùng để chấm chính thức: lập trình, mô phỏng, cài đặt dao/phôi và gia công." />
      <RubricSelfAssessment key={lesson.id} machine={lesson.id === "lesson-5" ? "tien" : "phay"} courseId={courseId} />
    </>;
    if (lesson.id === "lesson-3") return <>
      {finalTest(true, true)}
      <h3 className="cnc-subheading">Đề luyện thêm — nội suy, bù dao, chu trình, đọc chương trình</h3>
      <StandardTest key="lesson-3-extra" lessonId={lesson.id} lessonTitle={lesson.shortTitle} quizBanks={quizBanks} showHeading={false} extraBankKey="mill-program-2" extraTitle="Luyện thêm — Lập trình phay CNC" onPassed={() => undefined} />
    </>;
    return finalTest(true, true);
  };

  // Trang khoá học (chưa chọn bài): cùng khuôn trang lớp AVCN/Vật lí — rail chương ≥1024, dải chương 640–1023,
  // accordion chương <640; mỗi bài một dòng .class-lesson dẫn vào /lop-hoc/cnc/?bai= (B5, N2, N4).
  if (!requestedLessonId || (lessons.length > 0 && !validInitialLessonId)) {
    const chapterName = (title: string) => title.replace(/^[IVX]+\.\s*/, "");
    const lessonNo = (id: string) => CNC_CHAPTERS.flatMap((c) => [...c.lessonIds]).indexOf(id as never) + 1;
    const renderChapter = (chapterIndex: number, desktop: boolean) => {
      const chapter = CNC_CHAPTERS[chapterIndex];
      const items = chapter.lessonIds.map((id) => lessons.find((l) => l.id === id)).filter((l): l is CncLesson => Boolean(l));
      const done = items.filter((l) => completed[l.id]).length;
      const collapsed = !desktop && collapsedChapters.has(chapterIndex);
      const title = <span className="class-chapter-title"><span className="class-chapter-num">Chương {chapterIndex + 1}</span> · {chapterName(chapter.title)}</span>;
      return (
        <section key={chapter.title} className="class-chapter">
          {desktop ? <div className="class-chapter-head class-chapter-head--static">{title}</div> : (
            <button type="button" className="class-chapter-head" aria-expanded={!collapsed} onClick={() => setCollapsedChapters((cur) => { const next = new Set(cur); if (next.has(chapterIndex)) next.delete(chapterIndex); else next.add(chapterIndex); return next; })}>
              {title}
              {done > 0 && <small className={`class-chapter-count ${done === items.length ? "is-done" : ""}`}>{done === items.length ? <Check size={13} aria-label="Xong" /> : `${done}/${items.length}`}</small>}
              <ChevronDown size={17} className={collapsed ? "" : "rotate-180"} />
            </button>
          )}
          {!collapsed && (
            <ol className="class-lessons">
              {items.map((item) => {
                const theoryOnly = isTheoryOnly(item.id);
                const locked = isLessonLocked(item.id) && !theoryOnly;
                const isDone = Boolean(completed[item.id]);
                const m = lessonMeta[item.id];
                const inner = <>
                  <span className="class-num">{isDone ? <Check size={13} /> : lessonNo(item.id)}</span>
                  <span className="class-lesson-title">{plainLessonTitle(item.title)}<small>{item.duration}{m?.practice ? ` · ${m.practice} thực hành` : ""}</small></span>
                  <span className={`class-meta ${!isDone && !locked && !theoryOnly ? "class-meta--idle" : ""}`}>{locked ? <><LockKeyhole size={13} aria-hidden /> Đang khoá</> : theoryOnly ? "Đọc trước" : isDone ? "Hoàn thành" : null}</span>
                </>;
                return <li key={item.id}>{locked
                  ? <div className="class-lesson class-lesson--static" aria-disabled>{inner}</div>
                  : <a href={`/lop-hoc/cnc/?bai=${item.id}`} className={`class-lesson ${isDone ? "is-complete" : ""}`}>{inner}</a>}</li>;
              })}
            </ol>
          )}
        </section>
      );
    };
    return (
      <div className={`cnc-shell cnc-course-toc lesson-shell lesson-shell--cttc ${embedded ? "cnc-embedded" : ""}`}>
        <div className="lesson-layout lesson-layout--pick">
          <aside className="lesson-nav class-rail" aria-label="Chương trình học phần">
            <Link prefetch={false} href="/lop-hoc/cttc" className="lesson-rail-back"><ChevronRight size={15} className="rotate-180" aria-hidden /><span>CTTC</span></Link>
            <nav className="class-rail-box" aria-label="Chương">
              <p className="class-rail-title">Gia công CNC<span>Chương</span></p>
              <ol>
                {CNC_CHAPTERS.map((chapter, i) => {
                  const done = chapter.lessonIds.filter((id) => completed[id]).length;
                  return <li key={chapter.title}><button type="button" className={`class-rail-item ${i === pickedChapter ? "is-active" : ""}`} aria-current={i === pickedChapter ? "true" : undefined} onClick={() => setPickedChapter(i)}>
                    <span className="class-rail-n">{i + 1}</span><span>{chapterName(chapter.title)}</span><span className="class-rail-st">{done > 0 ? `${done}/${chapter.lessonIds.length}` : "—"}</span>
                  </button></li>;
                })}
              </ol>
            </nav>
          </aside>
          <div className="lesson-main lesson-main--single">
            <header className="lesson-head class-head">
              <div className="class-crumb-row">
                <nav className="lesson-breadcrumb" aria-label="Đường dẫn">
                  <Link prefetch={false} href="/lop-hoc/cttc">CTTC</Link><span aria-hidden className="lesson-crumb-sep">›</span><span>Gia công CNC</span>
                </nav>
              </div>
              <h1>Gia công CNC</h1>
              <p className="lesson-meta class-head-meta">
                <span className="class-head-desc">Thực tập tiện, phay CNC · 70 tiết · {CNC_LESSON_COUNT} bài</span>
                {viewerProfile?.role !== "admin" && <span>Đã đạt {passedAssessments.size}/{CNC_TOTAL_ASSESSMENTS} bài kiểm tra</span>}
              </p>
            </header>
            <div className="class-toc">
              {showGates && <CncGateStrip states={gateStates} onOpen={(id, section) => { window.location.href = `/lop-hoc/cnc/?bai=${id}${isTheoryOnly(id) ? "" : `#tab-${section}`}`; }} />}
              {courseId && <CncCourseAnnouncements courseId={courseId} />}
              {courseId && session?.user.id && viewerProfile?.role !== "admin" && <LazyErrorBoundary fallback={null}><CncPrepQuiz courseId={courseId} studentId={session.user.id} variant="line" /></LazyErrorBoundary>}
              <div className="class-chapter-chips" role="tablist" aria-label="Chọn chương">
                {CNC_CHAPTERS.map((chapter, i) => <button key={chapter.title} type="button" role="tab" aria-selected={i === pickedChapter} className={i === pickedChapter ? "is-active" : ""} onClick={() => setPickedChapter(i)}>Ch. {i + 1} · {chapterName(chapter.title)}</button>)}
              </div>
              <div className="class-pick-mobile">{CNC_CHAPTERS.map((_, i) => renderChapter(i, false))}</div>
              <div className="class-pick-desktop">{renderChapter(pickedChapter, true)}</div>
              <div className="class-chips class-more" aria-label="Thêm">
                <span className="class-more-label">Theo buổi:</span>
                <Link prefetch={false} href="/lop-hoc/cnc/buoi/" className="class-chip">Phiếu 12 buổi học</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`cnc-shell lesson-shell lesson-shell--cttc ${embedded ? "cnc-embedded" : ""}`}>
      {/* Trang bài theo khuôn các môn khác: rail bài bên trái (≥1024), đường dẫn ngắn thay đầu trang học phần (B5, N4). */}
      <div className="lesson-layout lesson-layout--pick">
      <aside className="lesson-nav class-rail" aria-label="Bài trong học phần">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- cùng route, chỉ khác ?bai= */}
        <a href="/lop-hoc/cnc/" className="lesson-rail-back"><ChevronRight size={15} className="rotate-180" aria-hidden /><span>Gia công CNC</span></a>
        <nav className="class-rail-box" aria-label="Bài">
          <p className="class-rail-title">Gia công CNC<span>Bài</span></p>
          <ol>
            {CNC_CHAPTERS.flatMap((c) => [...c.lessonIds]).map((id, i) => {
              const item = lessons.find((l) => l.id === id);
              if (!item) return null;
              const theoryOnly = isTheoryOnly(id);
              const locked = isLessonLocked(id) && !theoryOnly;
              const current = id === validInitialLessonId;
              const inner = <><span className="class-rail-n">{completed[id] ? <Check size={13} aria-label="Xong" /> : i + 1}</span><span>{plainLessonTitle(item.shortTitle)}</span><span className="class-rail-st">{locked ? <LockKeyhole size={13} aria-label="Đang khoá" /> : theoryOnly ? "Đọc" : ""}</span></>;
              return <li key={id}>{current || locked
                ? <span className={`class-rail-item ${current ? "is-active" : ""}`} aria-current={current ? "page" : undefined}>{inner}</span>
                : <a href={`/lop-hoc/cnc/?bai=${id}`} className="class-rail-item">{inner}</a>}</li>;
            })}
          </ol>
        </nav>
        <Link prefetch={false} href="/lop-hoc/cnc/buoi/" className="lesson-rail-back"><span>Phiếu 12 buổi học</span></Link>
      </aside>
      <div className="lesson-main lesson-main--single">
      <nav className="lesson-breadcrumb cnc-lesson-crumb" aria-label="Đường dẫn">
        <Link prefetch={false} href="/lop-hoc/cttc">CTTC</Link><span aria-hidden className="lesson-crumb-sep">›</span>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- cùng route, chỉ khác ?bai= */}
        <a href="/lop-hoc/cnc/">Gia công CNC</a><span aria-hidden className="lesson-crumb-sep">›</span>
        <span>Bài {Math.max(1, CNC_CHAPTERS.flatMap((c) => [...c.lessonIds]).indexOf(lesson.id as never) + 1)}</span>
      </nav>

      {/* Thông báo học phần chỉ ở trang mục lục, không chen vào trang bài (thầy báo 9/11: lẫn vào nội dung bài, N3). */}
      {courseId && !validInitialLessonId && <CncCourseAnnouncements courseId={courseId} />}
      {courseId && session?.user.id && viewerProfile?.role !== "admin" && !validInitialLessonId && <LazyErrorBoundary fallback={null}><CncPrepQuiz courseId={courseId} studentId={session.user.id} variant="line" /></LazyErrorBoundary>}

      <div className="cnc-workspace cnc-accordion-workspace">
        <section className="cnc-course-outline">
          {!validInitialLessonId && <Link href="/lop-hoc/cnc/buoi/" className="lesson-link mb-2 min-h-[44px]">Phiếu 12 buổi học →</Link>}
          {!validInitialLessonId && <label className="cnc-lesson-search">
            <Search size={20} />
            <input value={lessonSearch} onChange={(event) => setLessonSearch(event.target.value)} placeholder="Tìm bài học…" />
          </label>}
          <div className="cnc-lesson-stack">
            {visibleLessons.map((item, visibleIndex) => {
              const index = lessons.findIndex((candidate) => candidate.id === item.id);
              const chapter = cncChapterOf(item.id);
              const chapterStart = !validInitialLessonId && chapter && (visibleIndex === 0 || cncChapterOf(visibleLessons[visibleIndex - 1].id) !== chapter);
              const theoryOnly = isTheoryOnly(item.id);
              const itemTabs = theoryOnly ? lessonTabs(item.id).filter((t) => t.id === "ly_thuyet") : lessonTabs(item.id);
              const itemMeta = lessonMeta[item.id] ?? { theory: 0, practice: 0, test: 0 };
              const active = expandedLessonId === item.id;
              const locked = isLessonLocked(item.id) && !theoryOnly;
              return (
                <Fragment key={item.id}>
                {chapterStart && <h3 className="cnc-chapter-label">Chương {chapter.title}</h3>}
                <article className={`cnc-lesson-accordion ${active ? "expanded" : ""} ${locked ? "locked" : ""}`}>
                  {validInitialLessonId ? null /* trang bài: tên bài ở hero + rail trái, không thêm thanh gấp (N4) */ : <Link
                    href={locked ? "/lop-hoc/cnc" : `/lop-hoc/cnc/?bai=${item.id}`}
                    aria-disabled={locked}
                    className="cnc-lesson-toggle"
                  >
                    <span className={`cnc-lesson-number ${completed[item.id] ? "done" : ""}`}>
                      {completed[item.id] ? <Check size={15} /> : index + 1}
                    </span>
                    <span className="cnc-lesson-copy">
                      <strong>{plainLessonTitle(item.shortTitle)}</strong>
                      <small>{item.duration} · {itemMeta.practice ? `${itemMeta.practice} thực hành` : "Lý thuyết"}</small>
                    </span>
                    {locked || theoryOnly ? <LockKeyhole className="safety-icon" size={15} /> : itemMeta.safetyGate && <ShieldCheck className="safety-icon" size={16} />}
                    <span className="cnc-lesson-collapse-label">{locked ? "Đang khóa" : theoryOnly ? "Đọc trước" : "Vào bài"}</span>
                    <ChevronRight className="cnc-accordion-chevron" size={18} />
                  </Link>}

                  {active && !locked && (
                    <div id={`cnc-lesson-panel-${item.id}`} className="cnc-lesson-panel">
                      {theoryOnly && <p className="cnc-theory-only-note"><LockKeyhole size={16} aria-hidden /> Em đọc trước phần Lý thuyết. Video, luyện tập và kiểm tra của bài mở khi giảng viên duyệt năng lực {item.id === "lesson-5" ? "gia công tiện" : "gia công phay"}.</p>}
                      <div className="cnc-lesson-hero">
                        <div className="cnc-title-row">
                          <div>
                            <span className="cnc-eyebrow">GIA CÔNG CNC · {chapter ? `CHƯƠNG ${chapter.title.split(".")[0]} · ` : ""}BÀI {index + 1}</span>
                            <h2>{plainLessonTitle(item.title)}</h2>
                            {"emphasis" in item && item.emphasis && <p>{item.emphasis}</p>}
                          </div>
                          {itemMeta.operation && <span className="cnc-operation-badge"><ShieldCheck size={16} /> {itemMeta.safetyGate ? "Bài vận hành" : "Bài gia công"}</span>}
                        </div>
                        <div className="cnc-lesson-progress-row">
                          <div className="cnc-section-progress-ring"><strong>{completed[lesson.id] ? itemTabs.length : Math.max(1, itemTabs.findIndex((itemTab) => itemTab.id === tab) + 1)}<small>/{itemTabs.length}</small></strong></div>
                          <nav className="cnc-section-pills" aria-label="Đi nhanh đến phần bài học">
                            {itemTabs.map(({ id, label }, tabIndex) => <button key={id} type="button" onClick={() => setTab(id)} className={`${id} ${tab === id ? "active" : ""}`}><i />{tabIndex + 1}. {label}</button>)}
                          </nav>
                        </div>
                      </div>

                      <div className={`cnc-learning-sections ${tab ? "has-active" : ""}`}>
                        {itemTabs.map(({ id, label: displayLabel, description, icon: Icon }, tabIndex) => {
                          const isActive = tab === id;
                          return <section key={id} className={`cnc-learning-section ${id} ${isActive ? "active" : ""}`}>
                            <header>
                              <span>§ {tabIndex + 1}</span>
                              <div><Icon size={19} /><strong>{displayLabel}</strong></div>
                              <i />
                              <small>{completed[lesson.id] ? "Xong" : isActive ? "Đang mở" : "Chưa xong"}</small>
                              <b>1</b>
                            </header>
                            <button
                              type="button"
                              className="cnc-learning-card"
                              onClick={() => setTab((current) => current === id ? null : id)}
                              aria-expanded={isActive}
                              aria-controls={`cnc-section-${lesson.id}-${id}`}
                              aria-label={`${isActive ? "Thu gọn" : "Mở"} mục ${displayLabel}`}
                            >
                              <span><Icon size={22} /></span>
                              <div><strong>{displayLabel}</strong><small>{description}</small></div>
                              <b>{isActive ? "Thu gọn" : id === "ly_thuyet" || id === "video" || id === "bai_tap_mau" ? "Xem" : "Làm bài"}<ChevronDown size={17} /></b>
                            </button>
                            {isActive && <div id={`cnc-section-${lesson.id}-${id}`} className="cnc-section-body cnc-content">{renderSectionContent(id)}</div>}
                          </section>;
                        })}
                      </div>

                      <div className="cnc-lesson-footer">
                        <span>{completed[lesson.id] ? <><Check size={16} /> Đã hoàn thành bài học</> : lesson.id === "lesson-4-mill" ? "Hoàn thành kiểm tra trước máy và Checklist đạt yêu cầu để kết thúc bài" : "Bài học sẽ tự động hoàn thành khi sinh viên vượt qua bài kiểm tra"}</span>
                      </div>
                    </div>
                  )}
                </article>
                </Fragment>
              );
            })}
            {visibleLessons.length === 0 && <div className="cnc-search-empty">Không tìm thấy bài học phù hợp.</div>}
          </div>
          <div className="cnc-support"><ShieldCheck size={20} /><div><strong>An toàn là ưu tiên</strong><p>Bài vận hành phải đạt đúng ngưỡng kiểm tra trước máy của từng bài.</p></div></div>
        </section>
      </div>
      </div>
      </div>
    </div>
  );
}

function DrawingSubmissionTest({ lessonId, lessonTitle, courseId, onApproved }: { lessonId: string; lessonTitle: string; courseId?: number; onApproved: (lessonId: string) => void }) {
  const { session, profile, loading: authLoading } = useAuth();
  const [submission, setSubmission] = useState<CncDrawingSubmission | null>(null);
  // "Đang tải" suy ra lúc render: khoá (bài, khoá học, user) đã tải xong khớp khoá hiện tại thì hết tải.
  const submissionKey = `${lessonId}|${courseId ?? ""}|${session?.user.id ?? ""}`;
  const [settledKey, setSettledKey] = useState<string | null>(null);
  const loading = settledKey !== submissionKey;
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const isSimulation = lessonId.endsWith("-simulation");

  useEffect(() => {
    if (authLoading || !session) return;
    let cancelled = false;
    const key = submissionKey;
    fetchMyCncDrawingSubmission(lessonId, courseId)
      .then((data) => {
        if (cancelled) return;
        setSubmission(data);
        if (data?.status === "approved") onApproved(lessonId);
      })
      .catch((cause) => {
        if (!cancelled) setError(cause instanceof Error ? cause.message : "Không tải được hồ sơ bản vẽ.");
      })
      .finally(() => {
        if (!cancelled) setSettledKey(key);
      });
    return () => { cancelled = true; };
  }, [authLoading, courseId, lessonId, onApproved, session, submissionKey]);

  function selectFile(file: File | undefined) {
    if (!file) return;
    if (!/\.(pdf|dwg|dxf|doc|docx|png|jpe?g|webp|nc|txt|mp4|mov)$/i.test(file.name)) {
      setError(isSimulation ? "Minh chứng phải là chương trình NC, tài liệu, ảnh hoặc video." : "Bản vẽ phải có định dạng PDF, DWG, DXF, Word hoặc ảnh.");
      return;
    }
    if (file.size > 25 * 1024 * 1024) {
      setError("Tệp bản vẽ vượt quá giới hạn 25 MB.");
      return;
    }
    setError("");
    setSelectedFile(file);
  }

  async function submitSelectedFile() {
    if (!selectedFile) return;
    setUploading(true);
    setError("");
    try {
      const result = await submitCncDrawing({ lessonId, file: selectedFile, courseId });
      setSubmission(result);
      setSelectedFile(null);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Không nộp được bản vẽ.");
    } finally {
      setUploading(false);
    }
  }

  const machine = lessonId.includes("lesson-2") || lessonId === "lesson-5" ? "tiện" : "phay";
  const status = submission?.status;
  return <>
    <SectionHeading icon={FileQuestion} kicker="MỤC 04" title={isSimulation ? "Mô phỏng và kiểm chứng" : "Nộp bản vẽ để duyệt"} description={isSimulation ? "Nộp chương trình NC cùng ảnh hoặc video kết quả mô phỏng để giảng viên kiểm tra." : `Giảng viên kiểm tra bản vẽ trước khi cho phép sinh viên gia công ${machine} trên máy CNC.`} />
    <div className={`cnc-drawing-gate ${status ?? "empty"}`}>
      <div className="cnc-drawing-icon">{status === "approved" ? <Check size={28} /> : status === "rejected" ? <FileQuestion size={28} /> : <UploadCloud size={28} />}</div>
      <div className="cnc-drawing-copy">
        <span>{isSimulation ? "MINH CHỨNG MÔ PHỎNG" : "HỒ SƠ GIA CÔNG"} · {lessonTitle.toUpperCase()}</span>
        <h3>{status === "approved" ? (isSimulation ? "Kết quả mô phỏng đã được duyệt" : "Bản vẽ đã được giảng viên duyệt") : status === "pending" ? (isSimulation ? "Kết quả mô phỏng đang chờ duyệt" : "Bản vẽ đang chờ giảng viên duyệt") : status === "rejected" ? "Giảng viên yêu cầu nộp lại" : (isSimulation ? "Nộp kết quả mô phỏng" : "Nộp bản vẽ gia công")}</h3>
        <p>{status === "approved" ? (isSimulation ? "Bài mô phỏng và kiểm chứng đã đạt yêu cầu." : `Sinh viên đã được mở khóa và được phép tiến hành gia công ${machine} trên máy CNC.`) : status === "pending" ? "Bạn sẽ nhận được kết quả ngay tại đây sau khi giảng viên kiểm tra." : status === "rejected" ? (submission?.teacher_feedback || "Hãy chỉnh sửa theo yêu cầu và nộp lại.") : (isSimulation ? "Chấp nhận NC, TXT, PDF, Word, ảnh hoặc video; dung lượng tối đa 25 MB." : "Chấp nhận PDF, DWG, DXF, Word hoặc ảnh; dung lượng tối đa 25 MB.")}</p>
        {submission && <small>{submission.file_name} · Nộp lúc {new Date(submission.updated_at).toLocaleString("vi-VN")}</small>}
      </div>
      <b>{status === "approved" ? "ĐÃ DUYỆT" : status === "pending" ? "CHỜ DUYỆT" : status === "rejected" ? "NỘP LẠI" : "CHƯA NỘP"}</b>
    </div>
    {authLoading || (session && loading) ? <div className="cnc-file-empty">Đang tải trạng thái hồ sơ…</div> : !session ? (
      <div className="cnc-drawing-action"><p>Hãy đăng nhập bằng tài khoản sinh viên để nộp và theo dõi bản vẽ.</p><Link href="/dang-nhap">Đăng nhập</Link></div>
    ) : status !== "pending" && status !== "approved" ? (
      <div className="cnc-drawing-submit-box">
        <label className={`cnc-drawing-upload ${uploading ? "busy" : ""}`}>
          <Paperclip size={19} />
          <span>{selectedFile ? "Chọn file khác" : (isSimulation ? "Đính kèm minh chứng" : "Đính kèm bản vẽ")}</span>
          <input type="file" accept={isSimulation ? ".nc,.txt,.pdf,.doc,.docx,.png,.jpg,.jpeg,.webp,.mp4,.mov" : ".pdf,.dwg,.dxf,.doc,.docx,.png,.jpg,.jpeg,.webp"} disabled={uploading} onChange={(event) => { selectFile(event.target.files?.[0]); event.currentTarget.value = ""; }} />
        </label>
        {selectedFile && <div className="cnc-selected-drawing">
          <div><Paperclip size={16} /><span><strong>{selectedFile.name}</strong><small>{formatFileSize(selectedFile.size)}</small></span></div>
          <button type="button" disabled={uploading} onClick={submitSelectedFile}><Send size={16} />{uploading ? "Đang nộp…" : "Nộp cho giảng viên"}</button>
        </div>}
        {profile?.role === "admin" && <small className="cnc-admin-preview-note">Đang xem bằng tài khoản quản trị; nút được hiển thị để kiểm tra giao diện sinh viên.</small>}
      </div>
    ) : null}
    {error && <div className="cnc-result">{error}</div>}
  </>;
}

function Outcomes({ lesson, meta }: { lesson: CncLesson; meta: (typeof lessonMeta)[string] }) {
  const outcomes = [
    `Trình bày đúng quy trình và nguyên tắc của ${lesson.shortTitle.toLowerCase()}.`,
    "Thực hiện nhiệm vụ theo bản vẽ, thông số công nghệ và tiêu chuẩn an toàn xưởng.",
    "Tự kiểm tra kết quả, phát hiện sai hỏng và đề xuất biện pháp khắc phục.",
  ];
  return <>
    <SectionHeading icon={GraduationCap} kicker="MỤC TIÊU" title="Chuẩn đầu ra bài học" description="Sau khi hoàn thành bài học, sinh viên có thể:" />
    <div className="cnc-outcomes">
      {outcomes.map((item, index) => <div key={item}><span>CĐR {index + 1}</span><p>{item}</p><Check size={18} /></div>)}
    </div>
    <div className="cnc-allocation">
      <strong>Phân bổ thời gian</strong>
      <div><span><i className="theory" />Lý thuyết <b>{meta.theory} tiết</b></span><span><i className="practice" />Bài tập / thực hành <b>{meta.practice} tiết</b></span><span><i className="exam" />Kiểm tra <b>{meta.test} tiết</b></span></div>
    </div>
  </>;
}

// Bài giảng PowerPoint đã ẩn (thầy chốt 9/11/2026: slide lỗi thời); file vẫn lưu ở cnc_lesson_files, chỉ không hiện cho SV.
function LessonBody({ lesson }: { lesson: CncLesson }) {
  if (!lesson.bodyHtml) return null;
  return <>
    <SectionHeading icon={BookOpen} kicker="NỘI DUNG" title="Nội dung bài học" description="Các nội dung trọng tâm của bài, đọc theo từng mục." />
    <ContentHtml html={lesson.bodyHtml} className="cnc-detailed-content" />
  </>;
}

function Video({ lesson, videos }: { lesson: CncLesson; videos: CncLessonVideo[] }) {
  return <>
    <SectionHeading icon={MonitorPlay} kicker="VIDEO" title="Video bài giảng" description={`${videos.length || "Chưa có"} video YouTube · Giảng viên Nguyễn Văn Toàn`} />
    {videos.length === 0 ? (
      <div className="cnc-file-empty"><MonitorPlay size={28} /><div><strong>Chưa có video bài giảng</strong><p>Giảng viên chưa đăng video YouTube cho bài học này.</p></div></div>
    ) : (
      <div className="cnc-video-list">
        {videos.map((video, index) => (
          <article className="cnc-video" key={video.id}>
            <div className="cnc-video-frame">
              <iframe
                src={getYouTubeEmbedUrl(video.youtube_id)}
                title={video.title}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <div><span>VIDEO {String(index + 1).padStart(2, "0")}</span><h3>{video.title}</h3><p>{lesson.shortTitle} · Giảng viên: Nguyễn Văn Toàn</p></div>
          </article>
        ))}
      </div>
    )}
  </>;
}

const FINAL_TEST_DESCRIPTION: Record<string, string> = {
  "lesson-1": "Đề trắc nghiệm tổng quan về máy tiện, máy phay CNC.",
  "lesson-2": "Đề trắc nghiệm lập trình tiện CNC trên hệ Win-NC32.",
  "lesson-3": "Đề trắc nghiệm lập trình phay CNC trên hệ Win-NC32.",
  "lesson-4-turn": "Đề trắc nghiệm vận hành máy tiện CNC: an toàn, gốc phôi, cài dao, chạy thử.",
  "lesson-4-mill": "Đề trắc nghiệm vận hành máy phay CNC: an toàn, gốc phôi, bù dao, chạy thử.",
  "lesson-5": "Đề trắc nghiệm gia công tiện CNC: chế độ cắt, chọn dao, kiểm tra kích thước.",
  "lesson-6": "Đề trắc nghiệm gia công phay CNC: chế độ cắt, chọn dao, kiểm tra kích thước.",
};

function StandardTest({ lessonId, lessonTitle, quizBanks, onPassed, onResult, showHeading = true, extraBankKey, extraTitle }: { lessonId: string; lessonTitle: string; quizBanks: Record<string, QuizQuestion[]>; onPassed: () => void; onResult?: (score:number,total:number,passed:boolean,answers?:QuizAnswers)=>void; showHeading?: boolean; extraBankKey?: string; extraTitle?: string }) {
  // extraBankKey: đề luyện thêm (không tính cổng) — dùng ngân hàng riêng thay vì đề cuối bài.
  const bankKey = extraBankKey ?? CNC_FINAL_TEST_BANK[lessonId] ?? null;
  const quiz = bankKey ? (quizBanks[bankKey] ?? null) : null;
  const lessonNumber = CNC_CHAPTERS.flatMap((c) => [...c.lessonIds]).indexOf(lessonId as never) + 1;
  const total = quiz?.length ?? 0;
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const score = quiz?.filter((question) => answers[question.id] === question.correctIndex).length ?? 0;
  const requiredScore = quiz ? Math.ceil(quiz.length * 0.8) : 0;
  const passed = submitted && score >= requiredScore;

  if (bankKey && !quiz) return <p className="lesson-muted">Đang tải câu hỏi…</p>;

  if (!quiz) return <>
    <SectionHeading icon={FileQuestion} kicker="MỤC 04" title="Kiểm tra cuối bài" description="Đánh giá mức độ đạt chuẩn đầu ra của bài học." />
    <div className="cnc-standard-test"><FileQuestion size={34} /><div><span>BÀI KIỂM TRA</span><h3>{lessonTitle}</h3><p>10 câu trắc nghiệm · 15 phút · Yêu cầu đạt 80%</p></div><button>Bắt đầu làm bài <ChevronRight size={16} /></button></div>
  </>;

  return <>
    {showHeading && <SectionHeading icon={FileQuestion} kicker="MỤC 04" title={`Kiểm tra cuối Bài ${lessonNumber}`} description={FINAL_TEST_DESCRIPTION[lessonId] ?? "Đề trắc nghiệm cuối bài."} />}
    <div className="cnc-gate-banner">
      <FileQuestion size={26} />
      <div><span>BÀI KIỂM TRA KIẾN THỨC</span><h3>{extraTitle ?? lessonTitle}</h3><p><strong>{total} câu trắc nghiệm</strong> · 30 phút · Đạt từ <strong>{requiredScore}/{total} câu (80%)</strong></p></div>
      <b className={passed ? "passed" : ""}>{submitted ? `${score}/${total}` : "80%"}<small>{passed ? "ĐÃ ĐẠT" : "YÊU CẦU"}</small></b>
    </div>
    <div className="cnc-quiz">
      {quiz.map((question, questionIndex) => (
        <fieldset key={question.id} className={submitted && answers[question.id] !== question.correctIndex ? "wrong" : ""}>
          <legend><span>{questionIndex + 1}</span>{question.question}</legend>
          {question.options.map((option, optionIndex) => (
            <label key={option}>
              <input
                type="radio"
                name={question.id}
                checked={answers[question.id] === optionIndex}
                onChange={() => {
                  setSubmitted(false);
                  setAnswers((current) => ({ ...current, [question.id]: optionIndex }));
                }}
              />
              <i />{String.fromCharCode(65 + optionIndex)}. {option}
            </label>
          ))}
          {submitted && <p>{answers[question.id] === question.correctIndex ? "Chính xác. " : `Đáp án đúng: ${String.fromCharCode(65 + question.correctIndex)}. `}{question.explanation}</p>}
        </fieldset>
      ))}
    </div>
    <button className="cnc-submit" disabled={Object.keys(answers).length < quiz.length} onClick={() => { const didPass=score>=requiredScore; setSubmitted(true); onResult?.(score,quiz.length,didPass,answers); if (didPass) onPassed(); }}><FileQuestion size={18} /> Nộp bài kiểm tra Bài {lessonNumber}</button>
    {submitted && <div className={`cnc-result ${passed ? "passed" : ""}`}>{passed ? `Đạt — Bạn trả lời đúng ${score}/${total} câu và đã hoàn thành bài kiểm tra.` : `Chưa đạt — Bạn trả lời đúng ${score}/${total} câu. Cần ít nhất ${requiredScore} câu đúng; hãy xem giải thích và làm lại.`}</div>}
  </>;
}

type ProgrammingLevelId = "exercise-1"|"exercise-2"|"exercise-3-short"|"exercise-3"|"exercise-4"|"exercise-5";
function ProgrammingTestSuite({ lessonId, lessonTitle, courseId, quizBanks, onPassed, onResult, passed, attempts, only, kicker = "BỘ 6 BÀI TẬP LẬP TRÌNH CNC", title, description = "Từ nhận biết câu lệnh đến viết, mô phỏng và kiểm chứng chương trình NC." }: { only?: ProgrammingLevelId[]; kicker?: string; title?: string; description?: string; lessonId: "lesson-2" | "lesson-3"; lessonTitle: string; courseId?: number; quizBanks: Record<string, QuizQuestion[]>; onPassed: () => void; onResult?: (assessmentId:string,score:number,total:number,passed:boolean,answers?:QuizAnswers)=>void; passed: Set<string>; attempts: Record<string, number> }) {

  const machine = lessonId === "lesson-2" ? "turn" : "mill";
  const lessonQuiz = quizBanks[lessonId] ?? null;
  const translateBankKey = machine === "turn" ? "turn-translate" : "mill-translate";
  const translateQuiz = quizBanks[translateBankKey] ?? null;
  // id giữ nguyên như dữ liệu tiến độ đã lưu (exercise-1..5); bài dịch lệnh trả lời ngắn mới thêm dùng id riêng "exercise-3-short"
  // để không đè lên tiến độ "Điền khuyết chương trình" (exercise-3) mà sinh viên đã làm trước đó — thứ tự hiển thị "Bài tập N" theo vị trí trong mảng.
  const levels = [
    { id: "exercise-1" as const, note: "Nhận biết câu lệnh · 1 câu ngẫu nhiên/lượt" },
    { id: "exercise-2" as const, note: "Đọc hiểu và dịch block lệnh · 1 câu ngẫu nhiên/lượt" },
    { id: "exercise-3-short" as const, note: "Dịch lệnh · trả lời ngắn, tự đánh máy" },
    { id: "exercise-3" as const, note: "Điền khuyết chương trình" },
    { id: "exercise-4" as const, note: "Viết chương trình từ bản vẽ" },
    { id: "exercise-5" as const, note: "Mô phỏng và kiểm chứng" },
  ].map((item, index) => ({ ...item, name: `Bài tập ${index + 1}` })).filter((item) => !only || only.includes(item.id));
  const [level, setLevel] = useState<ProgrammingLevelId>(levels[0].id);
  return <div className="cnc-programming-suite space-y-5">
    <SectionHeading icon={FileQuestion} kicker={kicker} title={title ?? `Kiểm tra ${lessonTitle}`} description={description} />
    <div className="cnc-programming-tabs grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">{levels.map((item)=><button key={item.id} type="button" onClick={()=>setLevel(item.id)} className={level===item.id?"active":""}><ExerciseStatusBadge status={exerciseStatus(passed,attempts,lessonId,item.id)} attempts={attempts[`${lessonId}:${item.id}`]}/><strong>{item.name}</strong><small>{item.note}</small></button>)}</div>
    {level === "exercise-1" && (lessonQuiz ? <RandomMcQuiz quiz={lessonQuiz} kicker="BÀI TẬP 1 · NHẬN BIẾT CÂU LỆNH" title="Nhận biết câu lệnh G-code/M-code" onResult={(score,total,didPass,answers)=>onResult?.("exercise-1",score,total,didPass,answers)} /> : <p className="lesson-muted">Đang tải câu hỏi…</p>)}
    {level === "exercise-2" && (translateQuiz ? <RandomMcQuiz quiz={translateQuiz} kicker="BÀI TẬP 2 · DỊCH LỆNH (TRẮC NGHIỆM)" title="Đọc hiểu và dịch block lệnh" onResult={(score,total,didPass,answers)=>onResult?.("exercise-2",score,total,didPass,answers)} /> : <p className="lesson-muted">Đang tải câu hỏi…</p>)}
    {level === "exercise-3-short" && (translateQuiz ? <ShortAnswerTranslationQuiz machine={machine} bank={translateQuiz} onResult={(score,total,didPass)=>onResult?.("exercise-3-short",score,total,didPass)} /> : <p className="lesson-muted">Đang tải câu hỏi…</p>)}
    {level === "exercise-3" && <FillBlankNcExercise machine={machine} onResult={(score,total,didPass)=>onResult?.("exercise-3",score,total,didPass)} />}
    {level === "exercise-4" && <ProgramFromDrawingExercise machine={machine} onResult={(score,total,didPass)=>onResult?.("exercise-4",score,total,didPass)} />}
    {level === "exercise-5" && <SimulationEvidenceExercise machine={machine} lessonId={`${lessonId}-simulation`} lessonTitle={`Mô phỏng ${lessonTitle}`} courseId={courseId} onApproved={()=>onResult?.("exercise-5",100,100,true)} />}
  </div>;
}

function shuffleIndices(length: number): number[] {
  const order = Array.from({ length }, (_, index) => index);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

/** Bài tập trắc nghiệm luyện tập: mỗi lượt rút một câu hỏi ngẫu nhiên từ ngân hàng đề, vẫn cần đạt 80% khi đi hết ngân hàng để được tính "Đạt". */
function RandomMcQuiz({ quiz, kicker, title, onResult }: { quiz: QuizQuestion[]; kicker: string; title: string; onResult?: (score: number, total: number, passed: boolean, answers?: QuizAnswers) => void }) {
  const [seed, setSeed] = useState(0);
  const order = useMemo(() => shuffleIndices(quiz.length), [quiz, seed]);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const [finished, setFinished] = useState(false);
  const total = quiz.length;
  const required = Math.ceil(total * 0.8);
  const question = quiz[order[step]];
  const chosen = answers[step];
  const score = Object.entries(answers).filter(([stepIndex, optionIndex]) => optionIndex === quiz[order[Number(stepIndex)]].correctIndex).length;
  const passed = finished && score >= required;

  const restart = () => { setSeed((value) => value + 1); setStep(0); setAnswers({}); setChecked(false); setFinished(false); };
  const next = () => {
    if (step + 1 >= total) { setFinished(true); onResult?.(score, total, score >= required, Object.fromEntries(Object.entries(answers).map(([stepIndex, optionIndex]) => [quiz[order[Number(stepIndex)]].id, optionIndex]))); }
    else { setStep((value) => value + 1); setChecked(false); }
  };

  if (finished) return <>
    <div className="cnc-gate-banner"><FileQuestion size={26} /><div><span>{kicker}</span><h3>{title}</h3><p>Đạt từ <strong>{required}/{total} câu (80%)</strong></p></div><b className={passed ? "passed" : ""}>{score}/{total}<small>{passed ? "ĐÃ ĐẠT" : "YÊU CẦU"}</small></b></div>
    <div className={`cnc-result ${passed ? "passed" : ""}`}>{passed ? `Đạt — Bạn trả lời đúng ${score}/${total} câu.` : `Chưa đạt — Bạn trả lời đúng ${score}/${total} câu. Cần ít nhất ${required}/${total} câu đúng.`}</div>
    <button className="cnc-submit" onClick={restart}><FileQuestion size={18} /> Làm lại với câu hỏi ngẫu nhiên mới</button>
  </>;

  return <>
    <div className="cnc-gate-banner"><FileQuestion size={26} /><div><span>{kicker}</span><h3>{title}</h3><p>Câu {step + 1}/{total} · mỗi lượt 1 câu ngẫu nhiên · Đạt từ <strong>{required}/{total} câu (80%)</strong></p></div><b>{Math.round((required / total) * 100)}%<small>YÊU CẦU</small></b></div>
    <div className="cnc-quiz">
      <fieldset className={checked && chosen !== question.correctIndex ? "wrong" : ""}>
        <legend><span>{step + 1}</span>{question.question}</legend>
        {question.options.map((option, optionIndex) => (
          <label key={option}>
            <input type="radio" name={question.id} checked={chosen === optionIndex} onChange={() => { setChecked(false); setAnswers((current) => ({ ...current, [step]: optionIndex })); }} />
            <i />{String.fromCharCode(65 + optionIndex)}. {option}
          </label>
        ))}
        {checked && <p>{chosen === question.correctIndex ? "Chính xác. " : `Đáp án đúng: ${String.fromCharCode(65 + question.correctIndex)}. `}{question.explanation}</p>}
      </fieldset>
    </div>
    {!checked
      ? <button className="cnc-submit" disabled={chosen === undefined} onClick={() => setChecked(true)}><FileQuestion size={18} /> Kiểm tra</button>
      : <button className="cnc-submit" onClick={next}><FileQuestion size={18} /> {step + 1 >= total ? "Xem kết quả" : "Câu tiếp theo"}</button>}
  </>;
}

function normalizeVi(text: string): string {
  return text
    .toLowerCase()
    .replace(/đ/g, "d")
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const CNC_TRANSLATION_CODE_KEYWORDS: Record<string, string[]> = {
  "common:G00": ["chạy dao nhanh", "chạy nhanh", "định vị nhanh", "không cắt gọt"],
  "common:G01": ["nội suy tuyến tính", "đường thẳng", "cắt gọt"],
  "common:G02": ["cung tròn", "thuận chiều kim đồng hồ"],
  "common:G03": ["cung tròn", "ngược chiều kim đồng hồ"],
  "common:G04": ["dừng tạm thời"],
  "common:G28": ["điểm tham chiếu máy", "về gốc máy", "machine zero"],
  "common:G40": ["hủy bù bán kính dao", "hủy bù dao"],
  "common:G54": ["gốc phôi", "gốc tọa độ phôi"],
  "common:G90": ["tuyệt đối"],
  "common:G91": ["tương đối"],
  "common:M00": ["dừng chương trình", "dừng bắt buộc"],
  "common:M01": ["dừng tùy chọn", "optional stop"],
  "common:M03": ["trục chính quay thuận", "quay thuận chiều kim đồng hồ"],
  "common:M08": ["bật", "làm mát", "coolant"],
  "common:M09": ["tắt", "làm mát", "coolant"],
  "common:T": ["gọi dao", "chọn dao", "bù dao"],
  "turn:G32": ["tiện ren"],
  "turn:G50": ["giới hạn tốc độ trục chính", "gán tọa độ", "thiết lập tọa độ"],
  "turn:G70": ["tiện tinh"],
  "turn:G71": ["tiện thô"],
  "turn:G92": ["tiện ren", "chu trình tiện ren"],
  "turn:G96": ["tốc độ cắt không đổi"],
  "turn:G97": ["tốc độ trục chính không đổi", "vòng phút không đổi", "vòng/phút không đổi"],
  "mill:G17": ["mặt phẳng xy", "chọn mặt phẳng"],
  "mill:G20": ["inch"],
  "mill:G21": ["milimet", "mm"],
  "mill:G43": ["bù chiều dài dao"],
  "mill:G92": ["gán tọa độ", "thiết lập gốc", "work offset"],
  "mill:M06": ["thay dao"],
};

function extractCommandCodes(command: string): string[] {
  const matches = command.match(/\b([GM]\d{2,3}|T\d{2,4})\b/g) ?? [];
  return Array.from(new Set(matches.map((code) => (code.startsWith("T") ? "T" : code))));
}

function gradeTranslationAnswer(machine: "turn" | "mill", command: string, answerText: string): { correct: boolean; matched: number; total: number } {
  const groups = extractCommandCodes(command)
    .map((code) => CNC_TRANSLATION_CODE_KEYWORDS[`${machine}:${code}`] ?? CNC_TRANSLATION_CODE_KEYWORDS[`common:${code}`])
    .filter((group): group is string[] => !!group);
  if (groups.length === 0) return { correct: answerText.trim().length > 0, matched: 0, total: 0 };
  const normalizedAnswer = normalizeVi(answerText);
  const matched = groups.filter((group) => group.some((keyword) => normalizedAnswer.includes(normalizeVi(keyword)))).length;
  const total = groups.length;
  return { correct: matched >= Math.max(1, total - 1), matched, total };
}

/** Bài tập 3 · Dịch lệnh trả lời ngắn: sinh viên đánh máy bản dịch, hệ thống chấm gần đúng theo từ khóa của từng mã lệnh trong block. */
function ShortAnswerTranslationQuiz({ machine, bank, onResult }: { machine: "turn" | "mill"; bank: QuizQuestion[]; onResult?: (score: number, total: number, passed: boolean) => void }) {
  const quiz = bank;
  const [seed, setSeed] = useState(0);
  const order = useMemo(() => shuffleIndices(quiz.length), [quiz, seed]);
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState("");
  const [results, setResults] = useState<Record<number, boolean>>({});
  const [checked, setChecked] = useState(false);
  const [finished, setFinished] = useState(false);
  const total = quiz.length;
  const required = Math.ceil(total * 0.8);
  const question = quiz[order[step]];
  const sampleAnswer = question.options[question.correctIndex];
  const grading = checked ? gradeTranslationAnswer(machine, question.question, draft) : null;
  const score = Object.values(results).filter(Boolean).length;
  const passed = finished && score >= required;

  const check = () => {
    const result = gradeTranslationAnswer(machine, question.question, draft);
    setResults((current) => ({ ...current, [step]: result.correct }));
    setChecked(true);
  };
  const restart = () => { setSeed((value) => value + 1); setStep(0); setDraft(""); setResults({}); setChecked(false); setFinished(false); };
  const next = () => {
    if (step + 1 >= total) { setFinished(true); onResult?.(score, total, score >= required); }
    else { setStep((value) => value + 1); setDraft(""); setChecked(false); }
  };

  if (finished) return <>
    <div className="cnc-gate-banner"><FileQuestion size={26} /><div><span>BÀI TẬP 3 · DỊCH LỆNH (TRẢ LỜI NGẮN)</span><h3>Kết quả dịch lệnh</h3><p>Đạt từ <strong>{required}/{total} câu (80%)</strong></p></div><b className={passed ? "passed" : ""}>{score}/{total}<small>{passed ? "ĐÃ ĐẠT" : "YÊU CẦU"}</small></b></div>
    <div className={`cnc-result ${passed ? "passed" : ""}`}>{passed ? `Đạt — Bạn dịch đúng ${score}/${total} câu.` : `Chưa đạt — Bạn dịch đúng ${score}/${total} câu. Cần ít nhất ${required}/${total} câu đúng.`}</div>
    <button className="cnc-submit" onClick={restart}><FileQuestion size={18} /> Làm lại với câu hỏi ngẫu nhiên mới</button>
  </>;

  return <>
    <div className="cnc-gate-banner"><FileQuestion size={26} /><div><span>BÀI TẬP 3 · DỊCH LỆNH (TRẢ LỜI NGẮN)</span><h3>Dịch block lệnh sang ngôn ngữ công nghệ</h3><p>Câu {step + 1}/{total} · mỗi lượt 1 câu ngẫu nhiên · gõ câu trả lời của bạn · Đạt từ <strong>{required}/{total} câu (80%)</strong></p></div><b>{Math.round((required / total) * 100)}%<small>YÊU CẦU</small></b></div>
    <div className="cnc-quiz">
      <fieldset className={checked && grading && !grading.correct ? "wrong" : ""}>
        <legend><span>{step + 1}</span>Dịch câu lệnh sau sang ngôn ngữ công nghệ</legend>
        <pre className="cnc-code-block mt-1 text-center">{question.question}</pre>
        <textarea
          className="cnc-answer-input"
          rows={3}
          placeholder="Nhập bản dịch của bạn (ví dụ: nội dung chuyển động, tọa độ đích, tốc độ/lượng chạy dao...)"
          value={draft}
          disabled={checked}
          onChange={(event) => setDraft(event.target.value)}
        />
        {checked && grading && <p>{grading.correct ? "Chính xác (hoặc gần đúng). " : "Chưa đạt yêu cầu — thiếu ý chính. "}Đáp án mẫu: {sampleAnswer}</p>}
      </fieldset>
    </div>
    {!checked
      ? <button className="cnc-submit" disabled={!draft.trim()} onClick={check}><FileQuestion size={18} /> Kiểm tra</button>
      : <button className="cnc-submit" onClick={next}><FileQuestion size={18} /> {step + 1 >= total ? "Xem kết quả" : "Câu tiếp theo"}</button>}
  </>;
}

function FillBlankNcExercise({machine,onResult}:{machine:"turn"|"mill";onResult?:(score:number,total:number,passed:boolean)=>void}){
  return machine==="turn"?<TurningFillBlankExercise onResult={onResult}/>:<MillingFillBlankExercise onResult={onResult}/>;
}

function MillingFillBlankExercise({onResult}:{onResult?:(score:number,total:number,passed:boolean)=>void}){
  const exercise=millingExercises.exercises[0] as {title:string;levels:(FillLevel&{level:string})[]};
  const[level,setLevel]=useState<"de"|"kho">("de");
  const selected=exercise.levels.find(item=>item.level===level)??exercise.levels[0];
  const imageMap:{[key:string]:string}={"de":"/images/cnc/phay_bai3_de.png","kho":"/images/cnc/phay_bai3_kho.png"};
  return <div className="cnc-exercise-card"><span className="cnc-eyebrow">BÀI TẬP 3 · ĐIỀN KHUYẾT CHƯƠNG TRÌNH</span><h3>{exercise.title}</h3><p>Quan sát bản vẽ và thông số công nghệ, sau đó điền các giá trị còn thiếu trong chương trình.</p><div className="cnc-exercise-figure"><Image src={imageMap[level]} alt="Bản vẽ chi tiết milling exercise" width={1048} height={956} className="h-auto w-full" unoptimized priority/></div><LevelPicker value={level} onChange={setLevel}/><FillBlankLevel key={`mill-${level}`} level={selected} onResult={onResult}/></div>;
}

const turningFillBlankProgram=[
  "O0001",
  "N5   G90 G71 G18 G95;",
  "N10  T___[B1]___;",
  "N15  M3 S___[B2]___;",
  "N20  G0 X___[B3]___ Z0;",
  "N25  G1 X-1 Z0 F___[B4]___;",
  "N30  G0 X20 Z___[B5]___;",
  "N35  G73 U___[B6]___ R___[B7]___;",
  "N40  G73 P___[B8]___ Q___[B9]___ U0.5 W0.5;",
  "N45  G0 G41 X10 Z5;",
  "N50  G1 X10 Z0;",
  "N55  G1 X10 Z-___[B10]___;",
  "N60  G1 X___[B11]___ Z-15;",
  "N65  G1 X16 Z-___[B12]___;",
  "N70  G1 X___[B13]___ Z-25;",
  "N75  G0 G40 X40;",
  "N80  G0 Z20;",
  "N85  T___[B14]___;",
  "N90  M3 S___[B15]___ F0.1;",
  "N95  G0 G41 X20 Z5;",
  "N100 G72 P50 Q70;",
  "N105 G0 G40 X40;",
  "N110 G0 Z20;",
  "N115 M30;",
  "%",
];

const turningFillBlankAnswers=[
  {id:"B1",answer:"0202",note:"Dao tiện thô T0202."},{id:"B2",answer:"800",note:"Tốc độ tiện thô n₁ = 800 vòng/phút."},{id:"B3",answer:"22",note:"Đường kính tiếp cận lớn hơn phôi Ø20."},{id:"B4",answer:"0.2",note:"Lượng chạy dao tiện thô S₁ = 0,2 mm/vòng."},{id:"B5",answer:"5",note:"Điểm tiếp cận cách mặt đầu Z5."},{id:"B6",answer:"1",note:"Chiều sâu mỗi lát cắt thô t₁ = 1 mm."},{id:"B7",answer:"1",note:"Khoảng lùi dao của chu trình G73."},{id:"B8",answer:"45",note:"Block bắt đầu biên dạng là N45."},{id:"B9",answer:"70",note:"Block kết thúc biên dạng là N70."},{id:"B10",answer:"3",note:"P2 nằm tại Z-3."},{id:"B11",answer:"16",note:"Đường kính đoạn côn kết thúc là Ø16."},{id:"B12",answer:"25",note:"P4 nằm tại Z-25."},{id:"B13",answer:"20",note:"Đường kính bậc cuối là Ø20."},{id:"B14",answer:"0404",note:"Dao tiện tinh T0404."},{id:"B15",answer:"1000",note:"Tốc độ tiện tinh n₂ = 1000 vòng/phút."},
];

function TurningFillBlankExercise({onResult}:{onResult?:(score:number,total:number,passed:boolean)=>void}){return <div className="cnc-exercise-card"><span className="cnc-eyebrow">BÀI TẬP 3 · ĐIỀN KHUYẾT CHƯƠNG TRÌNH TIỆN</span><h3>Hoàn thành chương trình gia công trục bậc – côn</h3><p>Quan sát bản vẽ và thông số công nghệ, sau đó điền các giá trị còn thiếu trong chương trình.</p><div className="cnc-exercise-figure"><Image src="/images/cnc/bai-3-tien-dien-khuyet.png" alt="Bản vẽ chi tiết tiện trục bậc và côn" width={1054} height={876} className="h-auto w-full" unoptimized priority/></div><div className="mt-4 grid gap-3 sm:grid-cols-2"><div className="cnc-exercise-brief"><strong>Tiện thô</strong><ul><li>Dao T0202 · n₁ = 800 vòng/phút</li><li>S₁ = 0,2 mm/vòng · t₁ = 1 mm</li></ul></div><div className="cnc-exercise-brief"><strong>Tiện tinh</strong><ul><li>Dao T0404 · n₂ = 1000 vòng/phút</li><li>S₂ = 0,1 mm/vòng · t₂ = 0,5 mm</li></ul></div></div><FillBlankLevel level={{part_ref:"Phôi Ø20 dài 60 mm; biên dạng Ø10 × 3, côn đến Ø16 tại Z-15 và đoạn Ø16 đến Z-25.",part_image_note:"Gốc W đặt tại tâm mặt đầu chi tiết, Z0 ở mặt đầu bên phải.",program_with_blanks:turningFillBlankProgram,blanks:turningFillBlankAnswers}} onResult={onResult}/></div>}

function InputBlank({id,values,setValues}:{id:string;values:Record<string,string>;setValues:React.Dispatch<React.SetStateAction<Record<string,string>>>}){return <input aria-label={`Giá trị ${id}`} value={values[id]??""} onChange={event=>setValues(current=>({...current,[id]:event.target.value}))} className="cnc-code-input"/>}

type FillLevel={part_ref:string;part_image_note:string;program_with_blanks:string[];blanks:{id:string;answer:string;note:string}[]};
function FillBlankLevel({level,onResult}:{level:FillLevel;onResult?:(score:number,total:number,passed:boolean)=>void}){const[values,setValues]=useState<Record<string,string>>({});const[submitted,setSubmitted]=useState(false);const normalized=(value:string)=>value.trim().toUpperCase().replace(/^G(?=\d)/,"");const score=level.blanks.filter(item=>normalized(values[item.id]??"")===normalized(item.answer)).length;return <><div className="cnc-exercise-brief mt-4"><strong>Chi tiết gia công</strong><p>{level.part_ref}</p><small>Gợi ý bản vẽ: {level.part_image_note}</small></div><div className="cnc-code-block mt-4">{level.program_with_blanks.map((line,index)=><div key={index} className="whitespace-nowrap">{line.split(/___\[([^\]]+)\]___/g).map((part,i)=>i%2?<InputBlank key={part} id={part} values={values} setValues={setValues}/>:<span key={i}>{part}</span>)}</div>)}</div><button className="cnc-submit" disabled={Object.keys(values).length<level.blanks.length} onClick={()=>{setSubmitted(true);onResult?.(score,level.blanks.length,score===level.blanks.length)}}>Kiểm tra {level.blanks.length} ô trống</button>{submitted&&<div className={`cnc-check-result ${score===level.blanks.length?"passed":""}`}><strong>{score===level.blanks.length?"Đạt — Tất cả giá trị đều chính xác.":`Đúng ${score}/${level.blanks.length} ô.`}</strong>{score<level.blanks.length&&<ul>{level.blanks.filter(item=>normalized(values[item.id]??"")!==normalized(item.answer)).map(item=><li key={item.id}>{item.id}: {item.note}</li>)}</ul>}</div>}</>}

function LevelPicker({value,onChange}:{value:"de"|"kho";onChange:(value:"de"|"kho")=>void}){return <div className="cnc-level-picker"><button type="button" onClick={()=>onChange("de")} className={value==="de"?"active":""}>Mức dễ</button><button type="button" onClick={()=>onChange("kho")} className={value==="kho"?"active":""}>Mức khó</button></div>}

type ProgramLevel={part_ref:string;image?:string;required_elements:string[];expected_key_coordinates:{point:string;X:number;Y?:number;Z?:number}[];teacher_rubric:{criterion:string;weight:string}[]};
function ProgramFromDrawingExercise({machine,onResult}:{machine:"turn"|"mill";onResult?:(score:number,total:number,passed:boolean)=>void}){const exercise=(machine==="turn"?turningExercises:millingExercises).exercises[1] as {title:string;levels:(ProgramLevel&{level:string})[]};const[level,setLevel]=useState<"de"|"kho">("de");const selected=exercise.levels.find(item=>item.level===level)??exercise.levels[0];return <div className="cnc-exercise-card"><span className="cnc-eyebrow">BÀI TẬP 4 · VIẾT CHƯƠNG TRÌNH TỪ BẢN VẼ</span><h3>{exercise.title}</h3>{selected.image&&<div className="cnc-exercise-figure"><Image src={selected.image} alt="Bản vẽ chi tiết bài tập 4" width={1876} height={1580} className="h-auto w-full" unoptimized priority/></div>}{exercise.levels.length>1&&<LevelPicker value={level} onChange={setLevel}/>}<ProgramLevelChallenge key={`${machine}-${level}`} machine={machine} level={selected} onResult={onResult}/></div>}

function ProgramLevelChallenge({machine,level,onResult}:{machine:"turn"|"mill";level:ProgramLevel;onResult?:(score:number,total:number,passed:boolean)=>void}){const[code,setCode]=useState(machine==="turn"?"G90 G95 G18\nT0202\n":"G21 G90 G94 G17\nG54\nT01 M06\nG43 H01 Z50\n");const[result,setResult]=useState<string[]|null>(null);function check(){const value=code.toUpperCase().replace(/\s+/g," ");const tests:[boolean,string][]=[[machine==="mill"?value.includes("G54"):true,"Thiếu khai báo gốc phôi G54"],[/M0?3/.test(value),"Thiếu lệnh quay trục chính M03"],[/M0?5/.test(value),"Thiếu lệnh dừng trục chính M05"],[/M0?30/.test(value),"Thiếu lệnh kết thúc M30"],...level.expected_key_coordinates.map(point=>{const coords=[`X${point.X}`,point.Y!==undefined?`Y${point.Y}`:`Z${point.Z}`];return [coords.every(coord=>new RegExp(`${coord.replace("-","\\-")}(?:\\.0+)?(?:[\\s;]|$)`).test(value)),`Thiếu hoặc sai tọa độ ${point.point}: ${coords.join(" ")}`] as [boolean,string]})];if(machine==="turn")tests.push([/T0?202/.test(value),"Thiếu dao tiện thô T0202"],[/T0?404/.test(value),"Thiếu dao tiện tinh T0404"],[/G95/.test(value),"Thiếu chế độ chạy dao G95 (mm/vòng)"],[/G(?:73|71|0?1)/.test(value),"Thiếu chu trình G73/G71 hoặc nội suy G01"]);else tests.push([/T0?1\s+M0?6/.test(value),"Thiếu T01 M06"],[/G43\s+H0?1/.test(value),"Thiếu bù chiều dài G43 H01"],[/G4[12]/.test(value),"Thiếu bù bán kính G41/G42"],[/G40/.test(value),"Thiếu hủy bù bán kính G40"]);if(level.part_ref.includes("ren"))tests.push([/T0?202/.test(value),"Thiếu dao tiện ren T0202"],[/G(?:92|76)/.test(value),"Thiếu chu trình tiện ren G92/G76"],[/F1(?:\.5|,5)/.test(value),"Sai hoặc thiếu bước ren F1.5"]);if(level.part_ref.includes("cung"))tests.push([/G0?[23]/.test(value),"Thiếu nội suy cung G02/G03"],[/(?:I|J|R)-?\d/.test(value),"Thiếu thông số I, J hoặc R"]);const missing=tests.filter(([ok])=>!ok).map(([,message])=>message);setResult(missing);onResult?.(tests.length-missing.length,tests.length,missing.length===0)}return <div className="mt-4 grid gap-5 lg:grid-cols-[.9fr_1.1fr]"><div><div className="cnc-exercise-brief"><strong>Đề bài</strong><p>{level.part_ref}</p></div><h4>Các yêu cầu cần đạt</h4><ul>{level.required_elements.map(item=><li key={item}>{item}</li>)}</ul><h4>Rubric giáo viên</h4>{level.teacher_rubric.map(item=><div key={item.criterion} className="cnc-exercise-rubric-row"><span>{item.criterion}</span><strong>{item.weight}</strong></div>)}</div><div className="cnc-code-panel"><span className="cnc-eyebrow">NC CODE CHECKER · {machine==="turn"?"FANUC 21T":"FANUC 21M"}</span><textarea value={code} onChange={event=>{setCode(event.target.value);setResult(null)}} spellCheck={false} className="cnc-code-editor mt-4 min-h-96"/><button type="button" onClick={check} className="cnc-submit">Kiểm tra chương trình</button>{result&&<div className={`cnc-check-result ${result.length===0?"passed":""}`}>{result.length===0?<strong>Đạt — Chương trình đáp ứng đầy đủ tiêu chí tự động.</strong>:<><strong>Còn {result.length} tiêu chí cần sửa:</strong><ul>{result.map(item=><li key={item}>{item}</li>)}</ul></>}</div>}</div></div>}

function SimulationEvidenceExercise({machine,...props}:{machine:"turn"|"mill";lessonId:string;lessonTitle:string;courseId?:number;onApproved:(lessonId:string)=>void}){const exercise=(machine==="turn"?turningExercises:millingExercises).exercises[2];return <div><div className="cnc-exercise-card mb-5"><span className="cnc-eyebrow">BÀI TẬP 5 · MÔ PHỎNG VÀ KIỂM CHỨNG</span><h3>{exercise.title}</h3><p>{exercise.instructions}</p><h4>Hồ sơ cần nộp</h4><ul>{exercise.submission_requirements?.map(item=><li key={item}>{item}</li>)}</ul><h4>Rubric chấm của giáo viên</h4>{exercise.teacher_rubric?.map(item=><div key={item.criterion} className="cnc-exercise-rubric-row"><span>{item.criterion}</span><strong>{item.weight}</strong></div>)}</div><DrawingSubmissionTest {...props}/></div>}

function MillingDrawingCodeChallenge({onResult}:{onResult?:(score:number,total:number,passed:boolean)=>void}) {
  const starter="G21 G17 G90 G54\nT01 M06\nS1500 M03\nG00 X0 Y0 Z5\nG01 Z-2 F100\n";
  const [code,setCode]=useState(starter); const [result,setResult]=useState<string[]|null>(null);
  function checkCode(){const value=code.toUpperCase().replace(/\s+/g," ");const checks=[[/G21/,"Thiếu khai báo hệ mét G21"],[/G90/,"Thiếu chế độ tuyệt đối G90"],[/G54/,"Thiếu gốc phôi G54"],[/M0?3/,"Thiếu lệnh quay trục chính M03"],[/X60(?:\.0+)?\s+Y0(?:\.0+)?/,"Chưa đi đến điểm X60 Y0"],[/X60(?:\.0+)?\s+Y40(?:\.0+)?/,"Chưa đi đến điểm X60 Y40"],[/X0(?:\.0+)?\s+Y40(?:\.0+)?/,"Chưa đi đến điểm X0 Y40"],[/X0(?:\.0+)?\s+Y0(?:\.0+)?/,"Chưa khép kín biên dạng tại X0 Y0"],[/M30/,"Thiếu lệnh kết thúc M30"]] as const;const missing=checks.filter(([pattern])=>!pattern.test(value)).map(([,message])=>message);setResult(missing);onResult?.(checks.length-missing.length,checks.length,missing.length===0);}
  return <div className="grid gap-5 lg:grid-cols-[.9fr_1.1fr]"><div className="cnc-exercise-card"><span className="cnc-eyebrow">DẠNG 3 · VIẾT CHƯƠNG TRÌNH TỪ BẢN VẼ</span><h3>Phay biên dạng chữ nhật 60 × 40</h3><p>Gốc phôi tại góc trái dưới; chiều sâu Z = −2 mm. Viết quỹ đạo theo chiều kim đồng hồ.</p><svg viewBox="0 0 360 260" className="cnc-exercise-figure mt-4" role="img" aria-label="Bản vẽ phay hình chữ nhật 60 nhân 40 milimét"><defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="#71808c"/></marker></defs><rect x="80" y="55" width="210" height="140" fill="#fff" stroke="#17232c" strokeWidth="4"/><circle cx="80" cy="195" r="6" fill="#e85d24"/><text x="54" y="220" fill="#e85d24" fontSize="13" fontWeight="700">G54 (0,0)</text><line x1="80" y1="225" x2="290" y2="225" stroke="#71808c" markerStart="url(#arrow)" markerEnd="url(#arrow)"/><text x="175" y="248" fill="#52616d" fontSize="14">60 mm</text><line x1="320" y1="55" x2="320" y2="195" stroke="#71808c" markerStart="url(#arrow)" markerEnd="url(#arrow)"/><text x="330" y="130" fill="#52616d" fontSize="14" transform="rotate(90 330 130)">40 mm</text></svg></div><div className="cnc-code-panel"><div className="flex items-center justify-between"><div><span className="cnc-eyebrow">NC CODE CHECKER · THỬ NGHIỆM</span><h3>Nhập chương trình FANUC 21M</h3></div><span className="rounded-full bg-surface-2 px-3 py-1 text-xs text-ink">9 tiêu chí</span></div><textarea value={code} onChange={(event)=>{setCode(event.target.value);setResult(null)}} spellCheck={false} className="cnc-code-editor mt-4 min-h-72"/><button type="button" onClick={checkCode} className="cnc-submit">Kiểm tra chương trình</button>{result&&<div className={`cnc-check-result ${result.length===0?"passed":""}`}>{result.length===0?<strong>Đạt — Chương trình có đủ lệnh và đi qua đúng 4 đỉnh của biên dạng.</strong>:<><strong>Còn {result.length} tiêu chí cần sửa:</strong><ul>{result.map((item)=><li key={item}>{item}</li>)}</ul></>}</div>}</div></div>;
}

function TurningDrawingCodeChallenge({onResult}:{onResult?:(score:number,total:number,passed:boolean)=>void}){const starter="G21 G90\nT0101\nG97 S1200 M03\nG00 X42 Z2\n";const[code,setCode]=useState(starter);const[result,setResult]=useState<string[]|null>(null);function checkCode(){const value=code.toUpperCase().replace(/\s+/g," ");const checks=[[/G21/,"Thiếu G21"],[/G90/,"Thiếu G90"],[/T0?101/,"Thiếu gọi dao T0101"],[/M0?3/,"Thiếu M03"],[/X40(?:\.0+)?\s+Z0(?:\.0+)?/,"Chưa đến điểm X40 Z0"],[/X30(?:\.0+)?\s+Z-20(?:\.0+)?/,"Chưa tiện đến X30 Z−20"],[/X40(?:\.0+)?\s+Z-35(?:\.0+)?/,"Chưa tạo bậc X40 Z−35"],[/M30/,"Thiếu M30"]] as const;const missing=checks.filter(([pattern])=>!pattern.test(value)).map(([,message])=>message);setResult(missing);onResult?.(checks.length-missing.length,checks.length,missing.length===0);}return <div className="grid gap-5 lg:grid-cols-[.9fr_1.1fr]"><div className="cnc-exercise-card"><span className="cnc-eyebrow">DẠNG 3 · VIẾT CHƯƠNG TRÌNH TỪ BẢN VẼ</span><h3>Tiện trục bậc Ø40/Ø30</h3><p>Gốc Z0 tại mặt đầu; đoạn Ø30 dài 20 mm, tổng chiều dài 35 mm.</p><svg viewBox="0 0 380 240" className="cnc-exercise-figure mt-4" role="img" aria-label="Bản vẽ tiện trục bậc đường kính 40 và 30"><path d="M55 60 H300 V90 H210 V150 H300 V180 H55 Z" fill="#fff" stroke="#17232c" strokeWidth="4"/><line x1="55" y1="120" x2="325" y2="120" stroke="#94a0a9" strokeDasharray="7 5"/><text x="220" y="82" fill="#52616d" fontSize="14">Ø40</text><text x="120" y="112" fill="#e85d24" fontSize="14">Ø30 × 20</text><text x="210" y="215" fill="#52616d" fontSize="14">L = 35 mm</text><circle cx="300" cy="120" r="5" fill="#e85d24"/><text x="306" y="115" fill="#e85d24" fontSize="12">Z0</text></svg></div><div className="cnc-code-panel"><span className="cnc-eyebrow">NC CODE CHECKER · FANUC 21T</span><h3>Nhập chương trình tiện</h3><textarea value={code} onChange={(event)=>{setCode(event.target.value);setResult(null)}} spellCheck={false} className="cnc-code-editor mt-4 min-h-72"/><button type="button" onClick={checkCode} className="cnc-submit">Kiểm tra chương trình</button>{result&&<div className={`cnc-check-result ${result.length===0?"passed":""}`}>{result.length===0?<strong>Đạt — chương trình đi qua đủ các điểm biên dạng trục bậc.</strong>:<><strong>Còn {result.length} tiêu chí cần sửa:</strong><ul>{result.map((item)=><li key={item}>{item}</li>)}</ul></>}</div>}</div></div>}

type QuizQuestion={id:string;question:string;options:string[];correctIndex:number;explanation:string};
/** Bài làm trắc nghiệm: id câu (`<ngân hàng>-<thứ tự>`) → chỉ số phương án đã chọn. */
type QuizAnswers=Record<string,number>;
/** Đổi sang dạng server chấm: thứ tự câu trong ngân hàng → phương án. */
function quizAnswersByIndex(answers:QuizAnswers):Record<string,number>{return Object.fromEntries(Object.entries(answers).map(([id,option])=>[id.slice(id.lastIndexOf("-")+1),option]));}
type SafetyQuiz=QuizQuestion[];

type ExerciseStatus="passed"|"attempted"|"none";
function exerciseStatus(passed:Set<string>,attempts:Record<string,number>,lessonId:string,assessmentId:string):ExerciseStatus{
  const key=`${lessonId}:${assessmentId}`;
  if(passed.has(key))return "passed";
  if((attempts[key]??0)>0)return "attempted";
  return "none";
}
function ExerciseStatusBadge({status,attempts}:{status:ExerciseStatus;attempts?:number}){
  if(status==="passed")return <span className="cnc-exercise-badge passed"><CheckCircle2 size={11}/>Đã đạt</span>;
  if(status==="attempted")return <span className="cnc-exercise-badge attempted">{attempts} lần · chưa đạt</span>;
  return null;
}

function OperationTestSuite({machine,courseId,quizBanks,onResult,onCompleted,passed,attempts}:{machine:"tiện"|"phay";courseId?:number;quizBanks:Record<string,QuizQuestion[]>;onResult:(assessmentId:string,score:number,total:number,passed:boolean,answers?:QuizAnswers)=>void;onCompleted:()=>void;passed:Set<string>;attempts:Record<string,number>}){
  const[active,setActive]=useState<"machine-operation"|"tool-setup">("machine-operation");
  const[passedParts,setPassedParts]=useState<Record<string,boolean>>({});
  const operationQuiz:SafetyQuiz|null=quizBanks[machine==="tiện"?"operation-turn":"operation-mill"]??null;
  const toolQuiz:SafetyQuiz|null=quizBanks[machine==="tiện"?"tool-setup-turn":"tool-setup-mill"]??null;
  const lessonId=machine==="tiện"?"lesson-4-turn":"lesson-4-mill";
  function recordPart(assessmentId:string,value:number,total:number,didPass:boolean,answers?:QuizAnswers){onResult(assessmentId,value,total,didPass,answers);if(!didPass)return;const next={...passedParts,[assessmentId]:true};setPassedParts(next);if(next["machine-operation"]&&next["tool-setup"])onCompleted()}
  if(!operationQuiz||!toolQuiz)return <p className="lesson-muted">Đang tải câu hỏi…</p>;
  return <div className="space-y-5"><SectionHeading icon={ShieldCheck} kicker={`KIỂM TRA VẬN HÀNH MÁY ${machine.toUpperCase()}`} title="Hai bài kiểm tra kỹ năng vận hành" description="Hoàn thành riêng bài vận hành máy và bài cài đặt dao; điểm từng bài được lưu độc lập."/><div className="grid gap-3 sm:grid-cols-2"><button type="button" onClick={()=>setActive("machine-operation")} className={`cnc-exam-pick ${active==="machine-operation"?"active":""}`}><ExerciseStatusBadge status={exerciseStatus(passed,attempts,lessonId,"machine-operation")} attempts={attempts[`${lessonId}:machine-operation`]}/><small className="cnc-eyebrow">BÀI KIỂM TRA 1</small><strong>Vận hành máy {machine}</strong><span>{operationQuiz.length} câu · quy trình, an toàn và thao tác máy</span></button><button type="button" onClick={()=>setActive("tool-setup")} className={`cnc-exam-pick ${active==="tool-setup"?"active":""}`}><ExerciseStatusBadge status={exerciseStatus(passed,attempts,lessonId,"tool-setup")} attempts={attempts[`${lessonId}:tool-setup`]}/><small className="cnc-eyebrow">BÀI KIỂM TRA 2</small><strong>Cài đặt dao {machine}</strong><span>{toolQuiz.length} câu · rà dao, offset và kiểm tra dao</span></button></div><IndependentSafetyQuiz key={`${machine}-${active}`} quiz={active==="machine-operation"?operationQuiz:toolQuiz} machine={machine} title={active==="machine-operation"?`Kiểm tra vận hành máy ${machine}`:`Kiểm tra cài đặt dao ${machine}`} assessmentId={active} courseId={courseId} onResult={recordPart}/></div>
}

function IndependentSafetyQuiz({quiz,machine,title,assessmentId,courseId,onResult}:{quiz:SafetyQuiz;machine:"tiện"|"phay";title:string;assessmentId:string;courseId?:number;onResult:(assessmentId:string,score:number,total:number,passed:boolean,answers?:QuizAnswers)=>void}){const[answers,setAnswers]=useState<Record<string,number>>({});const[submitted,setSubmitted]=useState(false);const score=quiz.filter(question=>answers[question.id]===question.correctIndex).length;return <SafetyGate quiz={quiz} answers={answers} setAnswers={setAnswers} submitted={submitted} setSubmitted={setSubmitted} score={score} requiredScore={quiz.length} passed={submitted&&score===quiz.length} machine={machine} courseId={courseId} title={title} onResult={(value,total,didPass,submitted)=>onResult(assessmentId,value,total,didPass,submitted)} onPassed={()=>undefined}/>}

function SafetyGate({ quiz, answers, setAnswers, submitted, setSubmitted, score, requiredScore, passed, machine, courseId, title, onPassed, onResult }: { quiz: SafetyQuiz; answers: Record<string, number>; setAnswers: React.Dispatch<React.SetStateAction<Record<string, number>>>; submitted: boolean; setSubmitted: (value: boolean) => void; score: number; requiredScore: number; passed: boolean; machine: "tiện" | "phay"; courseId?: number; title?:string; onPassed: () => void; onResult?: (score:number,total:number,passed:boolean,answers?:QuizAnswers)=>void }) {
  const { profile } = useAuth();
  const [trackingError, setTrackingError] = useState("");
  const [participantName, setParticipantName] = useState("");
  const [className, setClassName] = useState("");
  const [quizStarted, setQuizStarted] = useState(machine !== "phay");

  // Tên/lớp lần trước đọc từ localStorage qua useSyncExternalStore (server trả "" nên không lệch hydrate);
  // đồng bộ vào form ngay lúc render mỗi khi hồ sơ hoặc giá trị đã lưu đổi — thay cho effect + setState.
  const savedName = useSyncExternalStore(subscribeStorageNoop, readSavedLiveName, () => "");
  const savedClass = useSyncExternalStore(subscribeStorageNoop, readSavedLiveClass, () => "");
  const participantKey = machine === "phay" ? `${profile?.full_name ?? ""}|${profile?.class_name ?? ""}|${savedName}|${savedClass}` : null;
  const [syncedParticipantKey, setSyncedParticipantKey] = useState<string | null>(null);
  if (participantKey !== null && participantKey !== syncedParticipantKey) {
    setSyncedParticipantKey(participantKey);
    const nextName = profile?.full_name || savedName;
    const nextClass = profile?.class_name || savedClass;
    setParticipantName(nextName);
    setClassName(nextClass);
    if (nextName) setQuizStarted(true);
  }

  useEffect(() => {
    if (machine !== "phay" || !quizStarted || !participantName.trim() || profile?.role === "admin") return;
    const timer = window.setTimeout(() => {
      saveCncMillingQuizAttempt({
        courseId,
        participantName,
        className,
        answers,
        score,
        totalQuestions: quiz.length,
        status: "in_progress",
      })
        .then(() => setTrackingError(""))
        .catch(() => setTrackingError("Không thể cập nhật tiến độ trực tiếp. Vui lòng kiểm tra kết nối mạng."));
    }, 400);
    return () => window.clearTimeout(timer);
  }, [answers, className, machine, participantName, profile?.role, quiz.length, quizStarted, score]);

  if (machine === "phay" && !quizStarted) {
    return <form className="cnc-quiz-join" onSubmit={(event) => {
      event.preventDefault();
      if (!participantName.trim()) return;
      window.localStorage.setItem("cnc-live-name", participantName.trim());
      window.localStorage.setItem("cnc-live-class", className.trim());
      setQuizStarted(true);
    }}>
      <div className="cnc-quiz-join-mark"><ShieldCheck size={30} /></div>
      <div>
        <small>THAM GIA KHÔNG CẦN ĐĂNG NHẬP</small>
        <strong>Bắt đầu bài kiểm tra vận hành phay</strong>
        <p>Nhập tên để giáo viên nhận diện trên màn hình thi trực tiếp.</p>
      </div>
      <input value={participantName} onChange={(event) => setParticipantName(event.target.value)} placeholder="Họ và tên học sinh" required />
      <input value={className} onChange={(event) => setClassName(event.target.value)} placeholder="Lớp (không bắt buộc)" />
      <button type="submit">Vào làm bài</button>
    </form>;
  }

  async function submitSafetyQuiz() {
    setSubmitted(true);
    const didPass = score >= requiredScore;
    onResult?.(score, quiz.length, didPass, answers);
    if (machine === "phay" && profile?.role !== "admin") {
      try {
        await saveCncMillingQuizAttempt({
          courseId,
          participantName,
          className,
          answers,
          score,
          totalQuestions: quiz.length,
          status: didPass ? "passed" : "failed",
        });
        setTrackingError("");
      } catch {
        setTrackingError("Chưa gửi được kết quả đến giáo viên. Vui lòng thử nộp lại.");
        return;
      }
    }
    if (didPass) onPassed();
  }

  return <>
    <div className="cnc-gate-banner"><ShieldCheck size={26} /><div><span>CHỐT CHẶN AN TOÀN MÁY {machine.toUpperCase()}</span><h3>{title??`Kiểm tra trước khi lên máy ${machine}`}</h3><p>Phải trả lời đúng tối thiểu <strong>{requiredScore}/{quiz.length} câu</strong>. Hoàn thành cả hai bài để đạt phần kiểm tra.</p></div><b className={passed ? "passed" : ""}>{submitted ? `${score}/${quiz.length}` : `${Math.round((requiredScore / quiz.length) * 100)}%`}<small>{passed ? "ĐÃ ĐẠT" : "YÊU CẦU"}</small></b></div>
    {machine === "phay" && profile?.role !== "admin" && <div className="cnc-live-tracking-note"><i /><span>Đang thi với tên <strong>{participantName}</strong>{className ? ` · Lớp ${className}` : ""}. Giáo viên có thể theo dõi tiến độ trực tiếp.</span><button type="button" onClick={() => setQuizStarted(false)}>Đổi tên</button></div>}
    {trackingError && <div className="cnc-result">{trackingError}</div>}
    <div className="cnc-quiz">
      {quiz.map((question, qi) => <fieldset key={question.id} className={submitted && answers[question.id] !== question.correctIndex ? "wrong" : ""}>
        <legend><span>{qi + 1}</span>{question.question}</legend>
        {question.options.map((option, oi) => <label key={option}><input type="radio" name={question.id} checked={answers[question.id] === oi} onChange={() => { setSubmitted(false); setAnswers((current) => ({ ...current, [question.id]: oi })); }} /><i />{option}</label>)}
        {submitted && answers[question.id] !== question.correctIndex && <p>{question.explanation}</p>}
      </fieldset>)}
    </div>
    <button className="cnc-submit" disabled={Object.keys(answers).length < quiz.length} onClick={submitSafetyQuiz}><ShieldCheck size={18} /> Nộp bài kiểm tra an toàn máy {machine}</button>
    {submitted && <div className={`cnc-result ${passed ? "passed" : ""}`}>{passed ? (machine === "phay" ? "Đạt — Bạn đã được phép thực hiện Checklist vận hành máy phay CNC." : "Đạt — Bài Gia công tiện CNC đã được mở khóa.") : `Chưa đạt — Bạn trả lời đúng ${score}/${quiz.length} câu, cần tối thiểu ${requiredScore}/${quiz.length}. Hãy xem giải thích và làm lại.`}</div>}
  </>;
}

function PracticalChecklistPanel({ machine, lessonId, enabled, lockedMessage, courseId, onResult, fixedMode }: { fixedMode?: "practice" | "cross-check"; machine: "tiện" | "phay"; lessonId: PracticalChecklistLessonId; enabled: boolean; lockedMessage: string; courseId?: number; onResult?: (assessmentId: string, score: number, total: number, passed: boolean) => void }) {
  const [pickedMode, setMode] = useState<"practice" | "cross-check">("practice");
  const mode = fixedMode ?? pickedMode;
  return <>
    {!fixedMode && <div className="cnc-checklist-mode-toggle">
      <button type="button" className={mode === "practice" ? "active" : ""} onClick={() => setMode("practice")}><ClipboardCheck size={15} /> Tự luyện tập</button>
      <button type="button" className={mode === "cross-check" ? "active" : ""} onClick={() => setMode("cross-check")}><Users size={15} /> Chấm chéo (thi)</button>
    </div>}
    {mode === "practice"
      ? <><p className="cnc-checklist-hint">Chế độ tự luyện tập — tự đánh dấu để ôn lại quy trình, nộp để ghi nhận điểm và số lần làm vào Điểm &amp; tiến độ.</p><OperationChecklist lessonId={lessonId} machine={machine} enabled={enabled} lockedMessage={lockedMessage} onPassed={() => undefined} onResult={(score, total, didPass) => onResult?.("checklist-practice", score, total, didPass)} /></>
      : <CrossCheckChecklist machine={machine} lessonId={lessonId} courseId={courseId} />}
  </>;
}

function OperationChecklist({ lessonId, machine, enabled, lockedMessage, onPassed, onResult }: { lessonId: PracticalChecklistLessonId; machine: "tiện" | "phay"; enabled: boolean; lockedMessage: string; onPassed: (lessonId: string) => void; onResult?: (score: number, total: number, passed: boolean) => void }) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});
  const [zeroToleranceClear, setZeroToleranceClear] = useState<Record<number, boolean>>({});
  const [submittedScore, setSubmittedScore] = useState<number | null>(null);
  const config = cncChecklistConfig[lessonId];
  const sections = config.sections;
  const zeroTolerance = config.zeroTolerance;
  const items = sections.flatMap((section) => section.items);
  const score = items.reduce((total, item) => total + (checked[item.id] ? item.score : 0), 0);
  const criticalPassed = items.filter((item) => "critical" in item && item.critical).every((item) => checked[item.id]);
  const zeroTolerancePassed = zeroTolerance.every((_, index) => zeroToleranceClear[index]);
  const passed = enabled && score >= 8 && criticalPassed && zeroTolerancePassed;

  useEffect(() => {
    if (passed) onPassed(lessonId);
  }, [lessonId, onPassed, passed]);

  function submitAttempt() {
    if (!enabled) return;
    onResult?.(score, 10, passed);
    setSubmittedScore(score);
  }

  return <>
    <SectionHeading icon={ClipboardCheck} kicker="MỤC 05" title={config.title} description={config.description} />
    {!enabled && <div className="cnc-checklist-locked"><LockKeyhole size={19} /><div><strong>Checklist chưa được mở</strong><p>{lockedMessage}</p></div></div>}
    <div className="cnc-checklist-rules">
      <span><ClipboardCheck size={17} /><b>Ngưỡng đạt: 8/10 điểm</b></span>
      <span><AlertTriangle size={17} /><b>Không vi phạm mốc chặn</b></span>
      <p>Đánh dấu vào từng bước sau khi đã thực hiện chính xác, đúng kỹ thuật và an toàn. Bước không được đánh dấu nhận 0 điểm.</p>
    </div>
    <div className="cnc-operation-checklist">
      {sections.map((section) => <section key={section.id}>
        <header><h4>{section.title}</h4><b>{section.maxScore.toFixed(1)} điểm</b></header>
        {section.items.map((item) => {
          const critical = "critical" in item && item.critical;
          return <label key={item.id} className={`${checked[item.id] ? "checked" : ""} ${critical ? "critical" : ""}`}>
            <input type="checkbox" disabled={!enabled} checked={Boolean(checked[item.id])} onChange={(event) => { setChecked((current) => ({ ...current, [item.id]: event.target.checked })); setSubmittedScore(null); }} />
            <i><Check size={14} /></i>
            <span><strong>{critical && <AlertTriangle size={14} />} {item.id}. {item.label}</strong><small>{item.note}</small></span>
            <b>+{item.score.toFixed(1)}</b>
          </label>;
        })}
      </section>)}
    </div>
    <section className="cnc-zero-tolerance">
      <header><AlertTriangle size={20} /><div><strong>Lỗi loại trực tiếp (Zero-tolerance)</strong><p>Phải xác nhận không vi phạm đầy đủ {zeroTolerance.length} điều kiện dưới đây.</p></div></header>
      {zeroTolerance.map((item, index) => <label key={item}>
        <input type="checkbox" disabled={!enabled} checked={Boolean(zeroToleranceClear[index])} onChange={(event) => { setZeroToleranceClear((current) => ({ ...current, [index]: event.target.checked })); setSubmittedScore(null); }} />
        <i><Check size={13} /></i><span><b>{index + 1}</b>{item}</span>
      </label>)}
    </section>
    <div className={`cnc-checklist-score ${passed ? "passed" : ""}`}>
      <div><small>TỔNG ĐIỂM THỰC HÀNH</small><strong>{score.toFixed(1)}<span>/10.0</span></strong></div>
      <div className="cnc-checklist-status">
        <b>{passed ? "ĐẠT" : "CHƯA ĐẠT"}</b>
        <p>{!enabled ? "Checklist đang khóa." : score < 8 ? `Cần thêm ${(8 - score).toFixed(1)} điểm để đạt ngưỡng.` : !criticalPassed ? "Chưa đạt một hoặc nhiều bước an toàn trọng yếu." : !zeroTolerancePassed ? "Chưa xác nhận đầy đủ các mốc chặn Zero-tolerance." : "Đã đạt điểm và không vi phạm mốc chặn."}</p>
      </div>
    </div>
    {passed && <div className="cnc-checklist-congratulations"><Check size={25} /><p>Chúc mừng bạn đã vượt qua {config.title.toLowerCase()} trên máy {machine} CNC.</p></div>}
    <button type="button" disabled={!enabled} onClick={submitAttempt} className="cnc-submit"><ClipboardCheck size={18} /> Nộp kết quả tự luyện</button>
    {submittedScore !== null && <div className={`cnc-result ${passed ? "passed" : ""}`}>{passed ? `Đã ghi nhận lượt làm — ${submittedScore.toFixed(1)}/10 điểm, ĐẠT.` : `Đã ghi nhận lượt làm — ${submittedScore.toFixed(1)}/10 điểm, chưa đạt. Xem lịch sử số lần làm ở tab Điểm & tiến độ.`}</div>}
  </>;
}

function Resources({ lesson, files }: { lesson: CncLesson; files: CncLessonFile[] }) {
  const resources = lesson.resources.length ? lesson.resources : ["Giáo trình Gia công CNC", "Phiếu hướng dẫn thực hành", "Bản vẽ và dữ liệu bài tập"];
  return <>
    <SectionHeading icon={FileText} kicker="TÀI LIỆU" title="Tài liệu học tập" description="Tài liệu bắt buộc và tài nguyên hỗ trợ cho bài học." />
    <div className="cnc-resources">
      {files.map((file) => <div key={file.id}><span className="doc">{file.file_name.split(".").pop()?.slice(0, 4).toUpperCase() || "FILE"}</span><div><strong>{file.title}</strong><small>{formatFileSize(file.size_bytes)} · Tài liệu tải lên</small></div><a href={file.file_url} target="_blank" rel="noreferrer" aria-label={`Tải ${file.title}`}><Download size={18} /></a></div>)}
      {resources.map((resource, i) => <div key={resource}><span className={i % 2 ? "doc" : "pdf"}>{i % 2 ? "DOC" : "PDF"}</span><div><strong>{resource}</strong><small>Tài liệu tham khảo</small></div><button aria-label={`Tải ${resource}`} disabled><Download size={18} /></button></div>)}
    </div>
  </>;
}

function SectionHeading({ icon: Icon, kicker, title, description }: { icon: typeof GraduationCap; kicker: string; title: string; description: string }) {
  return <div className="cnc-section-heading"><span><Icon size={21} /></span><div><small>{kicker}</small><h3>{title}</h3><p>{description}</p></div></div>;
}
