import type { Metadata } from "next";
import Link from "next/link";
import PageTitle from "@/components/PageTitle";
import { FIELDS, PROJECTS } from "@/data/projects";

export const metadata: Metadata = { title: "사업 분야 | 고사리협동조합" };

export default function BusinessPage() {
  return (
    <>
      <PageTitle
        eyebrow="사업 분야"
        title="교육하고, 기록하고, 남깁니다"
        lead="문화재·박물관 맞춤 교육 프로그램 기획과 운영, 교재 개발, 영상 제작, VR·AR 제작, 3D 프린터로 만드는 교보재까지 — 더 많은 사람이 우리 문화와 역사를 즐겁게 알아가도록 일곱 갈래로 일합니다."
      />

      <nav className="sticky top-20 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-5 py-3">
          {FIELDS.map((f) => (
            <a key={f.key} href={`#${f.key}`} className="shrink-0 rounded-full border border-line px-4 py-2 text-[15px] text-muted hover:border-brown hover:text-brown">
              {f.title}
            </a>
          ))}
        </div>
      </nav>

      {FIELDS.map((f, i) => {
        const items = PROJECTS.filter((x) => x.fields.includes(f.key));
        return (
          <section key={f.key} id={f.key} className={`scroll-mt-36 ${i % 2 ? "bg-[#faf8f5]" : ""}`}>
            <div className="mx-auto max-w-6xl px-5 py-16">
              <p className="text-[15px] font-bold text-gold">{f.lead}</p>
              <h2 className="mt-2 text-[28px] font-bold text-brown md:text-[36px]">{f.title}</h2>
              <p className="mt-4 max-w-3xl text-[17px] leading-8 text-muted">{f.body}</p>
              <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((p) => (
                  <li key={p.id} className="overflow-hidden rounded-2xl border border-line bg-white">
                    <img src={p.photos[0]} alt={p.title} loading="lazy" className="photo aspect-[16/10] w-full" />
                    <div className="p-5">
                      <p className="text-[14px] text-brown-soft">
                        <span className="mr-2 font-bold text-gold">{p.year}</span>
                        {p.partner}
                      </p>
                      <h3 className="mt-1 text-[18px] font-bold leading-snug text-ink">{p.title}</h3>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-5 py-14 text-center">
          <p className="text-[18px] text-muted">사업마다 자세한 이야기와 사진은 사업 기록에 있습니다.</p>
          <Link href="/archive" className="mt-5 inline-block rounded-xl bg-brown px-7 py-4 text-[17px] font-bold text-white hover:bg-brown-soft">
            연도별 사업 기록 보기
          </Link>
        </div>
      </section>
    </>
  );
}
