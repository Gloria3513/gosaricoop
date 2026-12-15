import Link from "next/link";
import { FIELDS, type FieldKey, type Project } from "@/data/projects";
import { getDetail, LINK_KIND_LABEL, type LinkKind } from "@/data/details";

export const fieldTitle = (k: FieldKey) => FIELDS.find((f) => f.key === k)?.title ?? "";

export function hasDetail(id: string) {
  return Boolean(getDetail(id));
}

/** 쪽 머리 — 작은 분류 + 바탕체 큰 제목 + 한두 줄 설명 */
export function PageHead({
  kicker,
  title,
  lead,
}: {
  kicker: string;
  title: React.ReactNode;
  lead?: string;
}) {
  return (
    <section className="relative">
      <div className="mx-auto max-w-[1200px] px-5 pb-14 pt-16 md:pb-20 md:pt-24">
        <span aria-hidden className="draw-x block h-[3px] w-14 bg-gold" />
        <p className="rise mt-5 text-[15px] font-bold tracking-[0.08em] text-gold" style={{ animationDelay: "150ms" }}>{kicker}</p>
        <h1 className="mask-rise mt-4 font-serif text-[40px] font-bold leading-[1.18] text-ink md:text-[64px]">
          <span style={{ animationDelay: "250ms" }}>{title}</span>
        </h1>
        {lead && (
          <p className="rise mt-7 max-w-[680px] text-[18px] leading-[1.85] text-muted md:text-[20px]" style={{ animationDelay: "650ms" }}>
            {lead}
          </p>
        )}
      </div>
      <span aria-hidden className="draw-x absolute inset-x-0 bottom-0 block h-px bg-ink/80" style={{ animationDelay: "300ms" }} />
    </section>
  );
}

/** 섹션 머리 — 번호 + 제목 + 오른쪽 링크 */
export function SectionHead({
  no,
  title,
  lead,
  link,
}: {
  no?: string;
  title: string;
  lead?: string;
  link?: { href: string; label: string };
}) {
  return (
    <div data-reveal className="flex flex-wrap items-end justify-between gap-5 border-b border-ink/80 pb-6">
      <div>
        {no && <p className="num text-[15px] font-bold text-gold">{no}</p>}
        <h2 className="mt-1 font-serif text-[30px] font-bold leading-tight text-ink md:text-[42px]">{title}</h2>
        {lead && <p className="mt-3 text-[17px] text-muted">{lead}</p>}
      </div>
      {link && (
        <Link href={link.href} className="text-[16px] font-bold text-brown underline decoration-1 underline-offset-[6px] hover:decoration-2">
          {link.label} →
        </Link>
      )}
    </div>
  );
}

/** 영상·3D·전자책이 몇 개 있는지 작은 표시 */
export function LinkBadges({ id }: { id: string }) {
  const links = getDetail(id)?.links ?? [];
  if (!links.length) return null;
  const counts = links.reduce<Partial<Record<LinkKind, number>>>((acc, l) => {
    acc[l.kind] = (acc[l.kind] ?? 0) + 1;
    return acc;
  }, {});
  return (
    <span className="flex flex-wrap gap-1.5">
      {(Object.keys(counts) as LinkKind[]).map((k) => (
        <span key={k} className="rounded-sm bg-brown px-2 py-[3px] text-[12px] font-bold text-white">
          {LINK_KIND_LABEL[k]}
          {counts[k]! > 1 ? ` ${counts[k]}` : ""}
        </span>
      ))}
    </span>
  );
}

/** 도록 색인처럼 한 줄로 보여 주는 사업 — 상세가 있으면 눌러서 들어간다 */
export function ProjectRow({ project, showYear = true }: { project: Project; showYear?: boolean }) {
  const detail = hasDetail(project.id);
  const inner = (
    <div
      className={`grid grid-cols-[96px_1fr] gap-4 py-6 sm:grid-cols-[150px_1fr_auto] sm:gap-7 ${
        showYear ? "md:grid-cols-[72px_170px_1fr_auto]" : "md:grid-cols-[190px_1fr_auto]"
      }`}
    >
      {showYear && (
        <p className="num hidden pt-1 text-[22px] font-bold text-gold md:block">{project.year}</p>
      )}
      <img src={project.photos[0]} alt="" loading="lazy" className="photo aspect-[4/3] w-full" />
      <div className="min-w-0">
        <p className="text-[14px] text-muted">
          {showYear && <span className="num mr-2 font-bold text-gold md:hidden">{project.year}</span>}
          {project.partner}
        </p>
        <h3 className={`mt-1 font-serif text-[19px] font-bold leading-snug text-ink sm:text-[22px] ${detail ? "group-hover:text-brown group-hover:underline underline-offset-4" : ""}`}>
          {project.title}
        </h3>
        <div className="mt-2 hidden sm:block">
          <p className="line-clamp-2 text-[15px] leading-7 text-muted">{project.summary}</p>
        </div>
        <div className="mt-3">
          <LinkBadges id={project.id} />
        </div>
      </div>
      <p className="hidden self-center text-[15px] font-bold text-brown transition-transform duration-300 group-hover:translate-x-1.5 sm:block">
        {detail ? "자세히 →" : ""}
      </p>
    </div>
  );
  return (
    <li data-reveal className="border-b border-line">
      {detail ? (
        <Link href={`/projects/${project.id}`} className="group block">
          {inner}
        </Link>
      ) : (
        inner
      )}
    </li>
  );
}

export function YouTube({ id, title }: { id: string; title: string }) {
  return (
    <figure data-reveal>
      <div className="relative aspect-video w-full overflow-hidden bg-ink">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}`}
          title={title}
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
      <figcaption className="mt-3 text-[15px] text-muted">{title}</figcaption>
    </figure>
  );
}
