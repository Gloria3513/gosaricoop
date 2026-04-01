"use client";

import Link from "next/link";
import { useState } from "react";

const NAV_ITEMS = [
  {
    label: "고사리 소개",
    href: "/about",
    children: [
      { label: "고사리협동조합", href: "/about" },
      { label: "교육이념", href: "/about/philosophy" },
      { label: "연혁", href: "/about/history" },
    ],
  },
  {
    label: "문화유산활용연구회",
    href: "/research",
    children: [{ label: "문화유산활용연구회", href: "/research" }],
  },
  {
    label: "교구자료실",
    href: "/materials",
    children: [{ label: "교구자료실", href: "/materials" }],
  },
  {
    label: "커뮤니티",
    href: "/community/notice",
    children: [
      { label: "공지사항", href: "/community/notice" },
      { label: "갤러리", href: "/community/gallery" },
      { label: "문의하기", href: "/community/contact" },
    ],
  },
  {
    label: "자체프로그램",
    href: "/programs/self",
    children: [{ label: "자체프로그램", href: "/programs/self" }],
  },
  {
    label: "위탁프로그램",
    href: "/programs/consigned",
    children: [{ label: "위탁프로그램", href: "/programs/consigned" }],
  },
  {
    label: "공적프로그램",
    href: "/programs/public",
    children: [{ label: "공적프로그램", href: "/programs/public" }],
  },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[var(--color-primary)] flex items-center justify-center">
              <span className="text-white font-bold text-lg">고</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-[var(--color-primary-dark)]">
                고사리 협동조합
              </h1>
              <p className="text-xs text-[var(--color-text-light)]">
                역사문화교육 전문
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item, idx) => (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setActiveDropdown(idx)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="px-4 py-2 text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors rounded-lg hover:bg-[var(--color-warm-bg)]"
                >
                  {item.label}
                </Link>
                {item.children.length > 1 && activeDropdown === idx && (
                  <div className="absolute top-full left-0 mt-1 bg-white rounded-xl shadow-lg border border-[var(--color-border)] py-2 min-w-[180px]">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-[var(--color-text)] hover:text-[var(--color-primary)] hover:bg-[var(--color-warm-bg)] transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-[var(--color-warm-bg)]"
            aria-label="메뉴 열기"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[var(--color-border)] bg-white">
          <nav className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 text-sm font-medium text-[var(--color-text)] hover:text-[var(--color-primary)] hover:bg-[var(--color-warm-bg)] rounded-lg transition-colors"
                >
                  {item.label}
                </Link>
                {item.children.length > 1 && (
                  <div className="ml-4">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className="block px-4 py-2 text-sm text-[var(--color-text-light)] hover:text-[var(--color-primary)] transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
