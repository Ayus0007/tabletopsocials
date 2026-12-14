import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { SITE_LINKS } from '../data/navigation';

export function MemberUpdatesPage() {
  useEffect(() => {
    document.title = 'Notifications & My Subscriptions — Tabletop Socials';
  }, []);

  return (
    <Layout>
      <main className="flex-1 w-full max-w-[1240px] mx-auto px-gutter-md md:px-gutter-lg py-section-lg flex items-center justify-center">
        <section className="max-w-2xl w-full bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl shadow-sm flex flex-col gap-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            <span className="w-12 h-12 rounded-full bg-light-surface-container-low text-light-primary inline-flex items-center justify-center shrink-0">
              <Lock className="w-6 h-6" aria-hidden="true" />
            </span>
            <div>
              <span className="font-label text-label-md uppercase text-light-primary">
                Member-Gated Destinations
              </span>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
                Notifications &amp; My Subscriptions
              </h1>
            </div>
          </div>

          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant">
            On the live Tabletop Socials website, <strong>Notifications</strong> (
            <code className="font-mono text-mono-md">/notifications</code>) and{' '}
            <strong>My Subscriptions</strong> (
            <code className="font-mono text-mono-md">/my-subscriptions</code>) are member-restricted pages that return <strong>403 Forbidden</strong> unless signed in with an authorised member account.
          </p>

          <div className="bg-light-surface-container-low rounded-lg border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-title-md text-light-on-surface">
              How to stay updated without an account
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              All upcoming event drops, game night announcements, and community trips are shared openly in our Chandigarh and Pune WhatsApp communities and on the Events page.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md">
            <Link
              to="/events"
              className="px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
            >
              Browse Upcoming Events
            </Link>
            <a
              href={SITE_LINKS.chandigarhWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="px-gutter-lg py-3 rounded-full bg-light-secondary text-light-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              Join Chandigarh WhatsApp
            </a>
            <a
              href={SITE_LINKS.puneWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="px-gutter-lg py-3 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface transition-colors"
            >
              Join Pune WhatsApp
            </a>
          </div>
        </section>
      </main>
    </Layout>
  );
}
