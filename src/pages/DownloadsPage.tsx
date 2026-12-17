import { Clock, FileDown, FileText } from 'lucide-react';
import { downloadResources } from '../config/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function DownloadsPage() {
  return (
    <>
      <PageMeta
        title="Downloads & Resources"
        description="Centralized author resources, brochure, paper templates, presentation templates, and copyright forms for TECHTONIC 2027."
      />
      <PageHeader
        eyebrow="Author Resources"
        title="Downloads & Resources"
        subtitle="Official conference brochure, manuscript formatting templates, presentation slide decks, and copyright consent forms."
        breadcrumbs={[
          { label: 'Authors' },
          { label: 'Downloads & Resources' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {downloadResources.map((doc) => (
            <article
              key={doc.id}
              className="border border-border rounded-lg p-6 bg-white flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-surface border border-border text-[11px] font-bold uppercase tracking-wider text-secondary">
                    <FileText className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    {doc.fileType}
                  </span>
                  {doc.fileSize && (
                    <span className="text-xs text-text-subtle">{doc.fileSize}</span>
                  )}
                </div>

                <h2 className="font-display text-lg font-bold text-secondary">{doc.title}</h2>
                <p className="text-sm text-text-muted leading-relaxed">{doc.description}</p>
              </div>

              <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
                {doc.available && doc.url ? (
                  <a
                    href={doc.url}
                    download
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary hover:bg-primary-dark text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <FileDown className="w-4 h-4" aria-hidden="true" />
                    <span>Download {doc.fileType}</span>
                  </a>
                ) : (
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-text-subtle">
                    <Clock className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                    <span>{doc.statusNote}</span>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
