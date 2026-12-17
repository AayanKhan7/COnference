import { Info } from 'lucide-react';
import { importantDates } from '../config/conference';
import { ImportantDatesTimeline } from '../components/ImportantDatesTimeline';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function ImportantDatesPage() {
  return (
    <>
      <PageMeta
        title="Important Dates"
        description="Official milestone timeline for manuscript submission, acceptance notification, registration, and conference dates for TECHTONIC 2027."
      />
      <PageHeader
        eyebrow="Schedule & Milestones"
        title="Important Dates"
        subtitle="Key submission, peer-review, registration, and conference commencement milestones for TECHTONIC 2027."
        breadcrumbs={[
          { label: 'Program' },
          { label: 'Important Dates' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="bg-surface border border-border rounded-lg p-4 flex items-start gap-3 text-sm text-text-muted">
          <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            Official dates are under institutional confirmation. Unconfirmed milestones display{' '}
            <strong>To be announced</strong> and will be updated centrally once ratified.
          </p>
        </div>

        <ImportantDatesTimeline dates={importantDates} />
      </div>
    </>
  );
}
