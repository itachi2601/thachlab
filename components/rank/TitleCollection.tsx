"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Lock, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import {
  GROUP_LABELS,
  GROUP_ORDER,
  LEVEL_LABELS,
  LEVEL_ORDER,
  isSpecialistProgress,
  levelRank,
  type CollectionProgress,
  type RankTitle,
  type SpecialistProgress,
  type TitleLevel,
} from "@/features/rank/types";
import { titleBadgeLockedSrc, titleBadgeSrc } from "@/features/rank/badge-assets";

function nextRequirement(t: RankTitle): string {
  if (t.kind === "achievement") return t.description;
  if (t.kind === "collection") {
    const p = t.progress as CollectionProgress | null;
    if (!p) return "Mở khi đã có đủ mọi danh hiệu bộ sưu tập đang khả dụng";
    return `${p.met}/${p.required} danh hiệu đạt ${LEVEL_LABELS[p.level]}`;
  }
  const p = t.progress;
  if (!isSpecialistProgress(p)) return t.description;
  if (!t.active) return "Chưa gắn chủ đề — chờ giáo viên";
  const r = levelRank(t.level);
  if (r === 0) {
    return `Thức Tỉnh: giải đúng ≥ ${p.de_need} câu Dễ (đã ${p.de_correct})`;
  }
  if (r === 1) {
    return `Làm Chủ: giải đúng ≥ ${p.tb_need} câu Trung bình (đã ${p.tb_correct})`;
  }
  if (r === 2) {
    const weeksNeed = p.kho_weeks_need ?? 0;
    const weeks = p.kho_weeks ?? 0;
    const spread = weeksNeed > 1 ? ` · rải ở ≥ ${weeksNeed} tuần khác nhau (đã ${weeks})` : "";
    return `Huyền Thoại: giải đúng ≥ ${p.kho_need} câu Khó (đã ${p.kho_correct})${spread}`;
  }
  return "Đã đạt mức cao nhất";
}

function progressPct(t: RankTitle): number {
  if (t.kind === "collection") {
    const p = t.progress as CollectionProgress | null;
    return p && p.required > 0 ? Math.round((p.met / p.required) * 100) : 0;
  }
  const p = t.progress as SpecialistProgress | null;
  if (!p || !t.active) return 0;
  const r = levelRank(t.level);
  if (r >= 3) return 100;
  const [have, need] = r === 0 ? [p.de_correct, p.de_need] : r === 1 ? [p.tb_correct, p.tb_need] : [p.kho_correct, p.kho_need];
  const pct = Math.round(Math.min(1, have / Math.max(1, need)) * 100);
  // Huyền Thoại cần rải câu Khó ở nhiều tuần: đủ số câu mà thiếu tuần thì chưa tới 100%.
  if (r === 2 && pct >= 100 && (p.kho_weeks ?? 0) < (p.kho_weeks_need ?? 0)) return 99;
  return pct;
}

export default function TitleCollection({
  titles,
  displayCode,
  displayLevel,
  canWear,
  onWear,
}: {
  titles: RankTitle[];
  displayCode: string | null;
  displayLevel: string | null;
  canWear: boolean;
  onWear?: (code: string | null, level: TitleLevel | null) => void;
}) {
  const [showHidden, setShowHidden] = useState(false);
  // Danh hiệu đã nhận luôn hiện, kể cả ngoài chương trình của lớp (em đã có công thì phải thấy và đeo được).
  const isHidden = (t: RankTitle) => !t.visible && !t.level;
  const hiddenCount = titles.filter(isHidden).length;
  const shown = titles.filter((t) => !isHidden(t) || showHidden);

  return (
    <div className="space-y-8">
      {GROUP_ORDER.map((g) => {
        const list = shown.filter((t) => t.group === g);
        if (list.length === 0) return null;
        const owned = list.filter((t) => t.level).length;
        return (
          <section key={g}>
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h3 className="font-display text-base font-semibold text-ink">{GROUP_LABELS[g]}</h3>
              <span className="text-xs text-slate-500">
                {owned}/{list.length} đã mở
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {list.map((t) => {
                const unlocked = !!t.level;
                const wearing = displayCode === t.code;
                const pct = progressPct(t);
                const wearLevel = (t.level ?? null) as TitleLevel | null;
                // Ảnh huy hiệu: đã mở → cấp cao nhất; chưa mở → ảnh Thức Tỉnh làm xám. Không có ảnh → icon cũ.
                const badgeSrc = unlocked ? titleBadgeSrc(t.code, wearLevel) : titleBadgeLockedSrc(t.code);
                return (
                  <article
                    key={t.code}
                    className={`rounded-2xl border p-4 ${
                      unlocked ? "border-amber-400/30 bg-amber-400/5" : "border-line bg-surface-2"
                    } ${!t.active && t.kind === "specialist" ? "opacity-60" : ""}`}
                  >
                    <div className="flex items-start gap-3">
                      {badgeSrc ? (
                        <Image
                          src={badgeSrc}
                          alt=""
                          width={48}
                          height={48}
                          className={`h-12 w-12 shrink-0 ${unlocked ? "" : "opacity-40 grayscale"}`}
                        />
                      ) : (
                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                            unlocked ? "bg-amber-400/20 text-amber-200" : "bg-surface-2 text-slate-500"
                          }`}
                        >
                          {unlocked ? <Sparkles size={18} /> : <Lock size={16} />}
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className={`font-display font-semibold ${unlocked ? "text-ink" : "text-ink"}`}>{t.name}</p>
                        <p className="text-xs text-slate-500">{t.description}</p>
                        {t.kind === "specialist" && (
                          <div className="mt-2 flex gap-1.5">
                            {LEVEL_ORDER.map((lv) => {
                              const has = !!t.levels[lv];
                              return (
                                <span
                                  key={lv}
                                  className={`rounded-full px-2 py-0.5 text-[12px] font-semibold ${
                                    has ? "bg-amber-400/25 text-amber-100" : "bg-surface-2 text-slate-500"
                                  }`}
                                  title={has ? `Nhận ${new Date(t.levels[lv]!).toLocaleDateString("vi-VN")}` : undefined}
                                >
                                  {has && <Check size={10} className="mr-0.5 inline" />}
                                  {LEVEL_LABELS[lv]}
                                </span>
                              );
                            })}
                          </div>
                        )}
                        {nextRequirement(t) !== t.description && <p className="mt-2 text-xs text-muted">{nextRequirement(t)}</p>}
                        {levelRank(t.level) < 3 && (t.kind !== "achievement") && (
                          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2">
                            <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
                          </div>
                        )}
                        {canWear && unlocked && (
                          <div className="mt-3">
                            {wearing ? (
                              <Button size="sm" variant="outline" onClick={() => onWear?.(null, null)}>
                                Đang đeo · Bỏ
                              </Button>
                            ) : (
                              <Button size="sm" onClick={() => onWear?.(t.code, wearLevel)}>
                                Đeo danh hiệu
                              </Button>
                            )}
                            {wearing && displayLevel && t.kind === "specialist" && (
                              <span className="ml-2 text-xs text-slate-500">{LEVEL_LABELS[displayLevel as TitleLevel]}</span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );
      })}
      {hiddenCount > 0 && (
        <button type="button" onClick={() => setShowHidden((v) => !v)} className="text-xs text-slate-500 underline-offset-2 hover:text-ink hover:underline">
          {showHidden ? "Ẩn" : "Hiện"} {hiddenCount} danh hiệu ngoài chương trình của lớp
        </button>
      )}
    </div>
  );
}
