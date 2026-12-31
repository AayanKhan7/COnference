import { useState } from 'react';
import { Globe, Mic2, X } from 'lucide-react';
import { keynoteSpeakers } from '../config/conference';
import type { SpeakerProfile } from '../types/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function SpeakersPage() {
  const [selectedSpeaker, setSelectedSpeaker] = useState<SpeakerProfile | null>(null);

  return (
    <>
      <PageMeta
        title="Keynote Speakers"
        description="Confirmed speaker details for ImCReTE 2027 will be published when available."
      />
      <PageHeader
        title="Keynote Speakers"
        subtitle="Speaker information will be added after confirmation."
        breadcrumbs={[{ label: 'Committees' }, { label: 'Keynote Speakers' }]}
      />

      <div className="container-wide py-12 lg:py-16">
        {keynoteSpeakers.length === 0 ? (
          <div className="max-w-2xl mx-auto text-center border border-border rounded-md p-10 sm:p-14 bg-surface space-y-4">
            <div className="w-14 h-14 rounded-md bg-primary-tint border border-primary/15 text-primary flex items-center justify-center mx-auto">
              <Mic2 className="w-7 h-7" aria-hidden="true" />
            </div>
            <h2 className="section-heading">
              Speakers to be announced
            </h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-md mx-auto">
              Names, affiliations, biographies, and lecture titles are pending committee confirmation.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {keynoteSpeakers.map((speaker) => (
              <article
                key={speaker.id}
                className="card-interactive bg-white border border-border rounded-md overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] bg-surface border-b border-border overflow-hidden">
                    {speaker.photoUrl ? (
                      <img
                        src={speaker.photoUrl}
                        alt={speaker.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-text-subtle">
                        <Mic2 className="w-10 h-10" aria-hidden="true" />
                      </div>
                    )}
                  </div>
                  <div className="p-6 space-y-2">
                    <span className="text-xs font-semibold text-primary">{speaker.role}</span>
                    <h2 className="font-display text-lg font-bold text-secondary">
                      {speaker.name}
                    </h2>
                    <p className="text-xs sm:text-sm font-medium text-text-muted">
                      {speaker.designation}, {speaker.institution}
                    </p>
                    <p className="inline-flex items-center gap-1.5 text-xs text-text-subtle">
                      <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{speaker.country}</span>
                    </p>
                    {speaker.sessionTitle && (
                      <p className="text-xs font-medium text-secondary pt-1">
                        Topic: {speaker.sessionTitle}
                      </p>
                    )}
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-border bg-surface">
                  <button
                    type="button"
                    onClick={() => setSelectedSpeaker(speaker)}
                    className="btn-press text-xs font-semibold text-primary hover:text-primary-dark"
                  >
                    View Speaker Biography
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {selectedSpeaker && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedSpeaker.name}
          className="backdrop-animate fixed inset-0 z-50 bg-[#0a1424]/85 flex items-center justify-center p-4"
          onClick={() => setSelectedSpeaker(null)}
        >
          <div
            className="modal-animate bg-white border border-border rounded-md shadow-2xl max-w-lg w-full p-6 sm:p-7 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-primary">{selectedSpeaker.role}</p>
                <h3 className="font-display text-xl font-bold text-secondary mt-1">
                  {selectedSpeaker.name}
                </h3>
                <p className="text-sm text-text-muted mt-0.5">
                  {selectedSpeaker.designation}, {selectedSpeaker.institution} (
                  {selectedSpeaker.country})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSpeaker(null)}
                aria-label="Close biography"
                className="btn-press w-9 h-9 rounded-lg border border-border flex items-center justify-center text-secondary hover:text-primary shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <p className="text-sm text-text-muted leading-relaxed">{selectedSpeaker.biography}</p>
          </div>
        </div>
      )}
    </>
  );
}
