import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, X } from 'lucide-react';
import type { ArchiveEdition } from '../types/conference';

interface ArchiveGalleryModalProps {
  edition: ArchiveEdition;
  onClose: () => void;
}

export function ArchiveGalleryModal({ edition, onClose }: ArchiveGalleryModalProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [fullscreenError, setFullscreenError] = useState('');
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const selectedPhoto = edition.galleryImages[selectedIndex];

  useEffect(() => {
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key === 'ArrowLeft') {
        setSelectedIndex((index) => (index - 1 + edition.galleryImages.length) % edition.galleryImages.length);
      }
      if (event.key === 'ArrowRight') {
        setSelectedIndex((index) => (index + 1) % edition.galleryImages.length);
      }
      if (event.key === 'Tab') {
        const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    }

    function onFullscreenChange() {
      setIsFullscreen(document.fullscreenElement === dialogRef.current);
    }

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [edition.galleryImages.length, onClose]);

  if (!selectedPhoto) return null;

  const step = (direction: number) => {
    setSelectedIndex((index) => (index + direction + edition.galleryImages.length) % edition.galleryImages.length);
  };

  async function toggleFullscreen() {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await dialogRef.current?.requestFullscreen();
      }
      setFullscreenError('');
    } catch {
      setFullscreenError('Full-screen view could not be opened in this browser.');
    }
  }

  const groupedPhotos = edition.galleryImages.reduce<{ category: string; photos: typeof edition.galleryImages }[]>(
    (groups, photo) => {
      const group = groups.find((item) => item.category === photo.category);
      if (group) group.photos.push(photo);
      else groups.push({ category: photo.category, photos: [photo] });
      return groups;
    },
    [],
  );

  return (
    <div
      className="backdrop-animate fixed inset-0 z-50 flex items-center justify-center bg-ink-deep/92 p-2 sm:p-5"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="archive-gallery-title"
        tabIndex={-1}
        className="modal-animate flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-md border border-border bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <header className="flex items-center justify-between gap-3 border-b border-border bg-surface px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <h2 id="archive-gallery-title" className="font-display text-base font-bold text-secondary sm:text-lg">
              {edition.name} Gallery
            </h2>
            <p className="text-xs text-text-muted tabular-nums">
              {edition.date} · {edition.galleryImages.length} items
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit full-screen gallery' : 'View gallery full screen'}
              className="btn-press flex h-8 w-8 items-center justify-center rounded border border-border bg-white text-secondary hover:text-primary"
            >
              {isFullscreen
                ? <Minimize2 className="h-4 w-4" aria-hidden="true" />
                : <Maximize2 className="h-4 w-4" aria-hidden="true" />}
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close gallery"
              className="btn-press flex h-8 w-8 items-center justify-center rounded border border-border bg-white text-secondary hover:text-primary"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </header>

        <div className="overflow-y-auto p-4 sm:p-6">
          <figure>
            <div className="relative flex min-h-44 items-center justify-center overflow-hidden rounded-[3px] bg-ink-deep p-2 sm:min-h-60">
              <img
                key={selectedPhoto.id}
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                width={selectedPhoto.width}
                height={selectedPhoto.height}
                loading="eager"
                decoding="async"
                className="max-h-[44vh] w-full object-contain soft-swap"
              />
              {edition.galleryImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label="Previous photograph"
                    className="btn-press absolute left-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-secondary shadow hover:text-primary"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label="Next photograph"
                    className="btn-press absolute right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/95 text-secondary shadow hover:text-primary"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
            <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3 text-xs sm:text-sm text-text-muted" aria-live="polite">
              <span className="font-medium text-secondary">{selectedPhoto.caption}</span>
              <span className="shrink-0 text-text-subtle tabular-nums">
                {selectedPhoto.category} · {selectedIndex + 1} of {edition.galleryImages.length}
              </span>
            </figcaption>
          </figure>

          {fullscreenError && (
            <p className="mb-2 text-xs text-primary" role="status">{fullscreenError}</p>
          )}

          <div className="space-y-4 border-t border-border pt-4">
            {groupedPhotos.map((group) => (
              <section key={group.category} aria-label={group.category}>
                <h3 className="mb-2 text-xs font-semibold text-text-subtle">
                  {group.category}
                </h3>
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-7">
                  {group.photos.map((photo) => {
                    const index = edition.galleryImages.findIndex((item) => item.id === photo.id);
                    const active = selectedIndex === index;
                    return (
                      <button
                        key={photo.id}
                        type="button"
                        onClick={() => setSelectedIndex(index)}
                        aria-label={`View ${photo.caption}`}
                        aria-pressed={active}
                        className={`btn-press overflow-hidden rounded border bg-surface p-1 text-left ${
                          active
                            ? 'border-primary ring-1 ring-primary'
                            : 'border-border hover:border-border-strong'
                        }`}
                      >
                        <img
                          src={photo.src}
                          alt=""
                          width={photo.width}
                          height={photo.height}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[4/3] w-full object-contain bg-white"
                        />
                        <span className="mt-1 block line-clamp-2 text-[10px] leading-tight text-text-muted">
                          {photo.caption}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
