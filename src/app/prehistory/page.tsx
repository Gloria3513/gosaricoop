import type { Metadata } from "next";
import { pageOg } from "../og";
import Link from "next/link";
import { PROJECTS } from "@/data/projects";
import { getDetail, youtubeLinks } from "@/data/details";
import { ProjectRow, YouTube } from "@/components/parts";

export const metadata: Metadata = {
  title: "선사 유적 교육 | 고사리협동조합",
  description:
    "시흥 오이도 유적 「오이도 Go, Back, Jump!」, 시흥오이도박물관 유물 상자, 전곡선사박물관 선사캠프까지 — 고사리협동조합의 선사 유적 교육.",
  openGraph: pageOg(
    "선사 유적 교육 | 고사리협동조합",
    "시흥 오이도 유적부터 전곡선사박물관 선사캠프까지 — 고사리협동조합의 선사 유적 교육.",
  ),
};

// 오이도와 함께한 시간 — 옛날부터
const OIDO = ["janggok-archaeology", "oido-museum-kit", "oido-gobackjump"];

export default function PrehistoryPage() {
  const oido = OIDO.map((id) => PROJECTS.find((x) => x.id === id)!);
  const gbj = oido[2];
  const gbjVideos = youtubeLinks(getDetail(gbj.id));
  const others = PROJECTS.filter((x) => x.prehistory && !OIDO.includes(x.id));

  return (
    <>
      {/* 머리 — 오이도 사진 가득 */}
      <section className="relative h-[78vh] min-h-[520px] overflow-hidden bg-ink">
        <img src="/photos/large/p9-037.jpg" alt="오이도 유적 체험의 날" className="photo settle absolute inset-0 h-full w-full" />
        <div className="shade absolute inset-0" />
        <div className="relative mx-auto flex h-full max-w-[1200px] flex-col justify-end px-5 pb-14 md:pb-20">
          <p className="rise text-[15px] font-bold tracking-[0.1em] text-white/80" style={{ animationDelay: "200ms" }}>선사 유적 교육</p>
          <h1 className="mt-4 font-serif text-[42px] font-bold leading-[1.18] text-white md:text-[76px]">
            <span className="mask-rise"><span style={{ animationDelay: "350ms" }}>선사 시대로</span></span>
            <span className="mask-rise"><span style={{ animationDelay: "550ms" }}>떠나는 시간여행</span></span>
          </h1>
          <p style={{ animationDelay: "900ms" }} className="rise mt-6 max-w-[600px] text-[18px] leading-[1.8] text-white/85">
            구석기·신석기·청동기 사람들은 어떻게 살았을까요? 고사리는 선사 유적과 박물관에서 직접 돌을 깨고,
            불을 피우고, 흙을 파며 그 답을 찾습니다.
          </p>
        </div>
        <p className="absolute bottom-4 right-5 text-[13px] text-white/60">시흥 오이도 유적 · 오이도 유적 체험의 날, 2023</p>
      </section>

      {/* 오이도 */}
      <section className="mx-auto max-w-[1200px] px-5 py-24 md:py-32">
        <div data-reveal>
        <p className="text-[15px] font-bold tracking-[0.08em] text-gold">시흥 오이도 유적 · 시흥오이도박물관</p>
        <h2 className="mt-3 font-serif text-[34px] font-bold leading-tight text-ink md:text-[52px]">오이도, Go · Back · Jump!</h2>
        <p className="mt-7 max-w-[760px] font-serif text-[20px] font-semibold leading-[1.85] text-ink md:text-[23px]">
          문화재교육 프로그램으로 인증받은 고사리의 대표 프로그램. 구석기·신석기·청동기 시대로 꾸민 상상의 마을로
          시간여행을 떠나, QR코드로 AR 유물을 불러내고 누구나 만질 수 있는 복제유물로 세 시대를 체험합니다.
        </p>
        <Link href={`/projects/${gbj.id}`} className="mt-8 inline-block bg-brown px-7 py-4 text-[17px] font-bold text-white hover:bg-brown-deep">
          자세히 보기
        </Link>
        </div>

        {gbjVideos.length > 0 && (
          <div data-reveal-stagger className="mt-16 grid gap-10 md:grid-cols-3">
            {gbjVideos.map((v) => (
              <YouTube key={v.youtubeId} id={v.youtubeId!} title={v.label} />
            ))}
          </div>
        )}

        {/* 오이도와 함께한 10년 */}
        <h3 data-reveal className="mt-24 border-b border-ink/80 pb-5 font-serif text-[26px] font-bold text-ink md:text-[34px]">
          오이도와 함께한 시간
        </h3>
        <ol data-reveal-stagger className="grid md:grid-cols-3">
          {oido.map((p, i) => (
            <li key={p.id} data-reveal className={`border-b border-line py-10 md:border-b-0 md:py-12 ${i ? "md:border-l md:pl-8" : ""} ${i < 2 ? "md:pr-8" : ""}`}>
              <Link href={`/projects/${p.id}`} className="group block">
                <p className="num text-[48px] font-bold leading-none text-gold">{p.year}</p>
                <img src={p.photos[0]} alt={p.title} loading="lazy" className="photo mt-6 aspect-[4/3] w-full" />
                <h4 className="mt-5 font-serif text-[21px] font-bold leading-snug text-ink group-hover:text-brown">{p.title}</h4>
                <p className="mt-3 line-clamp-3 text-[15px] leading-7 text-muted">{p.summary}</p>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* 다른 선사 유적 */}
      <section className="border-t border-ink/80">
        <div className="mx-auto max-w-[1200px] px-5 py-24">
          <h2 data-reveal className="font-serif text-[30px] font-bold text-ink md:text-[42px]">전곡 · 연천 · 진주 · 제주</h2>
          <p className="mt-3 text-[18px] text-muted">전곡선사박물관 선사캠프부터 제주 삼양동 유적 3D 기록까지.</p>
          <ul data-reveal-stagger className="mt-10 border-t border-ink/80">
            {others.map((p) => (
              <ProjectRow key={p.id} project={p} />
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-brown text-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-5 py-16 md:flex-row md:items-center md:justify-between">
          <p data-reveal className="font-serif text-[26px] font-bold md:text-[34px]">선사 유적 체험을 우리 기관에서도 열 수 있습니다.</p>
          <Link href="/contact" className="shrink-0 bg-white px-8 py-4 text-[17px] font-bold text-brown hover:bg-gold hover:text-white">
            문의하기
          </Link>
        </div>
      </section>
    </>
  );
}
