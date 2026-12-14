import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CalendarX2 } from 'lucide-react';
import { Layout } from '../components/layout/Layout';
import { EventCard } from '../components/cards/EventCard';
import { Reveal } from '../components/animations/Reveal';
import { ParallaxLayer } from '../components/animations/ParallaxLayer';
import { EVENTS } from '../data/events';
import type { CityName, EventCategory } from '../types';

export function EventsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCat = (searchParams.get('category') as EventCategory | 'all') || 'all';
  const initialCity = (searchParams.get('city') as CityName | 'all') || 'all';

  const [timeFilter, setTimeFilter] = useState<'upcoming' | 'past'>('upcoming');
  const [cityFilter, setCityFilter] = useState<'all' | CityName>(initialCity);
  const [catFilter, setCatFilter] = useState<'all' | EventCategory>(initialCat);

  useEffect(() => {
    document.title = 'Explore Our Events — Tabletop Socials';
  }, []);

  useEffect(() => {
    const paramCat = searchParams.get('category') as EventCategory | null;
    if (paramCat && ['board-games', 'pickleball', 'creative'].includes(paramCat)) {
      setCatFilter(paramCat);
    }
  }, [searchParams]);

  const filteredEvents = EVENTS.filter(
    (ev) =>
      ev.status === timeFilter &&
      (cityFilter === 'all' || ev.city === cityFilter) &&
      (catFilter === 'all' || ev.category === catFilter)
  );

  const resetFilters = () => {
    setTimeFilter('upcoming');
    setCityFilter('all');
    setCatFilter('all');
    setSearchParams({});
  };

  return (
    <Layout>
      <main className="flex-1 w-full max-w-[1240px] mx-auto px-gutter-md md:px-gutter-lg py-section-sm flex flex-col gap-gutter-xl">
        {/* Events Hero */}
        <Reveal className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md uppercase text-light-primary">
              Chandigarh &amp; Pune Calendar
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
              Explore Our Events
            </h1>
            <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant">
              Come solo or bring your friends. Filter by city, activity, or upcoming dates to find your next table, court, or workshop.
            </p>
          </div>
          <div className="flex items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              aria-pressed={timeFilter === 'upcoming'}
              onClick={() => setTimeFilter('upcoming')}
              className={`px-gutter-md py-2 rounded-full font-label text-label-md transition-colors duration-state-change ${
                timeFilter === 'upcoming'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface'
              }`}
            >
              Upcoming
            </button>
            <button
              type="button"
              aria-pressed={timeFilter === 'past'}
              onClick={() => setTimeFilter('past')}
              className={`px-gutter-md py-2 rounded-full font-label text-label-md transition-colors duration-state-change ${
                timeFilter === 'past'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface'
              }`}
            >
              Recent Past
            </button>
          </div>
        </Reveal>

        {/* Filters Bar */}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md pb-gutter-md border-b border-light-outline-variant">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="font-label text-label-md text-light-on-surface-variant mr-1">
              City:
            </span>
            {(['all', 'Chandigarh', 'Pune'] as const).map((city) => {
              const active = cityFilter === city;
              return (
                <button
                  key={city}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCityFilter(city)}
                  className={`px-gutter-md py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change ${
                    active
                      ? 'bg-light-secondary text-light-on-secondary'
                      : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface'
                  }`}
                >
                  {city === 'all' ? 'All' : city}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <span className="font-label text-label-md text-light-on-surface-variant mr-1">
              Activity:
            </span>
            {(
              [
                { key: 'all', label: 'All' },
                { key: 'board-games', label: 'Board Games' },
                { key: 'pickleball', label: 'Pickleball' },
                { key: 'creative', label: 'Creative & Dance' },
              ] as const
            ).map((cat) => {
              const active = catFilter === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setCatFilter(cat.key)}
                  className={`px-gutter-md py-1.5 rounded-full font-label text-label-md transition-colors duration-state-change ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Event Cards Grid */}
        {filteredEvents.length > 0 ? (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
            {filteredEvents.map((ev, idx) => (
              <ParallaxLayer key={ev.slug} offset={idx % 3 === 1 ? 20 : 10} className="h-full">
                <EventCard event={ev} />
              </ParallaxLayer>
            ))}
          </section>
        ) : (
          <section className="bg-light-surface-container-low rounded-xl border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <CalendarX2 className="w-12 h-12 text-light-primary" aria-hidden="true" />
            <h2 className="font-headline text-headline-md text-light-on-surface">
              No events match those filters yet
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              Try clearing a filter or join our Chandigarh or Pune WhatsApp groups to hear first when new dates drop.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-gutter-lg py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors"
            >
              Reset Filters
            </button>
          </section>
        )}
      </main>
    </Layout>
  );
}
