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
        breadcrumbs={[{ label: 'Authors' }, { label: 'Author Guidelines' }]}
      />

      <div className="container-wide py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-8 min-w-0 space-y-5">
            {[
              {
                icon: FileText,
                title: '1. Manuscript Preparation & Formatting',
                text: 'The approved manuscript template and formatting requirements have not been provided. Check the Downloads page for updates before preparing a submission.',
              },
              {
                icon: Shield,
                title: '2. Originality, Plagiarism & Ethics',
                text: 'The conference originality, similarity-check, and publication ethics policies have not been supplied and remain subject to committee confirmation.',
              },
              {
                icon: FileCheck,
                title: '3. Camera-Ready & Presentation Rules',
                text: 'Camera-ready, registration, presentation, and proceedings instructions will be published when the organizers provide approved details.',
              },
            ].map(({ icon: Icon, title, text }) => (
              <section
                key={title}
                className="rounded-md border border-border bg-white p-6 space-y-2.5"
              >
                <h2 className="font-display text-lg sm:text-xl font-bold text-secondary flex items-center gap-3">
                  <span className="grid place-items-center w-9 h-9 rounded-md bg-primary-tint text-primary shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span>{title}</span>
                </h2>
                <p className="text-sm sm:text-base text-text-muted leading-relaxed pl-12">
                  {text}
                </p>
              </section>
            ))}
          </div>

          <aside className="lg:col-span-4 min-w-0 lg:sticky lg:top-28">
            <div className="bg-surface border border-border rounded-md p-6 space-y-4">
              <h3 className="font-display text-lg font-bold text-secondary">Author Resources</h3>
              <div className="space-y-2">
                {[
                  ['Paper Submission Portal', '/paper-submission'],
                  ['Templates & Downloads', '/downloads'],
                  ['Publication & Indexing', '/publication'],
                  ['Registration & Fees', '/registration'],
                ].map(([label, to]) => (
                  <Link
                    key={to}
                    to={to}
                    className="btn-press group w-full flex items-center justify-between px-4 py-3 rounded-md border border-border bg-white hover:border-primary/40 text-xs sm:text-sm font-semibold text-secondary hover:text-primary"
                  >
                    <span>{label}</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
