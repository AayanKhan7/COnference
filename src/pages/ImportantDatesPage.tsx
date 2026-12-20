import { CalendarPlus, Info } from 'lucide-react';
import { conferenceCalendar } from '../config/calendar';
import { importantDates } from '../config/conference';
import { ImportantDatesTimeline } from '../components/ImportantDatesTimeline';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function ImportantDatesPage() {
  const calendar = conferenceCalendar();
  return (
    <>
      <PageMeta
        title="Important Dates"
        description="Official milestone timeline for ImCReTE 2027 (2nd & 3rd April 2027, Hybrid Mode) at Trinity Academy of Engineering, Pune."
      />
      <PageHeader
        title="Important Dates"
        subtitle="Save the conference dates and check the deadlines for authors and delegates."
        breadcrumbs={[
          { label: 'Program' },
          { label: 'Important Dates' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="bg-surface border border-border rounded-lg p-4 flex items-start gap-3 text-sm text-text-muted">
          <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            Conference dates are confirmed for <strong>2nd &amp; 3rd April 2027</strong> (Friday
            &amp; Saturday, Hybrid Mode). Submission and registration milestones marked{' '}
            <strong>To be announced</strong> will be updated once finalized.
          </p>
        </div>

        {calendar && (
          <a
            href={`data:text/calendar;charset=utf-8,${encodeURIComponent(calendar)}`}
            download="ImCReTE-2027.ics"
            className="inline-flex items-center gap-2 rounded-md bg-primary hover:bg-primary-dark px-4 py-3 text-sm font-semibold text-white"
          >
            <CalendarPlus className="w-4 h-4" aria-hidden="true" />
            Add conference dates to calendar (.ics)
          </a>
        )}
        <ImportantDatesTimeline dates={importantDates} />
      </div>
    </>
  );
}
