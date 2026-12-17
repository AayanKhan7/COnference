import { useMemo, useState } from 'react';
import { Clock, Info, MapPin } from 'lucide-react';
import { researchTracks, scheduleFramework } from '../config/conference';
import type { ScheduleSlot } from '../types/conference';
import { PageHeader } from '../components/PageHeader';
import { PageMeta } from '../components/PageMeta';

const sessionTypes: Array<'All' | ScheduleSlot['type']> = [
  'All',
  'Ceremony',
  'Keynote',
  'Technical Session',
  'Panel',
  'Workshop',
  'Break',
];

export function SchedulePage() {
  const [activeDayId, setActiveDayId] = useState(scheduleFramework[0]?.id ?? 'day-1');
  const [selectedType, setSelectedType] = useState<'All' | ScheduleSlot['type']>('All');
  const [selectedTrack, setSelectedTrack] = useState<string>('All');

  const activeDay =
    scheduleFramework.find((d) => d.id === activeDayId) ?? scheduleFramework[0];

  const filteredSlots = useMemo(() => {
    if (!activeDay) return [];
    return activeDay.slots.filter((slot) => {
      const matchesType = selectedType === 'All' || slot.type === selectedType;
      const matchesTrack =
        selectedTrack === 'All' || !slot.trackId || slot.trackId === selectedTrack;
      return matchesType && matchesTrack;
    });
  }, [activeDay, selectedType, selectedTrack]);

  return (
    <>
      <PageMeta
        title="Conference Schedule"
        description="Day-wise technical schedule, keynote lectures, and track presentation framework for TECHTONIC 2027."
      />
      <PageHeader
        eyebrow="Program Structure"
        title="Conference Schedule"
        subtitle="Day-wise sessions covering inaugural ceremonies, keynotes, parallel technical tracks, panels, and closing awards."
        breadcrumbs={[
          { label: 'Program' },
          { label: 'Conference Schedule' },
        ]}
      />

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="bg-surface border border-border rounded-lg p-4 flex items-start gap-3 text-sm text-text-muted">
          <Info className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong>Tentative Program Framework:</strong> Exact dates, hall assignments, and
            individual paper presentation timings will be published after author registration closes.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-border pb-4">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Conference Days">
            {scheduleFramework.map((day) => {
              const isSelected = day.id === activeDay?.id;
              return (
                <button
                  key={day.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveDayId(day.id)}
                  className={`px-4 py-2.5 rounded-md text-left border transition-colors ${
                    isSelected
                      ? 'bg-secondary text-white border-secondary'
                      : 'bg-white text-secondary border-border hover:bg-surface'
                  }`}
                >
                  <span className="block font-display text-sm font-bold">{day.dayLabel}</span>
                  <span
                    className={`block text-[11px] ${
                      isSelected ? 'text-white/75' : 'text-text-subtle'
                    }`}
                  >
                    {day.dateLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div>
              <label htmlFor="schedule-type-filter" className="sr-only">
                Filter by session type
              </label>
              <select
                id="schedule-type-filter"
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as 'All' | ScheduleSlot['type'])}
                className="px-3 py-2 text-xs sm:text-sm bg-white border border-border rounded-md text-secondary focus:border-primary focus:outline-none"
              >
                {sessionTypes.map((type) => (
                  <option key={type} value={type}>
                    {type === 'All' ? 'All Session Types' : type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="schedule-track-filter" className="sr-only">
                Filter by research track
              </label>
              <select
                id="schedule-track-filter"
                value={selectedTrack}
                onChange={(e) => setSelectedTrack(e.target.value)}
                className="px-3 py-2 text-xs sm:text-sm bg-white border border-border rounded-md text-secondary focus:border-primary focus:outline-none max-w-[240px]"
              >
                <option value="All">All Research Tracks</option>
                {researchTracks.map((track) => (
                  <option key={track.id} value={track.id}>
                    Track {track.number}: {track.title}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {filteredSlots.length === 0 ? (
          <div className="border border-border rounded-lg p-8 text-center bg-surface">
            <p className="font-display text-base font-bold text-secondary">
              No sessions match the selected filters
            </p>
            <p className="text-sm text-text-muted mt-1">
              Reset the session type or research track filter to view the full day outline.
            </p>
          </div>
        ) : (
          <ol className="space-y-3">
            {filteredSlots.map((slot) => (
              <li
                key={slot.id}
                className="bg-white border border-border rounded-lg p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-primary tabular-nums shrink-0 sm:w-32 pt-0.5">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{slot.timeRange}</span>
                  </div>

                  <div className="space-y-1">
                    <span className="inline-block px-2 py-0.5 rounded bg-surface border border-border text-[11px] font-semibold text-secondary">
                      {slot.type}
                    </span>
                    <h2 className="font-display text-base sm:text-lg font-bold text-secondary">
                      {slot.title}
                    </h2>
                    {slot.speakerOrChair && (
                      <p className="text-xs sm:text-sm text-text-muted">{slot.speakerOrChair}</p>
                    )}
                  </div>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-text-subtle shrink-0">
                  <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  <span>{slot.venue}</span>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </>
  );
}
