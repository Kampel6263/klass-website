"use client";

import { useLang } from "@/context/LanguageContext";
import { SectionLabel } from "./SectionLabel";

export function ServiceArea() {
  const { content } = useLang();
  const a = content.serviceArea;

  return (
    <section id="area" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <div>
            <SectionLabel>{a.sectionLabel}</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-bold text-charcoal-800 mb-4">{a.headline}</h2>
            <p className="text-charcoal-700/70 leading-relaxed mb-8">{a.description}</p>

            <div className="flex flex-wrap gap-2 mb-6">
              {a.areas.map((area) => (
                <span
                  key={area}
                  className="inline-flex items-center gap-1.5 bg-forest-50 text-forest-700 font-medium text-sm px-3 py-1.5 rounded-full border border-forest-200"
                >
                  <span className="text-xs">📍</span> {area}
                </span>
              ))}
            </div>

            <p className="text-sm text-charcoal-700/60 italic border-l-2 border-forest-300 pl-3">
              {a.note}
            </p>
          </div>

          {/* Map placeholder */}
          <div className="rounded-2xl overflow-hidden border border-beige-200 shadow-sm">
            <div className="bg-gradient-to-br from-forest-100 to-beige-100 h-72 flex flex-col items-center justify-center gap-4 relative">
              <div className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `radial-gradient(circle at 1px 1px, #2e6430 1px, transparent 0)`,
                  backgroundSize: "32px 32px",
                }}
              />
              <span className="text-6xl">🗺️</span>
              <div className="text-center">
                <p className="font-bold text-forest-700 text-lg">Klass</p>
                <p className="text-forest-600 text-sm">{a.headline}</p>
              </div>
              {/* Dot indicators */}
              {[
                { top: "30%", left: "40%" },
                { top: "45%", left: "60%" },
                { top: "55%", left: "35%" },
                { top: "65%", left: "55%" },
              ].map((pos, i) => (
                <div
                  key={i}
                  className="absolute w-4 h-4 bg-forest-600 rounded-full border-2 border-white shadow-md animate-pulse"
                  style={{ top: pos.top, left: pos.left }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
