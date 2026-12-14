import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { Reveal } from '../components/animations/Reveal';
import { ParallaxImage } from '../components/animations/ParallaxImage';
import { ParallaxLayer } from '../components/animations/ParallaxLayer';
import { COMMUNITIES } from '../data/communities';

export function CommunityPage() {
  useEffect(() => {
    document.title = 'Community — Tabletop Socials';
  }, []);

  return (
    <Layout>
      <main className="flex-1 w-full max-w-[1240px] mx-auto px-gutter-md md:px-gutter-lg py-section-sm flex flex-col gap-section-sm">
        <Reveal className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-label text-label-md uppercase text-light-secondary">
            Our Local Chapters
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
            Your City. Your People.
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant">
            Our WhatsApp communities are where weekly game nights, pickleball courts, day trips, and spontaneous cafe plans come together.
          </p>
        </Reveal>

        {/* Chandigarh & Pune */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-gutter-xl">
          {COMMUNITIES.map((chapter, idx) => (
            <ParallaxLayer key={chapter.id} offset={idx === 0 ? 12 : 22} className="h-full">
              <Reveal className="h-full">
                <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant overflow-hidden flex flex-col justify-between h-full shadow-sm hover:shadow-ambient transition-shadow duration-surface-enter">
                  <div>
                    <div className="h-64 overflow-hidden">
                      <ParallaxImage
                        src={chapter.image}
                        alt={chapter.imageAlt}
                        className="w-full h-full"
                        speed={18}
                        loading="eager"
                      />
                    </div>
                  <div className="p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-sm">
                    <span
                      className={`font-label text-label-md uppercase ${
                        chapter.accent === 'secondary'
                          ? 'text-light-secondary'
                          : 'text-light-primary'
                      }`}
                    >
                      {chapter.eyebrow}
                    </span>
                    <h2 className="font-headline text-headline-md text-light-on-surface">
                      {chapter.title}
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {chapter.fullDescription}
                    </p>
                  </div>
                </div>
                <div className="p-gutter-lg md:p-gutter-xl pt-0">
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
                    <span>{chapter.ctaFull}</span>
                  </a>
                </div>
                </article>
              </Reveal>
            </ParallaxLayer>
          ))}
        </section>

        {/* Future Expansion */}
        <Reveal>
          <section className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs max-w-xl">
              <span className="font-label text-label-md uppercase text-light-tertiary">
                Growing Together
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Want Tabletop Socials in your neighbourhood?
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                We are actively partnering with local cafes, game stores, and volunteer hosts to launch regular meetups in new neighbourhoods and cities.
              </p>
            </div>
            <Link
              to="/contact"
              className="px-gutter-lg py-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg shrink-0 hover:bg-light-surface transition-colors"
            >
              Partner or Host With Us
            </Link>
          </section>
        </Reveal>
      </main>
    </Layout>
  );
}
