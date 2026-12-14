import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { PRIMARY_NAV_ITEMS } from '../../data/navigation';
import { ASSETS } from '../../lib/assets';

interface NavbarProps {
  /** When true, renders inside the hero container without outer padding */
  embeddedInHero?: boolean;
}

export function Navbar({ embeddedInHero = false }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (to: string) => {
    if (to === '/') return location.pathname === '/' && !location.hash;
    if (to.startsWith('/#')) {
      return location.pathname === '/' && location.hash === to.slice(1);
    }
    return location.pathname === to || location.pathname.startsWith(`${to}/`);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    if (to.startsWith('/#')) {
      const hash = to.slice(1);
      if (location.pathname === '/') {
        e.preventDefault();
        const el = document.querySelector(hash);
        el?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
        setMobileOpen(false);
      } else {
        e.preventDefault();
        navigate(to);
        setMobileOpen(false);
      }
    }
  };

  const navContent = (
    <div className="relative z-30">
      <nav
        aria-label="Primary navigation"
        className={`flex items-center justify-between gap-gutter-sm rounded-full px-gutter-md md:px-gutter-lg py-2.5 md:py-3 border border-light-outline-variant transition-all duration-surface-enter ${
          scrolled
            ? 'bg-light-surface-container-lowest/98 shadow-ambient backdrop-blur-md'
            : 'bg-light-surface-container-lowest/95 shadow-sm'
        }`}
      >
        <Link
          to="/"
          className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded-full"
        >
          <img
            src={ASSETS.logo}
            alt="Tabletop Socials logo"
            className="w-9 h-9 rounded-full object-cover"
          />
          <span className="font-headline text-title-md text-light-on-surface">
            Tabletop Socials
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-gutter-lg">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const active = isActive(item.to);
            return (
              <Link
                key={item.label}
                to={item.to}
                onClick={(e) => handleNavClick(e, item.to)}
                className={`relative font-label text-label-lg transition-colors duration-state-change ${
                  active
                    ? 'text-light-primary'
                    : 'text-light-on-surface hover:text-light-primary'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-light-primary" />
                )}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <Link
            to="/events"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change"
          >
            <span>Explore Events</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface inline-flex items-center justify-center hover:bg-light-surface-container transition-colors duration-state-change"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className="lg:hidden mt-gutter-sm bg-light-surface-container-lowest rounded-lg border border-light-outline-variant p-gutter-md flex flex-col gap-1 shadow-ambient"
          >
            {PRIMARY_NAV_ITEMS.map((item) => {
              const active = isActive(item.to);
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={(e) => handleNavClick(e, item.to)}
                  className={`py-2.5 px-3 rounded-sm font-label text-label-lg transition-colors ${
                    active
                      ? 'bg-light-surface-container-low text-light-primary'
                      : 'text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              to="/how-to-play-catan"
              className={`py-2.5 px-3 rounded-sm font-label text-label-lg transition-colors ${
                isActive('/how-to-play-catan')
                  ? 'bg-light-surface-container-low text-light-primary'
                  : 'text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              How to Play Catan
            </Link>
            <Link
              to="/events"
              className="mt-2 w-full py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg text-center"
            >
              Explore Events
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  if (embeddedInHero) {
    return navContent;
  }

  return (
    <header className="w-full max-w-[1240px] mx-auto px-gutter-md md:px-gutter-lg pt-gutter-md md:pt-gutter-lg">
      {navContent}
    </header>
  );
}
