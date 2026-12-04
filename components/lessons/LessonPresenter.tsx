"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type TouchEvent as ReactTouchEvent,
} from "react";
import { createPortal } from "react-dom";
import {
  ChevronLeft,
  ChevronRight,
  Keyboard,
  List,
  Maximize2,
  Minimize2,
  Moon,
  NotebookPen,
  Sun,
  X,
} from "lucide-react";
import ContentHtml from "@/components/exams/ContentHtml";
import { formatTapLabel, splitSubSections, splitTheorySections } from "@/features/lessons/theory-sections";
import type { LessonItem } from "@/features/lessons/types";
import PresenterNoteBox from "@/components/lessons/PresenterNoteBox";
import {
  PresenterDrawHint,
  PresenterInkTools,
  PresenterZoomTools,
  handleZoomKey,
  usePresenterInk,
  usePresenterZoom,
} from "@/components/lessons/presenter-ink";

/**
 * components/lessons/LessonPresenter.tsx
 *
 * Chế độ TRÌNH CHIẾU bài giảng cho tab Lý thuyết của trang bài học — dạy lý thuyết trên lớp,
 * chiếu lên tivi/máy chiếu.
 *
 * Vì sao là lớp phủ (overlay) chứ không phải một route riêng: trang bài học đã tải sẵn
 * `body_html` của mọi mục lý thuyết, nên chiếu tại chỗ tốn **0 request mới** và không phải
 * dựng thêm một đường tải học liệu thứ hai (xem quy tắc tối ưu tốc độ trong AGENTS.md: không
 * thêm round-trip Supabase cho trang đã đo).
 *
 * Chia trang chiếu: dùng chung `splitTheorySections` với trang đọc (features/lessons/
 * theory-sections.ts) — mỗi mốc tiêu đề I., II., III. có sẵn trong nội dung là một trang, nên
 * thầy không phải soạn slide riêng, và trang chiếu không bao giờ lệch với bài học sinh đọc.
 *
 * Bút vẽ: nét lưu theo từng trang dưới dạng toạ độ CHUẨN HOÁ (0..1) nên đổi cỡ chữ hay xoay
 * màn hình vẫn đúng vị trí; đổi trang rồi quay lại vẫn còn nét.
 */

const BG_STORE = "thachlab-presenter-bg";
/** Thời gian thanh điều khiển tự ẩn khi thầy không đụng chuột (ms). */
const CHROME_HIDE_MS = 3200;

type PresenterBg = "light" | "dark";

type PageKind = "cover" | "content";

interface DeckPage {
  key: string;
  kind: PageKind;
  /** Nhóm để dựng mục lục nhanh trong lúc chiếu (mỗi mục lý thuyết là một nhóm). */
  groupKey: string;
  groupTitle: string;
  heading: string;
  bodyHtml: string;
  /** `data-tap` của thẻ tiêu đề: ô ghi tương ứng trong ruột tập in sẵn ("2.1" = trang 2, ô 1). */
  tap?: string;
}

/**
 * Vị trí bài trong SÁCH IN (book/, file tĩnh public/sach-data/trang-bai.json do `book/make.py` ghi theo sổ khoá):
 * thầy đang chiếu mục II nói ngay được "mở sách trang 8". Chỉ đọc file tĩnh, không gọi Supabase.
 */
interface BookPages {
  sach: string;
  ban: number;
  trang: [number, number];
  muc: Record<string, number>;
  bai_tap_mau: number;
  dap_an: number;
}

/** Mục La Mã của tiêu đề trang chiếu ("II. …", "II.1. …") → trang sách của mục đó. */
function bookPageOf(book: BookPages | null, heading: string): number | null {
  const m = /^\s*([IVX]+)\./.exec(heading);
  return (book && m && book.muc[m[1]]) || null;
}

/** Tiêu đề chung của cả mục, không phải nội dung: "LÝ THUYẾT", "LÍ THUYẾT". */
const GENERIC_INTRO_RE = /^l[ýí]thuy[ếe]t$/i;

