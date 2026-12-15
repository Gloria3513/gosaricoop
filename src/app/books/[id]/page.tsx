import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BOOKS, getBook } from "@/data/books";
import { PROJECTS } from "@/data/projects";
import BookViewer from "@/components/BookViewer";

export const dynamicParams = false;

export function generateStaticParams() {
  return BOOKS.map((b) => ({ id: b.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const b = getBook(id);
  if (!b) return {};
  return {
    title: `${b.title} | 고사리협동조합 전자책`,
    description: `${b.subtitle} · ${b.by} · ${b.pages.length}쪽`,
    openGraph: { title: b.title, images: [`/books/${b.id}/cover.jpg`] },
  };
}

export default async function BookPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const b = getBook(id);
  if (!b) notFound();
  const projects = PROJECTS.filter((p) => b.projectIds.includes(p.id));

  return (
    <>
      <header className="mx-auto max-w-[1200px] px-5 pb-6 pt-8 md:pt-10">
        <nav className="text-[15px] text-muted">
          <Link href="/books" className="hover:text-brown">전자책</Link>
        </nav>
        <h1 className="mt-3 font-serif text-[26px] font-bold leading-[1.25] text-ink md:text-[36px]">{b.title}</h1>
        <p className="mt-3 text-[17px] text-muted">
          <span className="num font-bold text-gold">{b.year}</span> · {b.subtitle} · {b.by} ·{" "}
          <span className="num">{b.pages.length}</span>쪽
        </p>
      </header>
      <BookViewer book={b} />
      <section className="mx-auto max-w-[1200px] px-5 py-12">
        <p className="text-[15px] text-muted">
          키보드 화살표(← →)나 손가락으로 밀어서 넘길 수 있습니다. 아래 막대로 원하는 쪽에 바로 갈 수 있습니다.
        </p>
        {projects.length > 0 && (
          <p className="mt-6 text-[17px]">
            이 책이 나온 사업:{" "}
            {projects.map((p) => (
              <Link key={p.id} href={`/projects/${p.id}`} className="font-bold text-brown underline underline-offset-[6px]">
                {p.title}
              </Link>
            ))}
          </p>
        )}
      </section>
    </>
  );
}
