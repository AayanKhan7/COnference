import assert from 'node:assert/strict';
import test from 'node:test';
import { conferenceCalendar } from './src/config/calendar.ts';
import { conferenceConfig } from './src/config/conference.ts';

test('exports only the two confirmed days, with an exclusive end date', () => {
  const calendar = conferenceCalendar(conferenceConfig, new Date('2026-12-20T12:00:00Z'));
  const lines = calendar.split('\r\n');
  assert.deepEqual(lines.filter(line => line.startsWith('DT')), [
    'DTSTAMP:20261220T120000Z',
    'DTSTART;VALUE=DATE:20270402',
    'DTEND;VALUE=DATE:20270404',
  ]);
  assert.equal(lines.filter(line => line === 'BEGIN:VEVENT').length, 1);
  assert.ok(lines.includes('LOCATION:Trinity Academy of Engineering\\, Pune'));
  assert.ok(calendar.endsWith('END:VCALENDAR\r\n'));
});

test('withholds unconfirmed, missing or reversed dates', () => {
  for (const overrides of [{confirmed: false}, {endDateISO: null}, {endDateISO: '2027-04-01'}]) {
    assert.equal(conferenceCalendar({
      ...conferenceConfig,
      dates: {...conferenceConfig.dates, ...overrides},
    }), null);
  }
});
