"use client";

import { useLang } from "@/context/LanguageContext";

export function LanguageSwitcher() {
  const { lang, setLang } = useLang();

  return (
    <div className="flex items-center gap-1 text-sm font-medium">
      <button
        onClick={() => setLang("de")}
        className={`px-2 py-1 rounded transition-colors ${
          lang === "de"
            ? "bg-forest-600 text-white"
            : "text-forest-700 hover:bg-forest-100"
        }`}
        aria-label="Deutsch"
      >
        DE
      </button>
      <span className="text-forest-300">|</span>
      <button
        onClick={() => setLang("en")}
        className={`px-2 py-1 rounded transition-colors ${
          lang === "en"
            ? "bg-forest-600 text-white"
            : "text-forest-700 hover:bg-forest-100"
        }`}
        aria-label="English"
      >
        EN
      </button>
    </div>
  );
}
