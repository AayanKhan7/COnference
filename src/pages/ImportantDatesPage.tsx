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
        description="Official milestone timeline for ImCReTE 2027 (2ⁿᵈ & 3ʳᵈ April 2027, Hybrid Mode) at Trinity Academy of Engineering, Pune."
      />
      <PageHeader
        title="Important Dates"
        subtitle="Save the conference dates and check the deadlines for authors and delegates."
        breadcrumbs={[{ label: 'Program' }, { label: 'Important Dates' }]}
      />

      <div className="container-wide py-12 lg:py-16 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="bg-surface border border-border rounded-md p-4 sm:p-5 flex items-start gap-3 text-sm text-text-muted max-w-3xl">
            <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              The conference is scheduled for <strong className="text-secondary">2 &amp; 3 April 2027</strong>. Other
              milestones are proposed dates and remain subject to committee approval. The conference is
              planned in <strong className="text-secondary">Hybrid Mode</strong> at Trinity Academy of Engineering, Pune.
            </p>
          </div>

          {calendar && (
            <a
              href={`data:text/calendar;charset=utf-8,${encodeURIComponent(calendar)}`}
              download="ImCReTE-2027.ics"
              className="btn-press inline-flex items-center justify-center gap-2 rounded-md bg-primary hover:bg-primary-dark px-5 py-3.5 text-sm font-semibold text-white shadow-sm shrink-0"
            >
              <CalendarPlus className="w-4 h-4" aria-hidden="true" />
              <span>Add to calendar (.ics)</span>
            </a>
          )}
        </div>

        <ImportantDatesTimeline dates={importantDates} />
      </div>
    </>
  );
}
