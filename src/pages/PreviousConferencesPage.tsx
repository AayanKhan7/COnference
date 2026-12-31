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
        title="Past Conferences"
        subtitle="Celebrating research, innovation and academic collaboration."
        breadcrumbs={[{ label: 'Past Conferences' }]}
      />
      <section className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <ConferenceArchive />
      </section>
    </>
  );
}
