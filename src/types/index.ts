export type CityName = 'Chandigarh' | 'Pune';

export type EventCategory = 'board-games' | 'pickleball' | 'creative';

export interface TicketTier {
  id: string;
  name: string;
  price: number;
  serviceFee: number;
  note?: string;
}

export interface EventItem {
  slug: string;
  title: string;
  city: CityName;
  cityBadge: string;
  category: EventCategory;
  status: 'upcoming' | 'past';
  dateLabel: string;
  shortDateLabel: string;
  timeDateDetail: string;
  venue: string;
  shortVenue: string;
  summary: string;
  description: string;
  priceLabel: string;
  priceHighlight?: 'secondary' | 'default';
  image: string;
  imageAlt: string;
  organiserChapter: string;
  whatsappUrl: string;
  externalBookingUrl: string;
  tickets: TicketTier[];
  featuredOnHome?: boolean;
}

export interface ExperienceItem {
  id: string;
  title: string;
  shortTitle?: string;
  description: string;
  ctaLabel: string;
  to: string;
  image: string;
  imageAlt: string;
}

export interface CommunityChapter {
  id: string;
  city: CityName;
  eyebrow: string;
  title: string;
  homeSummary: string;
  fullDescription: string;
  ctaHome: string;
  ctaFull: string;
  whatsappUrl: string;
  image: string;
  imageAlt: string;
  accent: 'secondary' | 'primary';
}

export interface GalleryPhoto {
  id: string;
  caption: string;
  shortLabel?: string;
  src: string;
  alt: string;
  spanLarge?: boolean;
}

export interface PressItem {
  id: string;
  source: string;
  sourceHome: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  accent: 'primary' | 'secondary';
  icon: 'external' | 'headphones';
}

export interface CatanRuleStep {
  step: string;
  title: string;
  description: string;
  bullets: string[];
}

export interface CatanStrategyTip {
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
