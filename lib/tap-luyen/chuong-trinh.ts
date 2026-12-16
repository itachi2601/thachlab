// Chương trình tập A/B/C của thầy Thạch — giáo án thầy duyệt 13/12/2026 (thay bản 18/11/2026).
// Mục tiêu dáng khi trượt: lưng thẳng, vai mở, lưng trên + vai sau rõ để eo trông nhỏ lại, chân thon săn,
// hông và đùi sau đủ dẻo cho spiral/arabesque, thăng bằng một chân vững. KHÔNG có bài bật nhảy (plyometric):
// chỉ cần single jump. Dùng máy là chính, mỗi buổi 55–65 phút, không tập tới kiệt sức (ghi RIR ở từng bài).
// Lịch tuần mẫu (WEEK_THAY): trượt băng T2, T3, T5, T6 · A thân trên T3 · C toàn thân T4 · B chân nặng T7 · CN nghỉ.
// Tăng tạ kiểu "double progression": mọi hiệp làm việc chạm đỉnh khoảng lặp → buổi sau tăng tạ bước nhỏ nhất.
// Sửa bài/hiệp ở đây; nội dung tóm tắt cho lịch tuần nằm ở .claude/skills/lich-tuan/references/lich-co-dinh.json.
// Bài cũ (squat, box jump…) giữ trong EXERCISES để lịch sử các buổi trước vẫn hiện đúng tên.

export type Track = "kg_reps" | "reps" | "time";
export type Exercise = {
  id: string;
  name: string;
  group: "Ngực" | "Vai" | "Lưng" | "Chân" | "Mông" | "Core" | "Sức bật" | "Tay" | "Tim mạch";
  track: Track;
  /** bước tăng tạ gợi ý (kg) */
  step?: number;
  /** ghi chú kỹ thuật hiện dưới tên bài */
  cue?: string;
  /** cách làm khó hơn khi đã đủ số lần mọi hiệp (bài không tạ) */
  harder?: string;
};

