"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = { label: string; href: string };
type NavCategory = { title: string; items: NavItem[] };

const NAV_CATEGORIES: NavCategory[] = [
  {
    title: "学ぶ",
    items: [
      { label: "お点前ガイド（薄茶）", href: "/usucha" },
      { label: "お点前ガイド（濃茶）", href: "/koicha" },
      { label: "茶道用語辞典", href: "/glossary" },
      { label: "茶花図鑑", href: "/flower-book" },
      { label: "季節の茶道カレンダー", href: "/seasonal-calendar" },
      { label: "お茶会情報", href: "/chakai" },
      { label: "お茶会を登録する", href: "/chakai/register" },
    ],
  },
  {
    title: "練習する",
    items: [
      { label: "マルバツクイズ", href: "/quiz" },
      { label: "茶会会話練習", href: "/conversation" },
    ],
  },
  {
    title: "準備する",
    items: [
      { label: "着物コーデ提案", href: "/kimono" },
      { label: "お稽古前チェックリスト", href: "/checklist" },
    ],
  },
  {
    title: "記録する",
    items: [
      { label: "稽古記録ノート", href: "/keiko-note" },
      { label: "銘の引き出しノート", href: "/mei-note" },
    ],
  },
];

function DesktopDropdown({ category }: { category: NavCategory }) {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  function handleEnter() {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpen(true);
  }

  function handleLeave() {
    timeoutRef.current = setTimeout(() => setOpen(false), 150);
  }

  return (
    <div
      className="relative"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <button className="px-3 py-2 text-sm font-medium text-white/90 hover:text-white transition-colors">
        {category.title}
      </button>
      {open && (
        <div className="absolute top-full left-0 pt-1 z-50">
          <div className="bg-white rounded-xl shadow-lg border border-usuchairo-light/30 py-2 min-w-[220px]">
            {category.items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-matcha/5 hover:text-matcha-dark transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MobileAccordion({
  category,
  onNavigate,
}: {
  category: NavCategory;
  onNavigate: () => void;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border-b border-usuchairo-light/30 last:border-b-0">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-5 py-3.5 text-left"
      >
        <span className="font-bold text-matcha-dark">{category.title}</span>
        <span
          className={`text-matcha transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}
        >
          ▼
        </span>
      </button>
      {expanded && (
        <div className="pb-2">
          {category.items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className="block px-8 py-2.5 text-sm text-gray-600 hover:text-matcha-dark hover:bg-matcha/5 transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu on navigation
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <nav className="bg-matcha-dark sticky top-0 z-40">
      <div className="max-w-4xl mx-auto px-4 flex items-center justify-between h-12">
        {/* Logo */}
        <Link
          href="/"
          className="text-white font-bold text-base tracking-wide hover:opacity-90 transition-opacity"
        >
          お点前ガイド
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_CATEGORIES.map((cat) => (
            <DesktopDropdown key={cat.title} category={cat} />
          ))}
        </div>

        {/* Hamburger button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-white p-1"
          aria-label="メニュー"
        >
          {mobileOpen ? (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-usuchairo-light/30 max-h-[80vh] overflow-y-auto">
          {NAV_CATEGORIES.map((cat) => (
            <MobileAccordion
              key={cat.title}
              category={cat}
              onNavigate={() => setMobileOpen(false)}
            />
          ))}
        </div>
      )}
    </nav>
  );
}
