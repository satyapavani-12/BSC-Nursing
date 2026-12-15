import type { APIRoute } from 'astro';

/**
 * A one-event calendar file for the daily quiz.
 *
 * Anyone who opens this gets a recurring 7:00 am IST reminder in their own
 * calendar app: iPhone, Android, Outlook and Google Calendar all import it.
 * The event recurs daily forever, so the file never goes stale and needs no
 * server, no permission prompt and no subscription record.
 *
 * Times are written in UTC on purpose. India has no daylight saving, so
 * 01:30Z is 07:00 IST every day of the year, and a UTC event cannot be
 * misinterpreted by a calendar client that ignores VTIMEZONE blocks.
 */
const START_UTC = '20261216T013000Z';
const END_UTC = '20261216T014500Z';

const lines = [
  'BEGIN:VCALENDAR',
  'VERSION:2.0',
  'PRODID:-//The Nursing Prep//Daily Quiz//EN',
  'CALSCALE:GREGORIAN',
  'METHOD:PUBLISH',
  'X-WR-CALNAME:The Nursing Prep — daily quiz',
  'X-WR-TIMEZONE:Asia/Kolkata',
  'BEGIN:VEVENT',
  'UID:daily-quiz@thenursingprep.com',
  `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
  `DTSTART:${START_UTC}`,
  `DTEND:${END_UTC}`,
  'RRULE:FREQ=DAILY',
  'SUMMARY:Daily nursing question',
  'DESCRIPTION:Answer today\\,s nursing MCQ and keep your streak: https://thenursingprep.com/daily-quiz/',
  'URL:https://thenursingprep.com/daily-quiz/',
  'TRANSP:TRANSPARENT',
  'BEGIN:VALARM',
  'ACTION:DISPLAY',
  'DESCRIPTION:Daily nursing question is ready',
  'TRIGGER:-PT0M',
  'END:VALARM',
  'END:VEVENT',
  'END:VCALENDAR',
];

// RFC 5545 wants CRLF line endings and lines under 75 octets.
const folded = lines.flatMap((line) => {
  if (line.length <= 73) return [line];
  const parts: string[] = [line.slice(0, 73)];
  let rest = line.slice(73);
  while (rest.length > 72) {
    parts.push(' ' + rest.slice(0, 72));
    rest = rest.slice(72);
  }
  if (rest.length > 0) parts.push(' ' + rest);
  return parts;
});

export const GET: APIRoute = () =>
  new Response(folded.join('\r\n') + '\r\n', {
    headers: {
      'content-type': 'text/calendar; charset=utf-8',
      'content-disposition': 'attachment; filename="daily-quiz.ics"',
      'cache-control': 'public, max-age=3600',
    },
  });
