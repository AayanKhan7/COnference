import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Archive,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Eye,
  FileDown,
  FileText,
  Globe,
  Info,
  MapPin,
  UserCheck,
} from 'lucide-react';
import { previousEditions } from '../config/conference';
import type { ArchiveEdition } from '../types/conference';
import { ArchiveDocumentModal } from '../components/ArchiveDocumentModal';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function PreviousConferencesPage() {
  const [selectedYear, setSelectedYear] = useState<'all' | number>('all');
  const [previewDoc, setPreviewDoc] = useState<{
    title: string;
    imageUrl?: string | null;
    pdfUrl?: string | null;
  } | null>(null);
  const [missingBrochureId, setMissingBrochureId] = useState<string | null>(null);

  const sortedEditions = useMemo(
    () => [...previousEditions].sort((a, b) => b.year - a.year),
    []
  );

  const availableYears = useMemo(
    () => Array.from(new Set(sortedEditions.map((e) => e.year))).sort((a, b) => b - a),
    [sortedEditions]
  );

  const visibleEditions = useMemo(() => {
    if (selectedYear === 'all') return sortedEditions;
    return sortedEditions.filter((e) => e.year === selectedYear);
  }, [sortedEditions, selectedYear]);

  const handleViewBrochure = (item: ArchiveEdition) => {
    if (item.brochureUrl || item.posterImage) {
      setPreviewDoc({
        title: `${item.name} (${item.year})`,
        imageUrl: item.posterImage,
        pdfUrl: item.brochureUrl,
      });
      setMissingBrochureId(null);
      return;
    }
    setMissingBrochureId((prev) => (prev === item.id ? null : item.id));
  };

  return (
    <>
      <PageMeta
        title="Previous Conferences"
        description="Official archive of previous academic conferences organized by Trinity Academy of Engineering, Pune — ImCReTE 2026, ICSETI 2023, and ICGRTHE 2023."
      />
      <PageHeader
        eyebrow="Trinity Academy of Engineering • Archive"
        title="Previous Conferences"
        subtitle="Advancing research, innovation and academic collaboration. Explore verified historical conference records hosted at TAE, Pune."
        breadcrumbs={[{ label: 'Previous Conferences' }]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Editorial Archive Notice & Series Clarification */}
        <div className="bg-surface border border-border rounded-lg p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-text-muted">
          <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Historical Conference Archive:</strong> Records below document past
            conferences hosted by Trinity Academy of Engineering, Pune (distinct from the upcoming{' '}
            <Link to="/" className="text-primary font-semibold hover:underline">
              ImCReTE 2027
            </Link>{' '}
            scheduled for 2nd &amp; 3rd April 2027). Note that <strong>ICSETI 2023</strong> and{' '}
            <strong>ICGRTHE 2023</strong> were separate TAE-organized conferences, not prior editions
            of the ImCReTE series.
          </p>
        </div>

        {/* Year-Wise Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-border">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-text-subtle">
            <Archive className="w-4 h-4 text-primary" aria-hidden="true" />
            <span>Conference Archive ({visibleEditions.length})</span>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Filter conferences by year"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedYear === 'all'}
              onClick={() => setSelectedYear('all')}
              className={`px-3.5 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                selectedYear === 'all'
                  ? 'bg-secondary text-white border-secondary'
                  : 'bg-white text-secondary border-border hover:bg-surface'
              }`}
            >
              All Years
            </button>
            {availableYears.map((yr) => {
              const active = selectedYear === yr;
              return (
                <button
                  key={yr}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedYear(yr)}
                  className={`px-3.5 py-1.5 rounded-md text-xs font-semibold border tabular-nums transition-colors ${
                    active
                      ? 'bg-secondary text-white border-secondary'
                      : 'bg-white text-secondary border-border hover:bg-surface'
                  }`}
                >
                  {yr}
                </button>
              );
            })}
          </div>
        </div>

        {/* Minimalist Editorial Archive List */}
        <div className="divide-y divide-border border-y border-border">
          {visibleEditions.map((item) => (
            <article
              key={item.id}
              className="py-8 first:pt-6 last:pb-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
            >
              {/* Left Thumbnail: Original Poster/Cover (preserving aspect ratio) or Editorial Cover Placeholder */}
              <div className="lg:col-span-3 min-w-0">
                {item.posterImage ? (
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewDoc({
                        title: `${item.name} (${item.year})`,
                        imageUrl: item.posterImage,
                        pdfUrl: item.brochureUrl,
                      })
                    }
                    className="w-full border border-border rounded-lg overflow-hidden bg-surface hover:border-primary/40 transition-colors text-left"
                    aria-label={`View archived poster for ${item.name}`}
                  >
                    <img
                      src={item.posterImage}
                      alt={`${item.name} archived poster cover`}
                      loading="lazy"
                      className="w-full h-auto object-contain"
                    />
                  </button>
                ) : (
                  <div className="border border-border rounded-lg bg-surface p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display text-2xl font-extrabold text-secondary tabular-nums">
                        {item.year}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-white border border-border text-[10px] font-bold uppercase tracking-wider text-primary">
                        Archived
                      </span>
                    </div>
                    <div className="h-[2px] w-8 bg-primary" aria-hidden="true" />
                    <p className="font-display text-base font-bold text-secondary">{item.name}</p>
                    <p className="text-[11px] text-text-subtle leading-snug">
                      Original poster / brochure cover pending file upload.
                    </p>
                  </div>
                )}
              </div>

              {/* Right Editorial Metadata & Actions */}
              <div className="lg:col-span-9 min-w-0 space-y-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-bold text-primary tabular-nums">{item.year}</span>
                    {item.editionLabel && (
                      <>
                        <span className="text-border-strong" aria-hidden="true">
                          &bull;
                        </span>
                        <span
                          className={`font-semibold ${
                            item.isImcreteSeries ? 'text-secondary' : 'text-text-subtle'
                          }`}
                        >
                          {item.editionLabel}
                        </span>
                      </>
                    )}
                    <span className="text-border-strong" aria-hidden="true">
                      &bull;
                    </span>
                    <span className="inline-flex items-center gap-1 text-text-subtle font-medium">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {item.date}
                    </span>
                  </div>

                  <h2 className="font-display text-xl sm:text-2xl font-bold text-secondary tracking-tight">
                    {item.name}
                  </h2>
                  <p className="text-sm sm:text-base font-medium text-text">{item.fullTitle}</p>
                </div>

                <p className="text-sm text-text-muted leading-relaxed max-w-3xl">
                  {item.description}
                </p>

                {/* Structured Metadata Grid (only shows available fields) */}
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-text-muted pt-1">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                    <span>{item.institution}</span>
                  </span>

                  {item.mode && (
                    <span className="inline-flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                      <span>{item.mode}</span>
                    </span>
                  )}

                  {item.convener && (
                    <span className="inline-flex items-center gap-1.5">
                      <UserCheck className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                      <span>Convener: {item.convener}</span>
                    </span>
                  )}

                  {item.associations.length > 0 && (
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                      <span>Association: {item.associations.join(', ')}</span>
                    </span>
                  )}

                  {item.isbn && (
                    <span className="inline-flex items-center gap-1.5 font-medium text-secondary">
                      <FileText className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                      <span>ISBN: {item.isbn}</span>
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <Link
                    to={`/previous-conferences/${item.slug}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-secondary hover:bg-secondary-light text-white text-xs font-semibold transition-colors"
                  >
                    <span>View Conference Details</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>

                  <button
                    type="button"
                    onClick={() => handleViewBrochure(item)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-border bg-white hover:bg-surface text-secondary text-xs font-semibold transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    <span>View Brochure</span>
                  </button>

                  {item.brochureUrl && (
                    <a
                      href={item.brochureUrl}
                      download
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-border bg-white hover:bg-surface text-secondary text-xs font-semibold transition-colors"
                    >
                      <FileDown className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                      <span>Download Brochure</span>
                    </a>
                  )}

                  {item.websiteUrl && (
                    <a
                      href={item.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md border border-border bg-white hover:bg-surface text-primary text-xs font-semibold transition-colors"
                    >
                      <span>Previous Conference Website</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {missingBrochureId === item.id && (
                  <div
                    role="status"
                    className="max-w-xl bg-surface border border-border rounded-md px-3.5 py-2.5 text-xs text-text-muted flex items-start gap-2"
                  >
                    <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      The original archived brochure PDF / poster for <strong>{item.name}</strong>{' '}
                      has not been uploaded to this archive repository yet.
                    </span>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {previewDoc && (
        <ArchiveDocumentModal
          title={previewDoc.title}
          imageUrl={previewDoc.imageUrl}
          pdfUrl={previewDoc.pdfUrl}
          onClose={() => setPreviewDoc(null)}
        />
      )}
    </>
  );
}
