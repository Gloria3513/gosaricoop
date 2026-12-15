import Link from "next/link";
import { FIELDS, PARTNERS, PROJECTS } from "@/data/projects";
import { LinkBadges, SectionHead } from "@/components/parts";
import { BOOKS } from "@/data/books";
import HeroMotion from "@/components/HeroMotion";
import { CountUp, Reveal } from "@/components/Reveal";

const FEATURED = PROJECTS.filter((x) => x.featured);

const NAME = [
  { ch: "古", sound: "옛 고", text: "오래된 것" },
  { ch: "史", sound: "역사 사", text: "사람이 살아온 이야기" },
  { ch: "肄", sound: "익힐 이", text: "몸으로 익히는 배움" },
];

export default function Home() {
  return (
    <>
      <HeroMotion />

      {/* 이름 풀이 */}
      <section className="mx-auto max-w-[1200px] px-5 py-24 md:py-32">
        <p className="text-[15px] font-bold tracking-[0.08em] text-gold">고사리라는 이름</p>
        <Reveal>
          <p className="mt-4 max-w-[760px] font-serif text-[26px] font-bold leading-[1.6] text-ink md:text-[34px]">
            “고사리 납품해 달라는 전화도 자주 받아요.” 고사리는 나물이 아니라, 옛 역사를 익힌다는 뜻입니다.
          </p>
        </Reveal>
        <div className="mt-14 grid grid-cols-3 border-y border-ink/80">
          {NAME.map((n, i) => (
            <div key={n.ch} className={`py-10 text-center md:py-14 ${i ? "border-l border-line" : ""}`}>
              <Reveal kind="brush" delay={i * 380}>
                <p className="font-serif text-[72px] font-black leading-none text-brown md:text-[128px]">{n.ch}</p>
              </Reveal>
              <Reveal delay={i * 380 + 700}>
                <p className="mt-5 text-[17px] font-bold text-ink md:text-[20px]">{n.sound}</p>
                <p className="mt-1 hidden text-[15px] text-muted sm:block">{n.text}</p>
              </Reveal>
            </div>
          ))}
        </div>
        <dl className="mt-14 grid grid-cols-2 gap-y-10 md:grid-cols-4">
          {[
            ["2005", "「퍼니 고사리」 첫 답사"],
            ["2013", "협동조합 설립"],
            ["2019", "사회적기업 인증"],
            [String(PROJECTS.length), "책에 담은 10년의 사업"],
          ].map(([n, t]) => (
            <div key={t}>
              <dt className="num text-[44px] font-bold leading-none text-ink md:text-[56px]">
                <CountUp to={Number(n)} />
              </dt>
              <dd className="mt-3 text-[16px] text-muted">{t}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 대표 사업 — 도록처럼 번호를 붙여 크게 */}
      <section className="mx-auto max-w-[1200px] px-5 pb-24">
        <SectionHead no="01" title="대표 사업" link={{ href: "/archive", label: "사업 기록 전체" }} />
        <ol>
          {FEATURED.map((p, i) => (
            <li key={p.id} className="border-b border-line">
              <Reveal>
              <Link href={`/projects/${p.id}`} className="group grid gap-6 py-12 md:grid-cols-[1.25fr_1fr] md:gap-12">
                <div className={`overflow-hidden ${i % 2 ? "md:order-2" : ""}`}>
                  <img src={p.photos[0]} alt={p.title} loading="lazy" className="photo aspect-[3/2] w-full transition-transform duration-500 group-hover:scale-[1.02]" />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="num text-[15px] font-bold text-gold">
                    No. {String(i + 1).padStart(2, "0")} · {p.year}
                  </p>
                  <h3 className="mt-3 font-serif text-[28px] font-bold leading-snug text-ink group-hover:text-brown md:text-[36px]">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-muted">{p.partner}</p>
                  <p className="mt-5 line-clamp-4 text-[17px] leading-[1.85] text-muted">{p.summary}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <span className="text-[16px] font-bold text-brown underline underline-offset-[6px]">자세히 보기</span>
                    <LinkBadges id={p.id} />
                  </div>
                </div>
              </Link>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      {/* 선사 유적 — 화면 가득한 동굴 사진 */}
      <section className="relative overflow-hidden bg-ink">
        <img src="/photos/large/p29-164.jpg" alt="전곡선사박물관 구석기 동굴 탐험" className="photo absolute inset-0 h-full w-full" />
        <div className="absolute inset-0 bg-ink/55" />
        <div className="relative mx-auto max-w-[1200px] px-5 py-28 md:py-40">
          <p className="num text-[15px] font-bold text-white/70">02 · 선사 유적 교육</p>
          <h2 className="mt-4 font-serif text-[36px] font-bold leading-[1.25] text-white md:text-[60px]">
            오이도에서 전곡까지,
            <br />
            선사 시대로 떠나는 시간여행
          </h2>
          <p className="mt-6 max-w-[620px] text-[18px] leading-[1.85] text-white/85">
            시흥 오이도 유적의 「오이도 Go, Back, Jump!」, 오이도박물관 유물 상자, 전곡 선사캠프와 발굴 체험까지.
          </p>
          <Link href="/prehistory" className="mt-9 inline-block bg-white px-7 py-4 text-[17px] font-bold text-ink hover:bg-gold hover:text-white">
            선사 유적 교육 보기
          </Link>
        </div>
        <p className="absolute bottom-4 right-5 text-[13px] text-white/60">전곡선사박물관 · 구석기 동굴 탐험, 2020</p>
      </section>

      {/* 사업 분야 — 색인 */}
      <section className="mx-auto max-w-[1200px] px-5 py-24 md:py-32">
        <SectionHead no="03" title="고사리가 하는 일" lead="교육을 기획하고, 현장에서 진행하고, 기록하고, 교재로 남깁니다." link={{ href: "/business", label: "사업 분야" }} />
        <ol>
          {FIELDS.map((f, i) => {
            const n = PROJECTS.filter((p) => p.fields.includes(f.key)).length;
            return (
              <li key={f.key} className="border-b border-line">
                <Link href={`/business#${f.key}`} className="group grid grid-cols-[48px_1fr_auto] items-center gap-4 py-6 md:grid-cols-[72px_1fr_1.2fr_120px_auto] md:gap-8">
                  <span className="num text-[20px] font-bold text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-serif text-[21px] font-bold text-ink group-hover:text-brown md:text-[26px]">{f.title}</span>
                  <span className="hidden text-[16px] text-muted md:block">{f.lead}</span>
                  <img src={f.cover} alt="" loading="lazy" className="photo hidden aspect-[4/3] w-[120px] md:block" />
                  <span className="text-[15px] text-muted">
                    <span className="num font-bold text-ink">{n}</span>건 →
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </section>

      {/* 전자책 */}
      <section className="bg-[#2b2219] text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-24 md:py-28">
          <div className="flex flex-wrap items-end justify-between gap-5 border-b border-white/30 pb-6">
            <div>
              <p className="num text-[15px] font-bold text-gold">04</p>
              <h2 className="mt-1 font-serif text-[30px] font-bold md:text-[42px]">책으로 남긴 고사리</h2>
              <p className="mt-3 text-[17px] text-white/70">누리집에서 바로 넘겨 보는 전자책</p>
            </div>
            <Link href="/books" className="text-[16px] font-bold underline decoration-1 underline-offset-[6px]">전자책 전체 →</Link>
          </div>
          <ul className="mt-12 grid gap-10 sm:grid-cols-3">
            {BOOKS.map((b) => (
              <li key={b.id}>
                <Link href={`/books/${b.id}`} className="group block">
                  <img src={`/books/${b.id}/cover.jpg`} alt={`${b.title} 표지`} loading="lazy" className="aspect-[5/7] w-full bg-white object-cover shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:-translate-y-1" />
                  <p className="num mt-5 text-[14px] font-bold text-gold">{b.year} · {b.pages.length}쪽</p>
                  <h3 className="mt-1 font-serif text-[20px] font-bold leading-snug group-hover:underline">{b.title}</h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 함께한 곳 */}
      <section className="border-t border-ink/80">
        <div className="mx-auto max-w-[1200px] px-5 py-20">
          <p className="num text-[15px] font-bold text-gold">05 · 함께한 곳</p>
          <p className="mt-6 text-[20px] leading-[2.1] text-ink md:text-[24px]">
            {PARTNERS.map((name, i) => (
              <span key={name}>
                {name}
                {i < PARTNERS.length - 1 && <span className="mx-3 text-gold">·</span>}
              </span>
            ))}
          </p>
        </div>
      </section>

      {/* 문의 */}
      <section className="bg-brown text-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-5 py-20 md:flex-row md:items-end md:justify-between">
          <h2 className="font-serif text-[32px] font-bold leading-[1.35] md:text-[44px]">
            우리 기관에 맞는
            <br />
            역사교육이 필요하신가요?
          </h2>
          <Link href="/contact" className="shrink-0 bg-white px-8 py-4 text-[17px] font-bold text-brown hover:bg-gold hover:text-white">
            문의하기
          </Link>
        </div>
      </section>
    </>
  );
}
