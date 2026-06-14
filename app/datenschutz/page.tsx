"use client";

import Link from "next/link";
import { useLang, LanguageProvider } from "@/context/LanguageContext";

function DatenschutzContent() {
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

        <h1 className="text-3xl font-bold text-charcoal-800 mb-2">
          {lang === "de" ? "Datenschutzerklärung" : "Privacy Policy"}
        </h1>
        <p className="text-charcoal-700/60 text-sm mb-10">
          {lang === "de" ? "Gemäß DSGVO / GDPR" : "According to GDPR"}
        </p>

        <div className="bg-white rounded-2xl p-8 border border-beige-200 shadow-sm space-y-6 text-sm text-charcoal-700/80 leading-relaxed">
          <div>
            <h2 className="font-bold text-charcoal-800 mb-2">
              {lang === "de" ? "1. Verantwortlicher" : "1. Controller"}
            </h2>
            <p>
              {lang === "de"
                ? "Verantwortlicher im Sinne der DSGVO ist: Klass Gartenpflege, Max Mustermann, Musterstraße 1, 12345 Musterstadt."
                : "The controller within the meaning of the GDPR is: Klass Gartenpflege, Max Mustermann, Musterstraße 1, 12345 Musterstadt."}
            </p>
          </div>
          <div>
            <h2 className="font-bold text-charcoal-800 mb-2">
              {lang === "de" ? "2. Erhebung von Daten" : "2. Data collection"}
            </h2>
            <p>
              {lang === "de"
                ? "Diese Website erhebt keine personenbezogenen Daten außer im Fall einer direkten Kontaktaufnahme per E-Mail oder Telefon."
                : "This website does not collect personal data except in the case of direct contact via email or phone."}
            </p>
          </div>
          <div>
            <h2 className="font-bold text-charcoal-800 mb-2">
              {lang === "de" ? "3. Kontakt" : "3. Contact"}
            </h2>
            <p>
              {lang === "de"
                ? "Bei Fragen zum Datenschutz wenden Sie sich an: info@klass-garten.de"
                : "For data protection queries contact: info@klass-garten.de"}
            </p>
          </div>
          <p className="text-charcoal-700/50 italic text-xs">
            {lang === "de"
              ? "* Platzhalter — bitte mit vollständiger Datenschutzerklärung ersetzen."
              : "* Placeholder — please replace with a complete privacy policy."}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function DatenschutzPage() {
  return (
    <LanguageProvider>
      <DatenschutzContent />
    </LanguageProvider>
  );
}
