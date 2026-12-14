import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarClock, Check, MapPin, Share2 } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { ParallaxImage } from '../components/animations/ParallaxImage';
import { ParallaxLayer } from '../components/animations/ParallaxLayer';
import { EVENTS } from '../data/events';
import { ASSETS } from '../lib/assets';
import { NotFoundPage } from './NotFoundPage';

export function EventDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const event = EVENTS.find((ev) => ev.slug === slug);

  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (event) {
      document.title = `${event.title} — Tabletop Socials`;
      const initial: Record<string, number> = {};
      event.tickets.forEach((t) => {
        initial[t.id] = 0;
      });
      setQuantities(initial);
    }
  }, [event]);

  if (!event) {
    return <NotFoundPage />;
  }

  const updateQty = (id: string, delta: number) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(0, (prev[id] ?? 0) + delta),
    }));
  };

  const totalAmount = event.tickets.reduce((sum, tier) => {
    const qty = quantities[tier.id] ?? 0;
    return sum + qty * (tier.price + tier.serviceFee);
  }, 0);

  const totalSelectedTickets = Object.values(quantities).reduce((a, b) => a + b, 0);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Clipboard API fallback ignored if restricted
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <Layout>
      <main className="flex-1 w-full max-w-[1240px] mx-auto px-gutter-md md:px-gutter-lg py-section-sm flex flex-col gap-gutter-xl">
        {/* Contextual Back & Share Bar */}
        <div className="flex items-center justify-between gap-gutter-md bg-light-surface-container-low border border-light-outline-variant rounded-full px-gutter-md md:px-gutter-lg py-2.5">
          <Link
            to="/events"
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-on-surface hover:text-light-primary transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All Events</span>
          </Link>

          <span className="hidden sm:inline font-headline text-title-md text-light-on-surface truncate">
            {event.title}
          </span>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-light-secondary" aria-hidden="true" />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Share2 className="w-4 h-4" aria-hidden="true" />
                <span>Share Event</span>
              </>
            )}
          </button>
        </div>

        {/* Event Cover & Details */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="rounded-xl overflow-hidden border border-light-outline-variant h-72 sm:h-80 md:h-96">
              <ParallaxImage
                src={event.image}
                alt={event.imageAlt}
                className="w-full h-full"
                speed={22}
                loading="eager"
              />
            </div>

            <div className="flex flex-col gap-gutter-sm">
              <div className="flex flex-wrap items-center gap-gutter-sm">
                <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-md">
                  {event.city}
                </span>
                <span className="font-mono text-mono-md text-light-primary tabular-nums">
                  {event.dateLabel}
                </span>
              </div>
              <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
                {event.title}
              </h1>
              <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant">
                {event.description}
              </p>
            </div>

            {/* Time & Location */}
            <div className="bg-light-surface-container-low rounded-lg border border-light-outline-variant p-gutter-lg grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <div className="flex items-start gap-gutter-sm">
                <CalendarClock className="w-5 h-5 text-light-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="font-label text-label-md text-light-on-surface">
                    Time &amp; Date
                  </div>
                  <div className="font-body text-body-sm text-light-on-surface-variant">
                    {event.timeDateDetail}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-gutter-sm">
                <MapPin className="w-5 h-5 text-light-primary mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <div className="font-label text-label-md text-light-on-surface">
                    Venue
                  </div>
                  <div className="font-body text-body-sm text-light-on-surface-variant">
                    {event.venue}
                  </div>
                </div>
              </div>
            </div>

            {/* Organiser & Guests */}
            <div className="bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-gutter-lg flex flex-wrap items-center justify-between gap-gutter-md">
              <div className="flex items-center gap-gutter-md">
                <img
                  src={ASSETS.logo}
                  alt="Tabletop Socials"
                  className="w-11 h-11 rounded-full object-cover"
                />
                <div>
                  <div className="font-headline text-title-md text-light-on-surface">
                    Tabletop Socials
                  </div>
                  <div className="font-body text-body-sm text-light-on-surface-variant">
                    {event.organiserChapter}
                  </div>
                </div>
              </div>
              <a
                href={event.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-gutter-md py-2 rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-md hover:bg-light-surface-container transition-colors"
              >
                Ask Host on WhatsApp
              </a>
            </div>
          </div>

          {/* Tickets Panel */}
          <ParallaxLayer offset={14} className="lg:col-span-5">
            <aside
              id="tickets"
              className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg"
            >
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Tickets
            </h2>

            {event.tickets.length > 0 ? (
              <>
                <div className="flex flex-col gap-gutter-md">
                  {event.tickets.map((tier) => {
                    const qty = quantities[tier.id] ?? 0;
                    return (
                      <div
                        key={tier.id}
                        className="p-gutter-md rounded-lg bg-light-surface-container-low border border-light-outline-variant flex items-center justify-between gap-gutter-md"
                      >
                        <div>
                          <div className="font-headline text-title-md text-light-on-surface">
                            {tier.name}
                          </div>
                          <div className="font-mono text-mono-md tabular-nums text-light-on-surface">
                            ₹{tier.price.toFixed(2)}
                          </div>
                          {tier.note && (
                            <div className="font-body text-body-sm text-light-on-surface-variant">
                              {tier.note}
                            </div>
                          )}
                        </div>
                        <div className="flex items-center gap-gutter-sm">
                          <button
                            type="button"
                            onClick={() => updateQty(tier.id, -1)}
                            aria-label={`Decrease ${tier.name} quantity`}
                            className="w-9 h-9 rounded-full bg-light-surface-container-lowest border border-light-outline-variant font-label text-title-md hover:bg-light-surface transition-colors"
                          >
                            −
                          </button>
                          <span className="font-mono text-mono-md tabular-nums w-5 text-center">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQty(tier.id, 1)}
                            aria-label={`Increase ${tier.name} quantity`}
                            className="w-9 h-9 rounded-full bg-light-surface-container border border-light-outline-variant text-light-on-surface font-label text-title-md hover:bg-light-surface-container-high transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between">
                  <span className="font-headline text-title-md text-light-on-surface">
                    Total {totalSelectedTickets > 0 ? `(${totalSelectedTickets})` : ''}
                  </span>
                  <span className="font-mono text-headline-md tabular-nums text-light-on-surface">
                    ₹{totalAmount.toFixed(2)}
                  </span>
                </div>

                <a
                  href={event.externalBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg text-center hover:bg-light-primary-container transition-colors duration-state-change"
                >
                  Checkout on Tabletop Socials
                </a>
                <p className="font-body text-body-sm text-light-on-surface-variant text-center">
                  Payments and ticket issuance are completed securely on tabletopsocials.in.
                </p>
              </>
            ) : (
              <div className="flex flex-col gap-gutter-md">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {event.status === 'past'
                    ? 'This event has already taken place. Join our community group to get notified when the next edition drops!'
                    : 'Multiple dates & pass options are available on our live booking page or via the city WhatsApp community.'}
                </p>
                <a
                  href={event.externalBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg text-center hover:bg-light-primary-container transition-colors duration-state-change"
                >
                  View Dates on Tabletop Socials
                </a>
              </div>
            )}
            </aside>
          </ParallaxLayer>
        </section>
      </main>
    </Layout>
  );
}
