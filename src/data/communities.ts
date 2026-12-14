import { ASSETS } from '../lib/assets';
import { SITE_LINKS } from './navigation';
import type { CommunityChapter } from '../types';

export const COMMUNITIES: CommunityChapter[] = [
  {
    id: 'chandigarh',
    city: 'Chandigarh',
    eyebrow: 'Chandigarh & Tri-City',
    title: 'Chandigarh Community',
    homeSummary:
      'Join a welcoming local community, discover meetups across Sector 35, Panchkula, and Mohali, and connect with people across the city.',
    fullDescription:
      'A welcoming community for tabletop gamers, beginners, and experienced players across Sector 35, Panchkula, and Mohali. Activities include board games, card games, RPGs, pickleball, badminton, musical jams, and hill trips.',
    ctaHome: 'Join Chandigarh Community',
    ctaFull: 'Join Chandigarh WhatsApp',
    whatsappUrl: SITE_LINKS.chandigarhWhatsapp,
    image: ASSETS.communityChandigarh,
    imageAlt: 'Chandigarh Tabletop Socials community group',
    accent: 'secondary',
  },
  {
    id: 'pune',
    city: 'Pune',
    eyebrow: 'Pune Chapter',
    title: 'Pune Community',
    homeSummary:
      'Discover game nights in Baner, Koregaon Park, and Viman Nagar, plus social gatherings and new friendships in Pune.',
    fullDescription:
      'A growing hub across Baner, Koregaon Park, and Viman Nagar with regular tabletop meetups, board games, card games, RPGs, welcoming hosts, Garba workshops, cricket, and Bhimashankar trips.',
    ctaHome: 'Join Pune Community',
    ctaFull: 'Join Pune WhatsApp',
    whatsappUrl: SITE_LINKS.puneWhatsapp,
    image: ASSETS.communityPune,
    imageAlt: 'Pune Tabletop Socials board game evening',
    accent: 'primary',
  },
];
