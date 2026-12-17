import type { Metadata } from "next";
import { pageOg } from "../og";
import Link from "next/link";
import { BOOKS } from "@/data/books";
import { PageHead } from "@/components/parts";

export const metadata: Metadata = {
  title: "전자책 | 고사리협동조합",
  description: "고사리협동조합이 만든 책과 10주년 기념 책자를 화면에서 넘겨 보세요.",
  openGraph: pageOg("전자책 | 고사리협동조합", "고사리협동조합이 만든 책과 10주년 기념 책자를 화면에서 넘겨 보세요."),
};

export default function BooksPage() {
  return (
    <>
      <PageHead
        kicker="전자책"
        title={<>책으로 남긴 고사리</>}
        lead="고사리가 만든 책과 교재를 누리집에서 바로 넘겨 볼 수 있습니다. 표지를 누르면 열립니다."
      />
      <section className="mx-auto max-w-[1200px] px-5 py-20">
        <ul data-reveal-stagger className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {BOOKS.map((b) => (
            <li key={b.id} data-reveal>
              <Link href={`/books/${b.id}`} className="group block">
                <div className="flex aspect-[4/5] items-center justify-center bg-[#2b2219] p-8">
                  <img
                    src={b.pages[0].src}
                    alt={`${b.title} 표지`}
                    className="max-h-full w-auto shadow-[0_8px_30px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:-translate-y-1"
                  />
                </div>
                <p className="num mt-5 text-[15px] font-bold text-gold">
                  {b.year} · {b.pages.length}쪽
                </p>
                <h2 className="mt-2 font-serif text-[22px] font-bold leading-snug text-ink group-hover:text-brown">{b.title}</h2>
                <p className="mt-1 text-[15px] text-muted">
                  {b.subtitle} · {b.by}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
