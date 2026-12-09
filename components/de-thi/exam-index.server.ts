// Đọc public/data/exam-index.json (sinh bởi scripts/build-content.mjs) lúc render trang /de-thi.
// Chỉ metadata — không câu hỏi/đáp án. Không gọi Supabase.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { displayExamName } from "@/lib/exam-title";

export type ExamShelf = "giua-ki" | "cuoi-ki" | "thi-thu";

export interface ExamIndexItem {
  id: number;
  /** Tên đã bỏ tiền tố loại đề và hậu tố "(đã lược…)". */
  name: string;
  shelf: ExamShelf;
  grade: string;
  year: string;
  /** "HK1" / "HK2" khi tên đề có ghi, ngược lại rỗng. */
  term: string;
  questionCount: number;
  durationMinutes: number;
}

interface RawExam {
  id: number;
  title: string;
  shelf: string;
  grade: string;
  year: string;
  questionCount: number;
  durationMinutes: number;
}

/** "HK1"/"HK2" từ tên đề: "Cuối HK1", "HKII", "giữa học kì I", "học kỳ 2". Không ghi thì rỗng. */
function termOf(title: string): "HK1" | "HK2" | "" {
  const t = title.normalize("NFC");
  if (/\bHK\s*(?:II|2)\b|học\s*k[ìỳ]\s*(?:II|2)\b/i.test(t)) return "HK2";
  if (/\bHK\s*(?:I|1)\b|học\s*k[ìỳ]\s*(?:I|1)\b/i.test(t)) return "HK1";
  return "";
}

const SHELVES = new Set<string>(["giua-ki", "cuoi-ki", "thi-thu"]);

export function readExamIndex(): ExamIndexItem[] {
  try {
    const raw = readFileSync(join(process.cwd(), "public", "data", "exam-index.json"), "utf8");
    const parsed = JSON.parse(raw) as { exams?: RawExam[] };
    if (!Array.isArray(parsed.exams)) return [];
    return parsed.exams
      .filter((e) => e && typeof e.id === "number" && SHELVES.has(e.shelf) && !/^luyện tập/i.test(e.title))
      .map((e) => ({
        id: e.id,
        name: displayExamName(e.title),
        shelf: e.shelf as ExamShelf,
        grade: e.grade,
        year: e.year,
        term: termOf(e.title),
        questionCount: e.questionCount,
        durationMinutes: e.durationMinutes,
      }));
  } catch {
    return [];
  }
}
