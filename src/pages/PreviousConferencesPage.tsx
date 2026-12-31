import { ConferenceArchive } from '../components/ConferenceArchive';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function PreviousConferencesPage() {
  return (
    <>
      <PageMeta
        title="Past Conferences"
        description="A verified chronological archive of conferences hosted by Trinity Academy of Engineering."
      />
      <PageHeader
        eyebrow="Institutional Legacy"
        title="Past Conferences"
        subtitle="Verified proceedings, ISBN records, and event photography across previous editions."
        breadcrumbs={[{ label: 'Past Conferences' }]}
      />
      <section className="container-page py-[var(--space-section-sm)]">
        <ConferenceArchive defaultMode="ledger" />
      </section>
    </>
  );
}
