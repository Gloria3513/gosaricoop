import Link from "next/link";
import { CONTACT } from "@/data/projects";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1fr_auto]">
        <div>
          <img src="/brand/logo-brown.png" alt="고사리협동조합" className="h-14 w-auto" />
          <p className="mt-5 text-[15px] leading-7 text-muted">
            {CONTACT.address}
            <br />
            전화 {CONTACT.phone} · {CONTACT.branches.join(" · ")}
          </p>
          <p className="mt-3 text-[14px] text-muted">
            사회적기업 · 우리의 역사를 올바르고 재미있게
          </p>
        </div>
        <nav className="flex flex-wrap gap-x-6 gap-y-3 text-[15px] text-muted md:flex-col">
          <Link href="/about" className="hover:text-brown">고사리 소개</Link>
          <Link href="/business" className="hover:text-brown">사업 분야</Link>
          <Link href="/prehistory" className="hover:text-brown">선사 유적 교육</Link>
          <Link href="/archive" className="hover:text-brown">사업 기록</Link>
          <Link href="/contact" className="hover:text-brown">문의</Link>
        </nav>
      </div>
      <div className="border-t border-line py-5 text-center text-[13px] text-muted">
        © 고사리협동조합. 사진과 글을 허락 없이 쓰지 마세요.
      </div>
    </footer>
  );
}
