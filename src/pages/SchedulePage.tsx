import { CalendarClock, Info } from 'lucide-react';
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
        breadcrumbs={[
          { label: 'Program' },
          { label: 'Conference Schedule' },
        ]}
      />

      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
        <div
          role="status"
          className="bg-surface border border-border rounded-lg p-5 flex items-start gap-3 text-sm text-text-muted"
        >
          <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            Session times, speakers, rooms, and the day-wise programme have not been confirmed.
            No sessions are listed until approved details are available.
          </p>
        </div>

        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4" aria-label="Confirmed event details">
          <div className="border border-border rounded-lg p-5 bg-white">
            <p className="text-xs font-semibold uppercase tracking-wider text-text-subtle flex items-center gap-2">
              <CalendarClock className="w-4 h-4 text-primary" aria-hidden="true" />
              Conference dates
            </p>
            <p className="font-display text-lg font-bold text-secondary mt-2">{dates.displayText}</p>
          </div>
          <div className="border border-border rounded-lg p-5 bg-white">
            <p className="text-xs font-semibold uppercase tracking-wider text-text-subtle">
              Participation mode
            </p>
            <p className="font-display text-lg font-bold text-secondary mt-2">
              {participationMode.displayText}
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
