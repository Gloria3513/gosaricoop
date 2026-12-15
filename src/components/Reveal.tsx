"use client";

import { useEffect, useRef, useState } from "react";

/** 화면에 들어오면 한 번 켜지는 칸 — 붓 자국 드러내기(brush)·떠오르기(up) */
export function Reveal({
  children,
  kind = "up",
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  kind?: "up" | "brush";
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  // 가려진(clip-path) 칸은 화면 감지가 안 되므로, 감지는 바깥 틀로 한다
  return (
    <div ref={ref} className={className}>
      <div
        className={`${kind === "brush" ? "reveal-brush" : "reveal-up"} ${on ? "is-on" : ""}`}
        style={{ transitionDelay: `${delay}ms` }}
      >
        {children}
      </div>
    </div>
  );
}

/** 화면에 들어오면 0에서 목표 숫자까지 세어 올라감 (연도는 앞자리부터 굴러감) */
export function CountUp({ to, from, duration = 1400 }: { to: number; from?: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const start = from ?? (to > 1000 ? to - 40 : 0);
  const [n, setN] = useState(to);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = requestAnimationFrame(() => setN(start));
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          setN(Math.round(start + (to - start) * eased));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, start, duration]);
  return <span ref={ref}>{n}</span>;
}
