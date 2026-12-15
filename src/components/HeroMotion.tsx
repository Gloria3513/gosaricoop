"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * 첫 화면 모션 — 한글이 자모부터 조립되는 타자(ㅇ→우→우ㄹ→우리)와,
 * 글귀마다 바뀌는 현장 사진(천천히 다가오는 켄번스) + 전시 캡션.
 */
const SCENES = [
  { verb: "흙을 파며", src: "/photos/large/p15-068.jpg", cap: "경기도박물관 · 함께하는 박물관 스테이, 2022" },
  { verb: "동굴을 탐험하며", src: "/photos/large/p29-164.jpg", cap: "전곡선사박물관 · 구석기 동굴 탐험, 2020" },
  { verb: "모를 심으며", src: "/photos/large/p10-044.jpg", cap: "여주 영릉 위토답 · 세종 농사직설, 2023" },
  { verb: "성곽을 오르며", src: "/photos/large/p38-192.jpg", cap: "남한산성 서문 전망대 · 산성스테이, 2018" },
  { verb: "올바르고 재미있게", src: "/photos/large/p9-037.jpg", cap: "시흥 오이도 유적 · 오이도 유적 체험의 날, 2023" },
];
const FIRST = "우리의 역사를";

// 한글 자모 조립 단계 — '역' → ['ㅇ', '여', '역']
const CHO = "ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ";
function syllableSteps(ch: string): string[] {
  const code = ch.charCodeAt(0) - 0xac00;
  if (code < 0 || code > 11171) return [ch];
  const l = Math.floor(code / 588);
  const v = Math.floor((code % 588) / 28);
  const t = code % 28;
  const lv = String.fromCharCode(0xac00 + l * 588 + v * 28);
  return t ? [CHO[l], lv, ch] : [CHO[l], lv];
}
function typingFrames(text: string): string[] {
  const frames: string[] = [];
  let done = "";
  for (const ch of text) {
    for (const s of syllableSteps(ch)) frames.push(done + s);
    done += ch;
  }
  return frames;
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function HeroMotion() {
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [scene, setScene] = useState(0);
  const [still, setStill] = useState(false);
  const alive = useRef(true);

  useEffect(() => {
    alive.current = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      const id = requestAnimationFrame(() => {
        setStill(true);
        setLine1(FIRST);
        setLine2(SCENES[SCENES.length - 1].verb);
        setScene(SCENES.length - 1);
      });
      return () => cancelAnimationFrame(id);
    }

    // 사진 미리 불러오기
    SCENES.forEach((s) => {
      const img = new Image();
      img.src = s.src;
    });

    const type = async (text: string, set: (s: string) => void, speed = 55) => {
      for (const f of typingFrames(text)) {
        if (!alive.current) return;
        set(f);
        await sleep(speed + Math.random() * 35);
      }
    };
    const erase = async (text: string, set: (s: string) => void) => {
      for (let i = text.length; i >= 0; i--) {
        if (!alive.current) return;
        set(text.slice(0, i));
        await sleep(28);
      }
    };

    (async () => {
      await sleep(500);
      await type(FIRST, setLine1, 70);
      await sleep(250);
      let i = 0;
      while (alive.current) {
        const s = SCENES[i];
        setScene(i);
        await type(s.verb, setLine2);
        const last = i === SCENES.length - 1;
        await sleep(last ? 5200 : 2100);
        if (!alive.current) return;
        await erase(s.verb, setLine2);
        await sleep(180);
        i = (i + 1) % SCENES.length;
      }
    })();

    return () => {
      alive.current = false;
    };
  }, []);

  const finalVerb = SCENES[SCENES.length - 1].verb;

  return (
    <section className="relative h-[88vh] min-h-[580px] w-full overflow-hidden bg-ink">
      {/* 사진 — 글귀마다 바뀌고 천천히 다가옴 */}
      {SCENES.map((s, i) => (
        <div
          key={s.src}
          className="absolute inset-0 transition-opacity duration-[1400ms] ease-out"
          style={{ opacity: i === scene ? 1 : 0 }}
          aria-hidden
        >
          <img
            src={s.src}
            alt=""
            className={`photo h-full w-full ${i === scene && !still ? "kenburns" : ""}`}
            // 같은 사진으로 돌아와도 움직임이 처음부터 다시 시작하도록
            key={i === scene ? `on-${scene}` : "off"}
          />
        </div>
      ))}
      <div className="shade absolute inset-0" />

      <div className="relative mx-auto flex h-full max-w-[1200px] flex-col justify-end px-5 pb-16 md:pb-24">
        <p className="rise text-[16px] font-bold tracking-[0.14em] text-white/85">古史肄 · 옛 역사를 익히다</p>

        {/* 검색·화면낭독용 제목은 온전한 문장 */}
        <h1 className="sr-only">우리의 역사를 올바르고 재미있게</h1>
        <div aria-hidden className="mt-4 font-serif text-[44px] font-bold leading-[1.18] text-white md:text-[84px]">
          <div className="min-h-[1.18em]">
            {line1}
            {line1.length < FIRST.length && <span className="caret" />}
          </div>
          <div className="min-h-[1.18em]">
            <span className={line2 === finalVerb ? "text-white" : "text-[#e7c36a]"}>{line2}</span>
            {line1.length >= FIRST.length && <span className="caret" />}
          </div>
        </div>

        <p className="rise mt-7 max-w-[600px] text-[18px] leading-[1.8] text-white/85 [animation-delay:1.6s] md:text-[20px]">
          돌을 깨고, 불을 피우고, 흙을 파서 유물을 찾습니다. 2005년부터 문화유산 현장에서 역사를 가르쳐 온
          사회적기업 고사리협동조합입니다.
        </p>
        <div className="rise mt-9 flex flex-wrap items-center gap-3 [animation-delay:1.9s]">
          <Link href="/archive" className="bg-white px-7 py-4 text-[17px] font-bold text-ink hover:bg-gold hover:text-white">
            사업 기록 보기
          </Link>
          <Link href="/contact" className="border border-white/70 px-7 py-4 text-[17px] font-bold text-white hover:bg-white hover:text-ink">
            교육 문의
          </Link>
        </div>
      </div>

      {/* 장면 막대 + 전시 캡션 */}
      <div className="absolute bottom-5 left-0 right-0">
        <div className="mx-auto flex max-w-[1200px] items-center justify-end gap-4 px-5">
          <p key={scene} className="caption-in hidden text-[13px] text-white/70 sm:block">
            {SCENES[scene].cap}
          </p>
          <div className="flex gap-1.5" aria-hidden>
            {SCENES.map((s, i) => (
              <span key={s.src} className="h-[3px] w-6 overflow-hidden bg-white/25">
                <span className={`block h-full bg-white ${i === scene ? "w-full" : "w-0"} transition-[width] duration-700`} />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
