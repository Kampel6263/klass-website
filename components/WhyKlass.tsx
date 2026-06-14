"use client";

import { useLang } from "@/context/LanguageContext";
import { SectionLabel } from "./SectionLabel";

export function WhyKlass() {
  const { content } = useLang();
  const w = content.why;

  return (
    <section id="why" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <SectionLabel>{w.sectionLabel}</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold text-charcoal-800">{w.headline}</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {w.items.map((item) => (
            <div key={item.title} className="flex gap-4">
              <div className="flex-shrink-0 w-11 h-11 bg-forest-50 rounded-full flex items-center justify-center text-xl mt-0.5">
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold text-charcoal-800 mb-1">{item.title}</h3>
                <p className="text-charcoal-700/70 text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
