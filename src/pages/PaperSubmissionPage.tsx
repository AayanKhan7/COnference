import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, ArrowUpRight, CheckCircle2, FileText } from 'lucide-react';
import { conferenceConfig } from '../config/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function PaperSubmissionPage() {
  const { submissionPortal } = conferenceConfig;

  return (
    <>
      <PageMeta
        title="Paper Submission"
        description="Paper submission workflow, portal availability, and author checklist for ImCReTE 2027 at TAE Pune."
      />
      <PageHeader
        eyebrow="Manuscript Portal"
        title="Paper Submission"
        subtitle="Submission workflow, platform readiness, and author pre-submission checklist for ImCReTE 2027."
        breadcrumbs={[
          { label: 'Authors' },
          { label: 'Paper Submission' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <section className="border border-border border-l-4 border-l-primary rounded-lg p-6 sm:p-8 bg-surface">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
                {submissionPortal.available ? (
                  <CheckCircle2 className="w-4 h-4 text-success" aria-hidden="true" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-primary" aria-hidden="true" />
                )}
                <span>
                  {submissionPortal.available
                    ? 'Submission Portal Active'
                    : 'Submission Portal — Opening Soon'}
                </span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-secondary">
                {submissionPortal.platformName}
              </h2>
              <p className="text-sm text-text-muted leading-relaxed">
                {submissionPortal.available
                  ? 'Upload your formatted PDF manuscript directly via the official submission portal.'
                  : submissionPortal.unavailableReason}
              </p>
            </div>

            <div className="shrink-0">
              {submissionPortal.available && submissionPortal.url ? (
                <a
                  href={submissionPortal.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-primary hover:bg-primary-dark text-white text-sm font-semibold"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Proceed to Submission Portal</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-border text-text-subtle text-sm font-semibold cursor-not-allowed"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  <span>Portal Link Not Yet Active</span>
                </button>
              )}
            </div>
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="font-display text-xl font-bold text-secondary">
            Step-by-Step Submission Workflow
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[
              {
                step: '01',
                title: 'Identify Domain',
                text: 'Match your manuscript to ImCReTE 2027 multidisciplinary engineering domains.',
              },
              {
                step: '02',
                title: 'Prepare Manuscript',
                text: 'Format your document using the official template once published on Downloads.',
              },
              {
                step: '03',
                title: 'Submit Online',
                text: 'Upload via the conference management portal (e.g., Microsoft CMT) when open.',
              },
              {
                step: '04',
                title: 'Revise & Register',
                text: 'Incorporate peer-review feedback and complete author registration upon acceptance.',
              },
            ].map((item) => (
              <div key={item.step} className="bg-white border border-border rounded-lg p-5">
                <span className="text-xs font-bold text-primary tabular-nums">
                  Step {item.step}
                </span>
                <h3 className="font-display text-base font-bold text-secondary mt-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-text-muted mt-1.5 leading-relaxed">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/tracks"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-border bg-white hover:bg-surface text-sm font-semibold text-secondary"
          >
            <span>Browse Tracks</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/author-guidelines"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-md border border-border bg-white hover:bg-surface text-sm font-semibold text-secondary"
          >
            <span>Read Author Guidelines</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </>
  );
}
