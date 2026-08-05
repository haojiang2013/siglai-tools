export interface Tool {
  id: string;
  name: string;
  domain: string;
  origin: 'br' | 'pt' | 'af' | 'global';
  originLabel: string;
  categories: string[];
  stars: number;
  starsTotal: number;
  rating: number;
  price: string;
  priceSub?: string;
  lang: string;
  free: boolean;
  desc: string;
  platforms: string[];
  websiteUrl?: string;
  pros?: string[];
  cons?: string[];
  bestFor?: string[];
  faq?: { q: string; a: string }[];
  pricingTiers?: { name: string; price: string; features: string[] }[];
  howToUse?: { step: number; title: string; desc: string }[];
}

export type OriginTag = 'tag-br' | 'tag-pt' | 'tag-af' | 'tag-global';
