import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Images } from 'lucide-react';
import { previousEditions } from '../config/conference';
import type { ArchiveEdition } from '../types/conference';
import { ArchiveGalleryModal } from './ArchiveGalleryModal';

function ArchiveLinks({ edition }: { edition: ArchiveEdition }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-semibold">
      {edition.proceedingsUrl && (
        <a
          href={edition.proceedingsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-primary hover:underline"
        >
          View Proceedings <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      )}
      {edition.sourceUrl && (
        <a
          href={edition.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-secondary hover:text-primary hover:underline"
        >
          Official record <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      )}
      <Link
        to={`/previous-conferences/${edition.slug}`}
        className="inline-flex items-center gap-1 text-secondary hover:text-primary hover:underline"
      >
        Details <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
      </Link>
    </div>
  );
}

function ArchiveEditionRow({ edition }: { edition: ArchiveEdition }) {
  const [galleryOpen, setGalleryOpen] = useState(false);
  const pending = edition.recordStatus === 'pending-confirmation';
  const thumbnail =
    edition.galleryImages.find((photo) => photo.src === edition.thumbnailImage) ??
    edition.galleryImages.find((photo) => photo.category === 'Event photographs') ??
    edition.galleryImages.find((photo) => photo.category === 'Conference covers and posters') ??
    edition.galleryImages[0];

  return (
    <li className="overflow-hidden rounded-md border border-primary/30 bg-surface">
      <article className="grid grid-cols-[2.5rem_4.5rem_minmax(0,1fr)] gap-3 px-3 py-3 sm:grid-cols-[4rem_6rem_minmax(0,1fr)] sm:gap-4 sm:px-4">
        <span className="pt-0.5 font-display text-lg italic tabular-nums text-primary sm:text-xl">
          {edition.year}
        </span>

        <div className="flex h-[4.25rem] w-[4.5rem] items-center justify-center overflow-hidden rounded border border-border bg-white sm:h-20 sm:w-24">
          {thumbnail ? (
            <img
              src={thumbnail.src}
              alt={thumbnail.alt}
              width={thumbnail.width}
              height={thumbnail.height}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain"
            />
          ) : (
            <span className="px-1 text-center text-[10px] leading-tight text-text-subtle">
              Media pending verification
            </span>
          )}
        </div>

        <div className="min-w-0">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <h3 className="font-display text-sm font-bold text-secondary sm:text-base">
              {edition.name}
            </h3>
            <time className="text-xs text-text-subtle">{edition.date}</time>
          </div>
          {pending ? (
            <p className="mt-1 text-xs leading-relaxed text-text-muted">
              Verification pending. No unverified event details or photographs are published.
            </p>
          ) : (
            <>
              <p className="mt-1 text-xs leading-relaxed text-text-muted">{edition.fullTitle}</p>
              {edition.isbn && <p className="mt-1 text-[11px] text-text-subtle">ISBN: {edition.isbn}</p>}
              {edition.associations.length > 0 && (
                <p className="mt-1 text-[11px] leading-relaxed text-text-subtle">
                  International partners: {edition.associations.join(' · ')}
                </p>
              )}
            </>
          )}
        </div>
      </article>

      {edition.highlights && (
        <dl className="mx-3 mb-3 grid grid-cols-2 divide-x divide-y divide-border border-y border-border sm:mx-4 sm:grid-cols-3 sm:divide-y-0 xl:grid-cols-5">
          {edition.highlights.map((item) => (
            <div key={item.label} className="px-2 py-2 sm:px-3">
              <dt className="font-display text-base font-bold leading-tight text-secondary">{item.value}</dt>
              <dd className="mt-0.5 text-[10px] leading-snug text-text-subtle">{item.label}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-border px-3 py-3 sm:px-4">
        <ArchiveLinks edition={edition} />
        {edition.galleryImages.length > 0 && (
          <button
            type="button"
            onClick={() => setGalleryOpen(true)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
          >
            <Images className="h-4 w-4" aria-hidden="true" />
            View Gallery
          </button>
        )}
      </div>

      {galleryOpen && <ArchiveGalleryModal edition={edition} onClose={() => setGalleryOpen(false)} />}
    </li>
  );
}

export function ConferenceArchive() {
  return (
    <ol className="space-y-3" aria-label="Past conferences in chronological order">
      {previousEditions.map((edition) => (
        <ArchiveEditionRow key={edition.id} edition={edition} />
      ))}
    </ol>
  );
}
