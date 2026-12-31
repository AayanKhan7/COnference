import type { ImportantDateItem, MilestoneStatus } from '../types/conference';

interface ImportantDatesTimelineProps {
  dates: ImportantDateItem[];
  compact?: boolean;
}

function StatusLabel({ status }: { status: MilestoneStatus }) {
  switch (status) {
    case 'completed':
      return (
        <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-success">
          Completed
        </span>
      );
    case 'active':
      return (
        <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-primary">
          Active
        </span>
      );
    case 'upcoming':
      return (
        <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-primary">
          Confirmed
        </span>
      );
    case 'tentative':
      return (
        <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-accent-ink">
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
  if (compact) {
    return (
      <ol className="divide-y divide-border border-y border-border">
        {dates.map((item) => (
          <li key={item.id} className="py-3.5 flex items-baseline justify-between gap-4">
            <h3 className="font-sans font-semibold text-sm text-secondary">{item.milestone}</h3>
            <p className="text-xs font-semibold text-primary tabular-nums shrink-0">
              {item.dateDisplay}
            </p>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ol className="divide-y divide-border border-y border-border-strong/70">
      {dates.map((item, idx) => {
        const isConfirmed = item.status === 'upcoming' || item.status === 'active';
        return (
          <li
            key={item.id}
            className={`py-5 sm:py-6 px-4 sm:px-5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-3 sm:gap-8 ${
              isConfirmed ? 'bg-primary-tint border-l-2 border-l-primary' : 'bg-transparent'
            }`}
          >
            <div className="flex items-baseline gap-4 min-w-0">
              <span className="font-display italic text-base font-semibold text-primary tabular-nums w-6 shrink-0">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <div className="space-y-1 min-w-0">
                <h3 className="font-display text-lg sm:text-xl font-semibold text-secondary leading-snug">
                  {item.milestone}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">{item.description}</p>
              </div>
            </div>
            <div className="shrink-0 pl-10 sm:pl-0 sm:text-right flex sm:flex-col items-baseline sm:items-end gap-3 sm:gap-1">
              <p
                className={`text-sm sm:text-base font-bold tabular-nums ${
                  item.status === 'tba'
                    ? 'text-text-subtle'
                    : isConfirmed
                      ? 'text-primary'
                      : 'text-secondary'
                }`}
              >
                {item.dateDisplay}
              </p>
              {item.status !== 'tba' && <StatusLabel status={item.status} />}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
