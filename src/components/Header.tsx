"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV = [
  { label: "고사리 소개", href: "/about" },
  { label: "사업 분야", href: "/business" },
  { label: "선사 유적 교육", href: "/prehistory" },
  { label: "사업 기록", href: "/archive" },
  { label: "문의", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-line">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src="/brand/logo-color.png" alt="고사리협동조합" className="h-14 w-auto" />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[17px] font-medium transition-colors ${
                  active ? "text-brown" : "text-muted hover:text-brown"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="md:hidden rounded-lg border border-line px-4 py-2 text-[15px] font-medium text-brown"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? "닫기" : "메뉴"}
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-line bg-white">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block px-6 py-4 text-[18px] font-medium text-ink border-b border-line"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