export const EXERCISES: Exercise[] = [
  { id: "chest_press_machine", name: "Ép ngực máy", group: "Ngực", track: "kg_reps", step: 2.5, cue: "Ghế cho tay cầm ngang giữa ngực; ép vai ra sau, không nhún vai." },
  { id: "incline_db_press", name: "Đẩy ngực dốc lên tạ đơn", group: "Ngực", track: "kg_reps", step: 1, cue: "Ghế 30°; hạ chậm 2–3 giây tới khi căng ngực trên." },
  { id: "incline_machine_press", name: "Đẩy ngực dốc lên máy / Smith", group: "Ngực", track: "kg_reps", step: 2.5 },
  { id: "flat_db_press", name: "Đẩy ngực tạ đơn ghế phẳng", group: "Ngực", track: "kg_reps", step: 1 },
  { id: "pec_deck", name: "Ép ngực cáp / pec deck", group: "Ngực", track: "kg_reps", step: 2.5, cue: "Khuỷu hơi cong cố định; dừng 1 giây khi hai tay chụm." },
  { id: "push_up", name: "Hít đất", group: "Ngực", track: "reps" },
  { id: "shoulder_press_machine", name: "Đẩy vai máy", group: "Vai", track: "kg_reps", step: 2.5 },
  { id: "lateral_raise_db", name: "Dang vai bên tạ đơn (lateral raise)", group: "Vai", track: "kg_reps", step: 1, cue: "Nâng tới ngang vai, dẫn bằng khuỷu; tạ nhẹ, không đung đưa." },
  { id: "lateral_raise_cable", name: "Dang vai bên cáp", group: "Vai", track: "kg_reps", step: 1.25 },
  { id: "face_pull", name: "Face pull", group: "Vai", track: "kg_reps", step: 2.5 },
  { id: "reverse_pec_deck", name: "Bay vai sau (reverse pec deck)", group: "Vai", track: "kg_reps", step: 2.5 },
  { id: "lat_pulldown", name: "Kéo xô (lat pulldown)", group: "Lưng", track: "kg_reps", step: 2.5, cue: "Kéo thanh về ngực trên, ngực ưỡn nhẹ; thả lên hết tầm." },
  { id: "assisted_pull_up", name: "Kéo xà (có hỗ trợ nếu cần)", group: "Lưng", track: "reps", cue: "Máy hỗ trợ: ghi số kg hỗ trợ vào ghi chú, giảm dần." },
  { id: "seated_cable_row", name: "Kéo cáp ngồi", group: "Lưng", track: "kg_reps", step: 2.5 },
  { id: "squat", name: "Squat (hoặc goblet / hack squat)", group: "Chân", track: "kg_reps", step: 2.5, cue: "Cách thất bại 2–3 lần: chân phải còn tươi cho buổi băng." },
  { id: "rdl", name: "Romanian deadlift", group: "Chân", track: "kg_reps", step: 2.5 },
  { id: "bulgarian_split_squat", name: "Bulgarian split squat (mỗi chân)", group: "Chân", track: "kg_reps", step: 1 },
  { id: "calf_raise", name: "Nâng bắp chân", group: "Chân", track: "kg_reps", step: 2.5 },
  { id: "hip_abduction", name: "Dạng hông (máy / dây)", group: "Mông", track: "kg_reps", step: 2.5 },
  { id: "hip_thrust", name: "Hip thrust", group: "Mông", track: "kg_reps", step: 2.5 },
  { id: "box_jump", name: "Box jump", group: "Sức bật", track: "reps", cue: "Tiếp đất êm như tiếp băng; bước xuống, không nhảy xuống." },
  { id: "single_leg_hop", name: "Hop một chân (mỗi chân)", group: "Sức bật", track: "reps" },
  { id: "copenhagen_plank", name: "Copenhagen plank (mỗi bên)", group: "Core", track: "time" },
  { id: "pallof_press", name: "Pallof press (mỗi bên)", group: "Core", track: "kg_reps", step: 1.25 },
  { id: "dead_bug", name: "Dead bug", group: "Core", track: "reps" },
  { id: "side_plank", name: "Side plank (mỗi bên)", group: "Core", track: "time" },
  { id: "db_curl", name: "Cuốn tay trước tạ đơn", group: "Tay", track: "kg_reps", step: 1 },
  { id: "triceps_pushdown", name: "Duỗi tay sau cáp", group: "Tay", track: "kg_reps", step: 2.5 },
  // ---- thêm 12/12/2026 cho giáo án mới ----
  { id: "seated_row_machine", name: "Kéo lưng ngồi máy", group: "Lưng", track: "kg_reps", step: 2.5, cue: "Ngực tì đệm, kéo khuỷu ra sau sát thân, siết hai bả vai 1 giây." },
  { id: "lateral_raise_machine", name: "Nâng vai ngang máy", group: "Vai", track: "kg_reps", step: 2.5, cue: "Dẫn bằng khuỷu tới ngang vai, không nhún vai." },
  { id: "cable_curl", name: "Cuốn tay trước cáp", group: "Tay", track: "kg_reps", step: 2.5 },
  { id: "leg_press_high", name: "Đạp đùi máy, đặt chân cao", group: "Chân", track: "kg_reps", step: 5, cue: "Chân đặt cao trên bàn đạp để dồn vào mông, đùi sau; hạ tới khi lưng dưới còn áp đệm." },
  { id: "hip_thrust_machine", name: "Đẩy hông máy (hip thrust)", group: "Mông", track: "kg_reps", step: 2.5, cue: "Đẩy tới khi thân thẳng từ vai tới gối, siết mông giữ 1 giây, cằm hơi cúi." },
  { id: "seated_leg_curl", name: "Cuốn đùi sau ngồi", group: "Chân", track: "kg_reps", step: 2.5 },
  { id: "seated_calf_raise", name: "Nhón gót ngồi", group: "Chân", track: "kg_reps", step: 2.5, cue: "Nhón chậm, giữ 1 giây ở điểm cao: tốt cho cổ chân khi đứng giày trượt." },
  { id: "back_extension", name: "Duỗi lưng ghế La Mã", group: "Lưng", track: "kg_reps", step: 2.5, cue: "Gập ở hông, lưng thẳng; lên tới thân thẳng, không ưỡn quá. Tay không thì bỏ trống ô kg." },
  { id: "single_arm_cable_row", name: "Kéo cáp một tay (mỗi bên)", group: "Lưng", track: "kg_reps", step: 2.5, cue: "Thân đứng yên, không xoay vẹo theo tay: đây là kỹ năng giữ trục khi xoay." },
  { id: "single_leg_rdl", name: "Gập hông một chân tạ đơn (mỗi chân)", group: "Mông", track: "kg_reps", step: 1, cue: "Tạ nhẹ, lưng thẳng, chân sau duỗi dài ra sau như arabesque; vịn nhẹ vào giá nếu cần." },
  { id: "cable_crunch", name: "Gập bụng cáp quỳ", group: "Core", track: "kg_reps", step: 2.5 },
  { id: "suitcase_carry", name: "Xách tạ một tay đi bộ (mét, mỗi tay)", group: "Core", track: "kg_reps", step: 2, cue: "Ô “lần” ghi số mét. Thân thẳng, không nghiêng về phía tạ: làm eo săn kiểu chống nghiêng." },
];

