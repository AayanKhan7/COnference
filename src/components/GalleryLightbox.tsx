import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { GalleryPhoto } from '../types/conference';

interface GalleryLightboxProps {
  photos: GalleryPhoto[];
}

export function GalleryLightbox({ photos }: GalleryLightboxProps) {
  const [filter, setFilter] = useState<'All' | 'Campus' | 'Academic'>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const visiblePhotos = useMemo(() => {
    if (filter === 'All') return photos;
    return photos.filter((p) => p.category === filter);
  }, [photos, filter]);

  useEffect(() => {
    if (selectedIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : prev === visiblePhotos.length - 1 ? 0 : prev + 1
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : prev === 0 ? visiblePhotos.length - 1 : prev - 1
        );
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, visiblePhotos.length]);

  const activePhoto = selectedIndex !== null ? visiblePhotos[selectedIndex] : null;

  return (
    <div className="space-y-8">
      <div
        className="flex flex-wrap gap-6 border-b border-border"
        role="tablist"
        aria-label="Filter gallery photos"
      >
        {(['All', 'Campus', 'Academic'] as const).map((cat) => {
          const active = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setFilter(cat);
                setSelectedIndex(null);
              }}
              className={`pb-3 -mb-px text-sm font-semibold border-b-2 transition-colors ${
                active
                  ? 'border-primary text-secondary'
                  : 'border-transparent text-text-subtle hover:text-secondary'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
        {visiblePhotos.map((photo, index) => (
          <figure key={photo.id} className="group flex flex-col">
            <button
              type="button"
              onClick={() => setSelectedIndex(index)}
              className="relative aspect-[16/10] w-full overflow-hidden rounded-md border border-border bg-surface text-left"
              aria-label={`Open full view: ${photo.caption}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded bg-secondary/85 text-white text-xs font-medium">
                <Maximize2 className="w-3 h-3" aria-hidden="true" />
                View
              </span>
            </button>
            <figcaption className="pt-3 space-y-0.5">
              <span className="text-xs font-semibold text-primary">{photo.category}</span>
              <p className="text-sm font-medium text-secondary leading-relaxed">{photo.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {activePhoto && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          className="backdrop-animate fixed inset-0 z-50 bg-[#0b1624]/92 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="modal-animate relative max-w-4xl w-full bg-white rounded-md overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-border bg-surface">
              <p className="text-xs sm:text-sm font-semibold text-secondary tabular-nums">
                {activePhoto.category} · {selectedIndex + 1} of {visiblePhotos.length}
              </p>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close lightbox"
                className="btn-press w-8 h-8 rounded border border-border bg-white flex items-center justify-center text-secondary hover:text-primary"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#0b1624] flex items-center justify-center max-h-[70vh]">
              <img
                key={activePhoto.id}
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[70vh] w-auto max-w-full object-contain soft-swap"
              />
              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setSelectedIndex(
                        selectedIndex === 0 ? visiblePhotos.length - 1 : selectedIndex - 1
                      )
                    }
                    className="btn-press absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 text-secondary shadow hover:text-primary flex items-center justify-center"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setSelectedIndex(
                        selectedIndex === visiblePhotos.length - 1 ? 0 : selectedIndex + 1
                      )
                    }
                    className="btn-press absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/95 text-secondary shadow hover:text-primary flex items-center justify-center"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-3.5 bg-white">
              <p className="text-sm text-text-muted">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
