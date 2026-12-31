import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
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
    <section
      className="flex-1 flex flex-col sm:flex-row sm:items-center gap-4 min-w-0"
      aria-label="Conference announcements"
    >
      <div
        key={current.id}
        className="min-w-0 flex-1 soft-swap"
        aria-live="polite"
        aria-atomic="true"
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary">
            Notice
          </span>
          <span className="text-[11px] font-semibold text-accent-ink border border-accent-ink/25 bg-accent-tint/70 px-1.5 py-0.5 rounded-[2px]">
            {current.dateLabel}
          </span>
          <span className="text-xs text-text-subtle tabular-nums ml-auto sm:ml-0">
            {String(activeIndex + 1).padStart(2, '0')} / {String(announcements.length).padStart(2, '0')}
          </span>
        </div>
        <Link
          to={current.link}
          className="group inline-flex items-center gap-2 text-sm sm:text-[0.98rem] font-semibold text-secondary hover:text-primary leading-snug transition-colors"
        >
          <span>{current.title}</span>
          <ArrowRight
            className="w-4 h-4 text-primary shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>

      {announcements.length > 1 && (
        <div className="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous announcement"
            className="btn-press grid place-items-center w-9 h-9 rounded-[3px] border border-border-strong bg-white text-secondary hover:border-primary hover:text-primary"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next announcement"
            className="btn-press grid place-items-center w-9 h-9 rounded-[3px] border border-border-strong bg-white text-secondary hover:border-primary hover:text-primary"
          >
            <ChevronRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
}