export type RoutineItem = {
  ex: string;
  sets: number;
  /** khoảng lặp (hoặc giây với track "time") */
  lo: number;
  hi: number;
  rest: number; // giây; 0 = làm liền sang bài sau (cặp superset)
  warmup?: number; // số hiệp khởi động gợi ý
  /** ghi chú ngắn của buổi: RIR, cặp superset, bài thay khi máy bận */
  note?: string;
};
export type Routine = { key: string; name: string; focus: string; when: string; items: RoutineItem[] };

export const ROUTINES: Routine[] = [
  {
    key: "A",
    name: "A · Thân trên — lưng, vai, ngực",
    focus: "Dồn sức vào lưng xô và vai giữa để tạo dáng chữ V, làm eo trông nhỏ hơn. Vai sau và chống xoay giữ ngực mở, thân thẳng khi xoay trên băng. Khoảng 60 phút.",
    when: "Ghép được vào ngày trượt (không đụng chân); cùng ngày thì trượt trước hoặc cách nhau ít nhất 4 tiếng. Lịch mẫu: sáng Thứ 3, trượt sau.",
    items: [
      { ex: "lat_pulldown", sets: 3, lo: 8, hi: 12, rest: 90, warmup: 2, note: "RIR 2 · máy bận: kéo xà có hỗ trợ" },
      { ex: "chest_press_machine", sets: 3, lo: 8, hi: 12, rest: 90, note: "RIR 2 · máy bận: đẩy ngực tạ đơn ghế phẳng" },
      { ex: "seated_row_machine", sets: 3, lo: 10, hi: 12, rest: 90, note: "RIR 2 · máy bận: kéo cáp ngồi tay chữ V" },
      { ex: "shoulder_press_machine", sets: 2, lo: 10, hi: 12, rest: 90, note: "RIR 2 · máy bận: đẩy vai tạ đơn ngồi" },
      { ex: "lateral_raise_machine", sets: 3, lo: 12, hi: 15, rest: 60, note: "RIR 1–2 · máy bận: nâng vai ngang cáp" },
      { ex: "reverse_pec_deck", sets: 2, lo: 12, hi: 15, rest: 60, note: "RIR 1–2 · máy bận: face pull" },
      { ex: "triceps_pushdown", sets: 2, lo: 12, hi: 12, rest: 0, note: "7a · làm xong sang ngay bài sau (cặp) · RIR 2" },
      { ex: "cable_curl", sets: 2, lo: 12, hi: 12, rest: 60, note: "7b · nghỉ sau cặp · RIR 2 · máy bận: cuốn tay máy preacher" },
      { ex: "pallof_press", sets: 2, lo: 10, hi: 10, rest: 45, note: "Mỗi bên · RIR 2 · không có cáp: dây kháng lực" },
    ],
  },
  {
    key: "B",
    name: "B · Thân dưới — mông, đùi sau, ổn định hông",
    focus: "Ưu tiên mông và đùi sau hơn đùi trước để chân săn mà hông không to ra; luyện thăng bằng một chân cho trượt băng. Buổi nặng chân nhất, khoảng 60 phút. Cuối buổi làm 10 phút Độ dẻo.",
    when: "Cách buổi trượt kế tiếp ít nhất 48 giờ; không được thì mỗi bài 2 hiệp, RIR 3. Lịch mẫu: Thứ 7.",
    items: [
      { ex: "leg_press_high", sets: 3, lo: 10, hi: 12, rest: 120, warmup: 2, note: "RIR 2–3 · máy bận: hack squat máy" },
      { ex: "hip_thrust_machine", sets: 3, lo: 10, hi: 12, rest: 90, warmup: 1, note: "RIR 2 · máy bận: hip thrust máy Smith" },
      { ex: "seated_leg_curl", sets: 3, lo: 10, hi: 12, rest: 90, note: "RIR 2 · máy bận: cuốn đùi sau nằm" },
      { ex: "bulgarian_split_squat", sets: 2, lo: 8, hi: 10, rest: 90, note: "Mỗi chân · RIR 3 · tuần 1–2 tay không, sau mới cầm tạ đơn · máy bận: lunge lùi tạ đơn" },
      { ex: "hip_abduction", sets: 2, lo: 15, hi: 20, rest: 60, note: "RIR 2 · tạ vừa: giữ gối không đổ vào trong khi tiếp đất, xoay" },
      { ex: "seated_calf_raise", sets: 2, lo: 12, hi: 15, rest: 60, note: "RIR 2 · máy bận: nhón gót máy đạp" },
      { ex: "back_extension", sets: 2, lo: 12, hi: 12, rest: 0, note: "7a · làm xong sang ngay bài sau (cặp) · RIR 3" },
      { ex: "dead_bug", sets: 2, lo: 8, hi: 8, rest: 60, note: "7b · mỗi bên, lưng sát sàn · thay: bird dog" },
    ],
  },
  {
    key: "C",
    name: "C · Toàn thân và core cho xoay",
    focus: "Chân nhẹ, tay vừa, nhiều thời gian cho core chống xoay, chống nghiêng (giữ trục thân khi spin) và thăng bằng một chân cho spiral. Bài một bên: thân đứng yên, không xoay vẹo theo tay. Khoảng 55 phút, cuối buổi làm 10 phút Độ dẻo.",
    when: "Đặt giữa hai ngày trượt được; không đặt ngay sau buổi B. Lịch mẫu: Thứ 4.",
    items: [
      { ex: "incline_machine_press", sets: 3, lo: 8, hi: 12, rest: 90, warmup: 2, note: "RIR 2 · máy bận: đẩy ngực dốc tạ đơn" },
      { ex: "single_arm_cable_row", sets: 3, lo: 10, hi: 12, rest: 60, note: "Mỗi bên · RIR 2 · máy bận: chèo tạ đơn" },
      { ex: "single_leg_rdl", sets: 2, lo: 8, hi: 8, rest: 60, note: "Mỗi chân · RIR 3 · thay: tay không, vịn nhẹ vào giá" },
      { ex: "lateral_raise_cable", sets: 2, lo: 12, hi: 15, rest: 60, note: "Một tay, mỗi bên · RIR 1–2 · máy bận: tạ đơn" },
      { ex: "pallof_press", sets: 3, lo: 10, hi: 10, rest: 0, note: "5a · mỗi bên, làm xong sang ngay bài sau (cặp) · RIR 2" },
      { ex: "side_plank", sets: 3, lo: 25, hi: 40, rest: 60, note: "5b · mỗi bên · khó quá thì chống gối" },
      { ex: "cable_crunch", sets: 2, lo: 12, hi: 15, rest: 60, note: "RIR 2 · máy bận: treo xà co gối" },
      { ex: "suitcase_carry", sets: 3, lo: 20, hi: 30, rest: 60, note: "20–30 m mỗi tay · thay: farmer walk" },
    ],
  },
];

