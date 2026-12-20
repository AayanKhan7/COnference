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
    <section className="countdown" aria-label="Time until the conference">
      <h2>Conference starts in</h2>
      <div role="timer">
        {Object.entries(remaining).map(([unit, value]) => (
          <div key={unit}>
            <strong>{String(value).padStart(2, '0')}</strong>
            <span>{unit}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
