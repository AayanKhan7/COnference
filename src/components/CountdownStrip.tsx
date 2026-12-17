import { useEffect, useState } from 'react';
import { Calendar, Globe, MapPin } from 'lucide-react';
import { conferenceConfig } from '../config/conference';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function calculateRemaining(targetISO: string): CountdownParts | null {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) return null;
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function CountdownStrip() {
  const { dates, venue, participationMode } = conferenceConfig;
  const canCountdown = Boolean(dates.confirmed && dates.startDateISO);

  const [remaining, setRemaining] = useState<CountdownParts | null>(() =>
    canCountdown && dates.startDateISO ? calculateRemaining(dates.startDateISO) : null
  );

  useEffect(() => {
    if (!canCountdown || !dates.startDateISO) return;
    const target = dates.startDateISO;
    setRemaining(calculateRemaining(target));
    const timer = window.setInterval(() => {
      setRemaining(calculateRemaining(target));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [canCountdown, dates.startDateISO]);

  return (
    <div className="bg-secondary text-white border-b border-secondary-light">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-white/15 flex-1">
            <div className="py-3.5 sm:py-4 sm:pr-5 flex items-center gap-3">
              <div className="p-2 rounded-md bg-white/10 text-accent shrink-0">
                <Calendar className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-white/65 font-medium">
                  Conference Dates ({dates.daysText})
                </p>
                <p className="text-sm font-semibold text-white mt-0.5">{dates.displayText}</p>
              </div>
            </div>

            <div className="py-3.5 sm:py-4 sm:px-5 flex items-center gap-3">
              <div className="p-2 rounded-md bg-white/10 text-accent shrink-0">
                <MapPin className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-white/65 font-medium">
                  Host Venue
                </p>
                <p className="text-sm font-semibold text-white mt-0.5">
                  {venue.institutionName}
                </p>
              </div>
            </div>

            <div className="py-3.5 sm:py-4 sm:pl-5 flex items-center gap-3">
              <div className="p-2 rounded-md bg-white/10 text-accent shrink-0">
                <Globe className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-white/65 font-medium">
                  Participation Mode
                </p>
                <p className="text-sm font-semibold text-white mt-0.5">
                  {participationMode.displayText}{' '}
                  <span className="text-white/75 font-normal text-xs">
                    ({participationMode.detailText})
                  </span>
                </p>
              </div>
            </div>
          </div>

          {remaining && (
            <div
              className="flex flex-col sm:flex-row sm:items-center gap-2 py-3 lg:py-0 border-t lg:border-t-0 lg:border-l border-white/15 lg:pl-6 shrink-0"
              aria-label="Countdown to ImCReTE 2027 in Indian Standard Time"
            >
              <div className="lg:hidden xl:block">
                <p className="text-[10px] uppercase tracking-wider text-accent font-semibold">
                  Starts 2 Apr 2027
                </p>
                <p className="text-[10px] text-white/65">IST (+05:30)</p>
              </div>
              <div className="flex items-center gap-1.5">
                {(
                  [
                    ['Days', remaining.days],
                    ['Hrs', remaining.hours],
                    ['Min', remaining.minutes],
                    ['Sec', remaining.seconds],
                  ] as const
                ).map(([label, val]) => (
                  <div
                    key={label}
                    className="min-w-[48px] text-center px-2 py-1.5 rounded bg-white/10 border border-white/10"
                  >
                    <div className="font-display text-base font-bold tabular-nums leading-none">
                      {String(val).padStart(2, '0')}
                    </div>
                    <div className="text-[9px] uppercase tracking-wider text-white/70 mt-1">
                      {label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
