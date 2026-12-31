import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Images } from 'lucide-react';
import { previousEditions } from '../config/conference';
import type { ArchiveEdition } from '../types/conference';
import { ArchiveGalleryModal } from './ArchiveGalleryModal';

function ArchiveLinks({ edition }: { edition: ArchiveEdition }) {
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-semibold">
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
        className="group inline-flex items-center gap-1 text-secondary hover:text-primary"
      >
        Details
        <ArrowRight
          className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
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
    <li className="py-7 sm:py-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-7 items-start">
        {/* Sharp editorial thumbnail */}
        <div className="md:col-span-3 lg:col-span-2">
          {thumbnail ? (
            <button
              type="button"
              onClick={() => setGalleryOpen(true)}
              aria-label={`Open gallery for ${edition.name}`}
              className="group block w-full max-w-[220px] aspect-[4/3] rounded overflow-hidden border border-border bg-surface p-1"
            >
              <img
                src={thumbnail.src}
                alt={thumbnail.alt}
                width={thumbnail.width}
                height={thumbnail.height}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-contain bg-white transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </button>
          ) : (
            <div className="w-full max-w-[220px] aspect-[4/3] rounded border border-dashed border-border-strong bg-surface flex items-center justify-center px-3 text-center">
              <span className="text-xs text-text-subtle">Media pending verification</span>
            </div>
          )}
        </div>

        {/* Clean ledger details */}
        <div className="md:col-span-9 lg:col-span-10 min-w-0 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-secondary tracking-[-0.025em]">
              {edition.name}
            </h3>
            <time className="text-xs sm:text-sm font-medium text-text-subtle">{edition.date}</time>
          </div>

          {pending ? (
            <p className="text-sm leading-relaxed text-text-muted">
              Verification pending. No unverified event details or photographs are published.
            </p>
          ) : (
            <div className="space-y-1.5">
              <p className="text-sm leading-relaxed text-text-muted max-w-3xl">
                {edition.fullTitle}
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-subtle">
                {edition.isbn && <span className="tabular-nums">ISBN: {edition.isbn}</span>}
                {edition.associations.length > 0 && (
                  <span>International partners: {edition.associations.join(' · ')}</span>
                )}
              </div>
            </div>
          )}

          {edition.highlights && (
            <dl className="pt-2 flex flex-wrap gap-x-8 gap-y-3 border-t border-border">
              {edition.highlights.map((item) => (
                <div key={item.label} className="min-w-[90px]">
                  <dt className="font-display text-lg font-bold text-secondary tabular-nums leading-tight">
                    {item.value}
                  </dt>
                  <dd className="text-xs text-text-subtle mt-0.5">{item.label}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
            <ArchiveLinks edition={edition} />
            {edition.galleryImages.length > 0 && (
              <button
                type="button"
                onClick={() => setGalleryOpen(true)}
                className="btn-press inline-flex items-center gap-1.5 rounded border border-border-strong bg-white px-3 py-1.5 text-xs font-semibold text-secondary hover:border-primary hover:text-primary"
              >
                <Images className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View Gallery ({edition.galleryImages.length})</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {galleryOpen && (
        <ArchiveGalleryModal edition={edition} onClose={() => setGalleryOpen(false)} />
      )}
    </li>
  );
}

export function ConferenceArchive() {
  return (
    <ol
      className="divide-y divide-border border-y border-border"
      aria-label="Past conferences in chronological order"
    >
      {previousEditions.map((edition) => (
        <ArchiveEditionRow key={edition.id} edition={edition} />
      ))}
    </ol>
  );
}
