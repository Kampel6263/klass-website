"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Language, SiteContent } from "@/types/content";
import { de, en } from "@/data/content";

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  content: SiteContent;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>("de");

  useEffect(() => {
    const saved = localStorage.getItem("klass-lang") as Language | null;
    if (saved === "de" || saved === "en") {
      setLangState(saved);
    } else {
      const browser = navigator.language || "";
      setLangState(browser.startsWith("de") ? "de" : "en");
    }
  }, []);

  const setLang = (l: Language) => {
    setLangState(l);
    localStorage.setItem("klass-lang", l);
  };

  const content = lang === "de" ? de : en;

  return (
    <LanguageContext.Provider value={{ lang, setLang, content }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}
