"use client";

import { useLang } from "@/context/LanguageContext";
import { SectionLabel } from "./SectionLabel";

export function Contact() {
  const { content } = useLang();
  const c = content.contact;

  return (
    <section id="contact" className="py-20 bg-beige-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <SectionLabel>{c.sectionLabel}</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold text-charcoal-800">{c.headline}</h2>
          <p className="mt-3 text-charcoal-700/70 max-w-xl mx-auto">{c.subheadline}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Contact cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            <a
              href={`tel:${c.phone.replace(/\s/g, "")}`}
              className="bg-white rounded-2xl p-6 border border-beige-200 shadow-sm hover:shadow-md hover:border-forest-300 transition-all flex flex-col gap-3 group"
            >
              <div className="w-12 h-12 bg-forest-50 rounded-xl flex items-center justify-center text-2xl group-hover:bg-forest-100 transition-colors">
                📞
              </div>
              <div>
                <p className="text-xs text-charcoal-700/50 uppercase tracking-wide font-medium">{c.phoneLabel}</p>
                <p className="font-bold text-charcoal-800 mt-0.5">{c.phone}</p>
              </div>
            </a>

            <a
              href={`https://wa.me/${c.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-2xl p-6 border border-beige-200 shadow-sm hover:shadow-md hover:border-green-300 transition-all flex flex-col gap-3 group"
            >
              <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-2xl group-hover:bg-green-100 transition-colors">
                💬
              </div>
              <div>
                <p className="text-xs text-charcoal-700/50 uppercase tracking-wide font-medium">{c.whatsappLabel}</p>
                <p className="font-bold text-charcoal-800 mt-0.5">{c.phone}</p>
              </div>
            </a>

            <a
              href={`mailto:${c.email}`}
              className="bg-white rounded-2xl p-6 border border-beige-200 shadow-sm hover:shadow-md hover:border-forest-300 transition-all flex flex-col gap-3 group"
            >
              <div className="w-12 h-12 bg-forest-50 rounded-xl flex items-center justify-center text-2xl group-hover:bg-forest-100 transition-colors">
                ✉️
              </div>
              <div>
                <p className="text-xs text-charcoal-700/50 uppercase tracking-wide font-medium">{c.emailLabel}</p>
                <p className="font-bold text-charcoal-800 mt-0.5 break-all text-sm">{c.email}</p>
              </div>
            </a>

            <div className="bg-white rounded-2xl p-6 border border-beige-200 shadow-sm flex flex-col gap-3">
              <div className="w-12 h-12 bg-beige-50 rounded-xl flex items-center justify-center text-2xl">
                🕐
              </div>
              <div>
                <p className="text-xs text-charcoal-700/50 uppercase tracking-wide font-medium">{c.hoursLabel}</p>
                <p className="font-bold text-charcoal-800 mt-0.5 text-sm">{c.hours}</p>
              </div>
            </div>
          </div>

          {/* CTA panel */}
          <div className="bg-forest-700 rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white mb-3">
                {content.hero.ctaQuote}
              </h3>
              <p className="text-forest-200 leading-relaxed mb-8">
                {c.subheadline}
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${c.email}?subject=Angebotsanfrage Klass Gartenpflege`}
                className="inline-flex items-center justify-center gap-2 bg-white text-forest-700 font-bold px-6 py-3.5 rounded-xl hover:bg-beige-50 transition-colors text-base w-full"
              >
                ✉️ {c.quoteButtonLabel}
              </a>
              <a
                href={`tel:${c.phone.replace(/\s/g, "")}`}
                className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white font-bold px-6 py-3.5 rounded-xl hover:bg-white/10 transition-colors text-base w-full"
              >
                📞 {c.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
