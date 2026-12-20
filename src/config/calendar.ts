import { conferenceConfig } from './conference.ts';

// Use the venue's calendar dates, not the visitor's local time zone.
export function conferenceCalendar(config = conferenceConfig, now = new Date()) {
  const { dates, shortName, venue, participationMode } = config;
  if (!dates.confirmed || !dates.startDateISO || !dates.endDateISO) return null;

  const start = dates.startDateISO.slice(0, 10);
  const end = new Date(dates.endDateISO.slice(0, 10));
  if (!Number.isFinite(end.getTime()) || !(Date.parse(start) <= end.getTime())) return null;
  // All-day iCalendar events have an exclusive end date.
  end.setUTCDate(end.getUTCDate() + 1);
  const escapeText = (value: string) =>
    value.replace(/([\\,;])/g, '\\$1').replace(/\r?\n/g, '\\n');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//TAE Pune//ImCReTE//EN',
    'BEGIN:VEVENT',
    `UID:imcrete-${config.year}@kjei.edu.in`,
    `DTSTAMP:${now.toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`,
    `DTSTART;VALUE=DATE:${start.replace(/-/g, '')}`,
    `DTEND;VALUE=DATE:${end.toISOString().slice(0, 10).replace(/-/g, '')}`,
    `SUMMARY:${escapeText(shortName)}`,
    `LOCATION:${escapeText(venue.institutionName)}`,
    `DESCRIPTION:${escapeText(participationMode.displayText)}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}