/** Lịch tuần mẫu với 4 buổi trượt (thầy duyệt 13/12/2026). */
export type WeekDay = { day: string; skate: boolean; gym: string | null; note: string };
export const WEEK_THAY: WeekDay[] = [
  { day: "Thứ 2", skate: true, gym: null, note: "Chân đã hồi sau B và Chủ nhật nghỉ" },
  { day: "Thứ 3", skate: true, gym: "A", note: "A buổi sáng, trượt sau (cách ít nhất 4 tiếng); A không đụng chân nên ghép được" },
  { day: "Thứ 4", skate: false, gym: "C", note: "Chân nhẹ, nằm giữa hai ngày trượt" },
  { day: "Thứ 5", skate: true, gym: null, note: "" },
  { day: "Thứ 6", skate: true, gym: null, note: "" },
  { day: "Thứ 7", skate: false, gym: "B", note: "Buổi nặng chân, còn 2 ngày mới trượt lại" },
  { day: "Chủ nhật", skate: false, gym: null, note: "Nghỉ hẳn, đi bộ nhẹ nếu muốn" },
];
export const WEEK_RULES = [
  "Buổi B cách buổi trượt kế tiếp ít nhất 48 giờ. Không được thì giảm B xuống 2 hiệp mỗi bài, RIR 3.",
  "Buổi A ghép được vào ngày trượt; cùng ngày thì trượt trước hoặc cách nhau ít nhất 4 tiếng.",
  "Buổi C đặt đâu cũng được, không đặt ngay sau B.",
  "Giữ ít nhất 1 ngày nghỉ hẳn mỗi tuần.",
];

