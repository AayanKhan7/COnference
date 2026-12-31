import { useEffect, useState } from 'react';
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
  const { dates } = conferenceConfig;
  const canCountdown = Boolean(dates.confirmed && dates.startDateISO);

  const [remaining, setRemaining] = useState<CountdownParts | null>(() =>
    canCountdown && dates.startDateISO ? calculateRemaining(dates.startDateISO) : null
  );

  useEffect(() => {
    if (!canCountdown || !dates.startDateISO) return;
    const target = dates.startDateISO;
    const timer = window.setInterval(() => {
      const next = calculateRemaining(target);
      setRemaining(next);
      if (!next) window.clearInterval(timer);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [canCountdown, dates.startDateISO]);

  if (!remaining) return null;

  return (
    <section className="shrink-0" aria-label="Time until the conference">
      <p className="text-xs font-semibold text-primary mb-2 text-center lg:text-left">
        Conference starts in
      </p>
      <div
        role="timer"
        className="flex items-baseline justify-center lg:justify-start divide-x divide-border"
      >
        {Object.entries(remaining).map(([unit, value], idx) => (
          <div
            key={unit}
            className={`flex flex-col items-center lg:items-start ${
              idx === 0 ? 'pr-4 sm:pr-5' : 'px-4 sm:px-5'
            } ${idx === 3 ? 'pr-0' : ''}`}
          >
            <strong className="font-display text-2xl sm:text-[1.9rem] font-bold leading-none tracking-[-0.04em] text-secondary tabular-nums">
              {String(value).padStart(2, '0')}
            </strong>
            <span className="text-[11px] font-medium text-text-subtle capitalize mt-1.5">
              {unit}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
