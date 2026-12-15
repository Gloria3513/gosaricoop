import type { Metadata } from "next";
import Link from "next/link";
import PageTitle from "@/components/PageTitle";
import ProjectCard from "@/components/ProjectCard";
import { PROJECTS } from "@/data/projects";

export const metadata: Metadata = {
  title: "선사 유적 교육 | 고사리협동조합",
  description:
    "시흥 오이도 유적 「오이도 Go, Back, Jump!」, 시흥오이도박물관 유물 상자, 전곡선사박물관 선사캠프까지 — 고사리협동조합의 선사 유적 교육.",
};

const OIDO_IDS = ["oido-gobackjump", "oido-museum-kit", "janggok-archaeology"];

export default function PrehistoryPage() {
  const oido = OIDO_IDS.map((id) => PROJECTS.find((x) => x.id === id)!);
  const lead = oido[0];
  const others = PROJECTS.filter((x) => x.prehistory && !OIDO_IDS.includes(x.id));

  return (
    <>
      <PageTitle
        eyebrow="선사 유적 교육"
        title="선사 시대로 떠나는 시간여행"
        lead="구석기·신석기·청동기 사람들은 어떻게 살았을까요? 고사리는 선사 유적과 박물관에서 직접 돌을 깨고, 불을 피우고, 토기를 빚으며 그 답을 찾습니다."
      />

      {/* 오이도 */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <p className="text-[15px] font-bold text-gold">시흥 오이도 유적 · 시흥오이도박물관</p>
        <h2 className="mt-2 text-[30px] font-bold text-brown md:text-[40px]">오이도, Go · Back · Jump!</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <img src={lead.photos[0]} alt="오이도 유적 체험의 날" className="photo aspect-[4/3] w-full rounded-2xl md:col-span-2 md:row-span-2 md:aspect-auto md:h-full" />
          <img src={lead.photos[1]} alt="복제 유물 체험" className="photo aspect-[4/3] w-full rounded-2xl" />
          <img src={lead.photos[2]} alt="오이도 AR 패총전시관" className="photo aspect-[4/3] w-full rounded-2xl" />
        </div>
        <div className="mt-10 grid gap-10 md:grid-cols-[1.2fr_1fr]">
          <p className="text-[18px] leading-9 text-muted">{lead.summary}</p>
          <ul className="space-y-4 text-[17px] text-ink">
            <li className="rounded-xl border border-line p-5">
              <b className="text-brown">시간여행</b> — 구석기·신석기·청동기 시대로 꾸민 상상의 마을
            </li>
            <li className="rounded-xl border border-line p-5">
              <b className="text-brown">AR 유물 관찰</b> — QR코드로 박물관 유물을 눈앞에
            </li>
            <li className="rounded-xl border border-line p-5">
              <b className="text-brown">무장애 체험</b> — 누구나 만져 보는 복제 유물
            </li>
          </ul>
        </div>

        <h3 className="mt-16 text-[24px] font-bold text-brown">오이도와 함께한 시간</h3>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {oido.slice(1).map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </section>

      {/* 다른 선사 유적 */}
      <section className="bg-[#faf8f5]">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-[30px] font-bold text-brown md:text-[36px]">전곡 · 연천 · 진주 · 제주</h2>
          <p className="mt-3 text-[18px] text-muted">전곡선사박물관 선사캠프부터 제주 삼양동 유적 3D 기록까지.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <ProjectCard key={p.id} project={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 text-center">
        <p className="text-[18px] text-muted">선사 유적 체험 프로그램을 우리 기관에서도 열 수 있습니다.</p>
        <Link href="/contact" className="mt-5 inline-block rounded-xl bg-brown px-7 py-4 text-[17px] font-bold text-white hover:bg-brown-soft">
          문의하기
        </Link>
      </section>
    </>
  );
}
