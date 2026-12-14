import { SITE_LINKS } from './navigation';
import type { PressItem } from '../types';

export const PRESS_ITEMS: PressItem[] = [
  {
    id: 'chandigarh-local-article',
    source: 'Chandigarh Local',
    sourceHome: 'Chandigarh Local · Feature Article',
    title: 'Where Strangers Become Teammates',
    description:
      'In a world filled with endless scrolling, short attention spans, and surface-level conversations, something quietly began to disappear — real human connection.',
    ctaLabel: 'Read Now',
    href: SITE_LINKS.chandigarhLocalArticle,
    accent: 'primary',
    icon: 'external',
  },
  {
    id: 'chandigarh-local-podcast',
    source: 'Chandigarh Local Podcast',
    sourceHome: 'Chandigarh Local Podcast · Spotify',
    title: 'Why Board Games are making a comeback?',
    description:
      'We sit down with the founder of Tabletop Socials to explore how board games are bringing people together and building a thriving community of players.',
    ctaLabel: 'Listen Now',
    href: SITE_LINKS.chandigarhLocalPodcast,
    accent: 'secondary',
    icon: 'headphones',
  },
];