/** Độ dẻo và tư thế cho spiral, arabesque: 10 phút cuối buổi B và C, thay phần giãn cơ thường. */
export const MOBILITY: { name: string; dose: string; why: string }[] = [
  { name: "Quỳ một gối giãn cơ gập hông, tay vươn lên cao", dose: "2 × 40 giây mỗi bên", why: "Mở hông trước, chân sau duỗi cao hơn" },
  { name: "Gác gót lên ghế, gập người giãn đùi sau, lưng thẳng", dose: "2 × 40 giây mỗi bên", why: "Đùi sau dài cho spiral" },
  { name: "Pigeon (chim bồ câu)", dose: "40 giây mỗi bên", why: "Mở hông, đỡ căng mông" },
  { name: "Nằm sấp nâng ngực, tay hình chữ Y", dose: "2 × 10 lần", why: "Lưng trên duỗi, vai mở ra sau" },
  { name: "Nằm sấp nâng chân thẳng ra sau", dose: "2 × 10 lần mỗi bên", why: "Sức giữ chân sau trong arabesque" },
  { name: "Đứng giữ arabesque, tay vịn nhẹ vào giá", dose: "3 × 15–20 giây mỗi bên", why: "Thăng bằng một chân, giữ ngực mở" },
];

/** Chu kỳ 6 tuần: tăng tải rồi giảm tải. */
export const CYCLE_6W: { week: string; sets: string; rir: string; main: string }[] = [
  { week: "1", sets: "Như bảng, bỏ 1 hiệp ở bài 3 hiệp", rir: "3", main: "Tìm mức tạ, ghi số ghế và vị trí máy vào ghi chú" },
  { week: "2", sets: "Như bảng", rir: "3", main: "Giữ tạ, tập đúng nhịp hạ 2–3 giây" },
  { week: "3", sets: "Như bảng", rir: "2", main: "Bắt đầu tăng số lần, đủ thì thêm tạ" },
  { week: "4", sets: "Như bảng", rir: "2", main: "Tiếp tục tăng lần hoặc tạ" },
  { week: "5", sets: "Thêm 1 hiệp cho bài 1 và 2 mỗi buổi", rir: "1–2", main: "Tuần nặng nhất; core và chân ở buổi C vẫn RIR 3" },
  { week: "6 (giảm tải)", sets: "Mỗi bài 2 hiệp", rir: "4", main: "Giữ nguyên tạ tuần 5, chỉ giảm số hiệp" },
];

/** Tổng hiệp làm việc/tuần theo nhóm cơ (để hiện ở trang Chương trình). */
export function weeklySets(routines: Routine[] = ROUTINES) {
  const m = new Map<string, number>();
  for (const r of routines) for (const it of r.items) {
    const g = exerciseById(it.ex)?.group ?? "?";
    m.set(g, (m.get(g) ?? 0) + it.sets);
  }
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}

/** Mục tiêu đo lường — thầy chốt 18/11/2026. */
export const TARGET = {
  start: { date: "2026-11-18", height: 160, weight: 53, chest: 82, waist: 72, hip: 85 },
  chestGainCm: [3, 4] as const, // mỗi chu kỳ ~4 tuần đầu
  waistMax: 72,
  weightGainPerWeek: [0.15, 0.3] as const, // kg/tuần: tăng cơ chậm, ít mỡ
  proteinGPerKg: [1.6, 2.2] as const,
  surplusKcal: [200, 300] as const,
  remeasureDays: 28,
};

