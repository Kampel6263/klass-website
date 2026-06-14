import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/context/LanguageContext";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Klass Gartenpflege — Professionelle Gartenpflege",
  description:
    "Klass bietet professionelles Rasenmähen, Heckenschnitt und Gartenpflege in Ihrer Region. Zuverlässig, sauber, fair.",
  openGraph: {
    title: "Klass Gartenpflege",
    description: "Professionelle Gartenpflege — zuverlässig, sauber, fair.",
    locale: "de_DE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className={plusJakarta.variable}>
      <body className="font-sans">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
