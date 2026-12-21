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
        <section className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h1 className="font-display text-2xl font-bold text-secondary">Conference Record Not Found</h1>
          <Link
            to="/previous-conferences"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Past Conferences
          </Link>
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
        title={edition.name}
        subtitle={edition.fullTitle}
        breadcrumbs={[
          { label: 'Past Conferences', to: '/previous-conferences' },
          { label: edition.name },
        ]}
      />
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <article className="rounded-lg border border-border bg-white p-5 sm:p-8">
          {edition.recordStatus === 'pending-confirmation' && (
            <p className="mb-4 rounded border border-border bg-surface px-3 py-2 text-sm text-text-muted" role="status">
              Verification pending. No unverified event details, proceedings or photographs are published.
            </p>
          )}
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-text-muted">
            <time>{edition.date}</time>
            {edition.mode && <span>{edition.mode}</span>}
            {edition.isbn && <span>ISBN: {edition.isbn}</span>}
          </div>
          {edition.associations.length > 0 && (
            <p className="mt-4 text-sm text-text-muted">
              International partners: {edition.associations.join(' · ')}
            </p>
          )}

          {edition.highlights && (
            <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 border-y border-border divide-x divide-border">
              {edition.highlights.map((item) => (
                <div key={item.label} className="px-3 py-4 first:pl-0 last:pr-0">
                  <dt className="font-display text-lg font-bold text-secondary">{item.value}</dt>
                  <dd className="mt-1 text-xs text-text-subtle">{item.label}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-xs font-semibold">
            {edition.proceedingsUrl && (
              <a
                href={edition.proceedingsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-primary hover:underline"
              >
                View Proceedings <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            {edition.sourceUrl && (
              <a
                href={edition.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-secondary hover:text-primary hover:underline"
              >
                Official conference record <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            {hasGallery && (
              <button
                type="button"
                onClick={() => setGalleryOpen(true)}
                className="inline-flex items-center gap-1.5 text-secondary hover:text-primary"
              >
                <Images className="w-4 h-4" aria-hidden="true" />
                View Gallery
              </button>
            )}
          </div>
        </article>
        <Link
          to="/previous-conferences"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:text-primary"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          All Past Conferences
        </Link>
      </div>
      {galleryOpen && <ArchiveGalleryModal edition={edition} onClose={() => setGalleryOpen(false)} />}
    </>
  );
}
