import { CalendarClock, Info, Layers } from 'lucide-react';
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
        title="Conference Schedule"
        subtitle="The detailed programme will be published after it has been approved."
        breadcrumbs={[{ label: 'Program' }, { label: 'Conference Schedule' }]}
      />

      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-6">
        <div
          role="status"
          className="bg-surface border border-border rounded-md p-6 flex items-start gap-3.5 text-sm sm:text-base text-text-muted"
        >
          <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            Session times, speakers, rooms, and the day-wise programme have not been confirmed.
            No sessions are listed until approved details are available.
          </p>
        </div>

        <section
          className="grid grid-cols-1 sm:grid-cols-2 gap-5"
          aria-label="Confirmed event details"
        >
          <div className="border border-border rounded-md p-6 bg-white space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary">
              <CalendarClock className="w-4 h-4" aria-hidden="true" />
              <span>Conference dates</span>
            </div>
            <p className="font-display text-xl font-bold text-secondary tabular-nums">
              {dates.displayText}
            </p>
          </div>
          <div className="border border-border rounded-md p-6 bg-white space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-semibold text-primary">
              <Layers className="w-4 h-4" aria-hidden="true" />
              <span>Participation mode</span>
            </div>
            <p className="font-display text-xl font-bold text-secondary">
              {participationMode.displayText}
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
