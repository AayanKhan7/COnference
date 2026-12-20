import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import { conferenceConfig } from '../config/conference';
import { ConferenceWordmark } from './ConferenceWordmark';

interface NavSubItem {
  label: string;
  to: string;
}

interface NavItem {
  label: string;
  to?: string;
  children?: NavSubItem[];
}

const navItems: NavItem[] = [
  { label: 'Home', to: '/' },
  {
    label: 'About',
    children: [
      { label: 'About ImCReTE 2027', to: '/about-conference' },
      { label: 'About TAE & KJEI', to: '/about-tae' },
      { label: 'Campus Gallery', to: '/gallery' },
      { label: 'Venue & Accommodation', to: '/venue' },
    ],
  },
  {
    label: 'Program',
    children: [
      { label: 'Call for Papers', to: '/call-for-papers' },
      { label: 'Research Tracks', to: '/tracks' },
      { label: 'Important Dates', to: '/important-dates' },
      { label: 'Conference Schedule', to: '/schedule' },
      { label: 'Publication & Associations', to: '/publication' },
    ],
  },
  {
    label: 'Authors',
    children: [
      { label: 'Author Guidelines', to: '/author-guidelines' },
      { label: 'Paper Submission', to: '/paper-submission' },
      { label: 'Registration & Fees', to: '/registration' },
      { label: 'Downloads & Resources', to: '/downloads' },
    ],
  },
  {
    label: 'Committees',
    children: [
      { label: 'Organizing Committee', to: '/organizing-committee' },
      { label: 'Advisory Committee', to: '/advisory-committee' },
      { label: 'Technical Program Committee', to: '/technical-program-committee' },
      { label: 'Keynote Speakers', to: '/speakers' },
    ],
  },
  {
    label: 'Archive',
    children: [
      { label: 'All Conferences', to: '/previous-conferences' },
      { label: 'ImCReTE 2026', to: '/previous-conferences/imcrete-2026' },
      { label: 'ICSETI 2023', to: '/previous-conferences/icseti-2023' },
      { label: 'ICGRTHE 2023', to: '/previous-conferences/icgrthe-2023' },
    ],
  },
  { label: 'Contact', to: '/contact' },
];

