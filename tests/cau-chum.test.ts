import { describe, expect, it } from "vitest";
import { chumListProps, chumOf, runsByChum } from "@/features/exams/cau-chum";
import { docxTextToBundle } from "@/services/docx-exam-parser";

const DE = `PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn
Câu 1. Đơn vị của từ thông là
*A. Wb	B. T	C. V	D. A
Lời giải: Wb.
Sử dụng các thông tin sau cho Câu 2 và Câu 3: Một khung dây phẳng diện tích 20 cm².
Câu 2. Từ thông cực đại là
A. 1	*B. 2	C. 3	D. 4
Câu 3. Suất điện động là
A. 1	B. 2	*C. 3	D. 4
PHẦN III. Câu trắc nghiệm trả lời ngắn
Nội dung câu 1 và 2: Thanh kim loại dài 35,0 cm.
Thanh có điện trở 25,0 Ω.
Câu 1. Cường độ dòng điện (mA)?
Đáp án: 252
Lời giải: Dùng kết quả câu 1: I = Bℓv/R.
Câu 2. Công suất (mW)?
Đáp án: 1,59
Câu 3. Câu lẻ?
Đáp án: 3`;

describe("câu chùm", () => {
  const qs = docxTextToBundle(DE).bundle.exam.questions;

  it("bộ tách gắn dan + nhom đúng số câu, đáp án câu trước không bị cuốn vào thông tin chung", () => {
    expect(qs.map((q) => q.nhom ?? null)).toEqual([null, "g1", "g1", "g2", "g2", null]);
    expect(qs[0].type === "multiple_choice" && qs[0].answer).toBe(0);
    expect(qs[0].dan).toBeUndefined();
    expect(qs[1].dan).toBe("Một khung dây phẳng diện tích 20 cm².");
    expect(qs[3].dan).toBe("Thanh kim loại dài 35,0 cm.<br>Thanh có điện trở 25,0 Ω.");
    expect(qs[4].dan).toBe(qs[3].dan);
    expect(qs[3].type === "short_answer" && qs[3].answer).toBe("252");
    // "Dùng kết quả câu 1:" trong lời giải không phải mở đầu chùm
    expect(qs[3].explanation).toContain("Dùng kết quả câu 1");
  });

  it("nhãn và khối theo vị trí hiện tại", () => {
    expect(chumOf(qs, 0)).toBeNull();
    expect(chumOf(qs, 2)?.label).toBe("Sử dụng thông tin sau cho Câu 2 và Câu 3");
    expect(chumListProps(qs, 1).danCollapsed).toBe(false);
    expect(chumListProps(qs, 2).danCollapsed).toBe(true);
    expect(runsByChum(qs, [0, 1, 2, 3, 4, 5])).toEqual([[0], [1, 2], [3, 4], [5]]);
    // cùng mã nhưng không liền nhau (đề đã xáo sai) → không gộp
    expect(runsByChum(qs, [1, 3])).toEqual([[1], [3]]);
  });

  it("lời giải \"Dùng dữ kiện câu 1: …\" không bị nhận là thông tin chung", () => {
    const r = docxTextToBundle(
      "Câu 1. Tính v\nA. 1\tB. 2\t*C. 3\tD. 4\nLời giải:\nDùng dữ kiện câu 1: v = 3.\nVậy chọn C.\n" +
        "Câu 2. Tính a\nA. 1\t*B. 2\tC. 3\tD. 4\nLời giải: Dùng dữ kiện câu 1 và 2: a = 2.\nCâu 3. Tính b\n*A. 1\tB. 2\tC. 3\tD. 4",
    ).bundle.exam.questions;
    expect(r.map((q) => q.nhom ?? null)).toEqual([null, null, null]);
    expect(r[0].explanation).toBe("Dùng dữ kiện câu 1: v = 3.<br>Vậy chọn C.");
    expect(r[1].explanation).toContain("a = 2");
    expect(r.map((q) => q.type === "multiple_choice" && q.answer)).toEqual([2, 1, 0]);
  });
});
