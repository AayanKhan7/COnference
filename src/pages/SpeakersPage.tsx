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
        description="Distinguished keynote and plenary speakers for TECHTONIC 2027 at Trinity Academy of Engineering, Pune."
      />
      <PageHeader
        eyebrow="Plenary & Invited Lectures"
        title="Keynote Speakers"
        subtitle="Distinguished researchers, academicians, and industry leaders invited to address TECHTONIC 2027."
        breadcrumbs={[
          { label: 'Committees' },
          { label: 'Keynote Speakers' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {keynoteSpeakers.length === 0 ? (
          <div className="max-w-2xl mx-auto text-center border border-border rounded-lg p-8 sm:p-12 bg-surface space-y-4">
            <div className="w-12 h-12 rounded-lg bg-primary-tint text-primary flex items-center justify-center mx-auto">
              <Mic2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="font-display text-2xl font-bold text-secondary">
              Speakers to be announced
            </h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              The Technical Program Committee is finalizing invitations for international and
              national keynote speakers. Confirmed profiles, biographies, and lecture titles will
              be published exclusively upon formal acceptance.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {keynoteSpeakers.map((speaker) => (
              <article
                key={speaker.id}
                className="bg-white border border-border rounded-lg overflow-hidden flex flex-col justify-between"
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
                  <div className="p-5 space-y-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                      {speaker.role}
                    </span>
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
                <div className="px-5 py-3 border-t border-border bg-surface">
                  <button
                    type="button"
                    onClick={() => setSelectedSpeaker(speaker)}
                    className="text-xs font-semibold text-primary hover:text-primary-dark"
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
          className="fixed inset-0 z-50 bg-secondary/80 flex items-center justify-center p-4"
          onClick={() => setSelectedSpeaker(null)}
        >
          <div
            className="bg-white border border-border rounded-lg max-w-lg w-full p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {selectedSpeaker.role}
                </p>
                <h3 className="font-display text-xl font-bold text-secondary mt-0.5">
                  {selectedSpeaker.name}
                </h3>
                <p className="text-sm text-text-muted">
                  {selectedSpeaker.designation}, {selectedSpeaker.institution} (
                  {selectedSpeaker.country})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSpeaker(null)}
                aria-label="Close biography"
                className="w-8 h-8 rounded border border-border flex items-center justify-center text-secondary hover:text-primary"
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
