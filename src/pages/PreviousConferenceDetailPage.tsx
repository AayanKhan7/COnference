import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Eye,
  FileDown,
  FileText,
  Globe,
  Info,
  MapPin,
  Mic2,
  UserCheck,
} from 'lucide-react';
import { previousEditions } from '../config/conference';
import { ArchiveDocumentModal } from '../components/ArchiveDocumentModal';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function PreviousConferenceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const edition = previousEditions.find((e) => e.slug === slug);

  const [previewDoc, setPreviewDoc] = useState<{
    title: string;
    imageUrl?: string | null;
    pdfUrl?: string | null;
  } | null>(null);

  if (!edition) {
    return (
      <>
        <PageMeta
          title="Archived Conference Not Found"
          description="The requested historical conference record could not be found."
        />
        <section className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center space-y-5">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">
            Archive Record Unavailable
          </p>
          <h1 className="font-display text-3xl font-bold text-secondary">
            Conference Record Not Found
          </h1>
          <p className="text-sm text-text-muted max-w-md mx-auto">
            The requested historical conference record is not in the archive. Browse all archived
            conferences hosted by Trinity Academy of Engineering, Pune.
          </p>
          <Link
            to="/previous-conferences"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-secondary text-white text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Previous Conferences</span>
          </Link>
        </section>
      </>
    );
  }

  return (
    <>
      <PageMeta
        title={`${edition.name} — Archive`}
        description={`${edition.fullTitle} (${edition.date}) — Archived conference record at Trinity Academy of Engineering, Pune.`}
      />
      <PageHeader
        eyebrow={`Archived Conference Record • ${edition.year}`}
        title={edition.name}
        subtitle={edition.fullTitle}
        breadcrumbs={[
          { label: 'Previous Conferences', to: '/previous-conferences' },
          { label: edition.name },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        {/* Strict Archival Material Banner */}
        <div className="bg-surface border border-border border-l-4 border-l-secondary rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3 text-xs sm:text-sm text-text-muted">
            <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong>Archived Material ({edition.year}):</strong> This page presents historical
              documentation for <strong>{edition.name}</strong>.
              {!edition.isImcreteSeries &&
                ' This was a separate conference organized by TAE (not an earlier edition of ImCReTE).'}
            </p>
          </div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-dark whitespace-nowrap shrink-0"
          >
            <span>Go to ImCReTE 2027</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        {/* Overview & Official Poster / Cover */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 min-w-0 space-y-8">
            <section className="space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-secondary">
                Conference Overview
              </h2>
              <p className="text-sm sm:text-base text-text-muted leading-relaxed">
                {edition.description}
              </p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                <div className="border border-border rounded-lg p-4 bg-surface">
                  <dt className="text-xs text-text-subtle flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    Conference Date
                  </dt>
                  <dd className="font-display text-base font-bold text-secondary mt-1">
                    {edition.date}
                  </dd>
                </div>

                <div className="border border-border rounded-lg p-4 bg-surface">
                  <dt className="text-xs text-text-subtle flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    Organizing Venue
                  </dt>
                  <dd className="font-display text-base font-bold text-secondary mt-1">
                    {edition.institution}
                  </dd>
                </div>

                {edition.mode && (
                  <div className="border border-border rounded-lg p-4 bg-surface">
                    <dt className="text-xs text-text-subtle flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                      Participation Mode
                    </dt>
                    <dd className="font-display text-base font-bold text-secondary mt-1">
                      {edition.mode}
                    </dd>
                  </div>
                )}

                {edition.convener && (
                  <div className="border border-border rounded-lg p-4 bg-surface">
                    <dt className="text-xs text-text-subtle flex items-center gap-1.5">
                      <UserCheck className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                      Convener
                    </dt>
                    <dd className="font-display text-base font-bold text-secondary mt-1">
                      {edition.convener}
                    </dd>
                  </div>
                )}

                {edition.associations.length > 0 && (
                  <div className="border border-border rounded-lg p-4 bg-surface sm:col-span-2">
                    <dt className="text-xs text-text-subtle flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                      Academic Association
                    </dt>
                    <dd className="font-display text-base font-bold text-secondary mt-1">
                      {edition.associations.join(', ')}
                    </dd>
                  </div>
                )}
              </dl>
            </section>

            {/* Research Areas */}
            {edition.researchAreas.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-secondary">
                  Focus &amp; Research Areas
                </h2>
                <div className="flex flex-wrap gap-2">
                  {edition.researchAreas.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1.5 rounded-md border border-border bg-surface text-xs sm:text-sm font-medium text-secondary"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Historical Publication Information */}
            {(edition.isbn || edition.publicationNotice) && (
              <section className="border border-border rounded-lg p-5 sm:p-6 bg-surface space-y-2.5">
                <h2 className="font-display text-lg font-bold text-secondary flex items-center gap-2">
                  <FileText className="w-4 h-4 text-primary" aria-hidden="true" />
                  Historical Publication Notice
                </h2>
                {edition.isbn && (
                  <p className="text-sm font-semibold text-secondary">
                    Archived Proceedings ISBN: <span className="tabular-nums">{edition.isbn}</span>
                  </p>
                )}
                {edition.publicationNotice && (
                  <p className="text-sm text-text-muted leading-relaxed">
                    {edition.publicationNotice}
                  </p>
                )}
              </section>
            )}

            {/* Historical Organizers & Committee Members */}
            {edition.committeeMembers.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-secondary">
                  Historical Organizers &amp; Committee
                </h2>
                <div className="border border-border rounded-lg overflow-hidden bg-white">
                  <ul className="divide-y divide-border">
                    {edition.committeeMembers.map((m) => (
                      <li
                        key={`${m.name}-${m.role}`}
                        className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                      >
                        <div>
                          <p className="font-display text-sm sm:text-base font-bold text-secondary">
                            {m.name}
                          </p>
                          {m.department && (
                            <p className="text-xs text-text-muted">{m.department}</p>
                          )}
                        </div>
                        <span className="text-xs font-semibold text-primary">{m.role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            )}

            {/* Historical Speakers (when available) */}
            {edition.speakers.length > 0 && (
              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-secondary flex items-center gap-2">
                  <Mic2 className="w-5 h-5 text-primary" aria-hidden="true" />
                  Archived Brochure Speakers
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {edition.speakers.map((sp) => (
                    <div
                      key={sp.name}
                      className="border border-border rounded-lg p-4 bg-white space-y-1"
                    >
                      {sp.role && (
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                          {sp.role}
                        </p>
                      )}
                      <p className="font-display text-base font-bold text-secondary">{sp.name}</p>
                      <p className="text-xs text-text-muted">{sp.affiliation}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right Sidebar: Poster / Brochure / Website Links */}
          <aside className="lg:col-span-5 min-w-0 space-y-5 lg:sticky lg:top-28">
            <div className="border border-border rounded-lg bg-white overflow-hidden">
              <div className="px-5 py-3.5 border-b border-border bg-surface flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-secondary">
                  Archived Poster / Brochure
                </span>
                <span className="text-[11px] font-semibold text-text-subtle">
                  {edition.year} Archive
                </span>
              </div>

              <div className="p-5 space-y-4">
                {edition.posterImage ? (
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewDoc({
                        title: `${edition.name} (${edition.year})`,
                        imageUrl: edition.posterImage,
                        pdfUrl: edition.brochureUrl,
                      })
                    }
                    className="w-full border border-border rounded-md overflow-hidden bg-surface hover:border-primary/40 transition-colors"
                    aria-label={`Open full view of ${edition.name} poster`}
                  >
                    <img
                      src={edition.posterImage}
                      alt={`${edition.name} official poster`}
                      className="w-full h-auto object-contain"
                    />
                  </button>
                ) : (
                  <div className="border border-dashed border-border-strong rounded-md p-6 bg-surface text-center space-y-2">
                    <FileText className="w-7 h-7 text-text-subtle mx-auto" aria-hidden="true" />
                    <p className="font-display text-sm font-bold text-secondary">
                      Poster / Brochure Cover Not Yet Uploaded
                    </p>
                    <p className="text-xs text-text-muted leading-relaxed">
                      Original poster and brochure PDF for {edition.name} can be linked in{' '}
                      <code>src/config/conference.ts</code> once uploaded to <code>public/</code>.
                    </p>
                  </div>
                )}

                <div className="space-y-2.5">
                  {(edition.posterImage || edition.brochureUrl) && (
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewDoc({
                          title: `${edition.name} (${edition.year})`,
                          imageUrl: edition.posterImage,
                          pdfUrl: edition.brochureUrl,
                        })
                      }
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-secondary hover:bg-secondary-light text-white text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <Eye className="w-4 h-4" aria-hidden="true" />
                      <span>Preview Archived Document</span>
                    </button>
                  )}

                  {edition.brochureUrl ? (
                    <a
                      href={edition.brochureUrl}
                      download
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-border bg-white hover:bg-surface text-secondary text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <FileDown className="w-4 h-4 text-primary" aria-hidden="true" />
                      <span>Download Archived Brochure (PDF)</span>
                    </a>
                  ) : (
                    <div className="px-3.5 py-2.5 rounded-md border border-border bg-surface text-xs text-text-subtle text-center">
                      Downloadable PDF brochure pending archive upload
                    </div>
                  )}

                  {edition.websiteUrl && (
                    <a
                      href={edition.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md border border-primary/30 bg-primary-tint hover:bg-primary/10 text-primary text-xs sm:text-sm font-semibold transition-colors"
                    >
                      <span>Visit Previous Conference Website</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            <Link
              to="/previous-conferences"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:text-primary"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>All Previous Conferences</span>
            </Link>
          </aside>
        </div>

        {/* Conference Photographs (when available) */}
        {edition.galleryImages.length > 0 && (
          <section className="space-y-4 pt-4 border-t border-border">
            <h2 className="font-display text-xl font-bold text-secondary">
              Archived Conference Photographs
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {edition.galleryImages.map((img) => (
                <figure
                  key={img.src}
                  className="border border-border rounded-lg overflow-hidden bg-white"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setPreviewDoc({ title: img.caption, imageUrl: img.src })
                    }
                    className="w-full aspect-[16/10] bg-surface overflow-hidden"
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <figcaption className="p-3.5 text-xs text-text-muted">{img.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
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
