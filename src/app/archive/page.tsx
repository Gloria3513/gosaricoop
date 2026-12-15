import type { Metadata } from "next";
import PageTitle from "@/components/PageTitle";
import ProjectCard from "@/components/ProjectCard";
import { PROJECTS, YEARS } from "@/data/projects";

export const metadata: Metadata = { title: "사업 기록 | 고사리협동조합" };

export default function ArchivePage() {
  return (
    <>
      <PageTitle
        eyebrow="사업 기록"
        title="고사리가 걸어온 해들"
        lead="해마다 어떤 곳에서 누구와 무엇을 했는지 사진과 함께 모았습니다."
      />

      <nav className="sticky top-20 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-5 py-3">
          {YEARS.map((y) => (
            <a key={y} href={`#y${y}`} className="shrink-0 rounded-full border border-line px-4 py-2 text-[15px] font-medium text-muted hover:border-brown hover:text-brown">
              {y}
            </a>
          ))}
        </div>
      </nav>

      {YEARS.map((y) => (
        <section key={y} id={`y${y}`} className="scroll-mt-36 border-b border-line">
          <div className="mx-auto max-w-6xl px-5 py-16">
            <h2 className="text-[40px] font-bold text-gold md:text-[52px]">{y}</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {PROJECTS.filter((p) => p.year === y).map((p) => (
                <ProjectCard key={p.id} project={p} showYear={false} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
