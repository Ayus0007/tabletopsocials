import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Compass,
  MessagesSquare,
  Store,
  Trophy,
  Users,
} from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Reveal } from '../components/animations/Reveal';
import { ParallaxImage } from '../components/animations/ParallaxImage';
import { ParallaxLayer } from '../components/animations/ParallaxLayer';
import { GalleryLightbox } from '../components/sections/GalleryLightbox';
import { ASSETS } from '../lib/assets';
import { ABOUT_GALLERY_PHOTOS, ARCHIVE_EXPERIENCE_TAGS } from '../data/gallery';
import { PRESS_ITEMS } from '../data/press';
import type { GalleryPhoto } from '../types';

export function AboutPage() {
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);
  const location = useLocation();

  useEffect(() => {
    document.title = 'About Us — Tabletop Socials';
  }, []);

  useEffect(() => {
    if (location.hash === '#gallery') {
      const el = document.getElementById('gallery');
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 80);
      }
    }
  }, [location.hash]);

  const growthItems = [
    {
      icon: Compass,
      color: 'text-light-primary',
      text: 'Launch regular events in additional neighbourhoods and cities.',
    },
    {
      icon: Store,
      color: 'text-light-secondary',
      text: 'Partner with local cafés, game stores, and community spaces.',
    },
    {
      icon: Users,
      color: 'text-light-tertiary',
      text: 'Train volunteer hosts to welcome newcomers and teach games.',
    },
    {
      icon: Trophy,
      color: 'text-light-primary',
      text: 'Organise themed nights, tournaments, and learn-to-play sessions.',
    },
    {
      icon: MessagesSquare,
      color: 'text-light-secondary',
      text: 'Build online spaces to connect members between events.',
    },
  ];

  return (
    <Layout>
      <main className="flex-1 w-full max-w-[1240px] mx-auto px-gutter-md md:px-gutter-lg py-section-sm flex flex-col gap-section-sm">
        {/* Story & Philosophy */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <Reveal className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-light-primary">
              About Us
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              Safe, Welcoming Tables Where Everyone Belongs.
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant">
              Tabletop Socials is a welcoming community for tabletop gamers and social explorers of all levels. We host regular events where people can meet, play, and make new friends.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Whether you are into board games, card games, RPGs, pickleball, creative workshops, or weekend trips, this is a space to connect, learn new things, and unwind in a friendly, inclusive environment.
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6 rounded-xl overflow-hidden border border-light-outline-variant shadow-sm h-80">
            <ParallaxImage
              src={ASSETS.aboutCoffeeConnection}
              alt="Positive energy and coffee connections at Tabletop Socials"
              className="w-full h-full"
              speed={22}
              loading="eager"
            />
          </Reveal>
        </section>

        {/* Our Growth Plan */}
        <Reveal>
          <section className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs max-w-2xl">
              <span className="font-label text-label-md uppercase text-light-secondary">
                Our Growth Plan
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Growing Strong, Local Communities
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                As we grow, our focus stays the same: safe, welcoming tables where everyone can play, connect, and belong.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
              {growthItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.text}
                    className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-gutter-lg flex items-start gap-gutter-sm"
                  >
                    <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${item.color}`} aria-hidden="true" />
                    <p className="font-body text-body-md text-light-on-surface">
                      {item.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </Reveal>

        {/* Documented 44-Image Gallery Archive */}
        <section id="gallery" className="flex flex-col gap-gutter-lg">
          <Reveal className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-light-tertiary">
              44-Moment Archive
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Community Gallery
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Highlights from our 44 documented gatherings across Chandigarh and Pune.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            {ABOUT_GALLERY_PHOTOS.map((photo, idx) => (
              <ParallaxLayer key={photo.id} offset={idx % 2 === 0 ? 12 : 20} className="h-full">
                <button
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  className="group bg-light-surface-container-lowest rounded-lg border border-light-outline-variant overflow-hidden text-left hover:-translate-y-0.5 hover:shadow-sm transition-all duration-state-change w-full h-full"
                >
                <div className="h-44 overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                  />
                </div>
                <div className="p-gutter-sm font-body text-body-sm text-light-on-surface">
                  {photo.caption}
                </div>
                </button>
              </ParallaxLayer>
            ))}
          </div>

          <div className="bg-light-surface-container-low rounded-lg border border-light-outline-variant p-gutter-lg">
            <h3 className="font-headline text-title-md text-light-on-surface mb-gutter-sm">
              Documented Experiences in the Full Archive
            </h3>
            <div className="flex flex-wrap gap-gutter-xs">
              {ARCHIVE_EXPERIENCE_TAGS.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-label-md text-light-on-surface"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Press & Media */}
        <section className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Press &amp; Media
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {PRESS_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`bg-light-surface-container-low rounded-lg border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-xs transition-colors ${
                  item.accent === 'primary'
                    ? 'hover:border-light-primary'
                    : 'hover:border-light-secondary'
                }`}
              >
                <span
                  className={`font-label text-label-md uppercase ${
                    item.accent === 'primary'
                      ? 'text-light-primary'
                      : 'text-light-secondary'
                  }`}
                >
                  {item.source}
                </span>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  {item.title}
                </h3>
                <span
                  className={`font-label text-label-md pt-1 ${
                    item.accent === 'primary'
                      ? 'text-light-primary'
                      : 'text-light-secondary'
                  }`}
                >
                  {item.ctaLabel} →
                </span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <GalleryLightbox
        photo={lightboxPhoto}
        onClose={() => setLightboxPhoto(null)}
      />
    </Layout>
  );
}
