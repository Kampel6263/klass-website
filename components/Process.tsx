"use client";

import { useLang } from "@/context/LanguageContext";
import { SectionLabel } from "./SectionLabel";

export function Process() {
  const { content } = useLang();
  const p = content.process;

  return (
    <section id="process" className="py-20 bg-forest-700">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <SectionLabel>
            <span className="text-forest-200">{p.sectionLabel}</span>
          </SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">{p.headline}</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-forest-500/40" />

          {p.steps.map((step, i) => (
            <div key={step.number} className="relative flex flex-col items-center text-center">
              <div className="relative z-10 w-20 h-20 rounded-full bg-forest-500 flex items-center justify-center mb-5 shadow-lg">
                <span className="text-2xl font-black text-white">{step.number}</span>
              </div>
              <h3 className="font-bold text-white text-lg mb-2">{step.title}</h3>
              <p className="text-forest-200 text-sm leading-relaxed">{step.description}</p>
              {i < p.steps.length - 1 && (
                <div className="lg:hidden mt-6 w-0.5 h-8 bg-forest-500/40 mx-auto" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
