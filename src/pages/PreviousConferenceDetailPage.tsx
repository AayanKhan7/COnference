import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Images } from 'lucide-react';
import { previousEditions } from '../config/conference';
import { ArchiveGalleryModal } from '../components/ArchiveGalleryModal';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function PreviousConferenceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const edition = previousEditions.find((item) => item.slug === slug);
  const [galleryOpen, setGalleryOpen] = useState(false);

  if (!edition) {
    return (
      <>
        <PageMeta
          title="Conference Record Not Found"
          description="The requested historical conference record could not be found."
        />
        <section className="container-page py-20 text-center space-y-5">
          <h1 className="font-display text-3xl font-semibold text-secondary">
            Conference Record Not Found
          </h1>
          <div>
            <Link
              to="/previous-conferences"
              className="btn-press inline-flex items-center gap-2 rounded-[3px] border border-border-strong bg-white px-5 py-2.5 text-sm font-semibold text-primary hover:border-primary"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back to Past Conferences
            </Link>
          </div>
        </section>
      </>
    );
  }

  const hasGallery = edition.galleryImages.length > 0;

  return (
    <>
      <PageMeta
        title={`${edition.name} — Past Conferences`}
        description={`${edition.fullTitle} (${edition.date}), archived by Trinity Academy of Engineering.`}
      />
      <PageHeader
        eyebrow="Archived Edition"
        title={edition.name}
        subtitle={edition.fullTitle}
        breadcrumbs={[
          { label: 'Past Conferences', to: '/previous-conferences' },
          { label: edition.name },
        ]}
      />
      <div className="container-page py-[var(--space-section-sm)] space-y-6">
        <article className="rounded-[3px] border border-border-strong/70 bg-white p-6 sm:p-9 space-y-6">
          {edition.recordStatus === 'pending-confirmation' && (
            <p
              className="rounded-[3px] border border-border bg-surface px-4 py-3 text-sm text-text-muted"
              role="status"
            >
              Verification pending. No unverified event details, proceedings or photographs are
              published.
            </p>
          )}
          <div className="flex flex-wrap gap-2.5 text-xs font-semibold">
            <time className="inline-flex items-center rounded-[2px] bg-surface border border-border px-3 py-1 text-secondary tabular-nums">
              {edition.date}
            </time>
            {edition.mode && (
              <span className="inline-flex items-center rounded-[2px] bg-surface border border-border px-3 py-1 text-text-muted">
                {edition.mode}
              </span>
            )}
            {edition.isbn && (
              <span className="inline-flex items-center rounded-[2px] bg-primary-tint border border-primary/20 px-3 py-1 text-primary tabular-nums">
                ISBN: {edition.isbn}
              </span>
            )}
          </div>
          {edition.associations.length > 0 && (
            <p className="text-sm text-text-muted leading-relaxed">
              International partners:{' '}
              <span className="text-secondary font-medium">
                {edition.associations.join(' · ')}
              </span>
            </p>
          )}

          {edition.highlights && (
            <dl className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 pt-2">
              {edition.highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-[3px] bg-surface border border-border p-4 space-y-1"
                >
                  <dt className="font-display text-2xl font-semibold text-secondary tabular-nums">
                    {item.value}
                  </dt>
                  <dd className="text-xs text-text-subtle leading-snug">{item.label}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="pt-5 border-t border-border flex flex-wrap items-center gap-4 text-sm font-semibold">
            {edition.proceedingsUrl && (
              <a
                href={edition.proceedingsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-1.5 rounded-[3px] bg-primary hover:bg-primary-dark px-5 py-2.5 text-white"
              >
                View Proceedings <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            {edition.sourceUrl && (
              <a
                href={edition.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-1.5 rounded-[3px] border border-border-strong bg-white hover:border-primary px-5 py-2.5 text-secondary hover:text-primary"
              >
                Official conference record <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
            {hasGallery && (
              <button
                type="button"
                onClick={() => setGalleryOpen(true)}
                className="btn-press inline-flex items-center gap-2 rounded-[3px] border border-border-strong bg-surface hover:border-primary hover:bg-primary-tint px-5 py-2.5 text-primary"
              >
                <Images className="w-4 h-4" aria-hidden="true" />
                View Gallery ({edition.galleryImages.length})
              </button>
            )}
          </div>
        </article>
        <Link
          to="/previous-conferences"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          All Past Conferences
        </Link>
      </div>
      {galleryOpen && (
        <ArchiveGalleryModal edition={edition} onClose={() => setGalleryOpen(false)} />
      )}
    </>
  );
}
