import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/projects";
import { DETAILS, getDetail, LINK_KIND_LABEL, otherLinks, youtubeLinks } from "@/data/details";
import { fieldTitle, ProjectRow, YouTube } from "@/components/parts";
import BookViewer from "@/components/BookViewer";
import { booksForProject } from "@/data/books";

// 상세가 있는 사업만, 사업 기록 순서(최근 → 옛날)대로
const ORDER = PROJECTS.filter((p) => DETAILS[p.id]);

export const dynamicParams = false;

export function generateStaticParams() {
  return ORDER.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return {};
  return {
    title: `${p.title} | 고사리협동조합`,
    description: p.summary,
    openGraph: { title: p.title, description: p.summary, images: [p.photos[0]] },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const p = PROJECTS.find((x) => x.id === id);
  const d = getDetail(id);
  if (!p || !d) notFound();

  const idx = ORDER.findIndex((x) => x.id === id);
  const prev = ORDER[idx - 1];
  const next = ORDER[idx + 1];
  const [hero, ...rest] = d.gallery;
  const videos = youtubeLinks(d);
  const others = otherLinks(d).filter((l) => !l.url.startsWith("/books/"));
  const books = booksForProject(id);
  const related = PROJECTS.filter((x) => x.id !== id && x.fields.some((f) => p.fields.includes(f))).slice(0, 4);

  const meta: [string, string][] = [
    ["연도", String(p.year)],
    ...(p.partner ? [["함께한 곳", p.partner] as [string, string]] : []),
    ...(d.place ? [["장소", d.place] as [string, string]] : []),
    ...(d.who ? [["함께한 사람", d.who] as [string, string]] : []),
    ...(p.fields.length ? [["분야", p.fields.map(fieldTitle).join(" · ")] as [string, string]] : []),
  ];

  return (
    <article>
      {/* 머리 */}
      <header className="mx-auto max-w-[1200px] px-5 pt-12 md:pt-16">
        <nav className="rise text-[15px] text-muted">
          <Link href="/archive" className="hover:text-brown">사업 기록</Link>
          <span className="mx-2">/</span>
          <Link href={`/archive#y${p.year}`} className="num hover:text-brown">{p.year}</Link>
        </nav>
        <h1 className="mask-rise mt-6 max-w-[960px] font-serif text-[36px] font-bold leading-[1.22] text-ink md:text-[60px]">
          <span style={{ animationDelay: "150ms" }}>{p.title}</span>
        </h1>
      </header>

      {/* 큰 사진 */}
      <figure data-reveal="photo" className="mx-auto mt-10 max-w-[1200px] px-5 md:mt-14" style={{ transitionDelay: "350ms" }}>
        <img src={hero.src} alt={hero.caption} className="photo max-h-[78vh] w-full" />
        <figcaption className="mt-3 text-[14px] text-muted">{hero.caption}</figcaption>
      </figure>

      {/* 본문 + 정보 */}
      <section className="mx-auto grid max-w-[1200px] gap-12 px-5 py-16 md:grid-cols-[320px_1fr] md:gap-20 md:py-24">
        <aside>
          <dl data-reveal-stagger className="border-t border-ink/80">
            {meta.map(([k, v]) => (
              <div key={k} data-reveal className="border-b border-line py-4">
                <dt className="text-[13px] font-bold tracking-[0.06em] text-gold">{k}</dt>
                <dd className="mt-1 text-[16px] leading-7 text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          {others.length > 0 && (
            <div data-reveal className="mt-8 space-y-3">
              {others.map((l) => (
                <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="group block border border-ink px-5 py-4 hover:bg-ink hover:text-white">
                  <span className="text-[12px] font-bold text-gold">{LINK_KIND_LABEL[l.kind]} ↗</span>
                  <span className="mt-1 block text-[16px] font-bold leading-snug">{l.label}</span>
                </a>
              ))}
            </div>
          )}
        </aside>
        <div data-reveal-stagger className="max-w-[700px] space-y-7 text-[18px] leading-[1.95] text-ink md:text-[19px]">
          {d.body.map((t, i) => (
            <p key={i} data-reveal className={i === 0 ? "font-serif text-[21px] font-semibold leading-[1.8] md:text-[24px]" : ""}>
              {t}
            </p>
          ))}
        </div>
      </section>

      {/* 전자책 */}
      {books.map((b) => (
        <section key={b.id} className="border-t border-ink/80">
          <div data-reveal className="mx-auto max-w-[1200px] px-5 pb-8 pt-14">
            <p className="text-[14px] font-bold tracking-[0.06em] text-gold">전자책 · <span className="num">{b.pages.length}</span>쪽</p>
            <h2 className="mt-2 font-serif text-[26px] font-bold text-ink md:text-[34px]">{b.title}</h2>
            <p className="mt-2 text-[16px] text-muted">{b.subtitle} · {b.by}</p>
          </div>
          <BookViewer book={b} compact />
        </section>
      ))}

      {/* 영상 */}
      {videos.length > 0 && (
        <section className="bg-ink text-white">
          <div className="mx-auto max-w-[1200px] px-5 py-16 md:py-24">
            <h2 data-reveal className="font-serif text-[28px] font-bold md:text-[36px]">영상으로 보기</h2>
            <div className={`mt-10 grid gap-10 ${videos.length > 1 ? "md:grid-cols-2" : "max-w-[900px]"}`}>
              {videos.map((v) => (
                <div key={v.youtubeId} className="[&_figcaption]:text-white/70">
                  <YouTube id={v.youtubeId!} title={v.label} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 사진 */}
      {rest.length > 0 && (
        <section className="mx-auto max-w-[1200px] px-5 py-16 md:py-24">
          <h2 data-reveal className="border-b border-ink/80 pb-5 font-serif text-[28px] font-bold md:text-[36px]">
            현장 사진 <span className="num text-[20px] text-gold">{d.gallery.length}</span>
          </h2>
          <div className="mt-10 columns-1 gap-6 sm:columns-2">
            {rest.map((g, i) => (
              <figure key={g.src} data-reveal="photo" className="mb-8 break-inside-avoid">
                <img src={g.src} alt={g.caption} loading="lazy" className="photo w-full" />
                <figcaption className="mt-3 flex gap-3 text-[15px] leading-6 text-muted">
                  <span className="num font-bold text-gold">{String(i + 2).padStart(2, "0")}</span>
                  {g.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* 앞뒤 사업 */}
      <nav className="border-y border-ink/80">
        <div className="mx-auto grid max-w-[1200px] md:grid-cols-2">
          {prev ? (
            <Link href={`/projects/${prev.id}`} className="group border-b border-line px-5 py-8 md:border-b-0 md:border-r">
              <span className="text-[14px] text-muted">← 이전 사업 · <span className="num">{prev.year}</span></span>
              <span className="mt-2 block font-serif text-[20px] font-bold text-ink group-hover:text-brown">{prev.title}</span>
            </Link>
          ) : <span />}
          {next ? (
            <Link href={`/projects/${next.id}`} className="group px-5 py-8 text-right">
              <span className="text-[14px] text-muted"><span className="num">{next.year}</span> · 다음 사업 →</span>
              <span className="mt-2 block font-serif text-[20px] font-bold text-ink group-hover:text-brown">{next.title}</span>
            </Link>
          ) : <span />}
        </div>
      </nav>

      {/* 같은 분야 */}
      {related.length > 0 && (
        <section className="mx-auto max-w-[1200px] px-5 py-16 md:py-24">
          <h2 data-reveal className="font-serif text-[24px] font-bold text-ink md:text-[30px]">같은 분야의 다른 사업</h2>
          <ul data-reveal-stagger className="mt-6 border-t border-ink/80">
            {related.map((r) => (
              <ProjectRow key={r.id} project={r} />
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
