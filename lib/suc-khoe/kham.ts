// Mục Sức khỏe › Khám sức khoẻ: kết quả khám định kỳ (bảng health_checkups, chỉ chủ sở hữu xem — RLS).
// Khoảng tham chiếu mặc định theo phiếu xét nghiệm người lớn, nam (BV Nhân dân Gia Định 2026);
// phiếu nơi khác in khoảng khác thì ghi vào cột ref của lần khám đó.
// Ngưỡng "sát" (near) do trang này đặt để nhắc ăn uống sớm, KHÔNG phải chẩn đoán:
//  - acid uric ≥ 360 µmol/L (6 mg/dL): mức đích điều trị gout trong hướng dẫn ACR 2020 / EULAR 2016.
//  - eGFR 60–89: KDIGO 2012 xếp G2 "giảm nhẹ" — chỉ là bệnh thận khi kèm đạm niệu/tổn thương thận.
//  - glucose đói 5,6–6,9 mmol/L: rối loạn đường huyết lúc đói theo ADA.
import { getSupabase } from "@/services/supabase";

export type LabDef = {
  key: string;
  name: string;
  unit: string;
  group: "Huyết học" | "Sinh hoá" | "Mỡ máu" | "Gan";
  lo: number | null;
  hi: number | null;
  nearLo?: number;
  nearHi?: number;
  /** số chữ số thập phân khi hiện */
  d?: number;
};

export const LABS: LabDef[] = [
  { key: "wbc", name: "Bạch cầu (WBC)", unit: "K/µl", group: "Huyết học", lo: 4, hi: 10, d: 2 },
  { key: "rbc", name: "Hồng cầu (RBC)", unit: "T/L", group: "Huyết học", lo: 4, hi: 5.8, d: 2 },
  { key: "hb", name: "Hemoglobin", unit: "g/L", group: "Huyết học", lo: 140, hi: 160, d: 0 },
  { key: "hct", name: "Hematocrit", unit: "L/L", group: "Huyết học", lo: 0.35, hi: 0.47, d: 3 },
  { key: "plt", name: "Tiểu cầu (PLT)", unit: "G/L", group: "Huyết học", lo: 150, hi: 400, d: 0 },
  { key: "glucose", name: "Glucose (đói)", unit: "mmol/L", group: "Sinh hoá", lo: 3.9, hi: 6.1, nearHi: 5.6, d: 2 },
  { key: "urea", name: "Urê", unit: "mmol/L", group: "Sinh hoá", lo: 1.7, hi: 8.3, d: 1 },
  { key: "creatinine", name: "Creatinin", unit: "µmol/L", group: "Sinh hoá", lo: 62, hi: 106, nearHi: 97, d: 1 },
  { key: "egfr", name: "eGFR (lọc cầu thận)", unit: "mL/phút/1,73 m²", group: "Sinh hoá", lo: 60, hi: null, nearLo: 90, d: 1 },
  { key: "uric", name: "Acid uric", unit: "µmol/L", group: "Sinh hoá", lo: 202, hi: 416, nearHi: 360, d: 1 },
  { key: "chol", name: "Cholesterol toàn phần", unit: "mmol/L", group: "Mỡ máu", lo: 3.9, hi: 5.2, nearHi: 5, d: 2 },
  { key: "tg", name: "Triglycerid", unit: "mmol/L", group: "Mỡ máu", lo: 0.46, hi: 1.88, nearHi: 1.7, d: 2 },
  { key: "hdl", name: "HDL-C (mỡ tốt)", unit: "mmol/L", group: "Mỡ máu", lo: 0.9, hi: null, nearLo: 1, d: 2 },
  { key: "ldl", name: "LDL-C (mỡ xấu)", unit: "mmol/L", group: "Mỡ máu", lo: null, hi: 3.4, nearHi: 3, d: 2 },
  { key: "ast", name: "AST (SGOT)", unit: "U/L", group: "Gan", lo: null, hi: 37, nearHi: 33, d: 1 },
  { key: "alt", name: "ALT (SGPT)", unit: "U/L", group: "Gan", lo: null, hi: 41, nearHi: 35, d: 1 },
];
export const LAB_BY_KEY = Object.fromEntries(LABS.map((l) => [l.key, l])) as Record<string, LabDef>;

export type Vitals = { height_cm?: number | null; weight_kg?: number | null; pulse?: number | null; bp_sys?: number | null; bp_dia?: number | null };
export type OtherResult = { name: string; result: string };
export type Checkup = {
  id?: string;
  checked_on: string;
  facility: string | null;
  classification: "I" | "II" | "III" | "IV" | "V" | null;
  conclusion: string | null;
  vitals: Vitals;
  labs: { key: string; value: number }[];
  ref: Record<string, [number | null, number | null]>;
  imaging: OtherResult[];
  note: string | null;
};