export const RULES_TEXT = [
  "3 buổi/tuần: A thân trên, B thân dưới, C toàn thân + core; mỗi buổi 55–65 phút, dùng máy là chính, không tập tới kiệt sức.",
  "RIR (số lần còn dư): RIR 2 là dừng hiệp khi còn đủ sức làm thêm 2 lần đúng kỹ thuật (RIR 3 = RPE 7, RIR 2 = RPE 8, RIR 1 = RPE 9).",
  "Nhịp động tác: hạ tạ 2–3 giây, đẩy hoặc kéo 1 giây, không giật. Đau nhói ở khớp (vai, gối, lưng dưới) thì dừng bài ngay; mỏi cơ là bình thường.",
  "Khởi động 8–10′: xe đạp hoặc máy chèo nhẹ 5′ (sáng sớm 7′); xoay cổ, vai, hông, gối, cổ chân mỗi khớp ~20 giây; cat-cow 8, glute bridge 10, thêm band pull-apart 15 (A, C) hoặc đá chân trước sau 10/chân (B); bài đầu 1–2 hiệp nhẹ ~50% tạ.",
  "Cuối buổi A giãn cơ 5–7′ (giữ 30 giây mỗi động tác: cơ gập hông, đùi sau, ngực ở khung cửa, nằm vặn lưng, bắp chân). Cuối buổi B và C làm 10′ Độ dẻo.",
  "Đủ số lần rồi mới thêm tạ: mọi hiệp đạt số lần cao nhất đúng RIR → buổi sau tăng 1 nấc tạ máy (thường 2,5–5 kg), quay về số lần thấp nhất.",
  "Chu kỳ 6 tuần (bảng dưới); sau tuần 6 bắt đầu vòng mới từ tuần 3 với mức tạ đã đạt, có thể đổi 1–2 bài bằng bài thay thế.",
  "Giảm tải sớm hơn tuần 6 nếu: ngủ dưới 6 tiếng nhiều đêm liền, đau khớp kéo dài hơn 2 ngày, hoặc buổi trượt thấy chân nặng, xoay kém hẳn.",
  "Tập lúc 4:30–5:00 sáng: khởi động 10′, bài đầu 2 hiệp làm nóng; hôm ngủ dưới 6 tiếng thì mỗi bài bớt 1 hiệp.",
  "Eo và hông gọn chủ yếu nhờ giảm mỡ toàn thân (ăn, ngủ, trượt băng), không giảm mỡ tại chỗ được. Không tập nghiêng lườn với tạ nặng để eo không dày thêm.",
];

// ---------------------------------------------------------------------------------------------
// Chương trình HỌC SINH (19/11/2026) — mở cho mọi học sinh, sinh viên đăng nhập (THPT và CTTC).
// Không dụng cụ, tập ở nhà hoặc sân trường, ~30 phút/buổi, 3 buổi/tuần. Tiến bộ đo bằng số lần / số giây,
// KHÔNG đo cân nặng, vòng ngực–eo, không gợi ý ăn dư calo (nguy cơ lo về vóc dáng tuổi 14–18; docs/QUY-TAC-THIET-KE.md G2).
// Khung theo khuyến nghị WHO 2020 cho 5–17 tuổi: trung bình 60 phút vận động vừa–mạnh mỗi ngày,
// bài tăng sức cơ–xương ít nhất 3 ngày/tuần. Giấc ngủ 8–10 giờ cho 13–18 tuổi (AASM 2016).
export const EXERCISES_HS: Exercise[] = [
  { id: "hs_jumping_jack", name: "Bật nhảy dang tay chân", group: "Tim mạch", track: "time", cue: "Tiếp đất bằng nửa trước bàn chân, gối hơi chùng." },
  { id: "hs_jump_rope", name: "Nhảy dây (không có dây: nhảy tại chỗ)", group: "Tim mạch", track: "time", cue: "Nhảy thấp, nhịp đều; mỏi thì đi bộ tại chỗ rồi nhảy tiếp." },
  { id: "hs_mountain_climber", name: "Leo núi tại chỗ", group: "Tim mạch", track: "time", cue: "Tay thẳng dưới vai, hông không nhô cao; kéo gối về ngực luân phiên.", harder: "Kéo gối nhanh hơn, giữ hông thấp." },
  { id: "hs_push_up_incline", name: "Hít đất chống tay lên bàn / ghế", group: "Ngực", track: "reps", cue: "Thân thẳng từ đầu tới gót, ngực chạm gần mép bàn.", harder: "Chuyển sang hít đất chống gối trên sàn." },
  { id: "hs_push_up_knee", name: "Hít đất chống gối", group: "Ngực", track: "reps", cue: "Thân thẳng từ đầu tới gối, khuỷu khép khoảng 45° so với thân.", harder: "Chuyển sang hít đất trên mũi chân (hít đất thường)." },
  { id: "hs_push_up", name: "Hít đất", group: "Ngực", track: "reps", cue: "Siết bụng và mông, hạ chậm 2 giây.", harder: "Hạ chậm 3 giây, hoặc kê chân lên bậc thấp." },
  { id: "hs_backpack_row", name: "Cúi người kéo balo", group: "Lưng", track: "reps", cue: "Balo vài quyển sách (3–5 kg). Gập hông, lưng thẳng, kéo balo về bụng, siết hai bả vai.", harder: "Thêm 1–2 quyển sách vào balo." },
  { id: "hs_superman", name: "Nằm sấp nâng tay chân (siêu nhân)", group: "Lưng", track: "time", cue: "Nâng tay và chân vừa khỏi sàn, mắt nhìn sàn, không ngửa cổ.", harder: "Giữ lâu hơn 5–10 giây." },
  { id: "hs_squat", name: "Squat tay không", group: "Chân", track: "reps", cue: "Đẩy hông ra sau, đùi xuống gần song song sàn, gối theo hướng mũi chân, gót không nhấc.", harder: "Hạ chậm 3 giây, dừng 1 giây ở dưới." },
  { id: "hs_lunge", name: "Bước chùng (mỗi chân)", group: "Chân", track: "reps", cue: "Bước dài, gối sau gần chạm sàn, thân thẳng.", harder: "Đeo balo sách khi tập." },
  { id: "hs_wall_sit", name: "Ngồi dựa tường", group: "Chân", track: "time", cue: "Lưng áp tường, đùi song song sàn, gối thẳng trên cổ chân.", harder: "Giữ lâu hơn 10 giây." },
  { id: "hs_squat_jump", name: "Bật nhảy từ tư thế squat", group: "Sức bật", track: "reps", cue: "Tiếp đất êm, gối chùng; nghỉ đủ giữa hiệp.", harder: "Nhảy cao hơn, vẫn tiếp đất êm." },
  { id: "hs_glute_bridge", name: "Nằm ngửa nâng hông", group: "Mông", track: "reps", cue: "Gót gần mông, đẩy hông lên tới thân thẳng từ vai tới gối, giữ 1 giây.", harder: "Làm một chân (mỗi bên)." },
  { id: "hs_plank", name: "Plank", group: "Core", track: "time", cue: "Khuỷu dưới vai, thân thẳng, siết bụng; võng lưng thì dừng hiệp.", harder: "Giữ lâu hơn 5–10 giây." },
  { id: "hs_side_plank", name: "Plank nghiêng (mỗi bên)", group: "Core", track: "time", cue: "Hông nâng cao, thân thẳng một đường; khó quá thì chống gối.", harder: "Giữ lâu hơn 5 giây." },
  { id: "hs_dead_bug", name: "Nằm ngửa duỗi tay chân đối bên (dead bug)", group: "Core", track: "reps", cue: "Lưng dưới áp sàn suốt bài; duỗi chậm tay trái + chân phải rồi đổi bên.", harder: "Duỗi chậm hơn, dừng 2 giây khi duỗi hết." },
];

