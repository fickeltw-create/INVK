export type Lang = 'fr' | 'nl' | 'en';

export type RoutePath =
  | '/'
  | '/about'
  | '/services'
  | '/services/transport'
  | '/services/it'
  | '/services/real-estate'
  | '/cases'
  | '/insights'
  | '/contact'
  | '/legal'
  | '/privacy'
  | '/cookies';

export type ServiceSlug = 'transport' | 'it' | 'real-estate';

export interface NavLabels {
  home: string;
  about: string;
  services: string;
  cases: string;
  insights: string;
  modura: string;
  contact: string;
}

export interface ServiceOfferItem {
  title: string;
  description: string;
  deliverable: string;
}

export interface ServiceDetailContent {
  slug: ServiceSlug;
  path: RoutePath;
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  heroSummary: string;
  overviewDescription: string;
  image: string;
  imageAlt: string;
  /** Example offers — to be confirmed with the client before production launch */
  offers: ServiceOfferItem[];
  benefits: { value: string; label: string }[];
  faqIds: string[];
  ctaLabel: string;
}

export interface CaseStudy {
  id: string;
  sector: ServiceSlug;
  sectorLabel: string;
  year: string;
  location: string;
  title: string;
  challenge: string;
  solution: string;
  result: string;
  metric: string;
  metricLabel: string;
  image: string;
  imageAlt: string;
}

export interface InsightArticle {
  id: string;
  sector: ServiceSlug;
  sectorLabel: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  paragraphs: string[];
  image: string;
  imageAlt: string;
}

export interface TeamMember {
  /** Placeholder role/name slots — confirm final names and photos with the client */
  name: string;
  role: string;
  bio: string;
  focus: string;
  image?: string;
  initials: string;
}
