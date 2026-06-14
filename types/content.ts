export interface HeroContent {
  tagline: string;
  headline: string;
  subheadline: string;
  ctaCall: string;
  ctaWhatsapp: string;
  ctaQuote: string;
  phone: string;
  whatsappNumber: string;
}

export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface ServicesContent {
  sectionLabel: string;
  headline: string;
  items: Service[];
}

export interface WhyItem {
  icon: string;
  title: string;
  description: string;
}

export interface WhyContent {
  sectionLabel: string;
  headline: string;
  items: WhyItem[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ProcessContent {
  sectionLabel: string;
  headline: string;
  steps: ProcessStep[];
}

export interface GalleryContent {
  sectionLabel: string;
  headline: string;
  subheadline: string;
  beforeLabel: string;
  afterLabel: string;
}

export interface ServiceAreaContent {
  sectionLabel: string;
  headline: string;
  description: string;
  areas: string[];
  note: string;
}

export interface Review {
  name: string;
  location: string;
  rating: number;
  text: string;
}

export interface ReviewsContent {
  sectionLabel: string;
  headline: string;
  items: Review[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQContent {
  sectionLabel: string;
  headline: string;
  items: FAQItem[];
}

export interface ContactContent {
  sectionLabel: string;
  headline: string;
  subheadline: string;
  phone: string;
  email: string;
  phoneLabel: string;
  emailLabel: string;
  whatsappLabel: string;
  whatsappNumber: string;
  hoursLabel: string;
  hours: string;
  quoteButtonLabel: string;
}

export interface FooterContent {
  tagline: string;
  phone: string;
  email: string;
  impressumLabel: string;
  datenschutzLabel: string;
  copyright: string;
  navLabel: string;
  navLinks: { label: string; href: string }[];
}

export interface SiteContent {
  hero: HeroContent;
  services: ServicesContent;
  why: WhyContent;
  process: ProcessContent;
  gallery: GalleryContent;
  serviceArea: ServiceAreaContent;
  reviews: ReviewsContent;
  faq: FAQContent;
  contact: ContactContent;
  footer: FooterContent;
}

export type Language = "de" | "en";