export const ROUTINES_HS: Routine[] = [
  {
    key: "1",
    name: "1 · Toàn thân cơ bản",
    focus: "Làm quen các động tác gốc: squat, hít đất, kéo, giữ thân. Đúng động tác quan trọng hơn số lần.",
    when: "Buổi đầu tuần. Tập ở nhà hoặc sân trường, khoảng 30 phút.",
    items: [
      { ex: "hs_jumping_jack", sets: 2, lo: 30, hi: 45, rest: 30 },
      { ex: "hs_squat", sets: 3, lo: 10, hi: 15, rest: 60 },
      { ex: "hs_push_up_incline", sets: 3, lo: 8, hi: 12, rest: 60 },
      { ex: "hs_backpack_row", sets: 3, lo: 10, hi: 15, rest: 60 },
      { ex: "hs_glute_bridge", sets: 2, lo: 12, hi: 15, rest: 45 },
      { ex: "hs_plank", sets: 3, lo: 20, hi: 40, rest: 45 },
    ],
  },
  {
    key: "2",
    name: "2 · Chân và thân giữa",
    focus: "Chân khoẻ, thân giữa vững giúp chạy nhảy, chơi thể thao và ngồi học đỡ mỏi lưng.",
    when: "Cách buổi 1 ít nhất một ngày.",
    items: [
      { ex: "hs_jump_rope", sets: 3, lo: 30, hi: 60, rest: 45 },
      { ex: "hs_lunge", sets: 3, lo: 8, hi: 12, rest: 60 },
      { ex: "hs_wall_sit", sets: 2, lo: 30, hi: 45, rest: 60 },
      { ex: "hs_glute_bridge", sets: 3, lo: 12, hi: 20, rest: 45 },
      { ex: "hs_dead_bug", sets: 2, lo: 8, hi: 12, rest: 45 },
      { ex: "hs_side_plank", sets: 2, lo: 15, hi: 30, rest: 30 },
    ],
  },
  {
    key: "3",
    name: "3 · Thân trên và sức bền",
    focus: "Hít đất, kéo, lưng, cộng phần tim mạch ngắn để tăng sức bền.",
    when: "Cuối tuần, cách buổi 2 ít nhất một ngày.",
    items: [
      { ex: "hs_jumping_jack", sets: 2, lo: 30, hi: 45, rest: 30 },
      { ex: "hs_push_up_knee", sets: 3, lo: 6, hi: 12, rest: 60 },
      { ex: "hs_backpack_row", sets: 3, lo: 10, hi: 15, rest: 60 },
      { ex: "hs_superman", sets: 3, lo: 15, hi: 30, rest: 45 },
      { ex: "hs_mountain_climber", sets: 3, lo: 20, hi: 30, rest: 45 },
      { ex: "hs_squat_jump", sets: 2, lo: 6, hi: 8, rest: 60 },
      { ex: "hs_plank", sets: 2, lo: 20, hi: 40, rest: 45 },
    ],
  },
];

