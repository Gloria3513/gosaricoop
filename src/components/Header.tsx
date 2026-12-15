"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV = [
  { label: "고사리 소개", href: "/about" },
  { label: "사업 분야", href: "/business" },
  { label: "선사 유적 교육", href: "/prehistory" },
  { label: "사업 기록", href: "/archive" },
  { label: "전자책", href: "/books" },
  { label: "문의", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) =>
    pathname.startsWith(href) || (href === "/archive" && pathname.startsWith("/projects"));

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white">
      <div className="mx-auto flex h-[76px] max-w-[1200px] items-center justify-between px-5">
        <Link href="/" className="flex items-center" onClick={() => setOpen(false)}>
          <img src="/brand/logo-color.png" alt="고사리협동조합" className="h-[54px] w-auto" />
        </Link>

        <nav className="hidden items-center gap-7 md:flex lg:gap-9">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative py-2 text-[17px] font-medium transition-colors ${
                isActive(item.href) ? "text-brown" : "text-muted hover:text-brown"
              }`}
            >
              {item.label}
              {isActive(item.href) && (
                <span className="absolute -bottom-[1px] left-0 right-0 h-[2px] bg-brown" />
              )}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          className="rounded-md border border-ink/20 px-4 py-2 text-[15px] font-bold text-ink md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? "닫기" : "메뉴"}
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-white md:hidden">
          {NAV.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 border-b border-line px-6 py-5 text-[20px] font-bold text-ink"
            >
              <span className="num text-[14px] text-gold">0{i + 1}</span>
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
