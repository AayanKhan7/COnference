import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { researchTracks, tracksConfirmed } from '../config/conference';
import { TrackIcon } from './TrackIcon';

export function ResearchIndexShowcase() {
  const [activeId, setActiveId] = useState<string>(researchTracks[0]?.id ?? '');
  const [mobileOpenIds, setMobileOpenIds] = useState<string[]>([researchTracks[0]?.id ?? '']);

  const activeIndex = Math.max(
    0,
    researchTracks.findIndex((t) => t.id === activeId)
  );
  const activeTrack = researchTracks[activeIndex] ?? researchTracks[0];
  const progressPercent =
    researchTracks.length > 0 ? ((activeIndex + 1) / researchTracks.length) * 100 : 0;

  const toggleMobile = (id: string) => {
    setMobileOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  if (!activeTrack) return null;

  return (
    <>
      {/* Desktop: Editorial Index + Live Preview Sheet */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-10 xl:gap-14 items-start">
        <div className="lg:col-span-6 relative pl-6">
          {/* Vertical Hairline Progress Rail */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-px bg-border-strong"
          >
            <div
              className="w-[2px] -ml-[0.5px] bg-primary transition-all duration-300 ease-out"
              style={{ height: `${progressPercent}%` }}
            />
          </div>

          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label="Research domains"
            className="divide-y divide-border border-y border-border"
          >
            {researchTracks.map((track, idx) => {
              const isActive = track.id === activeTrack.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`showcase-panel-${track.id}`}
                  onClick={() => setActiveId(track.id)}
                  onMouseEnter={() => setActiveId(track.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'ArrowDown') {
                      e.preventDefault();
                      setActiveId(researchTracks[(idx + 1) % researchTracks.length].id);
                    } else if (e.key === 'ArrowUp') {
                      e.preventDefault();
                      setActiveId(
                        researchTracks[(idx - 1 + researchTracks.length) % researchTracks.length].id
                      );
                    }
                  }}
                  className={`w-full py-5 pr-4 flex items-baseline gap-5 text-left transition-colors group ${
                    isActive ? 'text-secondary' : 'text-text-muted hover:text-secondary'
                  }`}
                >
                  <span
                    className={`font-display text-lg italic tabular-nums w-8 shrink-0 transition-colors ${
                      isActive ? 'text-primary font-semibold' : 'text-text-subtle'
                    }`}
                  >
                    {track.number}
                  </span>
                  <div className="min-w-0 flex-1">
                    <span
                      className={`font-display text-xl xl:text-[1.4rem] leading-snug tracking-[-0.018em] block transition-colors ${
                        isActive ? 'font-semibold text-secondary' : 'font-medium'
                      }`}
                    >
                      {track.title}
                    </span>
                    <span className="text-xs text-text-subtle mt-1 block">
                      {track.category} · {track.subtopics.length} proposed topics
                    </span>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 transition-all duration-200 ${
                      isActive
                        ? 'text-primary translate-x-0 opacity-100'
                        : 'text-text-subtle -translate-x-1 opacity-0 group-hover:opacity-60 group-hover:translate-x-0'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 lg:sticky lg:top-28">
          <div
            key={activeTrack.id}
            id={`showcase-panel-${activeTrack.id}`}
            role="tabpanel"
            className="soft-swap bg-white border border-border-strong/70 rounded-[3px] p-8 xl:p-10 space-y-6"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-border">
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary tabular-nums">
                  Domain {activeTrack.number} · {activeTrack.category}
                </p>
                <h3 className="font-display text-2xl xl:text-[1.75rem] font-semibold text-secondary leading-tight tracking-[-0.02em]">
                  {activeTrack.title}
                </h3>
              </div>
              <div className="w-11 h-11 rounded-[3px] bg-surface border border-border text-primary grid place-items-center shrink-0">
                <TrackIcon name={activeTrack.icon} className="w-5 h-5" />
              </div>
            </div>

            <p className="text-sm text-text-muted leading-relaxed">
              {activeTrack.shortDescription}
              {!tracksConfirmed && ' Final track structure awaits organizing committee approval.'}
            </p>

            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-subtle">
                Indicative Subtopics ({activeTrack.subtopics.length})
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 text-sm text-secondary">
                {activeTrack.subtopics.map((topic) => (
                  <li key={topic} className="flex items-baseline gap-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-accent-ink/70 shrink-0 translate-y-[-1px]"
                      aria-hidden="true"
                    />
                    <span className="leading-snug">{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-border flex items-center justify-between gap-4">
              <span className="text-xs text-text-subtle">
                Department scope: {activeTrack.departmentTag}
              </span>
              <Link
                to="/tracks"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline shrink-0"
              >
                <span>Search all topics</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet: Clean Editorial Accordion */}
      <div className="lg:hidden divide-y divide-border-strong/70 border-y border-border-strong/70">
        {researchTracks.map((track) => {
          const isOpen = mobileOpenIds.includes(track.id);
          return (
            <article key={track.id}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`mobile-${track.id}`}
                onClick={() => toggleMobile(track.id)}
                className="w-full py-5 flex items-center gap-4 text-left group min-h-[44px]"
              >
                <span className="font-display italic text-base font-semibold text-primary tabular-nums w-7 shrink-0">
                  {track.number}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="font-display text-lg font-semibold text-secondary group-hover:text-primary transition-colors">
                    {track.title}
                  </h3>
                  <span className="text-xs text-text-subtle">
                    {track.subtopics.length} proposed topics
                  </span>
                </div>
                <span className="text-primary shrink-0" aria-hidden="true">
                  {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                </span>
              </button>

              <div id={`mobile-${track.id}`} className="accordion-panel" data-open={isOpen}>
                <div>
                  <div className="pb-6 pl-11 pr-2">
                    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-text-muted">
                      {track.subtopics.map((topic) => (
                        <li key={topic} className="inline-flex items-center gap-2">
                          <span
                            className="w-1 h-1 rounded-full bg-primary/70 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
