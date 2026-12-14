"use client";

import TodayCard from "@/components/dashboard/TodayCard";
import { currentExamSeason } from "@/features/learning/exam-season";
import { rankNextSteps, type NextStepInput } from "@/features/learning/next-steps";

/**
 * XEM THỬ thẻ "Việc hôm nay" ở trang chủ HS với dữ liệu mẫu: ngày thường và mùa thi (14/12/2026).
 * Mở http://localhost:3000/dev/viec-hom-nay — chỉ để chụp 375px khi sửa thứ tự gợi ý; không gọi Supabase.
 */
const BASE: NextStepInput = {
  need: null,
  needAvailableAt: null,
  retryExam: { examId: 1, examTitle: "Kiểm tra 15 phút — Dao động điều hoà", score: 5.75 },
  nextLesson: { id: 2, chapterId: 1, title: "Bài 6. Sóng cơ", chapterTitle: "Chương 2. Sóng", completed: 2, total: 7 },
  weak: [
    { topicId: 1, topicName: "Đọc đồ thị li độ – thời gian", lessonId: 1, lessonTitle: "Bài 1", chapterId: 1, pct: 42 },
    { topicId: 2, topicName: "Năng lượng con lắc lò xo", lessonId: 1, lessonTitle: "Bài 1", chapterId: 1, pct: 55 },
  ],
  reviewLesson: { id: 1, chapterId: 1, title: "Bài 1. Dao động điều hoà" },
};

const noop = () => undefined;

export default function ViecHomNayPreview() {
  const season = currentExamSeason(new Date(2026, 11, 14));
  const normal = rankNextSteps(BASE);
  const exam = rankNextSteps({ ...BASE, season, classTrap: { mine: 3, total: 5, classCleared: 2 } });
  return (
    <div className="mx-auto max-w-md space-y-6 px-4 py-6">
      <h1 className="text-sm font-semibold text-muted">Ngày thường</h1>
      <TodayCard primary={normal[0] ?? null} secondary={normal.slice(1)} alertText={null} onUnlock={noop} onQuickPractice={noop} />
      <h1 className="text-sm font-semibold text-muted">Mùa thi cuối học kì I</h1>
      <TodayCard
        primary={exam[0] ?? null}
        secondary={exam.slice(1)}
        alertText={null}
        seasonNote={season?.note}
        onUnlock={noop}
        onQuickPractice={noop}
      />
    </div>
  );
}
