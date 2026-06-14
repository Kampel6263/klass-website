"use client";

import { useLang } from "@/context/LanguageContext";
import { SectionLabel } from "./SectionLabel";

const pairs = [
  {
    beforeColor: "from-yellow-800/60 to-yellow-700/40",
    afterColor: "from-forest-700/60 to-forest-500/40",
    beforeEmoji: "🌾",
    afterEmoji: "🌿",
  },
  {
    beforeColor: "from-amber-800/60 to-amber-600/40",
    afterColor: "from-forest-600/60 to-forest-400/40",
    beforeEmoji: "🍂",
    afterEmoji: "🌱",
  },
  {
    beforeColor: "from-stone-600/60 to-stone-500/40",
    afterColor: "from-forest-800/60 to-forest-600/40",
    beforeEmoji: "🪨",
    afterEmoji: "🌳",
  },
];

export function Gallery() {
  const { content } = useLang();
  const g = content.gallery;

  return (
    <section id="gallery" className="py-20 bg-beige-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <SectionLabel>{g.sectionLabel}</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold text-charcoal-800">{g.headline}</h2>
          <p className="mt-3 text-charcoal-700/70 max-w-xl mx-auto">{g.subheadline}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pairs.map((pair, i) => (
            <div key={i} className="rounded-2xl overflow-hidden shadow-sm border border-beige-200">
              <div className="grid grid-cols-2">
                {/* Before */}
                <div className="relative">
                  <div
                    className={`h-44 bg-gradient-to-br ${pair.beforeColor} flex flex-col items-center justify-center gap-2`}
                  >
                    <span className="text-4xl opacity-60">{pair.beforeEmoji}</span>
                  </div>
                  <div className="absolute top-2 left-2 bg-black/50 text-white text-xs font-bold px-2 py-0.5 rounded">
                    {g.beforeLabel}
                  </div>
                </div>
                {/* After */}
                <div className="relative">
                  <div
                    className={`h-44 bg-gradient-to-br ${pair.afterColor} flex flex-col items-center justify-center gap-2`}
                  >
                    <span className="text-4xl opacity-80">{pair.afterEmoji}</span>
                  </div>
                  <div className="absolute top-2 right-2 bg-forest-600/80 text-white text-xs font-bold px-2 py-0.5 rounded">
                    {g.afterLabel}
                  </div>
                </div>
              </div>
              <div className="bg-white px-4 py-3 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-forest-500" />
                <span className="text-sm text-charcoal-700/70">
                  Klass — {g.afterLabel.toLowerCase()} ✓
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
