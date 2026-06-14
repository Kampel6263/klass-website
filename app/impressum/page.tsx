"use client";

import Link from "next/link";
import { useLang } from "@/context/LanguageContext";
import { LanguageProvider } from "@/context/LanguageContext";

function ImpressumContent() {
  const { lang } = useLang();

  return (
    <div className="min-h-screen bg-beige-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-20">
        <Link href="/" className="inline-flex items-center gap-2 text-forest-600 hover:text-forest-800 text-sm font-medium mb-10 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {lang === "de" ? "Zurück zur Startseite" : "Back to homepage"}
        </Link>

        <h1 className="text-3xl font-bold text-charcoal-800 mb-2">Impressum</h1>
        <p className="text-charcoal-700/60 text-sm mb-10">
          {lang === "de" ? "Angaben gemäß § 5 TMG" : "Information according to § 5 TMG"}
        </p>

        <div className="bg-white rounded-2xl p-8 border border-beige-200 shadow-sm space-y-6 text-sm text-charcoal-700/80 leading-relaxed">
          <div>
            <h2 className="font-bold text-charcoal-800 mb-1">Klass Gartenpflege</h2>
            <p>Max Mustermann</p>
            <p>Musterstraße 1</p>
            <p>12345 Musterstadt</p>
            <p>Deutschland</p>
          </div>
          <div>
            <h2 className="font-bold text-charcoal-800 mb-1">{lang === "de" ? "Kontakt" : "Contact"}</h2>
            <p>Telefon: +49 123 456 7890</p>
            <p>E-Mail: info@klass-garten.de</p>
          </div>
          <div>
            <h2 className="font-bold text-charcoal-800 mb-1">
              {lang === "de" ? "Verantwortlich für den Inhalt" : "Responsible for content"}
            </h2>
            <p>Max Mustermann, Musterstraße 1, 12345 Musterstadt</p>
          </div>
          <p className="text-charcoal-700/50 italic text-xs">
            {lang === "de"
              ? "* Platzhalter — bitte mit echten Angaben ersetzen."
              : "* Placeholder — please replace with real details."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function ImpressumPage() {
  return (
    <LanguageProvider>
      <ImpressumContent />
    </LanguageProvider>
  );
}
