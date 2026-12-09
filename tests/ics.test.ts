import { describe, expect, it } from 'vitest';
import { buildIcs } from '../src/lib/ics';

describe('buildIcs', () => {
  it('builds a valid all-day calendar with escaped text', () => {
    const ics = buildIcs(
      [
        {
          uid: 'a',
          date: '2027-02-08',
          summary: 'Classes, start',
          description: 'Line 1\nLine 2',
        },
        { uid: 'b', date: '2027-03-31', summary: 'Census' },
      ],
      'TAFE 2027',
    );

    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('END:VCALENDAR');
    expect((ics.match(/BEGIN:VEVENT/g) ?? []).length).toBe(2);
    expect(ics).toContain('DTSTART;VALUE=DATE:20270208');
    expect(ics).toContain('DTEND;VALUE=DATE:20270209');
    expect(ics).toContain('SUMMARY:Classes\\, start');
    expect(ics).toContain('DESCRIPTION:Line 1\\nLine 2');
    expect(ics).toContain('X-WR-CALNAME:TAFE 2027');
  });
});
