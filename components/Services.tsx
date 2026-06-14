"use client";

import { useLang } from "@/context/LanguageContext";
import { SectionLabel } from "./SectionLabel";

export function Services() {
  const { content } = useLang();
  const s = content.services;

  return (
    <section id="services" className="py-20 bg-beige-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <SectionLabel>{s.sectionLabel}</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold text-charcoal-800">{s.headline}</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {s.items.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl p-6 shadow-sm border border-beige-100 hover:shadow-md hover:border-forest-200 transition-all group"
            >
              <div className="w-12 h-12 bg-forest-50 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:bg-forest-100 transition-colors">
                {item.icon}
              </div>
              <h3 className="font-bold text-lg text-charcoal-800 mb-2">{item.title}</h3>
              <p className="text-charcoal-700/70 text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
