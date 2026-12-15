import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import { FIELDS, PARTNERS, PROJECTS } from "@/data/projects";

const FEATURED = PROJECTS.filter((x) => x.featured);
const OIDO = PROJECTS.find((x) => x.id === "oido-gobackjump")!;

export default function Home() {
  return (
    <>
      {/* 첫 화면 */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-14 md:grid-cols-[1.05fr_1fr] md:items-center md:pt-20">
        <div>
          <p className="text-[16px] font-bold text-gold">古史肄 · 옛 역사를 익히다</p>
          <h1 className="mt-4 text-[40px] font-bold leading-[1.2] text-brown md:text-[60px]">
            우리의 역사를
            <br />
            올바르고 재미있게
          </h1>
          <p className="mt-6 text-[18px] leading-8 text-muted md:text-[20px]">
            돌을 깨고, 불을 피우고, 토기를 빚습니다. 고사리협동조합은 2005년부터
            박물관과 문화유산 현장에서 살아있는 역사교육을 해 온 사회적기업입니다.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              href="/business"
              className="rounded-xl bg-brown px-7 py-4 text-[17px] font-bold text-white hover:bg-brown-soft"
            >
              하는 일 보기
            </Link>
            <Link
              href="/contact"
              className="rounded-xl border-2 border-brown px-7 py-4 text-[17px] font-bold text-brown hover:bg-brown hover:text-white"
            >
              교육 문의
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <img src="/photos/p29-163.jpg" alt="전곡 선사캠프 모닥불" className="photo col-span-2 aspect-[16/10] w-full rounded-2xl" />
          <img src="/photos/p9-037.jpg" alt="오이도 유적 체험" className="photo aspect-square w-full rounded-2xl" />
          <img src="/photos/p45-245.jpg" alt="고고학 발굴 체험" className="photo aspect-square w-full rounded-2xl" />
        </div>
      </section>

      {/* 숫자 */}
      <section className="border-y border-line bg-white">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-5 py-10 md:grid-cols-4">
          {[
            ["2005", "「퍼니 고사리」로 첫 답사"],
            ["2013", "협동조합 설립"],
            ["2019", "사회적기업 인증"],
            ["5", "함께하는 회원사"],
          ].map(([n, t]) => (
            <div key={t} className="text-center">
              <dt className="text-[36px] font-bold text-brown md:text-[44px]">{n}</dt>
              <dd className="mt-1 text-[15px] text-muted">{t}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 선사 유적 */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <img src={OIDO.photos[2]} alt={OIDO.title} className="photo aspect-[4/3] w-full rounded-2xl" />
          <div>
            <p className="text-[15px] font-bold text-gold">선사 유적 교육</p>
            <h2 className="mt-3 text-[30px] font-bold leading-snug text-brown md:text-[40px]">
              오이도에서 전곡까지,
              <br />
              선사 시대로 떠나는 시간여행
            </h2>
            <p className="mt-5 text-[18px] leading-8 text-muted">
              시흥 오이도 유적의 「오이도 Go, Back, Jump!」는 문화재교육 프로그램으로 인증받은
              고사리의 대표 프로그램입니다. 전곡선사박물관 선사캠프, 오이도박물관 유물 상자,
              발굴 체험까지 선사 유적에서 쌓아 온 일을 모았습니다.
            </p>
            <Link href="/prehistory" className="mt-7 inline-block text-[17px] font-bold text-brown underline underline-offset-4">
              선사 유적 교육 보기
            </Link>
          </div>
        </div>
      </section>

      {/* 사업 분야 */}
      <section className="bg-[#faf8f5]">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="text-[30px] font-bold text-brown md:text-[40px]">고사리가 하는 일</h2>
          <p className="mt-3 text-[18px] text-muted">교육을 기획하고, 현장에서 진행하고, 기록하고, 교재로 남깁니다.</p>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FIELDS.map((f) => (
              <Link
                key={f.key}
                href={`/business#${f.key}`}
                className="group overflow-hidden rounded-2xl border border-line bg-white"
              >
                <img src={f.cover} alt="" loading="lazy" className="photo aspect-[4/3] w-full transition-transform group-hover:scale-[1.03]" />
                <div className="p-5">
                  <h3 className="text-[18px] font-bold text-ink">{f.title}</h3>
                  <p className="mt-1 text-[15px] text-muted">{f.lead}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 대표 사업 */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[30px] font-bold text-brown md:text-[40px]">대표 사업</h2>
          <Link href="/archive" className="text-[17px] font-bold text-brown underline underline-offset-4">
            연도별 사업 기록 전체 보기
          </Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </section>

      {/* 함께한 곳 */}
      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-[24px] font-bold text-brown">함께한 곳</h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {PARTNERS.map((name) => (
              <li key={name} className="rounded-full border border-line px-4 py-2 text-[15px] text-muted">
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 문의 */}
      <section className="bg-brown text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-16 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-[28px] font-bold md:text-[34px]">우리 기관에 맞는 역사교육이 필요하신가요?</h2>
            <p className="mt-3 text-[17px] text-white/80">박물관·학교·지자체·도서관과 함께 맞춤 프로그램을 만듭니다.</p>
          </div>
          <Link href="/contact" className="shrink-0 rounded-xl bg-white px-8 py-4 text-[17px] font-bold text-brown hover:bg-gold hover:text-white">
            문의하기
          </Link>
        </div>
      </section>
    </>
  );
}
