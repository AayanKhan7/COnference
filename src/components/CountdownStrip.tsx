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
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const target = dates.startDateISO;
    let timer: number | undefined;

    const tick = () => {
      const next = calculateRemaining(target);
      setRemaining(next);
      if (!next && timer) {
        window.clearInterval(timer);
        timer = undefined;
      }
    };

    const start = () => {
      if (timer || document.hidden) return;
      tick();
      timer = window.setInterval(tick, 1000);
    };

    const stop = () => {
      if (timer) {
        window.clearInterval(timer);
        timer = undefined;
      }
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    start();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      stop();
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [canCountdown, dates.startDateISO]);

  if (!remaining) return null;

  return (
    <section className="shrink-0" aria-label="Time until the conference">
      <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-primary mb-2 text-center lg:text-left">
        Commences in · {dates.displayText}
      </p>
      <div
        role="timer"
        aria-live="off"
        className="flex items-baseline justify-center lg:justify-start divide-x divide-border-strong/80"
      >
        {Object.entries(remaining).map(([unit, value], idx) => (
          <div
            key={unit}
            className={`flex flex-col items-center lg:items-start ${
              idx === 0 ? 'pr-4 sm:pr-5' : 'px-4 sm:px-5'
            } ${idx === 3 ? 'pr-0' : ''}`}
          >
            <strong className="font-display text-[1.75rem] sm:text-[2.1rem] font-semibold leading-none tracking-[-0.03em] text-secondary tabular-nums">
              {String(value).padStart(2, '0')}
            </strong>
            <span className="text-[11px] font-medium uppercase tracking-[0.05em] text-text-subtle mt-1.5">
              {unit}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
