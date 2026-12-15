import Link from "next/link";
import { CONTACT } from "@/data/projects";

export default function Footer() {
  return (
    <footer className="bg-brown-deep text-white">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-16 md:grid-cols-[1.3fr_1fr_auto]">
        <div>
          <p className="font-serif text-[28px] font-bold leading-snug">
            우리의 역사를
            <br />
            올바르고 재미있게
          </p>
          <p className="mt-5 text-[15px] text-white/60">사회적기업 고사리협동조합 · 古史肄 옛 역사를 익히다</p>
        </div>
        <div className="space-y-4 text-[16px] leading-7 text-white/85">
          <p>
            <span className="block text-[13px] font-bold text-white/50">전화</span>
            <a href={`tel:${CONTACT.phone}`} className="num text-[22px] text-white">{CONTACT.phone}</a>
          </p>
          <p>
            <span className="block text-[13px] font-bold text-white/50">본사</span>
            {CONTACT.address}
          </p>
          <p>
            <span className="block text-[13px] font-bold text-white/50">분사무소</span>
            {CONTACT.branches.join(" · ")}
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-[16px] text-white/80 md:flex-col">
          <Link href="/about" className="hover:text-white">고사리 소개</Link>
          <Link href="/business" className="hover:text-white">사업 분야</Link>
          <Link href="/prehistory" className="hover:text-white">선사 유적 교육</Link>
          <Link href="/archive" className="hover:text-white">사업 기록</Link>
          <Link href="/books" className="hover:text-white">전자책</Link>
          <Link href="/contact" className="hover:text-white">문의</Link>
        </nav>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-[13px] text-white/45">
        © 고사리협동조합. 이 누리집의 사진과 글은 허락 없이 쓸 수 없습니다.
      </div>
    </footer>
  );
}
