export interface Service {
  slug: string;
  legacyPath: string;
  title: string;
  eyebrow: string;
  summary: string;
  detail: string;
  signs: string[];
  carePath: string[];
}
export interface Location {
  slug: string;
  city: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
}
export interface Article { slug: string; title: string; date: string; summary: string; }
export interface ReviewSignal { source: string; label: string; value: string; detail: string; url: string; }
export interface SiteData {
  doctor: { name: string; title: string; phone: string; email: string; primaryAddress: string; fee: string; profileUrl: string; practoUrl: string };
  credentials: string[];
  memberships: string[];
  services: Service[];
  locations: Location[];
  articles: Article[];
  reviews: ReviewSignal[];
}
export interface InquiryPayload { name: string; phone: string; email?: string; concern: string; preferredLocation: string; message?: string; }
