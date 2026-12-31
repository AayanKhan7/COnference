import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, Award, BookOpen, CalendarDays, CalendarRange, ChevronDown, Info,
  Clock, Download, FileText, GraduationCap, Images, Landmark, Layers, Library, MapPin,
  Menu, Mic, Phone, Send, Ticket, Users, X, type LucideIcon,
} from 'lucide-react';
import { conferenceConfig, previousEditions } from '../config/conference';
import './Header.css';

type NavLinkItem = { label: string; to: string };
type NavGroup = { label: string; children: (NavLinkItem & { icon: LucideIcon })[] };

const navItems: (NavLinkItem | NavGroup)[] = [
  { label: 'Home', to: '/' },
  {
    label: 'About',
    children: [
      { label: 'About ' + conferenceConfig.shortName, to: '/about-conference', icon: Info },
      { label: 'About TAE & KJEI', to: '/about-tae', icon: Landmark },
      { label: 'Campus Gallery', to: '/gallery', icon: Images },
      { label: 'Venue & Accommodation', to: '/venue', icon: MapPin },
    ],
  },
  {
    label: 'Program',
    children: [
      { label: 'Call for Papers', to: '/call-for-papers', icon: FileText },
      { label: 'Research Tracks', to: '/tracks', icon: Layers },
      { label: 'Important Dates', to: '/important-dates', icon: CalendarDays },
      { label: 'Conference Schedule', to: '/schedule', icon: Clock },
      { label: 'Publication & Associations', to: '/publication', icon: BookOpen },
    ],
  },
  {
    label: 'Authors',
    children: [
      { label: 'Author Guidelines', to: '/author-guidelines', icon: BookOpen },
      { label: 'Paper Submission', to: '/paper-submission', icon: Send },
      { label: 'Registration & Fees', to: '/registration', icon: Ticket },
      { label: 'Downloads & Resources', to: '/downloads', icon: Download },
    ],
  },
  {
    label: 'Committees',
    children: [
      { label: 'Organizing Committee', to: '/organizing-committee', icon: Users },
      { label: 'Advisory Committee', to: '/advisory-committee', icon: Award },
      { label: 'Technical Program Committee', to: '/technical-program-committee', icon: GraduationCap },
      { label: 'Keynote Speakers', to: '/speakers', icon: Mic },
    ],
  },
  {
    label: 'Archive',
    children: [
      { label: 'All Conferences', to: '/previous-conferences', icon: Library },
      ...previousEditions.slice().reverse().map(({ name, slug }) => ({
        label: name,
        to: '/previous-conferences/' + slug,
        icon: CalendarRange,
      })),
    ],
  },
  { label: 'Contact', to: '/contact' },
];

const { institution, venue, namePrefix, year, shortName, stage } = conferenceConfig;
const phone = institution.phones[0];
const phoneHref = 'tel:' + phone.replace(/\s+/g, '');

