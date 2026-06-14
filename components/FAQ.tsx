"use client";

import { useState } from "react";
import { useLang } from "@/context/LanguageContext";
import { SectionLabel } from "./SectionLabel";

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border border-beige-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-beige-50 transition-colors"
      >
        <span className="font-semibold text-charcoal-800 pr-4">{question}</span>
        <span className={`flex-shrink-0 w-6 h-6 rounded-full bg-forest-100 flex items-center justify-center transition-transform ${open ? "rotate-180" : ""}`}>
          <svg className="w-3 h-3 text-forest-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      {open && (
        <div className="px-5 pb-4 pt-1 bg-white border-t border-beige-100">
          <p className="text-charcoal-700/70 text-sm leading-relaxed">{answer}</p>
        </div>
      )}
    </div>
  );
}

export function FAQ() {
  const { content } = useLang();
  const f = content.faq;

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <SectionLabel>{f.sectionLabel}</SectionLabel>
          <h2 className="text-3xl sm:text-4xl font-bold text-charcoal-800">{f.headline}</h2>
        </div>
        <div className="flex flex-col gap-3">
          {f.items.map((item) => (
            <FAQItem key={item.question} question={item.question} answer={item.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}
