import { CalendarClock, CheckCircle2, Clock } from 'lucide-react';
import type { ImportantDateItem, MilestoneStatus } from '../types/conference';

interface ImportantDatesTimelineProps {
  dates: ImportantDateItem[];
  compact?: boolean;
}

function StatusPill({ status }: { status: MilestoneStatus }) {
  switch (status) {
    case 'completed':
      return (
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-success bg-green-50 border border-green-200 px-2 py-0.5 rounded">
          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
          Completed
        </span>
      );
    case 'active':
      return (
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-primary bg-primary-tint border border-primary/25 px-2 py-0.5 rounded">
          <Clock className="w-3 h-3" aria-hidden="true" />
          Active
        </span>
      );
    case 'upcoming':
      return (
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-secondary bg-surface-alt border border-border px-2 py-0.5 rounded">
          <CalendarClock className="w-3 h-3" aria-hidden="true" />
          Upcoming
        </span>
      );
    case 'tba':
    default:
      return (
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-text-subtle bg-white border border-border px-2 py-0.5 rounded">
          <Clock className="w-3 h-3" aria-hidden="true" />
          TBA
        </span>
      );
  }
}

export function ImportantDatesTimeline({
  dates,
  compact = false,
}: ImportantDatesTimelineProps) {
  return (
    <div>
      {/* Desktop Connected Milestone Grid */}
      <div className="hidden lg:block relative">
        <div
          className="grid gap-3.5"
          style={{ gridTemplateColumns: `repeat(${dates.length}, minmax(0, 1fr))` }}
        >
          {dates.map((item, idx) => (
            <div key={item.id} className="flex flex-col items-center text-center">
              <div className="w-9 h-9 rounded-full bg-white border-2 border-secondary text-secondary font-display text-xs font-bold tabular-nums flex items-center justify-center relative z-10 mb-3">
                {String(idx + 1).padStart(2, '0')}
              </div>
              <div className="w-full bg-white border border-border rounded-lg p-4 flex-1 flex flex-col justify-between text-left">
                <div className="space-y-2">
                  <StatusPill status={item.status} />
                  <h3 className="font-display text-sm font-bold text-secondary leading-snug">
                    {item.milestone}
                  </h3>
                  {!compact && (
                    <p className="text-xs text-text-muted leading-relaxed">{item.description}</p>
                  )}
                </div>
                <p className="mt-4 pt-2.5 border-t border-border text-xs font-semibold text-primary tabular-nums">
                  {item.dateDisplay}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile & Tablet Vertical Spine Timeline */}
      <ol className="lg:hidden relative border-l-2 border-border ml-4 space-y-4 pl-6">
        {dates.map((item, idx) => (
          <li key={item.id} className="relative">
            <span
              className="absolute -left-[35px] top-3 w-4 h-4 rounded-full bg-white border-2 border-primary flex items-center justify-center"
              aria-hidden="true"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            </span>
            <div className="bg-white border border-border rounded-lg p-4 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-text-subtle tabular-nums">
                  Step {String(idx + 1).padStart(2, '0')}
                </span>
                <StatusPill status={item.status} />
              </div>
              <h3 className="font-display text-base font-bold text-secondary">{item.milestone}</h3>
              <p className="text-xs sm:text-sm font-semibold text-primary">{item.dateDisplay}</p>
              {!compact && (
                <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                  {item.description}
                </p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
