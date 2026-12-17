import { useMemo, useState } from 'react';
import { ChevronDown, Info, Search, X } from 'lucide-react';
import type { ResearchTrack, TrackCategory } from '../types/conference';
import { TrackIcon } from './TrackIcon';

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
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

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
    if (allExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(filteredTracks.map((t) => t.id));
    }
  };

  return (
    <div className="space-y-6">
      {enableFilters && (
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Department / Domain Filter Tabs */}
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
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold border transition-colors ${
                      active
                        ? 'bg-secondary text-white border-secondary'
                        : 'bg-white text-secondary border-border hover:border-border-strong hover:bg-surface'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Keyword Filter */}
            <div className="relative w-full md:w-72 shrink-0">
              <label htmlFor="track-filter-input" className="sr-only">
                Search research tracks or subtopics
              </label>
              <Search
                className="w-4 h-4 text-text-subtle absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="track-filter-input"
                type="search"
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
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-text-subtle hover:text-secondary p-1"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="inline-flex items-start sm:items-center gap-2 text-xs text-text-muted bg-surface border border-border rounded-md px-3.5 py-2">
          <Info className="w-4 h-4 text-primary shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
          <span>
            Indicative multidisciplinary domains (official ImCReTE 2027 conference tracks will be
            announced once ratified). Showing {filteredTracks.length} of {tracks.length} domains.
          </span>
        </div>

        <button
          type="button"
          onClick={toggleAll}
          className="self-start sm:self-auto px-3.5 py-2 rounded-md border border-border bg-white hover:border-primary/40 text-xs font-semibold text-secondary hover:text-primary transition-colors shrink-0"
        >
          {allExpanded ? 'Collapse All Subtopics' : 'Expand All Subtopics'}
        </button>
      </div>

      {filteredTracks.length === 0 ? (
        <div className="border border-border rounded-lg p-8 text-center bg-surface">
          <p className="font-display text-base font-bold text-secondary">
            No matching research tracks found
          </p>
          <p className="text-sm text-text-muted mt-1">
            Reset the domain filter or search term to inspect all twelve tracks.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTracks.map((track) => {
            const isOpen = expandedIds.includes(track.id);
            return (
              <article
                key={track.id}
                className={`bg-white border rounded-lg transition-colors overflow-hidden flex flex-col ${
                  isOpen
                    ? 'border-primary/50 border-l-4 border-l-primary'
                    : 'border-border hover:border-border-strong'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`${track.id}-panel`}
                  onClick={() => toggleTrack(track.id)}
                  className="w-full p-5 flex items-start justify-between gap-3 text-left flex-1"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="w-9 h-9 rounded-md bg-secondary text-white text-xs font-bold tabular-nums flex items-center justify-center shrink-0 mt-0.5">
                      {track.number}
                    </span>
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                          {track.departmentTag}
                        </span>
                      </div>
                      <h3 className="font-display text-base sm:text-[17px] font-bold text-secondary leading-snug">
                        {track.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                        {track.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 mt-0.5">
                    <div className="w-8 h-8 rounded bg-surface border border-border text-secondary hidden sm:flex items-center justify-center">
                      <TrackIcon name={track.icon} className="w-4 h-4" />
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-text-subtle transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-primary' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`${track.id}-panel`}
                    className="px-5 pb-4 pt-3 border-t border-border bg-surface/60"
                  >
                    <p className="text-[11px] font-bold uppercase tracking-wider text-text-subtle mb-2">
                      Representative Research Subtopics
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-text-muted">
                      {track.subtopics.map((topic) => (
                        <li key={topic} className="flex items-start gap-2">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
