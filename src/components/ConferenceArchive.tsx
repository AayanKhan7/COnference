import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Images, LayoutList, SlidersHorizontal } from 'lucide-react';
import { previousEditions } from '../config/conference';
import type { ArchiveEdition } from '../types/conference';
import { ArchiveGalleryModal } from './ArchiveGalleryModal';

function getEditionThumbnail(edition: ArchiveEdition) {
  return (
    edition.galleryImages.find((photo) => photo.src === edition.thumbnailImage) ??
    edition.galleryImages.find((photo) => photo.category === 'Event photographs') ??
    edition.galleryImages.find((photo) => photo.category === 'Conference covers and posters') ??
    edition.galleryImages[0]
  );
}

function getShortYear(edition: ArchiveEdition): string {
  const match = edition.date.match(/20\d{2}/);
  return match ? match[0] : edition.name;
}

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
        Full record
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
  const thumbnail = getEditionThumbnail(edition);

  return (
    <li className="py-7 sm:py-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start">
        <div className="md:col-span-3 lg:col-span-2">
          {thumbnail ? (
            <button
              type="button"
              onClick={() => setGalleryOpen(true)}
              aria-label={`Open gallery for ${edition.name}`}
              className="group block w-full max-w-[220px] aspect-[4/3] rounded-[3px] overflow-hidden border border-border-strong/60 bg-surface p-1"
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
            <div className="w-full max-w-[220px] aspect-[4/3] rounded-[3px] border border-dashed border-border-strong bg-surface flex items-center justify-center px-3 text-center">
              <span className="text-xs text-text-subtle">Media pending verification</span>
            </div>
          )}
        </div>

        <div className="md:col-span-9 lg:col-span-10 min-w-0 space-y-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-display text-2xl font-semibold text-secondary tracking-[-0.02em]">
              {edition.name}
            </h3>
            <time className="text-xs sm:text-sm font-medium text-text-subtle tabular-nums">
              {edition.date}
            </time>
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
            <dl className="pt-3 flex flex-wrap gap-x-8 gap-y-3 border-t border-border">
              {edition.highlights.map((item) => (
                <div key={item.label} className="min-w-[90px]">
                  <dt className="font-display text-xl font-semibold text-secondary tabular-nums leading-tight">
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
                className="btn-press inline-flex items-center gap-1.5 rounded-[3px] border border-border-strong bg-white px-3.5 py-2 text-xs font-semibold text-secondary hover:border-primary hover:text-primary"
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

function HorizontalArchiveAxis() {
  const defaultIdx = Math.max(0, previousEditions.length - 1);
  const [activeIndex, setActiveIndex] = useState(defaultIdx);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const edition = previousEditions[activeIndex] ?? previousEditions[0];
  if (!edition) return null;

  const thumbnail = getEditionThumbnail(edition);
  const pending = edition.recordStatus === 'pending-confirmation';

  return (
    <div className="space-y-8">
      {/* Horizontal Chronological Axis */}
      <div className="relative pt-2">
        <div
          aria-hidden="true"
          className="hidden sm:block absolute left-0 right-0 top-[2.6rem] h-px bg-border-strong"
        />
        <div
          role="tablist"
          aria-label="Select a past conference edition"
          className="flex items-start gap-2 sm:gap-0 sm:justify-between overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {previousEditions.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`edition-stage-${item.id}`}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowRight') {
                    e.preventDefault();
                    setActiveIndex((idx + 1) % previousEditions.length);
                  } else if (e.key === 'ArrowLeft') {
                    e.preventDefault();
                    setActiveIndex((idx - 1 + previousEditions.length) % previousEditions.length);
                  }
                }}
                className="group relative flex flex-col items-start sm:items-center shrink-0 min-w-[116px] sm:min-w-0 sm:flex-1 px-2 py-1 text-left sm:text-center focus-visible:outline-offset-2"
              >
                <span
                  className={`font-display text-xs italic tabular-nums transition-colors ${
                    active ? 'text-primary font-semibold' : 'text-text-subtle'
                  }`}
                >
                  {getShortYear(item)}
                </span>
                <span
                  aria-hidden="true"
                  className={`relative z-10 my-3 block h-3 w-3 rounded-full border-2 transition-all duration-200 ${
                    active
                      ? 'bg-primary border-primary scale-125'
                      : 'bg-bg border-border-strong group-hover:border-primary'
                  }`}
                />
                <span
                  className={`text-xs sm:text-[0.8rem] leading-tight transition-colors ${
                    active
                      ? 'font-semibold text-secondary'
                      : 'font-medium text-text-subtle group-hover:text-secondary'
                  }`}
                >
                  {item.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Spotlight Exhibition Sheet */}
      <article
        key={edition.id}
        id={`edition-stage-${edition.id}`}
        role="tabpanel"
        className="soft-swap bg-white border border-border-strong/70 rounded-[3px] p-6 sm:p-8 lg:p-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          <div className="lg:col-span-5">
            {thumbnail ? (
              <button
                type="button"
                onClick={() => setGalleryOpen(true)}
                aria-label={`Open gallery for ${edition.name}`}
                className="group relative block w-full aspect-[4/3] rounded-[3px] overflow-hidden border border-border bg-surface p-2"
              >
                <img
                  src={thumbnail.src}
                  alt={thumbnail.alt}
                  width={thumbnail.width}
                  height={thumbnail.height}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain bg-white transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </button>
            ) : (
              <div className="w-full aspect-[4/3] rounded-[3px] border border-dashed border-border-strong bg-surface flex items-center justify-center px-6 text-center">
                <span className="text-sm text-text-subtle">Media pending verification</span>
              </div>
            )}
          </div>

          <div className="lg:col-span-7 min-w-0 space-y-5">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold">
                <span className="uppercase tracking-[0.08em] text-primary">
                  Archived Edition {String(activeIndex + 1).padStart(2, '0')}
                </span>
                <span className="text-border-strong" aria-hidden="true">•</span>
                <time className="text-text-subtle tabular-nums">{edition.date}</time>
                {edition.mode && (
                  <>
                    <span className="text-border-strong" aria-hidden="true">•</span>
                    <span className="text-text-muted">{edition.mode}</span>
                  </>
                )}
              </div>

              <h3 className="font-display text-3xl sm:text-4xl font-semibold text-secondary tracking-[-0.025em] leading-[1.08]">
                {edition.name}
              </h3>

              {pending ? (
                <p className="text-sm text-text-muted leading-relaxed">
                  Verification pending. No unverified event details or photographs are published.
                </p>
              ) : (
                <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-2xl">
                  {edition.fullTitle}
                </p>
              )}
            </div>

            {!pending && (edition.isbn || edition.associations.length > 0) && (
              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-text-subtle">
                {edition.isbn && (
                  <span className="tabular-nums font-medium text-secondary">
                    ISBN: {edition.isbn}
                  </span>
                )}
                {edition.associations.length > 0 && (
                  <span>Partners: {edition.associations.join(' · ')}</span>
                )}
              </div>
            )}

            {edition.highlights && (
              <dl className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 border-t border-border">
                {edition.highlights.map((item) => (
                  <div key={item.label}>
                    <dt className="font-display text-2xl font-semibold text-secondary tabular-nums leading-tight">
                      {item.value}
                    </dt>
                    <dd className="text-xs text-text-subtle mt-0.5">{item.label}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4">
              <ArchiveLinks edition={edition} />
              {edition.galleryImages.length > 0 && (
                <button
                  type="button"
                  onClick={() => setGalleryOpen(true)}
                  className="btn-press inline-flex items-center gap-2 rounded-[3px] bg-secondary hover:bg-secondary-light px-4 py-2.5 text-xs font-semibold text-white"
                >
                  <Images className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Gallery ({edition.galleryImages.length})</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </article>

      {galleryOpen && (
        <ArchiveGalleryModal edition={edition} onClose={() => setGalleryOpen(false)} />
      )}
    </div>
  );
}

interface ConferenceArchiveProps {
  defaultMode?: 'axis' | 'ledger';
}

export function ConferenceArchive({ defaultMode = 'ledger' }: ConferenceArchiveProps) {
  const [mode, setMode] = useState<'axis' | 'ledger'>(defaultMode);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium text-text-subtle tabular-nums">
          {previousEditions.length} verified conference records
        </p>
        <div
          role="group"
          aria-label="Archive display layout"
          className="inline-flex border border-border-strong rounded-[3px] bg-white p-0.5"
        >
          <button
            type="button"
            aria-pressed={mode === 'axis'}
            onClick={() => setMode('axis')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-[2px] transition-colors ${
              mode === 'axis'
                ? 'bg-secondary text-white'
                : 'text-text-muted hover:text-secondary'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Timeline</span>
          </button>
          <button
            type="button"
            aria-pressed={mode === 'ledger'}
            onClick={() => setMode('ledger')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-[2px] transition-colors ${
              mode === 'ledger'
                ? 'bg-secondary text-white'
                : 'text-text-muted hover:text-secondary'
            }`}
          >
            <LayoutList className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ledger</span>
          </button>
        </div>
      </div>

      {mode === 'axis' ? (
        <HorizontalArchiveAxis />
      ) : (
        <ol
          className="divide-y divide-border border-y border-border"
          aria-label="Past conferences in chronological order"
        >
          {previousEditions.map((edition) => (
            <ArchiveEditionRow key={edition.id} edition={edition} />
          ))}
        </ol>
      )}
    </div>
  );
}
