"use client";

import { useState } from "react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useLang } from "@/context/LanguageContext";

export function Header() {
  const { content } = useLang();
  const [open, setOpen] = useState(false);
  const nav = content.footer.navLinks;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur border-b border-beige-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 font-bold text-xl text-forest-700">
          <span className="text-2xl">🌿</span>
          <span>Klass</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-charcoal-700">
          {nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-forest-600 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <a
            href={`tel:${content.hero.phone.replace(/\s/g, "")}`}
            className="hidden sm:inline-flex items-center gap-1.5 bg-forest-600 hover:bg-forest-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            📞 {content.hero.ctaCall}
          </a>
          {/* Hamburger */}
          <button
            className="md:hidden p-2 text-charcoal-700"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-beige-200 bg-white px-4 pb-4 pt-2 flex flex-col gap-3">
          {nav.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-charcoal-700 font-medium py-1 hover:text-forest-600"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${content.hero.phone.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 bg-forest-600 text-white font-semibold px-4 py-2 rounded-lg text-sm w-fit"
          >
            📞 {content.hero.ctaCall}
          </a>
        </div>
      )}
    </header>
  );
}
