import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bell, ChevronLeft, ChevronRight } from 'lucide-react';
import { announcements } from '../config/conference';

export function AnnouncementsBar() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = announcements[activeIndex] ?? announcements[0];

  if (!current) return null;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? announcements.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === announcements.length - 1 ? 0 : prev + 1));
  };

  return (
    <section aria-label="Conference Announcements" className="bg-surface border-b border-border">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="bg-white border border-border rounded-lg p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="w-9 h-9 rounded-md bg-primary-tint text-primary flex items-center justify-center shrink-0 mt-0.5">
              <Bell className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                  {current.category}
                </span>
                <span className="text-border-strong" aria-hidden="true">
                  &bull;
                </span>
                <span className="text-xs font-medium text-text-subtle">{current.dateLabel}</span>
              </div>
              <h2 className="font-display text-base font-bold text-secondary">
                {current.title}
              </h2>
              <p className="text-sm text-text-muted mt-0.5 leading-relaxed">
                {current.summary}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between lg:justify-end gap-3 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-border">
            <Link
              to={current.link}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-dark whitespace-nowrap transition-colors"
            >
              <span>{current.linkLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            {announcements.length > 1 && (
              <div className="flex items-center gap-1.5 pl-3 border-l border-border">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous announcement"
                  className="w-8 h-8 rounded border border-border flex items-center justify-center text-text-muted hover:text-secondary hover:bg-surface transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="text-xs font-medium text-text-subtle tabular-nums px-1">
                  {activeIndex + 1} / {announcements.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next announcement"
                  className="w-8 h-8 rounded border border-border flex items-center justify-center text-text-muted hover:text-secondary hover:bg-surface transition-colors"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
