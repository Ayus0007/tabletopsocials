import { useEffect } from 'react';
import { Layout } from '../components/layout/Layout';
import { Reveal } from '../components/animations/Reveal';
import { ParallaxImage } from '../components/animations/ParallaxImage';
import { ParallaxLayer } from '../components/animations/ParallaxLayer';
import { ASSETS } from '../lib/assets';
import { CATAN_FAQS, CATAN_STEPS, CATAN_STRATEGY_TIPS } from '../data/catan';

export function CatanGuidePage() {
  useEffect(() => {
    document.title = 'How to Play Catan — Tabletop Socials Guide';
  }, []);

  return (
    <Layout>
      <main className="flex-1 w-full max-w-[1240px] mx-auto px-gutter-md md:px-gutter-lg py-section-sm flex flex-col gap-section-sm">
        {/* Hero */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <Reveal className="lg:col-span-6 flex flex-col gap-gutter-md">
            <span className="font-label text-label-md uppercase text-light-primary">
              Tabletop Socials Guide
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface text-balance">
              How to Play Catan: A Beginner&apos;s Guide
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant">
              Learn how to play Catan, trade resources, build settlements, and race to 10 victory points.
            </p>
            <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
              <a
                href="#rules"
                className="px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors"
              >
                Basic Rules
              </a>
              <a
                href="#strategy"
                className="px-gutter-md py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface transition-colors"
              >
                Strategy Tips
              </a>
              <a
                href="#faq"
                className="px-gutter-md py-2 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface transition-colors"
              >
                New Player FAQ
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-6 rounded-xl overflow-hidden border border-light-outline-variant shadow-sm h-80">
            <ParallaxImage
              src={ASSETS.catanBoard}
              alt="Catan board game set up on a wooden table"
              className="w-full h-full"
              speed={22}
              loading="eager"
            />
          </Reveal>
        </section>

        {/* About the Game */}
        <Reveal>
          <section className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              The Game of Catan
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-3xl">
              Catan is a trading and settlement-building board game about exploring an island and competing for resources. Players collect{' '}
              <strong>brick, lumber, wool, grain, and ore</strong>, then use them to build roads, settlements, and cities. At Tabletop Socials, Catan is a friendly way to meet people and practice negotiation.
            </p>
          </section>
        </Reveal>

        {/* 4-Step Rules & Mechanics */}
        <section id="rules" className="flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md uppercase text-light-secondary">
              Goal: 10 Victory Points
            </span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Rules &amp; Mechanics
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
            {CATAN_STEPS.map((item, idx) => (
              <ParallaxLayer key={item.step} offset={idx % 2 === 0 ? 10 : 18} className="h-full">
                <Reveal className="h-full">
                  <article className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm h-full">
                  <span className="font-label text-label-md uppercase text-light-primary">
                    {item.step}
                  </span>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {item.description}
                  </p>
                  <ul className="list-disc pl-5 font-body text-body-sm text-light-on-surface-variant flex flex-col gap-1">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  </article>
                </Reveal>
              </ParallaxLayer>
            ))}
          </div>
        </section>

        {/* Strategy Cards */}
        <section id="strategy" className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Catan Strategy: Tips to Improve
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {CATAN_STRATEGY_TIPS.map((tip) => (
              <div
                key={tip.title}
                className="bg-light-surface-container-low rounded-lg border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-xs"
              >
                <h3 className="font-headline text-title-md text-light-on-surface">
                  {tip.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {tip.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section id="faq" className="flex flex-col gap-gutter-md">
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            How to Play Catan: FAQ
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {CATAN_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-gutter-lg"
              >
                <h3 className="font-headline text-title-md text-light-on-surface mb-1">
                  {faq.question}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
