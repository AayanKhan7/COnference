import { useMemo, useState } from 'react';
import { Info, Minus, Plus, Search, X } from 'lucide-react';
import { tracksConfirmed } from '../config/conference';
import type { ResearchTrack, TrackCategory } from '../types/conference';

interface ResearchTracksExplorerProps {
  tracks: ResearchTrack[];
  enableFilters?: boolean;
}

const categories: Array<'All Domains' | TrackCategory> = [
  'All Domains',
  'Computing & AI',
  'Electronics & Robotics',
  'Core & Sustainable Engineering',
  'Interdisciplinary',
];

export function ResearchTracksExplorer({
  tracks,
  enableFilters = true,
}: ResearchTracksExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All Domains' | TrackCategory>(
    'All Domains'
  );
  const [query, setQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState<string[]>([tracks[0]?.id ?? '']);

  const filteredTracks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tracks.filter((t) => {
      const catMatch = selectedCategory === 'All Domains' || t.category === selectedCategory;
      const queryMatch =
        !q ||
        t.title.toLowerCase().includes(q) ||
        t.departmentTag.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.subtopics.some((s) => s.toLowerCase().includes(q));
      return catMatch && queryMatch;
    });
  }, [tracks, selectedCategory, query]);

  const toggleTrack = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allExpanded =
    filteredTracks.length > 0 && filteredTracks.every((t) => expandedIds.includes(t.id));

  const toggleAll = () => {
    if (allExpanded) setExpandedIds([]);
    else setExpandedIds(filteredTracks.map((t) => t.id));
  };

  return (
    <div className="space-y-6">
      {enableFilters && (
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-border">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter tracks by domain">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`btn-press px-3.5 py-2 rounded-[3px] text-xs sm:text-[0.8125rem] font-semibold border transition-colors ${
                    active
                      ? 'bg-secondary text-white border-secondary'
                      : 'bg-white text-secondary border-border-strong/70 hover:border-primary hover:text-primary'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <label htmlFor="track-filter-input" className="sr-only">
              Search research tracks or subtopics
            </label>
            <Search
              className="w-4 h-4 text-text-subtle absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="track-filter-input"
              type="text"
              role="searchbox"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tracks or subtopics..."
              className="w-full pl-9 pr-8 py-2 text-sm bg-white border border-border rounded-md focus:border-primary focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="btn-press absolute right-2 top-1/2 -translate-y-1/2 text-text-subtle hover:text-secondary p-1"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p className="inline-flex items-start sm:items-center gap-2 text-xs sm:text-sm text-text-muted">
          <Info className="w-4 h-4 text-primary shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <span>
            {!tracksConfirmed && 'These domains are indicative. '}
            Showing <strong className="font-semibold text-secondary tabular-nums">{filteredTracks.length}</strong> of{' '}
            <span className="tabular-nums">{tracks.length}</span> domains.
          </span>
        </p>

        <button
          type="button"
          onClick={toggleAll}
          disabled={filteredTracks.length === 0}
          className="btn-press self-start sm:self-auto px-3.5 py-1.5 rounded-md border border-border bg-white hover:border-primary text-xs font-semibold text-secondary hover:text-primary shrink-0 disabled:opacity-50 disabled:hover:border-border disabled:hover:text-secondary"
        >
          {allExpanded ? 'Collapse All Subtopics' : 'Expand All Subtopics'}
        </button>
      </div>

      {filteredTracks.length === 0 ? (
        <div className="border border-border rounded-md p-10 text-center bg-surface space-y-3">
          <p className="font-display text-lg font-bold text-secondary">
            No matching research tracks found
          </p>
          <p className="text-sm text-text-muted max-w-md mx-auto">
            Reset the domain filter or search term to inspect all five proposed research areas.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All Domains');
              setQuery('');
            }}
            className="btn-press inline-flex items-center px-4 py-2 rounded-md bg-secondary text-white text-xs font-semibold hover:bg-secondary-light"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-border-strong/70 border-y border-border-strong/70">
          {filteredTracks.map((track) => {
            const isOpen = expandedIds.includes(track.id);
            return (
              <article key={track.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${track.id}-panel`}
                  onClick={() => toggleTrack(track.id)}
                  className="w-full py-5 sm:py-6 flex items-start justify-between gap-4 sm:gap-6 text-left group"
                >
                  <span className="font-display italic text-base font-semibold text-primary tabular-nums w-8 shrink-0 pt-1">
                    {track.number}
                  </span>
                  <div className="min-w-0 flex-1 space-y-1">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-secondary group-hover:text-primary transition-colors">
                      {track.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                      {track.category} · {track.shortDescription}
                    </p>
                  </div>
                  <span className="text-primary shrink-0 pt-1" aria-hidden="true">
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </span>
                </button>

                <div
                  id={`${track.id}-panel`}
                  className="accordion-panel"
                  data-open={isOpen}
                >
                  <div>
                    <div className="pb-6 pl-12 sm:pl-14 pr-6 space-y-2.5">
                      <p className="text-xs font-semibold text-text-subtle">Proposed topics</p>
                      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-text-muted">
                        {track.subtopics.map((topic) => (
                          <li key={topic} className="inline-flex items-center gap-2">
                            <span
                              className="w-1 h-1 rounded-full bg-primary/65 shrink-0"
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
      )}
    </div>
  );
}