/**
 * Phần "mở bài" chỉ đáng thành một trang chiếu khi có nội dung thật (chữ, hình, bảng). Nhiều
 * bài mở đầu bằng đúng một <h2>LÝ THUYẾT</h2> — chiếu riêng một trang chỉ có chữ "LÝ THUYẾT"
 * là trang thừa, mà tiêu đề mục đã hiện sẵn ở dòng kicker phía trên rồi.
 */
function hasVisibleContent(html: string): boolean {
  if (/<(img|svg|table|figure)\b/i.test(html)) return true;
  const text = html.replace(/<[^>]+>/g, " ").replace(/&nbsp;/gi, " ").trim();
  if (text.length === 0) return false;
  return !GENERIC_INTRO_RE.test(text.replace(/\s+/g, ""));
}

/**
 * Trang bài học vẫn render nguyên bài BÊN DƯỚI lớp phủ trình chiếu, nên mỗi ô chọn của câu tự kiểm tra
 * (`<input id="tl1-p1b">` + `<label for="tl1-p1b">`) có HAI bản cùng id trong document. Bấm nhãn ở trang chiếu,
 * trình duyệt tìm id đầu tiên → tích ô của trang bài ẩn phía dưới, trang chiếu "bấm không ăn". Radio cùng
 * `name` cũng chung một nhóm giữa hai bản. Đổi id/for/name của ô chọn sang tiền tố riêng cho trang chiếu.
 * Chỉ đụng thẻ input và thuộc tính for của label — không đổi id của SVG (url(#…)) hay neo chú thích.
 */
const PRESENTER_ID_PREFIX = "pc-";
export function withPresenterInputIds(html: string): string {
  if (!html.includes("<input")) return html;
  return html
    .replace(/<input\b[^>]*>/gi, (tag) =>
      tag.replace(/\b(id|name)="([^"]+)"/g, (_m, attr: string, value: string) => `${attr}="${PRESENTER_ID_PREFIX}${value}"`),
    )
    .replace(/<label\b[^>]*>/gi, (tag) => tag.replace(/\bfor="([^"]+)"/g, (_m, value: string) => `for="${PRESENTER_ID_PREFIX}${value}"`));
}

/**
 * Dựng "bộ trang chiếu" từ các mục lý thuyết của bài: 1 trang bìa + mỗi đoạn lý thuyết 1 trang.
 * @param lessonTitle tên bài — dùng cho trang bìa và nhãn nhóm khi mục không có tiêu đề riêng
 */
export function buildPresenterDeck(lessonTitle: string, items: LessonItem[]): DeckPage[] {
  const pages: DeckPage[] = [
    { key: "cover", kind: "cover", groupKey: "cover", groupTitle: "Mở đầu", heading: lessonTitle, bodyHtml: "" },
  ];

  items.forEach((item) => {
    const groupKey = `item-${item.id}`;
    // mode "chieu": chia theo mốc LỚN (h2 → h3 → in đậm) để mỗi trang là một mục I., II., III.
    const { introHtml, sections } = splitTheorySections(withPresenterInputIds(item.body_html), item.id, "chieu");

    if (sections.length === 0) {
      // Bài chưa có mốc tiêu đề nào → cả mục là một trang, không cắt vụn nội dung.
      // introHtml đã bỏ câu thời lượng tác giả (xem stripAuthoredDuration).
      if (introHtml.trim()) {
        pages.push({
          key: `${groupKey}-all`,
          kind: "content",
          groupKey,
          groupTitle: item.title,
          heading: item.title,
          bodyHtml: introHtml,
        });
      }
      return;
    }

    if (hasVisibleContent(introHtml)) {
      pages.push({
        key: `${groupKey}-intro`,
        kind: "content",
        groupKey,
        groupTitle: item.title,
        heading: item.title,
        bodyHtml: introHtml,
      });
    }

    sections.forEach((section, index) => {
      // Mục lớn có nhiều mục con "II.1.", "II.2." (h4) → mỗi mục con một trang, thầy khỏi cuộn.
      const subs = splitSubSections(section.bodyHtml);
      if (subs) {
        if (hasVisibleContent(subs.introHtml)) {
          pages.push({
            key: `${groupKey}-${index}`,
            kind: "content",
            groupKey,
            groupTitle: item.title,
            heading: section.heading || item.title,
            bodyHtml: subs.introHtml,
            tap: section.tap,
          });
        }
        subs.parts.forEach((part, subIndex) => {
          pages.push({
            key: `${groupKey}-${index}-${subIndex}`,
            kind: "content",
            groupKey,
            groupTitle: item.title,
            heading: part.heading,
            bodyHtml: part.bodyHtml,
            tap: part.tap,
          });
        });
        return;
      }
      pages.push({
        key: `${groupKey}-${index}`,
        kind: "content",
        groupKey,
        groupTitle: item.title,
        heading: section.heading || item.title,
        bodyHtml: section.bodyHtml,
        tap: section.tap,
      });
    });
  });

  return pages;
}