export function Header() {
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        navRef.current?.querySelector<HTMLButtonElement>(
          'nav[aria-label="Main navigation"] button[aria-expanded="true"], button[aria-label="Close navigation menu"]'
        )?.focus();
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const primaryCtaLabel =
    conferenceConfig.stage === 'registration-open' ? 'Register Now' : 'Submit Paper';
  const primaryCtaLink =
    conferenceConfig.stage === 'registration-open' ? '/registration' : '/paper-submission';

  const isGroupActive = (item: NavItem) => {
    if (item.to) {
      return item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to);
    }
    return item.children?.some(
      (child) =>
        location.pathname === child.to ||
        (child.to === '/previous-conferences' &&
          location.pathname.startsWith('/previous-conferences'))
    );
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-border" ref={navRef}>
      {/* Institutional Utility Strip */}
      <div className="bg-secondary text-white text-label overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-semibold tracking-wide truncate">
              KJ&apos;s Educational Institutes
            </span>
            <span className="text-white/35 hidden sm:inline" aria-hidden="true">
              |
            </span>
            <span className="text-white/85 hidden sm:inline truncate">
              Trinity Academy of Engineering, Pune
            </span>
            <span className="hidden lg:inline-flex items-center px-2 py-0.5 rounded bg-white/10 text-label font-semibold tracking-wide text-white shrink-0">
              {conferenceConfig.institution.naacGrade}
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href={`tel:${conferenceConfig.institution.phones[0].replace(/\s+/g, '')}`}
              className="hidden md:inline-flex items-center gap-1.5 text-white/80 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3" aria-hidden="true" />
              <span>{conferenceConfig.institution.phones[0]}</span>
            </a>
            <a
              href={conferenceConfig.institution.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-white/90 hover:text-white font-medium whitespace-nowrap transition-colors"
            >
              <span className="sm:hidden">TAE Site</span>
              <span className="hidden sm:inline">Official TAE Website</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <div className="max-w-[1280px] mx-auto px-3 sm:px-6 lg:px-8">
        <div className="h-[76px] flex items-center justify-between gap-3">
          <Link
            to="/"
            className="flex items-center gap-2.5 min-w-0 shrink-0 focus-visible:rounded-md"
            aria-label="ImCReTE 2027 Home — Trinity Academy of Engineering, Pune"
          >
            <img
              src="/images/trinity-logo.png"
              alt="Trinity Academy of Engineering Crest"
              className="h-9 sm:h-11 w-auto object-contain shrink-0"
            />
            <span className="h-6 w-px bg-border shrink-0" aria-hidden="true" />
            <ConferenceWordmark size="sm" showSubtitle={false} />
          </Link>

          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navItems.map((item) => {
              const active = isGroupActive(item);
              if (item.children) {
                const isOpen = openDropdown === item.label;
                return (
                  <div
                    key={item.label}
                    className="relative"
                    onBlur={(event) => {
                      if (!event.currentTarget.contains(event.relatedTarget)) setOpenDropdown(null);
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                      className={`inline-flex items-center gap-1 px-2 xl:px-3 py-2 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'text-primary bg-primary-tint font-semibold'
                          : 'text-text hover:text-primary hover:bg-surface'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div className="absolute left-0 top-full pt-1.5 w-64 z-50">
                        <div className="bg-white border border-border rounded-lg shadow-sm py-1.5">
                          {item.children.map((sub) => {
                            const subActive = location.pathname === sub.to;
                            return (
                              <Link
                                key={sub.to}
                                to={sub.to}
                                aria-current={subActive ? 'page' : undefined}
                                className={`block px-4 py-2 text-xs transition-colors ${
                                  subActive
                                    ? 'bg-primary-tint text-primary font-semibold'
                                    : 'text-text hover:bg-surface hover:text-primary'
                                }`}
                              >
                                {sub.label}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  to={item.to ?? '/'}
                  aria-current={location.pathname === item.to ? 'page' : undefined}
                  className={`px-2 xl:px-3 py-2 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                    active
                      ? 'text-primary bg-primary-tint font-semibold'
                      : 'text-text hover:text-primary hover:bg-surface'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              to={primaryCtaLink}
              className="hidden sm:inline-flex items-center justify-center px-3 xl:px-4 py-2 rounded-md bg-primary hover:bg-primary-dark text-white text-xs font-semibold whitespace-nowrap transition-colors"
            >
              {primaryCtaLabel} <ArrowUpRight className="ml-2 w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-border text-secondary hover:bg-surface transition-colors"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-border bg-white max-h-[calc(100dvh-113px)] overflow-y-auto shadow-sm">
          <nav aria-label="Mobile navigation" className="px-4 py-4 space-y-1">
            {navItems.map((item) => {
              if (item.children) {
                const expanded = mobileExpanded === item.label;
                return (
                  <div key={item.label} className="border-b border-border/60 last:border-b-0 pb-1">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setMobileExpanded(expanded ? null : item.label)}
                      className="w-full flex items-center justify-between px-3 py-3 text-sm font-semibold text-secondary rounded-md hover:bg-surface"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${expanded ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    {expanded && (
                      <div className="pl-4 pb-2 space-y-1">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.to}
                            to={sub.to}
                            aria-current={location.pathname === sub.to ? 'page' : undefined}
                            className="block px-3 py-2 text-sm text-text-muted hover:text-primary rounded-md hover:bg-surface"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.label}
                  to={item.to ?? '/'}
                  aria-current={location.pathname === item.to ? 'page' : undefined}
                  className="block px-3 py-3 text-sm font-semibold text-secondary hover:text-primary hover:bg-surface rounded-md"
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-3 mt-3 border-t border-border space-y-2.5">
              <Link
                to={primaryCtaLink}
                className="w-full inline-flex items-center justify-center px-4 py-3 rounded-md bg-primary hover:bg-primary-dark text-white text-sm font-semibold"
              >
                {primaryCtaLabel}
              </Link>
              <a
                href={conferenceConfig.institution.officialWebsite}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md border border-border text-sm font-medium text-secondary hover:bg-surface"
              >
                <span>Visit Official TAE Website</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
