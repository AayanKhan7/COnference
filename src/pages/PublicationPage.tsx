import { BookCheck, Building, FileCheck2, Info, ShieldAlert } from 'lucide-react';
import { conferenceConfig } from '../config/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function PublicationPage() {
  const { proposedAssociations } = conferenceConfig;

  return (
    <>
      <PageMeta
        title="Publication & Proposed Associations"
        description="Proposed academic and publishing associations for ImCReTE 2027; proceedings and indexing remain unconfirmed."
      />
      <PageHeader
        title="Publication & Proposed Associations"
        subtitle="No proceedings, publisher, or indexing arrangement is confirmed."
        breadcrumbs={[{ label: 'Program' }, { label: 'Publication & Associations' }]}
      />

      <div className="container-wide py-12 lg:py-16 space-y-12">
        <section className="space-y-6">
          <div className="bg-surface border border-border rounded-md p-5 flex items-start gap-3 text-sm text-text-muted">
            <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <p className="leading-relaxed">
              Per the official college notice dated{' '}
              <strong className="text-secondary">{conferenceConfig.noticeDate}</strong>, the
              academic and publishing associations listed below are currently{' '}
              <strong className="text-secondary">proposed</strong>. Final proceedings publication
              and indexing database confirmations will be published here once formal agreements are
              executed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {proposedAssociations.map((assoc) => (
              <article
                key={assoc.id}
                className="bg-white border border-border rounded-md p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-text-subtle">{assoc.role}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-primary-tint border border-primary/20 text-[11px] font-semibold text-primary">
                    {assoc.status}
                  </span>
                </div>

                <div className="flex items-start gap-4">
                  {assoc.id === 'assoc-langbustech' ? (
                    <img
                      src="/images/langbustech-crest.jpg"
                      alt="Langbustech University emblem"
                      className="w-12 h-12 rounded-md object-cover border border-border shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-md bg-surface-alt text-secondary flex items-center justify-center shrink-0">
                      <Building className="w-5 h-5" aria-hidden="true" />
                    </div>
                  )}
                  <div>
                    <h2 className="font-display text-xl font-bold text-secondary">{assoc.name}</h2>
                    <p className="text-sm text-text-muted mt-0.5">{assoc.locationOrScope}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              icon: FileCheck2,
              title: 'Proceedings & ISBN',
              text: 'Proceedings format, ISBN details, and publication terms have not been confirmed.',
            },
            {
              icon: BookCheck,
              title: 'Publisher & Indexing',
              text: 'Springer / ASME is mentioned only as a proposed association. No publisher commitment or indexing guarantee has been confirmed.',
            },
            {
              icon: ShieldAlert,
              title: 'Review & Author Policies',
              text: 'Peer-review, originality, registration, and presentation policies await approved instructions from the organizers.',
            },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="border border-border rounded-md p-6 bg-surface space-y-3">
              <div className="w-10 h-10 rounded-md bg-white border border-border text-primary grid place-items-center">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-display text-base font-bold text-secondary">{title}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{text}</p>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
