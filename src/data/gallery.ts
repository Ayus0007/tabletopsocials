import { ASSETS } from '../lib/assets';
import type { GalleryPhoto } from '../types';

export const HOME_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'baner-board-games',
    caption: 'Board Games — Baner, Pune',
    shortLabel: 'Board Games — Baner, Pune',
    src: ASSETS.galleryBoardGamesBaner,
    alt: 'Board Games — Baner, Pune',
    spanLarge: true,
  },
  {
    id: 'chail-trip',
    caption: 'Chail Trip — Chandigarh',
    shortLabel: 'Chail Trip — Chandigarh',
    src: ASSETS.galleryChailTrip,
    alt: 'Chail Trip — Chandigarh',
  },
  {
    id: 'pickleball',
    caption: 'Pickleball — Chandigarh & Pune',
    shortLabel: 'Pickleball — Chandigarh',
    src: ASSETS.galleryPickleball,
    alt: 'Pickleball — Chandigarh & Pune',
  },
  {
    id: 'coffee-connection',
    caption: 'Coffee + Connection — Chandigarh',
    shortLabel: 'Cafe Meetup — Chandigarh',
    src: ASSETS.galleryCoffeeConnection,
    alt: 'Coffee + Connection — Chandigarh',
  },
  {
    id: 'bir-billing',
    caption: 'Community Gathering — Chandigarh',
    shortLabel: 'Bir Billing Trip — Chandigarh',
    src: ASSETS.galleryBirBilling,
    alt: 'Community Gathering — Chandigarh',
  },
];

export const ABOUT_GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'about-baner',
    caption: 'Board Games — Baner, Pune',
    src: ASSETS.eventBoardGamesPune,
    alt: 'Board Games — Baner, Pune',
  },
  {
    id: 'about-chail',
    caption: 'Chail Trip — Chandigarh',
    src: ASSETS.expCommunityTrips,
    alt: 'Chail Trip — Chandigarh',
  },
  {
    id: 'about-bir',
    caption: 'Bir Billing Trip — Chandigarh',
    src: ASSETS.communityChandigarh,
    alt: 'Bir Billing Trip — Chandigarh',
  },
  {
    id: 'about-pickleball',
    caption: 'Pickleball — Chandigarh & Pune',
    src: ASSETS.expPickleball,
    alt: 'Pickleball — Chandigarh & Pune',
  },
];

export const ARCHIVE_EXPERIENCE_TAGS: string[] = [
  'CATAN Learn & Play (Pune)',
  'Secret Hitler Championship (Chandigarh)',
  'Cricket & Garba Workshop (Pune)',
  'BOTC Event (Pune)',
  "Badminton & Kids' Board Games (Chandigarh)",
  'Mental Health Awareness Event',
  'Bhimashankar Trip (Pune)',
  'Musical Jamming (Chandigarh)',
];
