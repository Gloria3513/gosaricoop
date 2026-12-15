"use client";

import { useEffect } from "react";

/**
 * 쪽 전체에서 data-reveal 이 붙은 칸을 찾아, 화면에 들어올 때 한 번 켠다.
 * - data-reveal          아래서 떠오르기
 * - data-reveal="photo"  사진이 아래서 위로 걷히며 살짝 물러남
 * - data-reveal="line"   가로줄이 왼쪽에서 그어짐
 * - data-reveal-stagger  이 칸 안의 data-reveal 은 차례로(0.08초 간격) 켜짐
 * 새 쪽으로 넘어가 내용이 바뀌어도 MutationObserver 로 다시 찾는다.
 */
export default function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.classList.remove("rv");
      return;
    }
    root.classList.add("rv");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add("is-on");
          io.unobserve(e.target);
        }
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );

    const seen = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-on)").forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        const group = el.parentElement?.closest("[data-reveal-stagger]");
        if (group) {
          const items = Array.from(group.querySelectorAll("[data-reveal]"));
          const i = Math.min(items.indexOf(el), 8);
          if (i > 0) el.style.transitionDelay = `${i * 80}ms`;
        }
        io.observe(el);
      });
    };
    scan();

    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    // 혹시 감지가 끝내 안 된 칸이 있어도 6초 뒤엔 보이게
    const safety = window.setTimeout(() => {
      document.querySelectorAll("[data-reveal]:not(.is-on)").forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("is-on");
      });
    }, 6000);

    return () => {
      io.disconnect();
      mo.disconnect();
      window.clearTimeout(safety);
    };
  }, []);
  return null;
}
