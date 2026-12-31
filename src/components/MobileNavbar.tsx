import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Phone,
} from 'lucide-react';
import { conferenceConfig } from '../config/conference';
import {
  navItems,
  primaryActionLabel,
  primaryActionPath,
  primaryPhone,
  primaryPhoneHref,
  type NavGroup,
} from './navData';

const { institution, venue, namePrefix, year, shortName, dates, participationMode } =
  conferenceConfig;

export function MobileNavbar() {
  const { pathname, key } = useLocation();
  const [open, setOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState<NavGroup | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const previousOpenRef = useRef(false);

  // Close drawer on route change
  useEffect(() => {
    setOpen(false);
    setActiveGroup(null);
  }, [key]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close cleanly when resizing up to desktop
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 64rem)');
    const onResize = () => {
      if (desktop.matches) {
        setOpen(false);
        setActiveGroup(null);
      }
    };
    desktop.addEventListener('change', onResize);
    return () => desktop.removeEventListener('change', onResize);
  }, []);

  // Body scroll lock, Escape key, and focus management
  useEffect(() => {
    if (open) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      const frame = window.requestAnimationFrame(() => closeBtnRef.current?.focus());

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          if (activeGroup) {
            setActiveGroup(null);
          } else {
            setOpen(false);
          }
        }
      };
      window.addEventListener('keydown', onKeyDown);
      previousOpenRef.current = true;

      return () => {
        window.cancelAnimationFrame(frame);
        document.body.style.overflow = prevOverflow;
        window.removeEventListener('keydown', onKeyDown);
      };
    }

    if (previousOpenRef.current) {
      previousOpenRef.current = false;
      toggleBtnRef.current?.focus();
    }
  }, [open, activeGroup]);

  return (
    <div className="mobile-navbar-shell">
      {/* Compact Sticky Top-Only Mobile Bar */}
      <header className="mobile-top-bar" data-scrolled={scrolled}>
        <div className="mobile-top-inner">
          <Link
            to="/"
            className="mobile-brand"
            aria-label={shortName + ' Home — ' + venue.institutionName}
          >
            <img src="/images/trinity-logo.png" width="34" height="48" alt="" />
            <span className="mobile-brand-copy">
              <span className="mobile-brand-title">
                {namePrefix} <em>{year}</em>
              </span>
              <span className="mobile-brand-sub">TAE Pune · {participationMode.displayText}</span>
            </span>
          </Link>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={primaryPhoneHref}
              aria-label={`Call ${primaryPhone}`}
              className="mobile-call-chip"
            >
              <Phone size={15} aria-hidden="true" />
            </a>

            <button
              ref={toggleBtnRef}
              type="button"
              aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={open}
              aria-controls="mobile-slide-drawer"
              onClick={() => {
                setActiveGroup(null);
                setOpen((prev) => !prev);
              }}
              className="mobile-burger-btn"
              data-open={open}
            >
              <span className="mobile-burger-lines" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Backdrop + Right-Sliding Layered Drawer */}
      <div
        className="mobile-backdrop"
        data-open={open}
        aria-hidden="true"
        onClick={() => {
          setOpen(false);
          setActiveGroup(null);
        }}
      />

      <aside
        id="mobile-slide-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        aria-hidden={!open}
        data-open={open}
        className="mobile-slide-drawer"
      >
        {/* Drawer Header */}
        <div className="mobile-sheet-head">
          <div className="mobile-brand">
            <img src="/images/trinity-logo.png" width="34" height="48" alt="" />
            <span className="mobile-brand-copy">
              <span className="mobile-brand-title">
                {namePrefix} <em>{year}</em>
              </span>
              <span className="mobile-brand-sub">4ᵗʰ Edition · TAE Pune</span>
            </span>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            tabIndex={open ? 0 : -1}
            onClick={() => {
              setOpen(false);
              setActiveGroup(null);
            }}
            aria-label="Close navigation menu"
            className="mobile-sheet-close"
          >
            <span className="mobile-burger-lines is-x" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>

        {/* Conference Facts Strip */}
        <div className="grid grid-cols-2 gap-2 px-5 py-3 bg-surface border-b border-border shrink-0">
          <div className="bg-white border border-border rounded-[3px] px-3 py-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-primary">
              Dates
            </p>
            <p className="text-xs font-semibold text-secondary tabular-nums mt-0.5 truncate">
              {dates.displayText}
            </p>
          </div>
          <div className="bg-white border border-border rounded-[3px] px-3 py-2">
            <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-primary">
              Mode
            </p>
            <p className="text-xs font-semibold text-secondary mt-0.5 truncate">
              {participationMode.displayText}
            </p>
          </div>
        </div>

        {/* Horizontal Drill-Down Sliding Stage (Level 1 ⇄ Level 2) */}
        <div className="mobile-slide-viewport">
          <div
            className="mobile-slide-track"
            data-level={activeGroup ? 'sub' : 'root'}
          >
            {/* LEVEL 1: Root Navigation List */}
            <nav
              aria-label="Mobile main menu"
              className="mobile-slide-pane px-5 py-3"
              aria-hidden={Boolean(activeGroup)}
            >
              <ul className="divide-y divide-border">
                {navItems.map((item, idx) => {
                  const delayStyle = { transitionDelay: open ? `${50 + idx * 35}ms` : '0ms' };

                  if ('to' in item) {
                    const active = pathname === item.to;
                    return (
                      <li key={item.to} className="mobile-stagger-row" style={delayStyle}>
                        <Link
                          to={item.to}
                          tabIndex={open && !activeGroup ? 0 : -1}
                          aria-current={active ? 'page' : undefined}
                          className="mobile-sheet-link"
                        >
                          <span>{item.label}</span>
                          <ArrowRight size={16} className="text-text-subtle" aria-hidden="true" />
                        </Link>
                      </li>
                    );
                  }

                  const active = item.children.some((child) => child.to === pathname);
                  return (
                    <li key={item.label} className="mobile-stagger-row" style={delayStyle}>
                      <button
                        type="button"
                        tabIndex={open && !activeGroup ? 0 : -1}
                        onClick={() => setActiveGroup(item)}
                        data-active={active}
                        className="mobile-sheet-trigger"
                      >
                        <span className="flex items-baseline gap-2.5">
                          <span>{item.label}</span>
                          <span className="font-sans text-xs font-medium text-text-subtle tabular-nums">
                            {item.children.length}
                          </span>
                        </span>
                        <ChevronRight size={18} className="text-primary" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* LEVEL 2: Sub-Menu Panel sliding in from right */}
            <nav
              aria-label={activeGroup ? `${activeGroup.label} links` : 'Submenu links'}
              className="mobile-slide-pane px-5 py-3"
              aria-hidden={!activeGroup}
            >
              {activeGroup && (
                <div className="space-y-4">
                  <button
                    type="button"
                    tabIndex={open && activeGroup ? 0 : -1}
                    onClick={() => setActiveGroup(null)}
                    className="mobile-back-btn"
                  >
                    <ArrowLeft size={15} aria-hidden="true" />
                    <span>All sections</span>
                  </button>

                  <div className="pb-3 border-b border-border">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
                      Section
                    </p>
                    <h2 className="font-display text-2xl font-semibold text-secondary mt-0.5">
                      {activeGroup.label}
                    </h2>
                  </div>

                  <div className="space-y-1">
                    {activeGroup.children.map(({ to, label, hint, icon: Icon }) => (
                      <Link
                        key={to}
                        to={to}
                        tabIndex={open && activeGroup ? 0 : -1}
                        aria-current={pathname === to ? 'page' : undefined}
                        className="mobile-sheet-sublink"
                      >
                        <span className="mobile-sheet-icon" aria-hidden="true">
                          <Icon size={16} strokeWidth={1.75} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold leading-tight">{label}</span>
                          {hint && (
                            <span className="block text-xs text-text-subtle leading-snug mt-0.5">
                              {hint}
                            </span>
                          )}
                        </span>
                      </Link>
                    ))}
                  </div>

                  <div className="mt-4 p-4 rounded-[3px] bg-surface border border-border space-y-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-primary">
                      {activeGroup.feature.eyebrow}
                    </p>
                    <p className="font-display text-base font-semibold text-secondary">
                      {activeGroup.feature.title}
                    </p>
                    <p className="text-xs text-text-muted leading-relaxed">
                      {activeGroup.feature.body}
                    </p>
                    <Link
                      to={activeGroup.feature.to}
                      tabIndex={open && activeGroup ? 0 : -1}
                      className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-primary"
                    >
                      <span>{activeGroup.feature.cta}</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}
            </nav>
          </div>
        </div>

        {/* Drawer Footer Actions */}
        <div className="mobile-sheet-foot space-y-2.5">
          <Link
            to={primaryActionPath}
            tabIndex={open ? 0 : -1}
            className="nav-action w-full min-h-[44px]"
          >
            <span>{primaryActionLabel}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <div className="grid grid-cols-2 gap-2">
            <a
              href={primaryPhoneHref}
              tabIndex={open ? 0 : -1}
              className="flex justify-center items-center gap-1.5 min-h-[42px] rounded-[3px] border border-border-strong bg-white text-xs font-semibold text-secondary hover:text-primary tabular-nums"
            >
              <Phone size={14} aria-hidden="true" />
              <span>Call TAE</span>
            </a>
            <a
              href={institution.officialWebsite}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={open ? 0 : -1}
              className="flex justify-center items-center gap-1.5 min-h-[42px] rounded-[3px] border border-border-strong bg-white text-xs font-semibold text-secondary hover:text-primary"
            >
              <span>TAE Website</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}
