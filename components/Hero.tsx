"use client";

import { useLang } from "@/context/LanguageContext";

export function Hero() {
  const { content } = useLang();
  const h = content.hero;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-forest-800 via-forest-700 to-forest-600 overflow-hidden pt-16"
    >
      {/* Decorative circles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-forest-500/20" />
        <div className="absolute bottom-0 -left-24 w-72 h-72 rounded-full bg-forest-900/30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-forest-500/10" />
      </div>

      {/* Leaf pattern overlay */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text */}
        <div>
          <span className="inline-block bg-forest-500/30 text-forest-100 text-sm font-semibold px-3 py-1 rounded-full mb-6 tracking-wide uppercase">
            {h.tagline}
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            {h.headline}
          </h1>
          <p className="text-forest-100 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl">
            {h.subheadline}
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href={`tel:${h.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 bg-white text-forest-700 font-bold px-6 py-3.5 rounded-xl shadow-lg hover:bg-beige-50 transition-colors text-base"
            >
              <PhoneIcon /> {h.ctaCall}
            </a>
            <a
              href={`https://wa.me/${h.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-6 py-3.5 rounded-xl shadow-lg transition-colors text-base"
            >
              <WhatsAppIcon /> {h.ctaWhatsapp}
            </a>
            <a
              href={`mailto:info@klass-garten.de?subject=Angebotsanfrage`}
              className="inline-flex items-center gap-2 border-2 border-white/60 text-white font-bold px-6 py-3.5 rounded-xl hover:bg-white/10 transition-colors text-base"
            >
              <QuoteIcon /> {h.ctaQuote}
            </a>
          </div>

          {/* Phone number display */}
          <p className="mt-8 text-forest-200 text-sm">
            <span className="mr-2">📞</span>
            <a href={`tel:${h.phone.replace(/\s/g, "")}`} className="hover:text-white transition-colors font-medium">
              {h.phone}
            </a>
          </p>
        </div>

        {/* Visual card */}
        <div className="hidden lg:flex justify-center">
          <div className="relative w-80 h-80">
            <div className="absolute inset-0 bg-forest-500/20 rounded-3xl rotate-6" />
            <div className="absolute inset-0 bg-forest-400/20 rounded-3xl -rotate-3" />
            <div className="relative bg-forest-600/40 backdrop-blur border border-forest-400/30 rounded-3xl p-8 flex flex-col gap-5">
              {[
                { icon: "🌿", label: content.services.items[0].title },
                { icon: "✂️", label: content.services.items[1].title },
                { icon: "🍂", label: content.services.items[2].title },
                { icon: "🔄", label: content.services.items[4].title },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 bg-white/10 rounded-xl px-4 py-3">
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-white font-medium">{item.label}</span>
                  <span className="ml-auto text-green-400">✓</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-forest-200 animate-bounce">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  );
}

function PhoneIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function QuoteIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  );
}
