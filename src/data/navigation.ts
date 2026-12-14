export const SITE_LINKS = {
  chandigarhWhatsapp: 'https://chat.whatsapp.com/FQkgxEyH1TSIMlEMA9A0lr',
  puneWhatsapp: 'https://chat.whatsapp.com/E98e6Ji6vpAL8cXIqaB28U',
  instagram: 'https://www.instagram.com/tabletopsocials/',
  chandigarhLocalArticle:
    'https://www.chandigarhlocal.com/where-strangers-become-teammates-tabletop-socials/',
  chandigarhLocalPodcast:
    'https://open.spotify.com/episode/4NlHSCovYRICXBEcSooNX7',
  liveSite: 'https://www.tabletopsocials.in/',
} as const;

export interface NavItem {
  label: string;
  to: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'Experiences', to: '/#experiences' },
  { label: 'Events', to: '/events' },
  { label: 'Community', to: '/community' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];
