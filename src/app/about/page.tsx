import type { Metadata } from "next";
import { pageOg } from "../og";
import { HISTORY, MEMBERS } from "@/data/projects";
import { PageHead } from "@/components/parts";
import BookViewer from "@/components/BookViewer";
import { getBook } from "@/data/books";

export const metadata: Metadata = {
  title: "고사리 소개 | 고사리협동조합",
  description: "2005년부터 문화유산 현장에서 역사교육을 해 온 고사리협동조합의 사람들과 걸어온 길.",
  openGraph: pageOg("고사리 소개 | 고사리협동조합", "2005년부터 문화유산 현장에서 역사교육을 해 온 고사리협동조합의 사람들과 걸어온 길."),
};

export default function AboutPage() {
  const tenth = getBook("gosari-10th")!;
  return (
    <>
      <PageHead
        kicker="고사리 소개"
        title={<>옛 역사를 익히는 곳,<br />고사리</>}
        lead="‘고사리(古史肄)’는 옛 古, 역사 史, 익힐 肄 — ‘옛 역사를 익힌다’는 뜻입니다. 잊혀 가는 전통문화와 소중한 우리 역사를 즐겁게 익히도록 문화·역사 전문가가 모여 만든 협동조합입니다."
      />

      {/* 인사말 */}
      <section className="mx-auto grid max-w-[1200px] gap-12 px-5 py-20 md:grid-cols-[1fr_1fr] md:gap-20 md:py-28">
        <figure data-reveal="photo">
          <img src="/photos/members.jpg" alt="고사리협동조합 회원사 대표 다섯 사람" className="photo w-full" />
          <figcaption className="mt-3 text-[14px] text-muted">고사리협동조합을 이루는 다섯 회원사 대표</figcaption>
        </figure>
        <div data-reveal>
          <h2 className="font-serif text-[30px] font-bold text-ink md:text-[40px]">함께한 10년을 돌아보며 다시 10년을</h2>
          <div className="mt-8 space-y-6 text-[18px] leading-[1.95] text-ink">
            <p>
              고사리협동조합은 문화유산 활용에 집중하며 다양한 콘텐츠를 만들어 왔습니다. 많은 지역의 문화유산을
              체험하고, 더불어 많은 분을 만났습니다. 기뻐서 웃었고, 지치고 힘들어도 웃었습니다.
            </p>
            <p>
              지식 전달 중심의 교육에서 벗어나 올바르고 재미있는 문화·역사 콘텐츠를 계속 만들어 내는 것. 그것이
              고사리협동조합의 꿈입니다. 지나온 10년을 밑거름 삼아 앞으로의 10년을 새로운 마음으로 준비합니다.
            </p>
            <p className="pt-2 font-serif text-[20px] font-bold">고사리협동조합 대표 김미희</p>
          </div>
        </div>
      </section>

      {/* 회원사 */}
      <section className="border-t border-ink/80">
        <div className="mx-auto max-w-[1200px] px-5 py-20 md:py-28">
          <h2 data-reveal className="font-serif text-[30px] font-bold text-ink md:text-[40px]">다섯 회원사</h2>
          <p className="mt-3 text-[18px] text-muted">각자의 전문성을 가진 다섯 곳이 모여 고사리를 이룹니다.</p>
          <ol data-reveal-stagger className="mt-12 border-t border-ink/80">
            {MEMBERS.map((m, i) => (
              <li key={m.org} data-reveal className="grid grid-cols-[48px_1fr] gap-4 border-b border-line py-7 md:grid-cols-[72px_1fr_1fr_1.4fr] md:items-baseline md:gap-8">
                <span className="num text-[20px] font-bold text-gold">0{i + 1}</span>
                <span className="font-serif text-[24px] font-bold text-ink">{m.org}</span>
                <span className="col-start-2 text-[18px] text-ink md:col-start-auto">{m.name}</span>
                <span className="col-start-2 text-[16px] text-muted md:col-start-auto">{m.note}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 10주년 책자 */}
      <section className="border-t border-ink/80">
        <div data-reveal className="mx-auto max-w-[1200px] px-5 pb-10 pt-20 md:pt-28">
          <p className="text-[15px] font-bold tracking-[0.08em] text-gold">10주년 기념 책자 · <span className="num">{tenth.pages.length}</span>장</p>
          <h2 className="mt-3 font-serif text-[30px] font-bold text-ink md:text-[40px]">고사리의 10년을 한 권에</h2>
          <p className="mt-4 max-w-[640px] text-[17px] leading-[1.85] text-muted">
            2013년부터 2023년까지의 사업과 함께한 분들의 축하 글을 모은 『고사리협동조합 2023–2013』을 그대로 넘겨 보세요.
          </p>
        </div>
        <BookViewer book={tenth} compact />
      </section>

      {/* 연혁 */}
      <section id="history" className="scroll-mt-24 bg-brown-deep text-white">
        <div className="mx-auto max-w-[1200px] px-5 py-20 md:py-28">
          <h2 data-reveal className="font-serif text-[30px] font-bold md:text-[40px]">걸어온 길</h2>
          <ol data-reveal-stagger className="mt-12 border-t border-white/30">
            {HISTORY.map((h) => (
              <li key={h.date} data-reveal className="grid grid-cols-[110px_1fr] gap-6 border-b border-white/15 py-6 md:grid-cols-[200px_1fr]">
                <span className="num text-[22px] font-bold text-gold md:text-[28px]">{h.date}</span>
                <span className="text-[18px] leading-8 text-white/90 md:text-[20px]">{h.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
