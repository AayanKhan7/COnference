import { Clock, FileDown, FileText } from 'lucide-react';
import { downloadResources } from '../config/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function DownloadsPage() {
  return (
    <>
      <PageMeta
        title="Downloads & Resources"
        description="Centralized author resources, brochure, paper templates, presentation templates, and copyright forms for ImCReTE 2027."
      />
      <PageHeader
        title="Downloads & Resources"
        subtitle="Approved conference and author documents will appear here when available."
        breadcrumbs={[{ label: 'Authors' }, { label: 'Downloads & Resources' }]}
      />

      <div className="container-wide py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {downloadResources.map((doc) => (
            <article
              key={doc.id}
              className="card-interactive border border-border rounded-md p-6 bg-white flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-surface border border-border text-[11px] font-bold text-secondary">
                    <FileText className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    {doc.fileType}
                  </span>
                  {doc.fileSize && (
                    <span className="text-xs text-text-subtle tabular-nums">{doc.fileSize}</span>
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
                    className="btn-press inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-primary hover:bg-primary-dark text-white text-xs sm:text-sm font-semibold"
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
