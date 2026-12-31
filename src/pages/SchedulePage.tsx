import { Link } from 'react-router-dom';
import { ArrowRight, CalendarClock, Info, Layers } from 'lucide-react';
import { conferenceConfig } from '../config/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function SchedulePage() {
  const { dates, participationMode } = conferenceConfig;

  return (
    <>
      <PageMeta
        title="Conference Schedule"
        description={`Schedule status and confirmed event dates for ${conferenceConfig.shortName}.`}
      />
      <PageHeader
        eyebrow="Programme"
        title="Conference Schedule"
        subtitle="The detailed day-wise programme will be published once approved by the organizing committee."
        breadcrumbs={[{ label: 'Program' }, { label: 'Conference Schedule' }]}
      />

      <div className="container-page py-[var(--space-section-sm)] space-y-8">
        <div
          role="status"
          className="bg-white border border-border-strong/70 border-l-2 border-l-primary rounded-[3px] p-6 sm:p-7 flex items-start gap-4 text-sm sm:text-base text-text-muted"
        >
          <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1.5">
            <p className="font-semibold text-secondary">Detailed programme pending confirmation</p>
            <p className="leading-relaxed max-w-[68ch]">
              Session times, keynote slots, paper presentation tracks, and hall assignments have not
              yet been finalized. No provisional session slots are displayed until approved details
              are issued.
            </p>
          </div>
        </div>

        <section
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          aria-label="Confirmed event details"
        >
          <div className="border border-border-strong/70 rounded-[3px] p-7 bg-surface space-y-2.5">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-primary">
              <CalendarClock className="w-4 h-4" aria-hidden="true" />
              <span>Confirmed Conference Dates</span>
            </div>
            <p className="font-display text-2xl font-semibold text-secondary tabular-nums">
              {dates.displayText}
            </p>
            <p className="text-xs text-text-subtle">
              {dates.daysText} · {dates.commencementTimeLabel}
            </p>
          </div>
          <div className="border border-border-strong/70 rounded-[3px] p-7 bg-surface space-y-2.5">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-primary">
              <Layers className="w-4 h-4" aria-hidden="true" />
              <span>Participation Mode</span>
            </div>
            <p className="font-display text-2xl font-semibold text-secondary">
              {participationMode.displayText}
            </p>
            <p className="text-xs text-text-subtle">{participationMode.detailText}</p>
          </div>
        </section>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            to="/important-dates"
            className="btn-press group inline-flex items-center gap-2 rounded-[3px] bg-secondary hover:bg-secondary-light px-5 py-2.5 text-sm font-semibold text-white"
          >
            <span>View Important Dates</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <Link
            to="/tracks"
            className="btn-press inline-flex items-center gap-2 rounded-[3px] border border-border-strong bg-white hover:border-primary hover:text-primary px-5 py-2.5 text-sm font-semibold text-secondary"
          >
            <span>Explore Research Areas</span>
          </Link>
        </div>
      </div>
    </>
  );
}
