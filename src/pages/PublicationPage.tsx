import { BookCheck, FileCheck2, ShieldAlert } from 'lucide-react';
import { conferenceConfig } from '../config/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function PublicationPage() {
  const { association } = conferenceConfig;

  return (
    <>
      <PageMeta
        title="Publication & Indexing"
        description="Conference proceedings standards, IEEE Pune Section association, peer-review ethics, and indexing status for TECHTONIC 2027."
      />
      <PageHeader
        eyebrow="Scholarly Dissemination"
        title="Publication & Indexing"
        subtitle="Publication eligibility, editorial review policies, and official proceedings partner confirmation status."
        breadcrumbs={[
          { label: 'Program' },
          { label: 'Publication & Indexing' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <section className="bg-secondary bg-engineering-grid-dark text-white rounded-lg p-6 sm:p-8 lg:p-10 space-y-4">
          {association.enabled && (
            <div className="inline-flex items-center bg-white rounded-md px-3 py-1.5">
              <img
                src="/images/ieee-pune-section.png"
                alt="IEEE Pune Section"
                className="h-6 w-auto object-contain"
              />
            </div>
          )}

          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              {association.enabled
                ? `${association.label} ${association.partnerName}`
                : 'Proceedings Partner Status'}
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
              Proceedings &amp; Indexing Partner Confirmation
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed">
              Organized in association with <strong>{association.partnerName}</strong> (supported by{' '}
              {association.studentBranchName}). All accepted and presented manuscripts will be
              considered for proceedings publication subject to technical quality, plagiarism
              screening, and scoping approval.
            </p>
            <p className="text-xs sm:text-sm font-medium text-white/75 pt-1">
              Conference Record Number:{' '}
              <span className="text-white font-semibold">
                {association.conferenceRecordNumber ?? 'To be announced'}
              </span>{' '}
              &bull; Final indexing database inclusions will be published only upon written
              confirmation.
            </p>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="border border-border rounded-lg p-6 bg-white space-y-2.5">
            <FileCheck2 className="w-5 h-5 text-primary" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-secondary">
              Publication Eligibility
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Only original, peer-reviewed papers meeting formatting compliance, similarity
              thresholds, full author registration, and conference presentation requirements qualify
              for proceedings inclusion.
            </p>
          </div>

          <div className="border border-border rounded-lg p-6 bg-white space-y-2.5">
            <BookCheck className="w-5 h-5 text-primary" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-secondary">
              Review &amp; Acceptance Policy
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Submissions are evaluated by domain experts on originality, technical methodology,
              experimental rigor, and relevance to TECHTONIC 2027 research tracks.
            </p>
          </div>

          <div className="border border-border rounded-lg p-6 bg-white space-y-2.5">
            <ShieldAlert className="w-5 h-5 text-primary" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-secondary">
              Plagiarism &amp; Ethics Screening
            </h3>
            <p className="text-sm text-text-muted leading-relaxed">
              Plagiarism, self-plagiarism, simultaneous submissions, or fabricated results are
              strictly prohibited and lead to immediate rejection.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
