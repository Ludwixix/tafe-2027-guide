/**
 * Returns the calendar date (YYYY-MM-DD) in the given time zone.
 * A UTC-based `toISOString()` reports the previous day in Melbourne between
 * midnight and ~11:00 AEDT.
 */
export function localIsoDate(
  now: Date = new Date(),
  timeZone: string = 'Australia/Melbourne',
): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);
  const get = (type: string): string => parts.find((p) => p.type === type)?.value ?? '';
  return `${get('year')}-${get('month')}-${get('day')}`;
}
