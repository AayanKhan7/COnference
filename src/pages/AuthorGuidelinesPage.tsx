import { Link } from 'react-router-dom';
import { ArrowRight, FileCheck, FileText, Shield } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function AuthorGuidelinesPage() {
  return (
    <>
      <PageMeta
        title="Author Guidelines"
        description="Author guideline status and links to approved ImCReTE 2027 submission resources."
      />
      <PageHeader
        title="Author Guidelines"
        subtitle="Official formatting and submission instructions will be published after approval."
        breadcrumbs={[
          { label: 'Authors' },
          { label: 'Author Guidelines' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 min-w-0 space-y-8">
            <section className="space-y-3">
              <h2 className="section-heading text-secondary flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" aria-hidden="true" />
                1. Manuscript Preparation &amp; Formatting
              </h2>
              <p className="text-sm text-text-muted leading-relaxed">
                The approved manuscript template and formatting requirements have not been
                provided. Check the Downloads page for updates before preparing a submission.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="section-heading text-secondary flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" aria-hidden="true" />
                2. Originality, Plagiarism &amp; Ethics
              </h2>
              <p className="text-sm text-text-muted leading-relaxed">
                The conference originality, similarity-check, and publication ethics policies
                have not been supplied and remain subject to client confirmation.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="section-heading text-secondary flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-primary" aria-hidden="true" />
                3. Camera-Ready &amp; Presentation Rules
              </h2>
              <p className="text-sm text-text-muted leading-relaxed">
                Camera-ready, registration, presentation, and proceedings instructions will be
                published when the organizers provide approved details.
              </p>
            </section>
          </div>

          <aside className="lg:col-span-4 min-w-0 space-y-4">
            <div className="bg-surface border border-border rounded-lg p-5 space-y-4">
              <h3 className="font-display text-base font-bold text-secondary">Author Resources</h3>
              <div className="space-y-2">
                <Link
                  to="/paper-submission"
                  className="w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-md border border-border bg-white hover:bg-surface-alt text-xs font-semibold text-secondary"
                >
                  <span>Paper Submission Portal</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/downloads"
                  className="w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-md border border-border bg-white hover:bg-surface-alt text-xs font-semibold text-secondary"
                >
                  <span>Templates &amp; Downloads</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/publication"
                  className="w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-md border border-border bg-white hover:bg-surface-alt text-xs font-semibold text-secondary"
                >
                  <span>Publication &amp; Indexing</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
                <Link
                  to="/registration"
                  className="w-full inline-flex items-center justify-between px-3.5 py-2.5 rounded-md border border-border bg-white hover:bg-surface-alt text-xs font-semibold text-secondary"
                >
                  <span>Registration &amp; Fees</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
