import { Link } from 'react-router-dom';
import { SITE_LINKS } from '../../data/navigation';
import { ASSETS } from '../../lib/assets';

export function Footer() {
  return (
    <footer className="w-full bg-light-surface-container-high border-t border-light-outline-variant">
      <div className="max-w-[1240px] mx-auto px-gutter-md md:px-gutter-lg py-section-sm grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-gutter-sm">
          <Link to="/" className="flex items-center gap-gutter-sm w-fit">
            <img
              src={ASSETS.logo}
              alt="Tabletop Socials logo"
              className="w-9 h-9 rounded-full object-cover"
            />
            <span className="font-headline text-title-md text-light-on-surface">
              Tabletop Socials
            </span>
          </Link>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Good games. Great people. Real connections.
          </p>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md uppercase text-light-on-surface mb-1">
            Explore
          </span>
          <Link
            to="/"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            Home
          </Link>
          <Link
            to="/#experiences"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            Experiences
          </Link>
          <Link
            to="/events"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            Events
          </Link>
          <Link
            to="/about"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            About
          </Link>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md uppercase text-light-on-surface mb-1">
            Guides &amp; Member
          </span>
          <Link
            to="/how-to-play-catan"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            How to Play Catan
          </Link>
          <Link
            to="/notifications"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            Notifications
          </Link>
          <Link
            to="/my-subscriptions"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            My Subscriptions
          </Link>
          <Link
            to="/contact"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            Contact
          </Link>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md uppercase text-light-on-surface mb-1">
            Communities
          </span>
          <a
            href={SITE_LINKS.chandigarhWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            Chandigarh WhatsApp
          </a>
          <a
            href={SITE_LINKS.puneWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            Pune WhatsApp
          </a>
          <a
            href={SITE_LINKS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-body-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
          >
            Instagram (@tabletopsocials)
          </a>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-gutter-md md:px-gutter-lg py-gutter-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
        <span className="font-body text-body-sm text-light-on-surface-variant">
          © 2026 Tabletop Socials. All rights reserved.
        </span>
        <span className="font-body text-body-sm text-light-on-surface-variant">
          Chandigarh · Pune
        </span>
      </div>
    </footer>
  );
}
