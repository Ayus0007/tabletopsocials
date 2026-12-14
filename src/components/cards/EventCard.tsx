import { Link } from 'react-router-dom';
import type { EventItem } from '../../types';

interface EventCardProps {
  event: EventItem;
  showMoreInfoButton?: boolean;
}

export function EventCard({ event, showMoreInfoButton = false }: EventCardProps) {
  const isPast = event.status === 'past';

  return (
    <article
      className={`group rounded-lg border border-light-outline-variant overflow-hidden flex flex-col justify-between h-full shadow-sm transition-all duration-state-change hover:-translate-y-0.5 hover:shadow-ambient ${
        isPast ? 'bg-light-surface-container-low' : 'bg-light-surface-container-lowest'
      }`}
    >
      <div>
        <Link to={`/events/${event.slug}`} className="block relative h-48 overflow-hidden">
          <img
            src={event.image}
            alt={event.imageAlt}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
          />
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-light-surface-container-lowest/95 text-light-on-surface font-label text-label-sm uppercase">
            {event.cityBadge}
          </span>
        </Link>

        <div className="p-gutter-lg flex flex-col gap-gutter-xs">
          <span
            className={`font-mono text-mono-md tabular-nums ${
              isPast ? 'text-light-on-surface-variant' : 'text-light-primary'
            }`}
          >
            {event.dateLabel}
          </span>
          <Link to={`/events/${event.slug}`}>
            <h3 className="font-headline text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">
              {event.title}
            </h3>
          </Link>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            {event.shortVenue}
          </p>
          {!isPast && (
            <p className="font-body text-body-sm text-light-on-surface-variant pt-1">
              {event.summary}
            </p>
          )}
        </div>
      </div>

      <footer className="p-gutter-lg pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
        <span
          className={`tabular-nums ${
            event.priceHighlight === 'secondary'
              ? 'font-label text-label-md text-light-secondary'
              : isPast
                ? 'font-label text-label-md text-light-on-surface-variant'
                : 'font-mono text-mono-md text-light-on-surface'
          }`}
        >
          {event.priceLabel}
        </span>

        {isPast ? (
          <Link
            to="/about#gallery"
            className="px-gutter-md py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-md hover:bg-light-surface transition-colors duration-state-change"
          >
            View Photos
          </Link>
        ) : (
          <div className="flex items-center gap-gutter-xs">
            {showMoreInfoButton && (
              <Link
                to={`/events/${event.slug}`}
                className="px-gutter-md py-2 rounded-full bg-light-surface-container-low text-light-on-surface font-label text-label-md hover:bg-light-surface-container transition-colors duration-state-change"
              >
                More Info
              </Link>
            )}
            <Link
              to={`/events/${event.slug}#tickets`}
              className="px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change"
            >
              Book Tickets
            </Link>
          </div>
        )}
      </footer>
    </article>
  );
}
