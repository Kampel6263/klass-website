"use client";

import { useLang } from "@/context/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Footer() {
  const { content } = useLang();
  const f = content.footer;

  return (
    <footer className="bg-charcoal-900 text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-bold text-xl mb-3">
              <span className="text-2xl">🌿</span>
              <span>Klass</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">{f.tagline}</p>
          </div>

          {/* Nav */}
          <div>
            <p className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-4">{f.navLabel}</p>
            <ul className="flex flex-col gap-2">
              {f.navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-white/70 hover:text-white transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white/40 text-xs uppercase tracking-widest font-semibold mb-4">
              {content.contact.sectionLabel}
            </p>
            <ul className="flex flex-col gap-2">
              <li>
                <a href={`tel:${f.phone.replace(/\s/g, "")}`} className="text-white/70 hover:text-white transition-colors text-sm flex items-center gap-2">
                  <span>📞</span> {f.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${f.email}`} className="text-white/70 hover:text-white transition-colors text-sm flex items-center gap-2">
                  <span>✉️</span> {f.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <p>{f.copyright}</p>
          <div className="flex items-center gap-4">
            <a href="/impressum" className="hover:text-white/70 transition-colors">{f.impressumLabel}</a>
            <a href="/datenschutz" className="hover:text-white/70 transition-colors">{f.datenschutzLabel}</a>
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </footer>
  );
}
