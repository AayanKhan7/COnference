import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FileCheck, FileText, Shield } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function AuthorGuidelinesPage() {
  return (
    <>
      <PageMeta
        title="Author Guidelines"
        description="Manuscript preparation guidelines, formatting standards, similarity policy, and camera-ready submission workflow for TECHTONIC 2027."
      />
      <PageHeader
        eyebrow="For Prospective Authors"
        title="Author Guidelines"
        subtitle="Comprehensive guidance on manuscript preparation, academic integrity, peer review, and camera-ready submission."
        breadcrumbs={[
          { label: 'Authors' },
          { label: 'Author Guidelines' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 min-w-0 space-y-8">
            <section className="space-y-3">
              <h2 className="font-display text-xl font-bold text-secondary flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" aria-hidden="true" />
                1. Manuscript Preparation &amp; Formatting
              </h2>
              <ul className="space-y-2.5 text-sm text-text-muted">
                {[
                  'Manuscripts must be written in clear, grammatically accurate academic English.',
                  'Papers must strictly adhere to the official two-column TECHTONIC 2027 template (DOCX / LaTeX) hosted on the Downloads page once finalized.',
                  'All figures, tables, charts, and mathematical formulas must be sharp, sequentially numbered, and referenced inside the main text.',
                  'References must be formatted consistently and cite verified primary scholarly literature.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-bold text-secondary flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" aria-hidden="true" />
                2. Originality, Plagiarism &amp; Ethics
              </h2>
              <ul className="space-y-2.5 text-sm text-text-muted">
                {[
                  'Submitted work must be original and must not be published or under concurrent review at another conference or journal.',
                  'Every manuscript undergoes mandatory similarity and plagiarism screening before peer review.',
                  'Fabricated experimental results, duplicate submissions, or undisclosed third-party material will result in immediate rejection.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="font-display text-xl font-bold text-secondary flex items-center gap-2">
                <FileCheck className="w-5 h-5 text-primary" aria-hidden="true" />
                3. Camera-Ready &amp; Presentation Rules
              </h2>
              <ul className="space-y-2.5 text-sm text-text-muted">
                {[
                  'Authors of accepted manuscripts must address all reviewer remarks prior to uploading the final camera-ready PDF.',
                  'At least one author must complete full conference registration and upload signed publication consent forms where applicable.',
                  'Accepted papers must be presented during the scheduled technical session to qualify for proceedings consideration.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-4 h-4 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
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
