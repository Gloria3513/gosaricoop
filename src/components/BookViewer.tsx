"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Book } from "@/data/books";

/** 한 화면에 보일 쪽 번호 묶음 — 넓은 화면의 한쪽 책은 표지 뒤로 두 쪽씩 */
function makeViews(book: Book, wide: boolean): number[][] {
  const n = book.pages.length;
  if (book.mode === "spread" || !wide) return Array.from({ length: n }, (_, i) => [i]);
  const views: number[][] = [[0]];
  for (let i = 1; i < n; i += 2) views.push(i + 1 < n ? [i, i + 1] : [i]);
  return views;
}

export default function BookViewer({ book, compact = false }: { book: Book; compact?: boolean }) {
  const [wide, setWide] = useState(true);
  const [view, setView] = useState(0);
  const [full, setFull] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const on = () => setWide(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const views = useMemo(() => makeViews(book, wide), [book, wide]);
  const last = views.length - 1;
  const cur = views[Math.min(view, last)];

  const go = useCallback((v: number) => setView(Math.max(0, Math.min(last, v))), [last]);

  // 화면 폭이 바뀌어 묶음이 달라지면 보던 쪽을 유지
  const firstPage = cur[0];
  useEffect(() => {
    const idx = views.findIndex((v) => v.includes(firstPage));
    if (idx >= 0) setView(idx);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [views]);

  // 다음·이전 쪽 미리 불러오기
  useEffect(() => {
    [views[view + 1], views[view - 1]].flat().forEach((i) => {
      if (i === undefined) return;
      const img = new Image();
      img.src = book.pages[i].src;
    });
  }, [view, views, book.pages]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(view + 1);
    if (e.key === "ArrowLeft") go(view - 1);
  };

  useEffect(() => {
    const on = () => setFull(document.fullscreenElement === boxRef.current);
    document.addEventListener("fullscreenchange", on);
    return () => document.removeEventListener("fullscreenchange", on);
  }, []);

  const toggleFull = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else boxRef.current?.requestFullscreen?.();
  };

  const label =
    cur.length === 2 ? `${cur[0] + 1}–${cur[1] + 1}` : `${cur[0] + 1}`;

  // 펼친 모양 그대로의 가로세로 비율
  const ratio = cur.reduce((s, i) => s + book.pages[i].w / book.pages[i].h, 0);

  return (
    <div
      ref={boxRef}
      tabIndex={0}
      onKeyDown={onKey}
      className={`flex flex-col bg-[#2b2219] outline-none ${full ? "h-screen" : ""}`}
      aria-label={`${book.title} 전자책`}
    >
      {/* 쪽 */}
      <div
        className={`relative flex items-center justify-center overflow-hidden px-3 py-5 md:px-16 ${
          full ? "min-h-0 flex-1" : compact ? "h-[56vh] min-h-[300px] md:h-[64vh]" : "h-[calc(100svh-260px)] min-h-[340px]"
        }`}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? view + 1 : view - 1);
          touchX.current = null;
        }}
      >
        <div className="flex h-full w-full items-center justify-center">
          {cur.map((i) => (
            <img
              key={book.pages[i].src}
              src={book.pages[i].src}
              alt={`${book.title} ${i + 1}쪽`}
              className="h-auto max-h-full w-auto bg-white object-contain shadow-[0_6px_30px_rgba(0,0,0,0.45)]"
              style={{ maxWidth: `${(100 * (book.pages[i].w / book.pages[i].h)) / ratio}%` }}
              draggable={false}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label="이전 쪽"
          onClick={() => go(view - 1)}
          disabled={view === 0}
          className="absolute inset-y-0 left-0 w-1/4 cursor-w-resize disabled:cursor-default md:w-16"
        >
          <span className="hidden h-12 w-12 items-center justify-center bg-white/90 text-[22px] text-ink md:ml-2 md:flex">‹</span>
        </button>
        <button
          type="button"
          aria-label="다음 쪽"
          onClick={() => go(view + 1)}
          disabled={view === last}
          className="absolute inset-y-0 right-0 flex w-1/4 cursor-e-resize items-center justify-end disabled:cursor-default md:w-16"
        >
          <span className="hidden h-12 w-12 items-center justify-center bg-white/90 text-[22px] text-ink md:mr-2 md:flex">›</span>
        </button>
      </div>

      {/* 아래 막대 */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-white/10 px-4 py-3 text-white md:px-6">
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => go(view - 1)} disabled={view === 0} className="border border-white/30 px-3 py-1.5 text-[15px] disabled:opacity-30">
            이전
          </button>
          <button type="button" onClick={() => go(view + 1)} disabled={view === last} className="border border-white/30 px-3 py-1.5 text-[15px] disabled:opacity-30">
            다음
          </button>
        </div>
        <span className="num min-w-[90px] text-[15px] text-white/80">
          {label} / {book.pages.length}쪽
        </span>
        <input
          type="range"
          min={0}
          max={last}
          value={view}
          onChange={(e) => go(Number(e.target.value))}
          aria-label="쪽 바로 가기"
          className="min-w-[120px] flex-1 accent-[#a5761c]"
        />
        <div className="flex items-center gap-2">
          <button type="button" onClick={toggleFull} className="border border-white/30 px-3 py-1.5 text-[15px]">
            {full ? "작게" : "전체 화면"}
          </button>
          {compact && (
            <Link href={`/books/${book.id}`} className="border border-white/30 px-3 py-1.5 text-[15px]">
              크게 보기
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
