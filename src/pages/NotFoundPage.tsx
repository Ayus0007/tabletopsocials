import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { Layout } from '../components/layout/Layout';

export function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page Not Found — Tabletop Socials';
  }, []);

  return (
    <Layout>
      <main className="flex-1 w-full max-w-[1240px] mx-auto px-gutter-md md:px-gutter-lg py-section-lg flex items-center justify-center">
        <section className="max-w-lg w-full bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md shadow-sm">
          <span className="w-14 h-14 rounded-full bg-light-surface-container-low text-light-primary inline-flex items-center justify-center">
            <Compass className="w-7 h-7" aria-hidden="true" />
          </span>
          <span className="font-mono text-mono-md text-light-primary uppercase">
            404 · Page Not Found
          </span>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Looks like this table hasn&apos;t been set up yet.
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            The page you&apos;re looking for might have moved or doesn&apos;t exist. Head back home or explore our upcoming events.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-gutter-sm pt-2">
            <Link
              to="/"
              className="px-gutter-lg py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors"
            >
              Back to Home
            </Link>
            <Link
              to="/events"
              className="px-gutter-lg py-3 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface font-label text-label-lg hover:bg-light-surface transition-colors"
            >
              Explore Events
            </Link>
          </div>
        </section>
      </main>
    </Layout>
  );
}
