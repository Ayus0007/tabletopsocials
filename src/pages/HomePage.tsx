import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  Handshake,
  Headphones,
  MessageSquare,
  Puzzle,
  UserPlus,
} from 'lucide-react';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Reveal } from '../components/animations/Reveal';
import { ParallaxImage } from '../components/animations/ParallaxImage';
import { ParallaxLayer } from '../components/animations/ParallaxLayer';
import { StaggerGroup, StaggerItem } from '../components/animations/StaggerGroup';
import { ExperienceCard } from '../components/cards/ExperienceCard';
import { EventCard } from '../components/cards/EventCard';
import { GalleryLightbox } from '../components/sections/GalleryLightbox';
import { ContactSection } from '../components/sections/ContactSection';
import { ASSETS } from '../lib/assets';
import { EXPERIENCES } from '../data/experiences';
import { EVENTS } from '../data/events';
import { COMMUNITIES } from '../data/communities';
import { HOME_GALLERY_PHOTOS } from '../data/gallery';
import { PRESS_ITEMS } from '../data/press';
import type { CityName, GalleryPhoto } from '../types';

gsap.registerPlugin(ScrollTrigger);

export function HomePage() {
  const [cityFilter, setCityFilter] = useState<'all' | CityName>('all');
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhoto | null>(null);
  const heroBgRef = useRef<HTMLImageElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLDivElement>(null);
  const overlapPrimaryRef = useRef<HTMLDivElement>(null);
  const overlapSecondaryRef = useRef<HTMLDivElement>(null);
  const aboutContainerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const location = useLocation();

  useEffect(() => {
    document.title = 'Tabletop Socials — Play. Connect. Unwind.';
  }, []);

  useEffect(() => {
    if (location.hash) {
      const target = document.querySelector(location.hash);
      if (target) {
        setTimeout(() => {
          target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
        }, 60);
      }
    }
  }, [location.hash, prefersReduced]);

  // GSAP ScrollTrigger parallax for Hero background and overlapping About photos
  useEffect(() => {
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      if (heroBgRef.current && heroSectionRef.current) {
        gsap.fromTo(
          heroBgRef.current,
          { y: 0, scale: 1.05 },
          {
            y: 72,
            scale: 1.13,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      }

      if (heroCopyRef.current && heroSectionRef.current) {
        gsap.fromTo(
          heroCopyRef.current,
          { y: 0 },
          {
            y: -28,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSectionRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      }

      if (aboutContainerRef.current && overlapPrimaryRef.current && overlapSecondaryRef.current) {
        gsap.fromTo(
          overlapPrimaryRef.current,
          { y: 22 },
          {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: aboutContainerRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
        gsap.fromTo(
          overlapSecondaryRef.current,
          { y: 40, rotate: 2 },
          {
            y: -44,
            rotate: -1.5,
            ease: 'none',
            scrollTrigger: {
              trigger: aboutContainerRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, [prefersReduced]);

  const homeEvents = EVENTS.filter((ev) => ev.featuredOnHome).filter(
    (ev) => cityFilter === 'all' || ev.city === cityFilter
  );

  const whyPillars = [
    {
      icon: UserPlus,
      color: 'text-light-primary',
      title: 'Come Solo',
      description: "You don't need a group to have a good time.",
    },
    {
      icon: Puzzle,
      color: 'text-light-secondary',
      title: 'Play Something',
      description: 'Games give everyone an easy reason to interact.',
    },
    {
      icon: Handshake,
      color: 'text-light-tertiary',
      title: 'Meet Naturally',
      description: 'No forced networking. No awkward introductions.',
    },
    {
      icon: BookOpen,
      color: 'text-light-primary',
      title: 'Leave With Stories',
      description: 'And maybe a few new friends!',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      {/* SECTION 1: HERO WITH FLOATING NAVIGATION */}
      <header className="w-full max-w-[1240px] mx-auto px-gutter-md md:px-gutter-lg pt-gutter-md md:pt-gutter-lg">
        <div
          ref={heroSectionRef}
          className="relative rounded-lg md:rounded-xl overflow-hidden bg-light-inverse-surface min-h-[540px] md:min-h-[620px] flex flex-col justify-between p-gutter-md md:p-gutter-xl shadow-lg"
        >
          <img
            ref={heroBgRef}
            src={ASSETS.heroCafe}
            alt="Friends laughing and playing board games together at a warm wooden cafe table"
            className="absolute inset-0 w-full h-full object-cover will-change-transform"
          />
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-dark-surface/95 via-dark-surface/80 to-dark-surface/40" />

          <Navbar embeddedInHero />

          {/* Hero Content */}
          <div ref={heroCopyRef} className="relative z-10 will-change-transform">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.2, 0, 0, 1] }}
              className="max-w-2xl py-gutter-lg md:py-gutter-xl flex flex-col gap-gutter-sm md:gap-gutter-md"
            >
            <span className="self-start px-3 py-1 rounded-full bg-dark-surface/80 font-label text-label-sm md:text-label-md uppercase text-light-inverse-on-surface">
              Chandigarh &amp; Pune Social Community
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              PLAY.
              <br />
              CONNECT.
              <br />
              UNWIND.
            </h1>
            <p className="font-headline text-title-md md:text-title-lg text-light-inverse-on-surface">
              Good games. Great people. Real connections.
            </p>
            <p className="font-body text-body-sm md:text-body-lg text-light-inverse-on-surface/95 max-w-prose text-pretty">
              From board game nights to pickleball, creative experiences and community trips, discover new ways to meet people and make memories.
            </p>
            <p className="font-label text-label-md md:text-label-lg text-light-inverse-on-surface">
              Come solo or bring your friends!
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm md:gap-gutter-md pt-gutter-xs md:pt-gutter-sm">
              <Link
                to="/events"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
              >
                <span>Explore Events</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
              <Link
                to="/community"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded-full bg-light-surface-container-lowest text-light-on-surface font-label text-label-lg hover:bg-light-surface-container-low transition-colors duration-state-change"
              >
                <span>Join Our Community</span>
              </Link>
            </div>
            </motion.div>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col gap-section-sm md:gap-section-lg py-section-sm md:py-section-lg">
        {/* SECTION 2: INTRODUCTION / ABOUT (OVERLAPPING PHOTO COMPOSITION) */}
        <section className="w-full max-w-[1240px] mx-auto px-gutter-md md:px-gutter-lg">
          <div
            ref={aboutContainerRef}
            className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center"
          >
            <div className="lg:col-span-6 relative pb-8 md:pb-10 pr-4 md:pr-6">
              <div
                ref={overlapPrimaryRef}
                className="rounded-lg md:rounded-xl overflow-hidden border border-light-outline-variant shadow-ambient bg-light-surface-container-lowest will-change-transform"
              >
                <img
                  src={ASSETS.aboutBoardGame}
                  alt="People gathered around a wooden cafe table playing a board game together"
                  loading="lazy"
                  className="w-full h-56 sm:h-72 md:h-80 object-cover transition-transform duration-surface-enter hover:scale-[1.03]"
                />
              </div>
              <div
                ref={overlapSecondaryRef}
                className="w-36 sm:w-52 md:w-60 rounded-md md:rounded-lg overflow-hidden border-2 md:border-4 border-light-surface shadow-lg absolute -bottom-1 md:-bottom-2 right-0 bg-light-surface-container-lowest will-change-transform"
              >
                <img
                  src={ASSETS.aboutCoffeeConnection}
                  alt="Friends smiling over coffee at a Tabletop Socials cafe meetup"
                  loading="lazy"
                  className="w-full h-28 sm:h-40 md:h-44 object-cover transition-transform duration-surface-enter hover:scale-[1.04]"
                />
              </div>
            </div>

            <ParallaxLayer offset={16} className="lg:col-span-6">
              <Reveal className="flex flex-col gap-gutter-md lg:pl-gutter-lg">
              <span className="font-label text-label-md uppercase text-light-primary">
                About Tabletop Socials
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                More Than Just Games.
              </h2>
              <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
                Tabletop Socials brings people together through shared experiences, creating a welcoming space where strangers become teammates and new friendships begin.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
                Whether it is your first time rolling dice at a cafe table or you are joining a weekend pickleball rally or mountain trip, our hosts make sure nobody sits on the sidelines.
              </p>
              <div className="pt-gutter-xs md:pt-gutter-sm">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-gutter-sm font-label text-label-lg text-light-primary hover:underline"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Link>
              </div>
              </Reveal>
            </ParallaxLayer>
          </div>
        </section>

        {/* SECTION 3: EXPLORE EXPERIENCES */}
        <section
          id="experiences"
          className="w-full max-w-[1240px] mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl"
        >
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-light-secondary">
                Explore Experiences
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Find Your Kind of Fun.
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              Our community gathers across six kinds of real-world experiences in Chandigarh and Pune.
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md md:gap-gutter-lg items-stretch">
            {EXPERIENCES.map((exp, idx) => (
              <StaggerItem key={exp.id} className="h-full">
                <ParallaxLayer offset={idx % 3 === 1 ? 22 : 12} className="h-full">
                  <ExperienceCard experience={exp} />
                </ParallaxLayer>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </section>

        {/* SECTION 4: UPCOMING EVENTS */}
        <section className="w-full bg-light-surface-container-low py-section-sm md:py-section-lg border-y border-light-outline-variant">
          <div className="max-w-[1240px] mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
            <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-md uppercase text-light-primary">
                  Upcoming Events
                </span>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                  What&apos;s Happening Next?
                </h2>
              </div>
              <Link
                to="/events"
                className="inline-flex items-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface transition-colors duration-state-change self-start md:self-auto"
              >
                <span>Explore All Events</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Reveal>

            {/* City Filter Pills */}
            <div
              className="flex items-center gap-gutter-sm overflow-x-auto pb-1"
              role="group"
              aria-label="Filter upcoming events"
            >
              {(['all', 'Chandigarh', 'Pune'] as const).map((city) => {
                const active = cityFilter === city;
                return (
                  <button
                    key={city}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCityFilter(city)}
                    className={`shrink-0 px-gutter-md py-2 rounded-full font-label text-label-md transition-colors duration-state-change ${
                      active
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface'
                    }`}
                  >
                    {city === 'all' ? 'All Cities' : city}
                  </button>
                );
              })}
            </div>

            {/* Event Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
              {homeEvents.map((ev, idx) => (
                <ParallaxLayer key={ev.slug} offset={idx % 2 === 0 ? 14 : 24} className="h-full">
                  <EventCard event={ev} showMoreInfoButton />
                </ParallaxLayer>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: WHY TABLETOP SOCIALS? */}
        <section className="w-full max-w-[1240px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <Reveal className="lg:col-span-5 flex flex-col gap-gutter-md">
              <span className="font-label text-label-md uppercase text-light-secondary">
                Why Tabletop Socials?
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
                Not Just an Event. A Way to Meet People.
              </h2>
              <div className="rounded-xl overflow-hidden border border-light-outline-variant shadow-sm mt-gutter-sm h-64">
                <ParallaxImage
                  src={ASSETS.whyCommunityGroup}
                  alt="Smiling Tabletop Socials community group in Chandigarh"
                  className="w-full h-full"
                  speed={18}
                />
              </div>
            </Reveal>

            <StaggerGroup className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md md:gap-gutter-lg">
              {whyPillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <StaggerItem key={pillar.title}>
                    <div className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-xs h-full transition-all duration-state-change hover:-translate-y-0.5 hover:shadow-sm">
                      <Icon className={`w-7 h-7 ${pillar.color}`} aria-hidden="true" />
                      <h3 className="font-headline text-title-lg text-light-on-surface mt-1">
                        {pillar.title}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {pillar.description}
                      </p>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerGroup>
          </div>
        </section>

        {/* SECTION 6: CITY COMMUNITIES */}
        <section className="w-full max-w-[1240px] mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
          <Reveal className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-light-primary">
              City Communities
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Your City. Your People.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {COMMUNITIES.map((chapter, idx) => (
              <ParallaxLayer key={chapter.id} offset={idx === 0 ? 14 : 24} className="h-full">
                <Reveal className="h-full">
                  <div className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-lg h-full">
                  <div className="flex flex-col gap-gutter-sm">
                    <span
                      className={`font-label text-label-md uppercase ${
                        chapter.accent === 'secondary'
                          ? 'text-light-secondary'
                          : 'text-light-primary'
                      }`}
                    >
                      {chapter.eyebrow}
                    </span>
                    <h3 className="font-headline text-headline-md text-light-on-surface">
                      {chapter.city}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {chapter.homeSummary}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-gutter-sm">
                    <a
                      href={chapter.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-full font-label text-label-lg transition-all duration-state-change ${
                        chapter.accent === 'secondary'
                          ? 'bg-light-secondary text-light-on-secondary hover:opacity-90'
                          : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                      }`}
                    >
                      <MessageSquare className="w-5 h-5" aria-hidden="true" />
                      <span>{chapter.ctaHome}</span>
                    </a>
                    <Link
                      to="/community"
                      className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary px-3 py-2"
                    >
                      Explore Chapter →
                    </Link>
                  </div>
                </div>
                </Reveal>
              </ParallaxLayer>
            ))}
          </div>
        </section>

        {/* SECTION 7: COMMUNITY GALLERY */}
        <section className="w-full max-w-[1240px] mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md uppercase text-light-tertiary">
                Community Gallery
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Real People. Real Moments.
              </h2>
            </div>
            <Link
              to="/about#gallery"
              className="font-label text-label-lg text-light-primary hover:underline"
            >
              View Full 44-Photo Archive →
            </Link>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md">
            {HOME_GALLERY_PHOTOS.map((photo, idx) => (
              <ParallaxLayer
                key={photo.id}
                offset={photo.spanLarge ? 12 : idx % 2 === 0 ? 20 : 14}
                className={
                  photo.spanLarge
                    ? 'col-span-2 row-span-2 min-h-[260px] md:min-h-[280px]'
                    : 'h-40 md:h-44'
                }
              >
                <button
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  className="group relative rounded-lg overflow-hidden text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary w-full h-full"
                >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-surface-enter"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-surface/85 via-transparent to-transparent flex items-end p-gutter-sm md:p-gutter-md">
                  <span
                    className={`font-label text-light-on-primary ${
                      photo.spanLarge ? 'text-label-md' : 'text-label-sm'
                    }`}
                  >
                    {photo.shortLabel ?? photo.caption}
                  </span>
                </div>
              </button>
              </ParallaxLayer>
            ))}
          </div>
        </section>

        {/* SECTION 8: BRAND STORY / EMOTIONAL BANNER */}
        <section className="w-full max-w-[1240px] mx-auto px-gutter-md md:px-gutter-lg">
          <div className="relative rounded-xl overflow-hidden min-h-[340px] md:min-h-[380px] flex items-center p-gutter-lg md:p-gutter-xl bg-light-inverse-surface">
            <ParallaxImage
              src={ASSETS.brandStoryBanner}
              alt="Friends sharing laughs at a sunlit community gathering"
              className="absolute inset-0 w-full h-full"
              speed={38}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-dark-surface/95 via-dark-surface/75 to-dark-surface/35" />
            <ParallaxLayer offset={18} className="relative z-10 max-w-xl">
              <Reveal className="flex flex-col gap-gutter-md">
              <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary text-balance">
                Where Strangers Become Teammates.
              </h2>
              <p className="font-body text-body-md md:text-body-lg text-light-inverse-on-surface/90 text-pretty">
                In a world full of scrolling and surface-level interactions, we create opportunities to meet people in real life, share experiences and build genuine connections.
              </p>
              <div className="pt-gutter-xs">
                <Link
                  to="/community"
                  className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change"
                >
                  <span>Be Part of the Community</span>
                </Link>
              </div>
            </Reveal>
            </ParallaxLayer>
          </div>
        </section>

        {/* SECTION 9: PRESS & STORIES */}
        <section className="w-full max-w-[1240px] mx-auto px-gutter-md md:px-gutter-lg flex flex-col gap-gutter-lg md:gap-gutter-xl">
          <Reveal className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-light-secondary">
              Press &amp; Media
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Stories &amp; Conversations
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {PRESS_ITEMS.map((item) => (
              <Reveal key={item.id}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-light-surface-container-low rounded-lg border border-light-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col justify-between gap-gutter-md hover:-translate-y-0.5 hover:shadow-sm transition-all duration-state-change h-full"
                >
                  <div className="flex flex-col gap-gutter-xs">
                    <span
                      className={`font-label text-label-md uppercase ${
                        item.accent === 'primary'
                          ? 'text-light-primary'
                          : 'text-light-secondary'
                      }`}
                    >
                      {item.sourceHome}
                    </span>
                    <h3 className="font-headline text-headline-sm text-light-on-surface">
                      {item.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {item.description}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center gap-gutter-xs font-label text-label-lg ${
                      item.accent === 'primary'
                        ? 'text-light-primary'
                        : 'text-light-secondary'
                    }`}
                  >
                    <span>{item.ctaLabel}</span>
                    {item.icon === 'external' ? (
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    ) : (
                      <Headphones className="w-4 h-4" aria-hidden="true" />
                    )}
                  </span>
                </a>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SECTION 10: CONTACT */}
        <ContactSection />
      </main>

      <Footer />

      <GalleryLightbox
        photo={lightboxPhoto}
        onClose={() => setLightboxPhoto(null)}
      />
    </div>
  );
}
