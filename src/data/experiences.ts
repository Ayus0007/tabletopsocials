import { ASSETS } from '../lib/assets';
import type { ExperienceItem } from '../types';

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'board-games',
    title: 'Board Games',
    description:
      'Social game nights, strategy games, card games, RPGs, and beginner-friendly host-led sessions.',
    ctaLabel: 'See Game Nights',
    to: '/events?category=board-games',
    image: ASSETS.expBoardGames,
    imageAlt: 'Social board game evening at a cafe',
  },
  {
    id: 'pickleball',
    title: 'Pickleball',
    description:
      'Friendly outdoor court sessions designed for all skill levels, fitness, and easy social interaction.',
    ctaLabel: 'Browse Court Sessions',
    to: '/events?category=pickleball',
    image: ASSETS.expPickleball,
    imageAlt: 'Friendly pickleball session on an outdoor court',
  },
  {
    id: 'community-trips',
    title: 'Community Trips',
    description:
      'Shared day outings and weekend getaways like Chail, Bir Billing, and Bhimashankar with fellow members.',
    ctaLabel: 'Explore Trip Updates',
    to: '/community',
    image: ASSETS.expCommunityTrips,
    imageAlt: 'Friends crossing a stream together during a community trip',
  },
  {
    id: 'creative',
    title: 'Creative Experiences',
    shortTitle: 'Creative',
    description:
      'Canvas painting, pottery, fridge-magnet art, and hands-on craft nights in warm local venues.',
    ctaLabel: 'View Creative Events',
    to: '/events?category=creative',
    image: ASSETS.expCreative,
    imageAlt: 'People painting canvases at a cozy evening workshop',
  },
  {
    id: 'music-social',
    title: 'Music & Social Events',
    description:
      'Musical jamming evenings, low-pressure movie nights, and casual cafe mixers for effortless conversation.',
    ctaLabel: 'Join Community Circle',
    to: '/community',
    image: ASSETS.expMusic,
    imageAlt: 'Friends enjoying an acoustic music jam in a warm cafe',
  },
  {
    id: 'workshops-special',
    title: 'Workshops & Special Events',
    description:
      'Beginner dance workshops, Garba nights, Secret Hitler championships, badminton, and seasonal specials.',
    ctaLabel: 'Discover Specials',
    to: '/events',
    image: ASSETS.expWorkshops,
    imageAlt: 'Beginner-friendly dance workshop and social',
  },
];
