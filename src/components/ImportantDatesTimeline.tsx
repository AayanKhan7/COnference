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
        <span className="inline-flex items-center gap-1 text-label font-semibold text-success bg-green-50 border border-green-200 px-2 py-0.5 rounded">
          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
          Completed
        </span>
      );
    case 'active':
      return (
        <span className="inline-flex items-center gap-1 text-label font-semibold text-primary bg-primary-tint border border-primary/25 px-2 py-0.5 rounded">
          <Clock className="w-3 h-3" aria-hidden="true" />
          Active
        </span>
      );
    case 'upcoming':
      return (
        <span className="inline-flex items-center gap-1 text-label font-semibold text-secondary bg-surface-alt border border-border px-2 py-0.5 rounded">
          <CalendarClock className="w-3 h-3" aria-hidden="true" />
          Upcoming
        </span>
      );
    case 'tentative':
      return (
        <span className="inline-flex items-center gap-1 text-label font-semibold text-warning bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
          <Clock className="w-3 h-3" aria-hidden="true" />
          Proposed
        </span>
      );
    case 'tba':
      return null;
  }
}

export function ImportantDatesTimeline({
  dates,
  compact = false,
}: ImportantDatesTimelineProps) {
  return (
    <ol className={compact ? 'grid md:grid-cols-2 gap-3' : 'divide-y divide-border border-y border-border'}>
      {dates.map((item, index) => (
        <li key={item.id} className={`flex items-start gap-4 sm:gap-5 ${
          compact ? 'rounded-lg border border-border p-4' : 'py-6 sm:px-3'
        }`}>
          <span aria-hidden="true" className="grid place-items-center shrink-0 size-9 rounded-full bg-primary-tint text-primary text-sm font-semibold">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="flex flex-1 flex-col sm:flex-row sm:justify-between gap-2 sm:gap-5">
            <div>
              <h3 className="font-semibold text-secondary">{item.milestone}</h3>
              {!compact && (
                <p className="text-sm text-text-muted leading-relaxed mt-1">{item.description}</p>
              )}
            </div>
            <div className="shrink-0 sm:text-right">
              <p className={item.status === 'tba' ? 'text-sm text-text-subtle' : 'text-sm font-semibold text-primary'}>
                {item.dateDisplay}
              </p>
              {!compact && item.status !== 'tba' && <StatusPill status={item.status} />}
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