export type LabStatus = "thap" | "sat-duoi" | "binh-thuong" | "sat-tren" | "cao";
export const STATUS_LABEL: Record<LabStatus, string> = {
  thap: "Thấp",
  "sat-duoi": "Sát ngưỡng dưới",
  "binh-thuong": "Bình thường",
  "sat-tren": "Sát ngưỡng trên",
  cao: "Cao",
};

export function labRange(c: Checkup, key: string): [number | null, number | null] {
  const def = LAB_BY_KEY[key];
  return c.ref?.[key] ?? [def?.lo ?? null, def?.hi ?? null];
}

export function labStatus(c: Checkup, key: string, value: number): LabStatus {
  const def = LAB_BY_KEY[key];
  const [lo, hi] = labRange(c, key);
  if (hi != null && value > hi) return "cao";
  if (lo != null && value < lo) return "thap";
  if (def?.nearHi != null && value >= def.nearHi) return "sat-tren";
  if (def?.nearLo != null && value < def.nearLo) return "sat-duoi";
  return "binh-thuong";
}

export const bmiOf = (v: Vitals) => (v.height_cm && v.weight_kg ? v.weight_kg / (v.height_cm / 100) ** 2 : null);

export type NutritionNote = { key: string; title: string; why: string; points: string[]; tone: "warn" | "ok" };

/**
 * Lưu ý ăn uống rút từ lần khám. Chỉ gợi ý thói quen ăn uống phổ thông cho người khoẻ có chỉ số sát ngưỡng;
 * chỉ số vượt ngưỡng thì nhắc đi khám lại, không tự điều trị.
 * Nguồn: ACR 2020 (gout/acid uric), KDIGO 2012 (eGFR), ADA Standards of Care (glucose), ESC/EAS 2019 (LDL),
 * ISSN 2017 (đạm 1,4–2,0 g/kg cho người tập sức bền/tạ; creatine làm tăng creatinin máu mà không hại thận).
 */
