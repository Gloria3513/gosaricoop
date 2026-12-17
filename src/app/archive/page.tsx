import type { Metadata } from "next";
import { pageOg } from "../og";
import { PROJECTS, YEARS } from "@/data/projects";
import { DETAILS } from "@/data/details";
import { PageHead, ProjectRow } from "@/components/parts";

export const metadata: Metadata = {
  title: "사업 기록 | 고사리협동조합",
  description: "해마다 고사리협동조합이 해 온 역사교육·문화유산 사업 기록.",
  openGraph: pageOg("사업 기록 | 고사리협동조합", "해마다 고사리협동조합이 해 온 역사교육·문화유산 사업 기록."),
};

export default function ArchivePage() {
  const withDetail = PROJECTS.filter((p) => DETAILS[p.id]).length;
  return (
    <>
      <PageHead
        kicker="사업 기록 · 2013 – 2023"
        title={<>고사리가 걸어온 해들</>}
        lead={`10주년 책자에 담은 ${PROJECTS.length}개의 사업을 해마다 모았습니다. 그 가운데 ${withDetail}개는 눌러서 현장 사진과 영상, 3D 둘러보기까지 볼 수 있습니다.`}
      />

      <nav className="sticky top-[76px] z-40 border-b border-line bg-white">
        <div className="mx-auto flex max-w-[1200px] gap-1 overflow-x-auto px-5 py-3">
          {YEARS.map((y) => (
            <a key={y} href={`#y${y}`} className="num shrink-0 px-3 py-1.5 text-[17px] font-bold text-muted hover:text-brown">
              {y}
            </a>
          ))}
        </div>
      </nav>

      <div className="mx-auto max-w-[1200px] px-5 pb-24">
        {YEARS.map((y) => {
          const items = PROJECTS.filter((p) => p.year === y);
          return (
            <section key={y} id={`y${y}`} className="scroll-mt-36 pt-16 md:grid md:grid-cols-[200px_1fr] md:gap-10 md:pt-20">
              <div data-reveal className="border-b border-ink/80 pb-4 md:border-0 md:pb-0">
                <h2 className="num text-[52px] font-bold leading-none text-ink md:sticky md:top-40 md:text-[72px]">{y}</h2>
                <p className="mt-2 text-[15px] text-muted">{items.length}개 사업</p>
              </div>
              <ul data-reveal-stagger className="md:border-t md:border-ink/80">
                {items.map((p) => (
                  <ProjectRow key={p.id} project={p} showYear={false} />
                ))}
              </ul>
            </section>
          );
        })}
        <p data-reveal className="mt-20 border-t border-line pt-8 text-[16px] leading-8 text-muted">
          2024년 이후의 사업은 정리하는 대로 이어서 싣겠습니다.
        </p>
      </div>
    </>
  );
}
