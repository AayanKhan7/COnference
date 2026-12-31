import { useEffect } from 'react';
import { FileDown, FileText, X } from 'lucide-react';

interface ArchiveDocumentModalProps {
  title: string;
  imageUrl?: string | null;
  pdfUrl?: string | null;
  onClose: () => void;
}

export function ArchiveDocumentModal({
  title,
  imageUrl,
  pdfUrl,
  onClose,
}: ArchiveDocumentModalProps) {
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Archived preview: ${title}`}
      className="backdrop-animate fixed inset-0 z-50 bg-[#0b1624]/90 flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="modal-animate bg-white border border-border rounded-md shadow-2xl max-w-4xl w-full overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-3 border-b border-border bg-surface flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 min-w-0">
            <FileText className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <p className="text-xs sm:text-sm font-semibold text-secondary truncate">
              Archived Material — {title}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {pdfUrl && (
              <a
                href={pdfUrl}
                download
                className="btn-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-primary hover:bg-primary-dark text-white text-xs font-semibold"
              >
                <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="btn-press w-8 h-8 rounded border border-border bg-white flex items-center justify-center text-secondary hover:text-primary"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-5 bg-surface-alt flex-1 overflow-auto flex items-center justify-center">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={`${title} archived poster`}
              className="max-h-[75vh] w-auto max-w-full object-contain rounded border border-border bg-white"
            />
          ) : pdfUrl ? (
            <iframe
              title={`${title} archived brochure`}
              src={pdfUrl}
              className="w-full h-[75vh] border border-border rounded bg-white"
            />
          ) : (
            <p className="text-sm text-text-muted py-12">
              Archived preview asset is not yet available.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