export const RULES_TEXT_HS = [
  "3 buổi/tuần, mỗi buổi khoảng 30 phút, các buổi cách nhau ít nhất 1 ngày. Không cần dụng cụ.",
  "Trước buổi: khởi động 5 phút (xoay cổ, vai, hông, gối, cổ chân; đi bộ nhanh tại chỗ). Sau buổi: giãn cơ 5 phút.",
  "Mỗi hiệp dừng khi còn làm được 1–2 lần nữa mà động tác vẫn đúng. Sai động tác thì dừng hiệp, không cố.",
  "Làm đủ số lần (số giây) cao nhất ở mọi hiệp → buổi sau làm khó hơn một chút: thêm lần, giữ lâu hơn hoặc đổi kiểu khó hơn.",
  "Đau nhói ở khớp, chóng mặt, tức ngực, khó thở bất thường → dừng ngay và báo người lớn. Mỏi cơ 1–2 ngày sau buổi đầu là bình thường.",
  "Ngoài 3 buổi này, lứa tuổi học sinh nên vận động vừa đến mạnh khoảng 60 phút mỗi ngày: đi bộ, đạp xe, đá bóng, cầu lông, bơi (WHO).",
  "Ngủ 8–10 tiếng, uống đủ nước, ăn đủ ba bữa. Không ăn kiêng, không dùng thuốc hay bột tăng cơ khi chưa hỏi bác sĩ.",
];

const ALL_EXERCISES = [...EXERCISES, ...EXERCISES_HS];
export const exerciseById = (id: string) => ALL_EXERCISES.find((e) => e.id === id);

/** Chương trình theo người dùng: giáo viên dùng chương trình A/B/C của thầy (có số đo); học sinh dùng chương trình không dụng cụ. */
export type Program = {
  kind: "thay" | "hoc-sinh";
  routines: Routine[];
  rules: string[];
  exercises: Exercise[];
  /** nhóm hiện ở thẻ "Hiệp 7 ngày qua" */
  groups: string[];
  /** thời lượng ước tính mỗi buổi */
  minutes: string;
  /** được dùng phần Số đo cơ thể (cân nặng, vòng đo)? */
  measurements: boolean;
  /** lịch tuần mẫu, độ dẻo, chu kỳ 6 tuần (chỉ chương trình của thầy) */
  week?: WeekDay[];
  weekRules?: string[];
  mobility?: typeof MOBILITY;
  cycle?: typeof CYCLE_6W;
};
export const PROGRAM_THAY: Program = {
  kind: "thay",
  routines: ROUTINES,
  rules: RULES_TEXT,
  exercises: EXERCISES,
  groups: ["Lưng", "Vai", "Ngực", "Chân", "Mông", "Core", "Tay"],
  minutes: "khoảng 55–65 phút",
  measurements: true,
  week: WEEK_THAY,
  weekRules: WEEK_RULES,
  mobility: MOBILITY,
  cycle: CYCLE_6W,
};
export const PROGRAM_HS: Program = {
  kind: "hoc-sinh",
  routines: ROUTINES_HS,
  rules: RULES_TEXT_HS,
  exercises: EXERCISES_HS,
  groups: ["Tim mạch", "Ngực", "Lưng", "Chân", "Mông", "Core"],
  minutes: "khoảng 30 phút",
  measurements: false,
};
export const programFor = (role?: string | null): Program => (role === "admin" || role === "instructor" ? PROGRAM_THAY : PROGRAM_HS);
