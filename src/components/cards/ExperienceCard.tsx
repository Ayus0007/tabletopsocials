import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ExperienceItem } from '../../types';

export function ExperienceCard({ experience }: { experience: ExperienceItem }) {
  return (
    <article className="group bg-light-surface-container-lowest rounded-lg border border-light-outline-variant overflow-hidden flex flex-col h-full transition-all duration-state-change hover:-translate-y-0.5 hover:shadow-ambient">
      <div className="h-48 overflow-hidden">
        <img
          src={experience.image}
          alt={experience.imageAlt}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-surface-enter group-hover:scale-105"
        />
      </div>
      <div className="p-gutter-lg flex-1 flex flex-col justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h3 className="font-headline text-title-lg text-light-on-surface">
            {experience.title}
          </h3>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {experience.description}
          </p>
        </div>
        <Link
          to={experience.to}
          className="inline-flex items-center gap-gutter-xs font-label text-label-md text-light-primary hover:underline w-fit"
        >
          <span>{experience.ctaLabel}</span>
          <ArrowRight className="w-4 h-4 transition-transform duration-state-change group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