function InstitutionBar() {
  return (
    <div className="institution-bar">
      <div className="nav-width flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <Landmark size={13} className="text-accent shrink-0" aria-hidden="true" />
          <span className="hidden font-semibold md:inline text-white">KJ&apos;s Educational Institutes</span>
          <span className="hidden md:inline institution-divider" aria-hidden="true" />
          <span className="truncate sm:hidden">Trinity Academy of Engineering</span>
          <span className="hidden sm:inline truncate">{venue.institutionName}</span>
          <span className="hidden lg:inline institution-divider" aria-hidden="true" />
          <span className="hidden lg:inline text-accent-light font-medium">{institution.naacGrade}</span>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <a href={phoneHref} className="hidden min-[54rem]:flex items-center gap-1.5 tabular-nums">
            <Phone size={12} aria-hidden="true" />{phone}
          </a>
          <span className="hidden min-[54rem]:inline institution-divider" aria-hidden="true" />
          <a
            href={institution.officialWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 font-medium text-white"
          >
            <span className="sm:hidden">TAE Site</span>
            <span className="hidden sm:inline">Official TAE Website</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

function Brand() {
  return (
    <Link to="/" className="nav-brand" aria-label={shortName + ' Home — ' + venue.institutionName}>
      <img src="/images/trinity-logo.png" width="40" height="58" alt="" />
      <span className="nav-brand-text">
        <span className="nav-brand-title">
          {namePrefix} <em>{year}</em>
        </span>
        <span className="nav-brand-sub">4ᵗʰ Edition · TAE Pune</span>
      </span>
    </Link>
  );
}

function PrimaryAction() {
  const registrationOpen = stage === 'registration-open';
  return (
    <Link className="nav-action" to={registrationOpen ? '/registration' : '/paper-submission'}>
      {registrationOpen ? 'Register Now' : 'Submit Paper'}
      <ArrowRight size={15} aria-hidden="true" />
    </Link>
  );
}

function Navigation({ mobile = false }: { mobile?: boolean }) {
  const { pathname, key } = useLocation();
  const [expanded, setExpanded] = useState<string | null>(null);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => setExpanded(null), [key]);

  useEffect(() => {
    if (mobile || !expanded) return;
    function dismiss(event: PointerEvent) {
      if (!nav.current?.contains(event.target as Node)) setExpanded(null);
    }
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [mobile, expanded]);

  return (
    <nav
      ref={nav}
      aria-label={mobile ? 'Mobile navigation' : 'Main navigation'}
      className={mobile ? 'drawer-links' : 'desktop-links'}
    >
      {navItems.map((item) => {
        if ('to' in item) {
          return (
            <Link
              key={item.to}
              to={item.to}
              className="nav-item"
              aria-current={pathname === item.to ? 'page' : undefined}
            >
              {item.label}
            </Link>
          );
        }

        const isOpen = expanded === item.label;
        const active = item.children.some((child) => child.to === pathname);
        const panelId = (mobile ? 'drawer-' : 'nav-') + item.label.toLowerCase();
        return (
          <div
            key={item.label}
            className="nav-group"
            onBlur={(event) => {
              if (!mobile && !event.currentTarget.contains(event.relatedTarget)) setExpanded(null);
            }}
            onKeyDown={(event) => {
              if (!mobile && isOpen && event.key === 'Escape') {
                setExpanded(null);
                event.currentTarget.querySelector('button')?.focus();
              }
            }}
          >
            <button
              type="button"
              className="nav-item"
              data-active={active}
              aria-expanded={isOpen}
              aria-controls={isOpen ? panelId : undefined}
              onClick={() => setExpanded(isOpen ? null : item.label)}
            >
              {item.label}
              <ChevronDown size={mobile ? 17 : 14} aria-hidden="true" />
            </button>
            {isOpen && (
              <div id={panelId} className="nav-panel">
                {item.children.map(({ to, label, icon: Icon }) => (
                  <Link key={to} to={to} aria-current={pathname === to ? 'page' : undefined}>
                    <span className="nav-panel-icon" aria-hidden="true">
                      <Icon size={15} strokeWidth={1.9} />
                    </span>
                    <span>{label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}

export function Header() {
  const drawer = useRef<HTMLDialogElement>(null);
  const { key } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    drawer.current?.close();
  }, [key]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 12);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)');
    function closeDrawer() {
      drawer.current?.close();
    }
    desktop.addEventListener('change', closeDrawer);
    return () => desktop.removeEventListener('change', closeDrawer);
  }, []);

  return (
    <>
      <InstitutionBar />
      <header className="site-header" data-scrolled={scrolled}>
        <div className="nav-width nav-row">
          <Brand />
          <Navigation />
          <PrimaryAction />
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-haspopup="dialog"
            aria-controls="navigation-drawer"
            onClick={() => drawer.current?.showModal()}
            className="nav-toggle"
          >
            <Menu size={21} aria-hidden="true" />
          </button>
        </div>
        <dialog
          ref={drawer}
          id="navigation-drawer"
          className="nav-drawer"
          aria-label="Conference navigation"
          onClick={(event) => {
            if (event.target === event.currentTarget) drawer.current?.close();
          }}
        >
          <div className="flex flex-col h-full">
            <div className="drawer-heading">
              <Brand />
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => drawer.current?.close()}
                className="nav-toggle"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto overscroll-contain">
              <Navigation mobile />
            </div>
            <div className="drawer-actions space-y-2.5">
              <PrimaryAction />
              <a
                href={phoneHref}
                className="flex justify-center items-center gap-2 py-2.5 rounded-lg border border-border bg-white text-sm font-medium text-secondary hover:text-primary transition-colors tabular-nums"
              >
                <Phone size={15} aria-hidden="true" />{phone}
              </a>
            </div>
          </div>
        </dialog>
      </header>
    </>
  );
}