export function nutritionNotes(c: Checkup, proteinG?: number | null): NutritionNote[] {
  const val = (k: string) => c.labs.find((l) => l.key === k)?.value ?? null;
  const st = (k: string) => {
    const v = val(k);
    return v == null ? null : labStatus(c, k, v);
  };
  const notes: NutritionNote[] = [];
  const fmt = (k: string) => {
    const v = val(k);
    const [, hi] = labRange(c, k);
    return v == null ? "" : `${v.toLocaleString("vi-VN")}${hi != null ? `/${hi.toLocaleString("vi-VN")}` : ""} ${LAB_BY_KEY[k].unit}`;
  };

  const u = st("uric");
  if (u === "sat-tren" || u === "cao") {
    notes.push({
      key: "uric",
      tone: "warn",
      title: u === "cao" ? "Acid uric cao" : "Acid uric sát ngưỡng trên",
      why: `Acid uric ${fmt("uric")}. Chế độ ăn nhiều đạm tập gym dễ đẩy chỉ số này lên; vượt ngưỡng lâu ngày dễ thành gout, sỏi thận.`,
      points: [
        "Hạn chế nội tạng (gan, lòng, tim), nước dùng hầm xương đậm (phở, bún bò: ăn cái, bớt nước), mắm tôm, cá cơm, cá mòi.",
        "Tôm, cua, sò, thịt bò: tối đa 1 bữa/ngày, mỗi bữa khoảng 100 g. Đạm chính ưu tiên trứng, sữa, sữa chua, đậu phụ, ức gà, cá trắng.",
        "Bỏ nước ngọt, trà sữa, nước ép đóng chai (đường fructose làm tăng acid uric). Hạn chế bia, rượu.",
        "Uống 2–2,5 lít nước/ngày, thêm 0,5 lít vào ngày tập.",
        "Sữa ít béo, sữa chua không đường mỗi ngày giúp thải acid uric.",
        u === "cao" ? "Đi khám lại để bác sĩ quyết định có cần thuốc." : "Xét nghiệm lại acid uric sau 6 tháng.",
      ],
    });
  }

  const cr = st("creatinine");
  const eg = st("egfr");
  if (cr === "sat-tren" || cr === "cao" || eg === "sat-duoi" || eg === "thap") {
    notes.push({
      key: "than",
      tone: "warn",
      title: "Creatinin sát ngưỡng trên, eGFR giảm nhẹ",
      why: `Creatinin ${fmt("creatinine")}, eGFR ${fmt("egfr")}. Người tập tạ nhiều cơ thường có creatinin cao hơn và eGFR tính ra thấp hơn thực tế. eGFR 60–89 chỉ là bệnh thận khi nước tiểu có đạm hoặc có tổn thương thận.`,
      points: [
        proteinG
          ? `Giữ đạm khoảng ${proteinG} g/ngày (≈1,8 g/kg) như mục tiêu hiện tại, không tăng thêm. Không ăn quá 40 g đạm trong một bữa.`
          : "Giữ đạm 1,6–1,8 g/kg/ngày, không tăng thêm. Không ăn quá 40 g đạm trong một bữa.",
        "Uống đủ nước, nhất là trước và sau buổi tập. Nước tiểu vàng nhạt là đủ.",
        "Bớt muối: ít nước chấm, mì gói, đồ hộp, xúc xích.",
        "Nếu dùng creatine: creatinin máu tăng giả. Báo bác sĩ trước lần xét nghiệm sau, hoặc ngừng 1–2 tuần trước khi thử.",
        "Không dùng thuốc giảm đau kháng viêm (ibuprofen, diclofenac…) kéo dài khi đau cơ.",
        "Lần khám sau xin thêm xét nghiệm tỉ lệ albumin/creatinin niệu (ACR) để chắc chắn.",
      ],
    });
  }

  const g = st("glucose");
  if (g === "sat-tren" || g === "cao") {
    notes.push({
      key: "glucose",
      tone: "warn",
      title: "Đường huyết đói sát ngưỡng",
      why: `Glucose đói ${fmt("glucose")}.`,
      points: ["Bỏ đồ uống có đường; tinh bột ưu tiên gạo lứt, yến mạch, khoai.", "Đi bộ 10–15 phút sau bữa chính.", "Xét nghiệm HbA1c ở lần khám sau."],
    });
  }

  const ldl = st("ldl"),
    chol = st("chol"),
    tg = st("tg");
  if ([ldl, chol, tg].some((s) => s === "sat-tren" || s === "cao")) {
    notes.push({
      key: "mo-mau",
      tone: "warn",
      title: "Mỡ máu sát ngưỡng",
      why: `LDL ${fmt("ldl")}, cholesterol ${fmt("chol")}, triglycerid ${fmt("tg")}.`,
      points: ["Bớt mỡ động vật, da gà, đồ chiên; dùng dầu thực vật.", "Cá béo (cá thu, cá hồi) 2 bữa/tuần, rau và yến mạch mỗi ngày.", "Hạn chế bia rượu và đồ ngọt (làm tăng triglycerid)."],
    });
  }

  const alt = st("alt");
  if (alt === "sat-tren" || alt === "cao") {
    notes.push({ key: "gan", tone: "warn", title: "Men gan sát ngưỡng", why: `ALT ${fmt("alt")}.`, points: ["Hạn chế rượu bia, đồ chiên, đồ ngọt.", "Không tự dùng thực phẩm chức năng không rõ nguồn."] });
  }

  if (!notes.length) {
    notes.push({ key: "on", tone: "ok", title: "Các chỉ số đều trong ngưỡng", why: "Chưa cần đổi chế độ ăn vì kết quả khám.", points: ["Giữ thực đơn hiện tại, uống đủ nước, khám định kỳ năm sau."] });
  }
  return notes;
}

// ---- lưu trữ ----
const COLS = "id,checked_on,facility,classification,conclusion,vitals,labs,ref,imaging,note";

export async function fetchCheckups(): Promise<Checkup[]> {
  const { data, error } = await getSupabase().from("health_checkups").select(COLS).order("checked_on", { ascending: false });
  if (error) throw error;
  return (data ?? []) as Checkup[];
}

export async function fetchLatestCheckup(): Promise<Checkup | null> {
  try {
    const { data, error } = await getSupabase().from("health_checkups").select(COLS).order("checked_on", { ascending: false }).limit(1).maybeSingle();
    if (error) return null;
    return (data as Checkup | null) ?? null;
  } catch {
    return null;
  }
}

export async function saveCheckup(c: Checkup) {
  const { id, ...rest } = c;
  const row = { ...rest, updated_at: new Date().toISOString() };
  const q = id ? getSupabase().from("health_checkups").update(row).eq("id", id) : getSupabase().from("health_checkups").insert(row);
  const { error } = await q;
  if (error) throw error;
}

export async function deleteCheckup(id: string) {
  const { error } = await getSupabase().from("health_checkups").delete().eq("id", id);
  if (error) throw error;
}
