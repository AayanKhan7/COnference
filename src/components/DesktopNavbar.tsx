import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown, Landmark, Phone } from 'lucide-react';
import { conferenceConfig } from '../config/conference';
import { useScrollProgressRef } from '../hooks/useScrollMotion';
import {
  navItems,
  primaryActionLabel,
  primaryActionPath,
  primaryPhone,
  primaryPhoneHref,
} from './navData';

const { institution, venue, namePrefix, year, shortName } = conferenceConfig;

function DesktopInstitutionBar() {
  return (
    <div className="desktop-institution-bar">
      <div className="nav-width flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 min-w-0">
          <Landmark size={13} className="text-accent shrink-0" aria-hidden="true" />
          <span className="font-semibold text-white">KJ&apos;s Educational Institutes</span>
          <span className="institution-divider" aria-hidden="true" />
          <span className="truncate text-white/85">{venue.institutionName}</span>
          <span className="hidden xl:inline institution-divider" aria-hidden="true" />
          <span className="hidden xl:inline text-accent-light font-medium">
            {institution.naacGrade}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <a href={primaryPhoneHref} className="flex items-center gap-1.5 tabular-nums">
            <Phone size={12} aria-hidden="true" />
            {primaryPhone}
          </a>
          <span className="institution-divider" aria-hidden="true" />
          <a
            href={institution.officialWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 font-medium text-white"
          >
            <span>Official TAE Website</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function DesktopNavbar() {
  const { pathname, key } = useLocation();
  const [expanded, setExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [indicator, setIndicator] = useState<{ left: number; width: number; opacity: number }>({
    left: 0,
    width: 0,
    opacity: 0,
  });

  const navRef = useRef<HTMLElement>(null);
  const headerRef = useScrollProgressRef<HTMLElement>();

  const moveIndicatorTo = useCallback((el: HTMLElement | null) => {
    const nav = navRef.current;
    if (!nav || !el) {
      setIndicator((prev) => ({ ...prev, opacity: 0 }));
      return;
    }
    const navRect = nav.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    setIndicator({
      left: elRect.left - navRect.left,
      width: elRect.width,
      opacity: 1,
    });
  }, []);

  const resetIndicatorToActive = useCallback(() => {
    const activeEl = navRef.current?.querySelector<HTMLElement>(
      '[aria-expanded="true"], [aria-current="page"], [data-active="true"]'
    );
    moveIndicatorTo(activeEl ?? null);
  }, [moveIndicatorTo]);

  useEffect(() => {
    setExpanded(null);
  }, [key]);

  useEffect(() => {
    const id = window.requestAnimationFrame(resetIndicatorToActive);
    return () => window.cancelAnimationFrame(id);
  }, [pathname, expanded, resetIndicatorToActive]);

  useEffect(() => {
    window.addEventListener('resize', resetIndicatorToActive);
    return () => window.removeEventListener('resize', resetIndicatorToActive);
  }, [resetIndicatorToActive]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!expanded) return;
    function dismiss(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) setExpanded(null);
    }
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [expanded]);

  return (
    <div className="desktop-navbar-shell">
      <DesktopInstitutionBar />
      <header ref={headerRef} className="site-header desktop-header" data-scrolled={scrolled}>
        <div className="nav-width desktop-nav-row">
          {/* Brand Lockup */}
          <Link
            to="/"
            className="nav-brand"
            aria-label={shortName + ' Home — ' + venue.institutionName}
          >
            <img src="/images/trinity-logo.png" width="40" height="58" alt="" />
            <span className="nav-brand-text">
              <span className="nav-brand-title">
                {namePrefix} <em>{year}</em>
              </span>
              <span className="nav-brand-sub">4ᵗʰ Edition · TAE Pune</span>
            </span>
          </Link>

          {/* Horizontal Navigation with Sliding Underline + Curtain Drop Mega-Menus */}
          <nav
            ref={navRef}
            aria-label="Desktop primary navigation"
            className="desktop-links"
            onMouseLeave={resetIndicatorToActive}
          >
            {/* Gliding active/hover indicator */}
            <span
              aria-hidden="true"
              className="desktop-sliding-indicator"
              style={{
                transform: `translate3d(${indicator.left}px, 0, 0)`,
                width: `${indicator.width}px`,
                opacity: indicator.opacity,
              }}
            />

            {navItems.map((item) => {
              if ('to' in item) {
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="nav-item"
                    aria-current={pathname === item.to ? 'page' : undefined}
                    onMouseEnter={(e) => moveIndicatorTo(e.currentTarget)}
                    onFocus={(e) => moveIndicatorTo(e.currentTarget)}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isOpen = expanded === item.label;
              const active = item.children.some((child) => child.to === pathname);
              const panelId = 'desktop-nav-' + item.label.toLowerCase();

              return (
                <div
                  key={item.label}
                  className="nav-group"
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(null);
                  }}
                  onKeyDown={(event) => {
                    if (isOpen && event.key === 'Escape') {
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
                    onMouseEnter={(e) => moveIndicatorTo(e.currentTarget)}
                    onFocus={(e) => moveIndicatorTo(e.currentTarget)}
                  >
                    {item.label}
                    <ChevronDown size={14} aria-hidden="true" />
                  </button>

                  {isOpen && (
                    <div id={panelId} className="mega-panel">
                      <div className="mega-grid">
                        <div className="mega-links">
                          {item.children.map(({ to, label, hint, icon: Icon }) => (
                            <Link
                              key={to}
                              to={to}
                              aria-current={pathname === to ? 'page' : undefined}
                            >
                              <span className="nav-panel-icon" aria-hidden="true">
                                <Icon size={16} strokeWidth={1.7} />
                              </span>
                              <span className="min-w-0">
                                <span className="block text-[0.84rem] font-semibold leading-tight">
                                  {label}
                                </span>
                                {hint && (
                                  <span className="block text-[0.74rem] text-text-subtle leading-snug mt-0.5 truncate">
                                    {hint}
                                  </span>
                                )}
                              </span>
                            </Link>
                          ))}
                        </div>
                        <aside className="mega-feature">
                          {item.feature.image && (
                            <div className="mega-feature-media">
                              <img
                                src={item.feature.image}
                                alt={item.feature.imageAlt ?? ''}
                                className="w-full h-full object-cover campus-photo-grade"
                                loading="lazy"
                              />
                            </div>
                          )}
                          <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-primary">
                            {item.feature.eyebrow}
                          </p>
                          <p className="font-display text-lg font-semibold text-secondary leading-snug mt-1">
                            {item.feature.title}
                          </p>
                          <p className="text-xs text-text-muted leading-relaxed mt-1.5">
                            {item.feature.body}
                          </p>
                          <Link to={item.feature.to} className="mega-feature-cta">
                            <span>{item.feature.cta}</span>
                            <ArrowRight size={13} aria-hidden="true" />
                          </Link>
                        </aside>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Primary Action */}
          <Link className="nav-action" to={primaryActionPath}>
            <span>{primaryActionLabel}</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="scroll-progress-bar" aria-hidden="true" />
      </header>
    </div>
  );
}
