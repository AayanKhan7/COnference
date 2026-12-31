import { Link } from 'react-router-dom';
import { AlertCircle, ArrowRight, ArrowUpRight, CheckCircle2, FileText } from 'lucide-react';
import { submissionUrl, conferenceConfig } from '../config/conference';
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
        eyebrow="Authors"
        title="Paper Submission"
        subtitle="Check whether submissions are open and what to prepare before you upload your paper."
        breadcrumbs={[{ label: 'Authors' }, { label: 'Paper Submission' }]}
      />

      <div className="container-page py-[var(--space-section-sm)] space-y-12">
        <section className="border border-primary/25 border-l-2 border-l-primary rounded-[3px] p-6 sm:p-8 bg-primary-tint flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary">
              {submissionUrl ? (
                <CheckCircle2 className="w-4 h-4 text-success" aria-hidden="true" />
              ) : (
                <AlertCircle className="w-4 h-4 text-primary" aria-hidden="true" />
              )}
              <span>
                {submissionUrl ? 'Submission Portal Active' : 'Submission Portal — Opening Soon'}
              </span>
            </div>
            <h2 className="section-heading text-secondary">{submissionPortal.platformName}</h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              {submissionUrl
                ? 'Upload your formatted PDF manuscript directly via the official submission portal.'
                : submissionPortal.unavailableReason}
            </p>
          </div>

          <div className="shrink-0">
            {submissionUrl ? (
              <a
                href={submissionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-primary hover:bg-primary-dark text-white text-sm font-semibold shadow-sm"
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
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-white border border-border text-text-subtle text-sm font-semibold cursor-not-allowed"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                <span>Portal Link Not Yet Active</span>
              </button>
            )}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="section-heading">
            Step-by-Step Submission Workflow
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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
                text: 'Use the official submission portal once its approved link is published.',
              },
              {
                step: '04',
                title: 'After Review',
                text: 'Follow the organizers’ approved instructions after a decision is issued.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white border border-border-strong/70 rounded-[3px] p-6 space-y-2.5"
              >
                <span className="font-display italic text-xl font-semibold text-primary tabular-nums block">
                  {item.step}
                </span>
                <h3 className="font-display text-base font-bold text-secondary pt-1">
                  {item.title}
                </h3>
                <p className="text-sm text-text-muted leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/tracks"
            className="btn-press group inline-flex items-center gap-2 px-5 py-3 rounded-md border border-border-strong bg-white hover:border-primary hover:text-primary text-sm font-semibold text-secondary"
          >
            <span>Browse Tracks</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
          <Link
            to="/author-guidelines"
            className="btn-press group inline-flex items-center gap-2 px-5 py-3 rounded-md border border-border-strong bg-white hover:border-primary hover:text-primary text-sm font-semibold text-secondary"
          >
            <span>Read Author Guidelines</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </>
  );
}
