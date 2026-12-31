import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Mic2, X } from 'lucide-react';
import { conferenceConfig, keynoteSpeakers } from '../config/conference';
import type { SpeakerProfile } from '../types/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

export function SpeakersPage() {
  const [selectedSpeaker, setSelectedSpeaker] = useState<SpeakerProfile | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!selectedSpeaker) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSpeaker(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedSpeaker]);

  return (
    <>
      <PageMeta
        title="Keynote Speakers"
        description="Confirmed speaker details for ImCReTE 2027 will be published when available."
      />
      <PageHeader
        eyebrow="Committees & Lectures"
        title="Keynote Speakers"
        subtitle="Distinguished speaker profiles and lecture titles will be published once confirmed by the committee."
        breadcrumbs={[{ label: 'Committees' }, { label: 'Keynote Speakers' }]}
        meta={
          <div className="border border-white/20 bg-white/5 px-4 py-3 rounded-[3px] text-xs text-white/80">
            <span className="block text-[11px] uppercase tracking-[0.07em] text-accent-light font-semibold">
              Conference Dates
            </span>
            <span className="font-semibold text-white tabular-nums">
              {conferenceConfig.dates.displayText}
            </span>
          </div>
        }
      />

      <div className="container-page py-[var(--space-section-sm)]">
        {keynoteSpeakers.length === 0 ? (
          <div className="max-w-2xl mx-auto border border-border-strong/70 rounded-[3px] p-10 sm:p-14 bg-white text-center space-y-5">
            <div className="w-14 h-14 rounded-[3px] bg-primary-tint border border-primary/20 text-primary flex items-center justify-center mx-auto">
              <Mic2 className="w-6 h-6" strokeWidth={1.7} aria-hidden="true" />
            </div>
            <div className="space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-ink">
                Pending Confirmation
              </p>
              <h2 className="section-heading">Speakers to be announced</h2>
            </div>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed max-w-md mx-auto">
              Confirmed names, institutional affiliations, biographies, and keynote lecture titles
              will appear here as soon as they are approved by the organizing committee.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/organizing-committee"
                className="btn-press group inline-flex items-center gap-2 rounded-[3px] bg-secondary hover:bg-secondary-light px-5 py-2.5 text-sm font-semibold text-white"
              >
                <span>View Organizing Committee</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <Link
                to="/contact"
                className="btn-press inline-flex items-center gap-2 rounded-[3px] border border-border-strong bg-white hover:border-primary hover:text-primary px-5 py-2.5 text-sm font-semibold text-secondary"
              >
                <span>Secretariat Enquiry</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {keynoteSpeakers.map((speaker) => (
              <article
                key={speaker.id}
                className="card-interactive bg-white border border-border-strong/70 rounded-[3px] overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-[4/3.6] bg-surface-alt border-b border-border overflow-hidden">
                    {speaker.photoUrl ? (
                      <img
                        src={speaker.photoUrl}
                        alt={speaker.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-text-subtle">
                        <Mic2 className="w-10 h-10" aria-hidden="true" />
                      </div>
                    )}
                  </div>
                  <div className="p-6 space-y-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-primary">
                      {speaker.role}
                    </span>
                    <h2 className="font-display text-xl font-semibold text-secondary leading-snug">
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
                      <p className="text-xs font-medium text-secondary pt-2 border-t border-border mt-2">
                        Lecture: {speaker.sessionTitle}
                      </p>
                    )}
                  </div>
                </div>
                <div className="px-6 py-4 border-t border-border bg-surface">
                  <button
                    type="button"
                    onClick={() => setSelectedSpeaker(speaker)}
                    className="btn-press inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-primary-dark"
                  >
                    <span>Read biography</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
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
          className="backdrop-animate fixed inset-0 z-50 bg-ink-deep/88 flex items-center justify-center p-4"
          onClick={() => setSelectedSpeaker(null)}
        >
          <div
            className="modal-animate bg-white border border-border-strong rounded-[3px] shadow-2xl max-w-lg w-full p-6 sm:p-8 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-border">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-primary">
                  {selectedSpeaker.role}
                </p>
                <h3 className="font-display text-2xl font-semibold text-secondary mt-1">
                  {selectedSpeaker.name}
                </h3>
                <p className="text-sm text-text-muted mt-0.5">
                  {selectedSpeaker.designation}, {selectedSpeaker.institution} (
                  {selectedSpeaker.country})
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setSelectedSpeaker(null)}
                aria-label="Close biography"
                className="btn-press w-9 h-9 rounded-[3px] border border-border-strong flex items-center justify-center text-secondary hover:text-primary shrink-0"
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