/** Nền chiếu đã lưu: "sáng" cho phòng bật đèn, "tối" cho phòng tối. */
function readStoredBg(): PresenterBg {
  if (typeof window === "undefined") return "light";
  try {
    return window.localStorage.getItem(BG_STORE) === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export default function LessonPresenter({
  lessonTitle,
  chapterLabel,
  items,
  onClose,
}: {
  lessonTitle: string;
  chapterLabel?: string;
  /** Các mục lý thuyết của bài (đã lọc bỏ mục rỗng) — trang chiếu dựng từ đây, không gọi mạng. */
  items: LessonItem[];
  onClose: () => void;
}) {
  const pages = useMemo(() => buildPresenterDeck(lessonTitle, items), [lessonTitle, items]);
  const lessonId = items[0]?.lesson_id ?? null;

  const [index, setIndex] = useState(0);
  // Cỡ chữ và nền đọc thẳng từ lần dạy trước ngay khi khởi tạo state — component này chỉ mount
  // ở client (next/dynamic ssr:false, mở sau cú bấm) nên không có vấn đề lệch khi hydrate, và
  // tránh được việc setState trong effect (gây render chồng).
  const [bg, setBg] = useState<PresenterBg>(readStoredBg);
  const [menuOpen, setMenuOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteSaved, setNoteSaved] = useState(false);
  const [chrome, setChrome] = useState(true);
  const [isFull, setIsFull] = useState(false);
  const [book, setBook] = useState<BookPages | null>(null);

  useEffect(() => {
    if (lessonId == null) return;
    let alive = true;
    fetch("/sach-data/trang-bai.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((all: Record<string, BookPages> | null) => alive && setBook(all?.[String(lessonId)] ?? null))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [lessonId]);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const hideTimerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const page = pages[Math.min(index, pages.length - 1)];
  const z = usePresenterZoom();
  // Nét vẽ lưu theo page.key (ổn định theo mục + mốc) — lật đi lật lại vẫn còn.
  const ink = usePresenterInk(page.key);
  const showChrome = chrome || ink.drawing || menuOpen || helpOpen;

  /** Nhóm trang theo mục lý thuyết — dựng mục lục nhảy nhanh trong lúc chiếu. */
  const groups = useMemo(() => {
    const out: { key: string; title: string; pages: { index: number; label: string }[] }[] = [];
    pages.forEach((p, i) => {
      let group = out.find((g) => g.key === p.groupKey);
      if (!group) {
        group = { key: p.groupKey, title: p.groupTitle, pages: [] };
        out.push(group);
      }
      group.pages.push({ index: i, label: p.kind === "cover" ? lessonTitle : p.heading });
    });
    return out;
  }, [pages, lessonTitle]);

  // ---------- Điều hướng ----------

  const go = useCallback(
    (next: number) => {
      setIndex(Math.max(0, Math.min(pages.length - 1, next)));
      setMenuOpen(false);
    },
    [pages.length],
  );

  // Sang trang mới thì đọc từ đầu trang đó (trang trước có thể đã cuộn xuống giữa).
  useEffect(() => {
    stageRef.current?.scrollTo({ top: 0 });
  }, [index]);

  const toggleBg = useCallback(() => {
    setBg((current) => {
      const next: PresenterBg = current === "light" ? "dark" : "light";
      try {
        localStorage.setItem(BG_STORE, next);
      } catch {
        // không nhớ được thì thôi
      }
      return next;
    });
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => undefined);
      return;
    }
    void rootRef.current?.requestFullscreen?.().catch(() => undefined);
  }, []);

  const close = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
    onClose();
  }, [onClose]);

  // ---------- Hiệu ứng vòng đời ----------

  // Khoá cuộn trang nền khi đang chiếu, và thoát toàn màn hình lúc đóng (không để thầy kẹt
  // trong màn hình chiếu sau khi bấm ✕).
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => undefined);
    };
  }, []);

  // Giữ tiêu điểm trong lớp phủ (bàn phím vẫn nghe ở window, nhưng focus đúng chỗ cho a11y).
  useEffect(() => {
    rootRef.current?.focus();
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFsChange);
    onFsChange();
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  /** Đặt lại đồng hồ tự ẩn thanh điều khiển. */
  const armChromeTimer = useCallback(() => {
    if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    hideTimerRef.current = window.setTimeout(() => setChrome(false), CHROME_HIDE_MS);
  }, []);

  // Thanh điều khiển tự ẩn cho nội dung chiếu rộng tối đa; đụng chuột/chạm là hiện lại.
  const showChromeNow = useCallback(() => {
    setChrome(true);
    armChromeTimer();
  }, [armChromeTimer]);

  // Đồng hồ chạy lại từ đầu mỗi lần sang trang. Cố ý KHÔNG setChrome(true) ở đây: lật trang
  // bằng bàn phím trong lúc thanh đang ẩn thì cứ để ẩn cho nội dung rộng nhất. Trang bìa thì
  // không hẹn giờ ẩn — vừa mở chế độ chiếu mà thanh điều khiển biến mất sau 3 giây thì thầy
  // không biết mình có những nút gì.
  useEffect(() => {
    if (index === 0) return;
    armChromeTimer();
    return () => {
      if (hideTimerRef.current) window.clearTimeout(hideTimerRef.current);
    };
  }, [armChromeTimer, index]);

  // ---------- Bàn phím ----------
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) return;

      if (handleZoomKey(e, z)) return;
      if (ink.handleKey(e.key)) return;

      // Tiêu điểm trong khung video thí nghiệm: ←/→ không lật trang (để tua video); phím cách = phát/dừng video
      // (nút đáp án và thanh video gốc giữ hành vi riêng của chúng). PageUp/PageDown (bút trình chiếu) vẫn lật trang,
      // kể cả khi vừa bấm vào video — không thì thầy bấm bút sau clip sẽ "kẹt" ở trang khung.
      if (target?.closest?.(".tl-khung-host") && ["ArrowRight", "ArrowLeft", " ", "Spacebar"].includes(e.key)) {
        if ((e.key === " " || e.key === "Spacebar") && target.tagName !== "BUTTON" && target.tagName !== "VIDEO") {
          e.preventDefault();
          const v = target.closest(".tl-khung-host")?.querySelector("video");
          if (v) void (v.paused ? v.play().catch(() => {}) : v.pause());
        }
        return;
      }

      switch (e.key) {
        case "ArrowRight":
        case "PageDown":
        case " ":
        case "Spacebar":
          e.preventDefault();
          go(index + 1);
          break;
        case "ArrowLeft":
        case "PageUp":
          e.preventDefault();
          go(index - 1);
          break;
        case "Home":
          e.preventDefault();
          go(0);
          break;
        case "End":
          e.preventDefault();
          go(pages.length - 1);
          break;
        case "Escape":
          // Đang toàn màn hình thì trình duyệt tự lo Esc (không gửi sự kiện xuống trang) —
          // ở đây chỉ xử lý Esc khi đang KHÔNG toàn màn hình.
          if (noteOpen) setNoteOpen(false);
          else if (menuOpen) setMenuOpen(false);
          else if (helpOpen) setHelpOpen(false);
          else if (ink.drawing) ink.setPenMode("off");
          else close();
          break;
        case "f":
        case "F":
          toggleFullscreen();
          break;
        case "l":
        case "L":
          setMenuOpen((open) => !open);
          break;
        case "n":
        case "N":
          e.preventDefault();
          setNoteOpen(true);
          break;
        case "?":
          setHelpOpen((open) => !open);
          break;
        default:
          break;
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, go, helpOpen, index, ink, menuOpen, noteOpen, pages.length, toggleFullscreen, z]);

  // ---------- Vuốt ngang để lật trang (khi không bật bút) ----------
  function onTouchStart(e: ReactTouchEvent<HTMLDivElement>) {
    if (ink.drawing) return;
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }

  function onTouchEnd(e: ReactTouchEvent<HTMLDivElement>) {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || ink.drawing) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.6) go(dx < 0 ? index + 1 : index - 1);
  }

  if (typeof document === "undefined") return null;

  const drawing = ink.drawing;

  return createPortal(
    <div
      ref={rootRef}
      className={`lesson-presenter ${showChrome ? "is-chrome" : ""} ${drawing ? "is-drawing" : ""}`}
      data-bg={bg}
      role="dialog"
      aria-modal="true"
      aria-label={`Trình chiếu bài giảng: ${lessonTitle}`}
      tabIndex={-1}
      onMouseMove={showChromeNow}
      onTouchStart={(e) => {
        showChromeNow();
        onTouchStart(e);
      }}
      onTouchEnd={onTouchEnd}
    >
      {/* Khung vẽ nằm dưới thanh điều khiển: bật bút vẫn bấm được nút. */}
      <canvas {...ink.canvasProps} />

      <header className="presenter-top">
        <div className="presenter-info">
          <strong>{page.kind === "cover" ? lessonTitle : page.groupTitle}</strong>
          <span>
            {chapterLabel ? `${chapterLabel} · ` : ""}
            Trang {index + 1}/{pages.length}
          </span>
        </div>
        <div className="presenter-actions">
          <button type="button" onClick={toggleBg} title="Đổi nền chiếu: sáng cho phòng đèn, tối cho phòng tối">
            {bg === "light" ? <Sun size={16} aria-hidden /> : <Moon size={16} aria-hidden />}
            <span className="presenter-btn-text">{bg === "light" ? "Nền sáng" : "Nền tối"}</span>
          </button>
          <button type="button" onClick={() => setNoteOpen(true)} title="Ghi chú nhanh cho trang này (N)">
            <NotebookPen size={16} aria-hidden />
            <span className="presenter-btn-text">Ghi chú</span>
          </button>
          <button type="button" onClick={() => setHelpOpen((open) => !open)} title="Phím tắt (?)">
            <Keyboard size={16} aria-hidden />
            <span className="presenter-btn-text">Phím tắt</span>
          </button>
          <button type="button" onClick={toggleFullscreen} title="Toàn màn hình (F)">
            {isFull ? <Minimize2 size={16} aria-hidden /> : <Maximize2 size={16} aria-hidden />}
            <span className="presenter-btn-text">{isFull ? "Thu nhỏ" : "Toàn màn hình"}</span>
          </button>
          <button type="button" className="presenter-close" onClick={close} title="Thoát trình chiếu (Esc)">
            <X size={16} aria-hidden />
            <span className="presenter-btn-text">Thoát</span>
          </button>
        </div>
      </header>

      <div className="presenter-stage" ref={stageRef} style={{ "--presenter-zoom": z.zoom } as CSSProperties}>
        <article className="presenter-slide" key={page.key}>
          {page.kind === "cover" ? (
            <div className="presenter-cover">
              <p className="presenter-cover-kicker">{chapterLabel || "Bài học"}</p>
              <h1>{lessonTitle}</h1>
              <p className="presenter-cover-sub">
                {pages.length - 1} trang nội dung · lật trang bằng <kbd>←</kbd> <kbd>→</kbd> hoặc <kbd>Space</kbd>
              </p>
              {book && (
                <p className="presenter-tap">
                  <span aria-hidden>📖</span> Sách in (bản {book.ban}): tr. {book.trang[0]}–{book.trang[1]}
                  {book.bai_tap_mau ? ` · bài tập mẫu tr. ${book.bai_tap_mau}` : ""}
                  {book.dap_an ? ` · bảng đáp án tr. ${book.dap_an}` : ""}
                </p>
              )}
              <button type="button" className="presenter-cover-start" onClick={() => go(1)}>
                Bắt đầu <ChevronRight size={18} aria-hidden />
              </button>
            </div>
          ) : (
            <>
              <p className="presenter-kicker">{page.groupTitle}</p>
              {formatTapLabel(page.tap) && (
                <p className="presenter-tap">
                  <span aria-hidden>✍</span> {formatTapLabel(page.tap)}
                </p>
              )}
              {bookPageOf(book, page.heading) && (
                <p className="presenter-tap">
                  <span aria-hidden>📖</span> Sách tr. {bookPageOf(book, page.heading)}
                </p>
              )}
              {page.heading && <h2 className="presenter-heading">{page.heading}</h2>}
              <ContentHtml html={page.bodyHtml} className="presenter-prose" />
            </>
          )}
        </article>
      </div>

      {menuOpen && (
        <div className="presenter-panel presenter-panel--menu" role="dialog" aria-label="Mục lục bài giảng">
          <div className="presenter-panel-head">
            <p>
              <List size={15} aria-hidden /> Mục lục bài giảng
            </p>
            <button type="button" onClick={() => setMenuOpen(false)} aria-label="Đóng mục lục">
              <X size={15} aria-hidden />
            </button>
          </div>
          <div className="presenter-panel-body">
            {groups.map((group) => (
              <div key={group.key} className="presenter-menu-group">
                <p className="presenter-menu-title">{group.title}</p>
                <ol>
                  {group.pages.map((entry) => (
                    <li key={entry.index}>
                      <button
                        type="button"
                        className={entry.index === index ? "is-current" : ""}
                        onClick={() => go(entry.index)}
                      >
                        <span>{entry.index + 1}</span>
                        {entry.label}
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      )}

      {helpOpen && (
        <div className="presenter-panel presenter-panel--help" role="dialog" aria-label="Phím tắt khi trình chiếu">
          <div className="presenter-panel-head">
            <p>
              <Keyboard size={15} aria-hidden /> Phím tắt khi trình chiếu
            </p>
            <button type="button" onClick={() => setHelpOpen(false)} aria-label="Đóng bảng phím tắt">
              <X size={15} aria-hidden />
            </button>
          </div>
          <div className="presenter-panel-body">
            <dl className="presenter-keys">
              <div>
                <dt>
                  <kbd>→</kbd> <kbd>Space</kbd>
                </dt>
                <dd>Trang sau</dd>
              </div>
              <div>
                <dt>
                  <kbd>←</kbd>
                </dt>
                <dd>Trang trước</dd>
              </div>
              <div>
                <dt>
                  <kbd>Home</kbd> / <kbd>End</kbd>
                </dt>
                <dd>Trang đầu / trang cuối</dd>
              </div>
              <div>
                <dt>
                  <kbd>D</kbd>
                </dt>
                <dd>Bật/tắt bút vẽ (khoanh ý chính)</dd>
              </div>
              <div>
                <dt>
                  <kbd>H</kbd>
                </dt>
                <dd>Bút dạ quang vàng</dd>
              </div>
              <div>
                <dt>
                  <kbd>E</kbd>
                </dt>
                <dd>Tẩy (xoá cả nét vừa chạm)</dd>
              </div>
              <div>
                <dt>
                  <kbd>Z</kbd>
                </dt>
                <dd>Bỏ nét vừa vẽ</dd>
              </div>
              <div>
                <dt>
                  <kbd>C</kbd>
                </dt>
                <dd>Xoá hết nét ở trang này</dd>
              </div>
              <div>
                <dt>
                  <kbd>Ctrl</kbd> <kbd>+</kbd> / <kbd>−</kbd> / <kbd>0</kbd>
                </dt>
                <dd>Phóng to / thu nhỏ / về cỡ gốc</dd>
              </div>
              <div>
                <dt>
                  <kbd>N</kbd>
                </dt>
                <dd>Ghi chú nhanh cho trang này (Enter lưu)</dd>
              </div>
              <div>
                <dt>
                  <kbd>L</kbd>
                </dt>
                <dd>Mở mục lục nhảy nhanh</dd>
              </div>
              <div>
                <dt>
                  <kbd>F</kbd>
                </dt>
                <dd>Toàn màn hình</dd>
              </div>
              <div>
                <dt>
                  <kbd>Esc</kbd>
                </dt>
                <dd>Tắt bút → đóng bảng → thoát trình chiếu</dd>
              </div>
            </dl>
            <p className="presenter-help-note">
              Nét vẽ lưu riêng theo từng trang — lật đi lật lại vẫn còn. Đổi cỡ chữ không làm lệch nét.
            </p>
          </div>
        </div>
      )}

      <footer className="presenter-bar">
        <button
          type="button"
          onClick={() => go(index - 1)}
          disabled={index === 0}
          title="Trang trước (←)"
          aria-label="Trang trước"
        >
          <ChevronLeft size={18} aria-hidden />
        </button>

        <button type="button" className={`presenter-page ${menuOpen ? "is-on" : ""}`} onClick={() => setMenuOpen((o) => !o)} title="Mục lục bài giảng (L)">
          <List size={15} aria-hidden />
          <span>
            Trang {index + 1}/{pages.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => go(index + 1)}
          disabled={index >= pages.length - 1}
          title="Trang sau (→ hoặc Space)"
          aria-label="Trang sau"
        >
          <ChevronRight size={18} aria-hidden />
        </button>

        <span className="presenter-bar-sep" aria-hidden />

        <PresenterInkTools ink={ink} />

        <span className="presenter-bar-sep" aria-hidden />

        <PresenterZoomTools z={z} />
      </footer>

      <div className="presenter-progress" aria-hidden>
        <span style={{ width: `${((index + 1) / pages.length) * 100}%` }} />
      </div>

      {noteOpen && lessonId != null && (
        <PresenterNoteBox
          lessonId={lessonId}
          itemId={page.groupKey.startsWith("item-") ? Number(page.groupKey.slice(5)) : null}
          pageKey={page.key}
          pageHeading={page.kind === "cover" ? lessonTitle : `${page.groupTitle} › ${page.heading}`}
          onClose={(saved) => {
            setNoteOpen(false);
            rootRef.current?.focus();
            if (saved) {
              setNoteSaved(true);
              window.setTimeout(() => setNoteSaved(false), 1800);
            }
          }}
        />
      )}
      {noteSaved && <p className="presenter-note-saved" role="status">Đã ghi chú</p>}

      <PresenterDrawHint ink={ink} />
    </div>,
    document.body,
  );
}
