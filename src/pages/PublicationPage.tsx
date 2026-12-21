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
        breadcrumbs={[
          { label: 'Program' },
          { label: 'Publication & Associations' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Proposed Associations Section — Clearly marked Proposed */}
        <section className="space-y-5">
          <div className="bg-surface border border-border rounded-lg p-5 flex items-start gap-3 text-sm text-text-muted">
            <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              Per the official college notice dated <strong>{conferenceConfig.noticeDate}</strong>,
              the academic and publishing associations listed below are currently{' '}
              <strong>proposed</strong>. Final proceedings publication and indexing database
              confirmations will be published here once formal agreements are executed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {proposedAssociations.map((assoc) => (
              <article
                key={assoc.id}
                className="bg-white border border-border border-l-4 border-l-secondary rounded-lg p-6 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-text-subtle">
                    {assoc.role}
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-primary-tint border border-primary/20 text-label font-bold uppercase tracking-wider text-primary">
                    {assoc.status}
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  {assoc.id === 'assoc-langbustech' ? (
                    <img
                      src="/images/langbustech-crest.jpg"
                      alt="Langbustech University emblem"
                      className="w-11 h-11 rounded-md object-cover border border-border shrink-0"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-md bg-surface border border-border text-secondary flex items-center justify-center shrink-0">
                      <Building className="w-5 h-5" aria-hidden="true" />
                    </div>
                  )}
                  <div>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-secondary">
                      {assoc.name}
                    </h2>
                    <p className="text-sm text-text-muted mt-0.5">{assoc.locationOrScope}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Publication details remain pending until formally approved. */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-border rounded-lg p-6 bg-white space-y-2.5">
            <FileCheck2 className="w-5 h-5 text-primary" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-secondary">
              Proceedings &amp; ISBN
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Proceedings format, ISBN details, and publication terms have not been confirmed.
            </p>
          </div>

          <div className="border border-border rounded-lg p-6 bg-white space-y-2.5">
            <BookCheck className="w-5 h-5 text-primary" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-secondary">
              Publisher &amp; Indexing
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Springer / ASME is mentioned only as a proposed association. No publisher commitment
              or indexing guarantee has been confirmed.
            </p>
          </div>

          <div className="border border-border rounded-lg p-6 bg-white space-y-2.5">
            <ShieldAlert className="w-5 h-5 text-primary" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-secondary">
              Review &amp; Author Policies
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Peer-review, originality, registration, and presentation policies await approved
              instructions from the organizers.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
