import type { Metadata } from "next";
import { pageOg } from "../og";
import { FIELDS, PROJECTS } from "@/data/projects";
import { PageHead, ProjectRow } from "@/components/parts";

export const metadata: Metadata = {
  title: "사업 분야 | 고사리협동조합",
  description: "박물관 교육, 문화유산 활용 프로그램, 선사 유적 체험, 3D 스캔·VR 기록, 교육 영상과 교재.",
  openGraph: pageOg("사업 분야 | 고사리협동조합", "박물관 교육, 문화유산 활용 프로그램, 선사 유적 체험, 3D 스캔·VR 기록, 교육 영상과 교재."),
};

export default function BusinessPage() {
  return (
    <>
      <PageHead
        kicker="사업 분야"
        title={<>교육하고, 기록하고,<br />남깁니다</>}
        lead="문화재·박물관 맞춤 교육의 기획과 운영, 교재 개발, 영상 제작, VR·AR 제작, 3D 프린터로 만드는 교보재까지 — 더 많은 사람이 우리 문화와 역사를 즐겁게 알아가도록 일곱 갈래로 일합니다."
      />

      <nav className="sticky top-[76px] z-40 border-b border-line bg-white">
        <div className="mx-auto flex max-w-[1200px] gap-6 overflow-x-auto px-5 py-4">
          {FIELDS.map((f, i) => (
            <a key={f.key} href={`#${f.key}`} className="shrink-0 text-[15px] font-medium text-muted hover:text-brown">
              <span className="num mr-1.5 text-gold">{String(i + 1).padStart(2, "0")}</span>
              {f.title}
            </a>
          ))}
        </div>
      </nav>

      {FIELDS.map((f, i) => {
        const items = PROJECTS.filter((x) => x.fields.includes(f.key));
        return (
          <section key={f.key} id={f.key} className="scroll-mt-36 border-b border-ink/80">
            <div className="mx-auto max-w-[1200px] px-5 py-20 md:py-28">
              <div className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:items-end">
                <div data-reveal>
                  <p className="num text-[64px] font-bold leading-none text-gold md:text-[96px]">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="mt-5 font-serif text-[32px] font-bold leading-tight text-ink md:text-[44px]">{f.title}</h2>
                  <p className="mt-3 text-[18px] font-bold text-brown">{f.lead}</p>
                  <p className="mt-5 max-w-[540px] text-[17px] leading-[1.9] text-muted">{f.body}</p>
                </div>
                <div data-reveal="photo">
                  <img src={f.cover} alt="" loading="lazy" className="photo aspect-[3/2] w-full" />
                </div>
              </div>
              <ul data-reveal-stagger className="mt-14 border-t border-ink/80">
                {items.map((p) => (
                  <ProjectRow key={p.id} project={p} />
                ))}
              </ul>
            </div>
          </section>
        );
      })}
    </>
  );
}
