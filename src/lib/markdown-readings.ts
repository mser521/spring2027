import { baseTopics } from '../../content/config/schedule';

/**
 * Expand {% readings YYYY-MM-DD %} into the MeetingReadings component, filled
 * with the readings for that meeting in content/config/schedule.tsx, so
 * activity guides do not repeat them.
 *
 *   {% readings 2027-01-14 %}           required and optional readings
 *   {% readings 2027-01-14 required %}  required readings only
 *   {% readings 2027-01-14 optional %}  optional readings only
 */
export function expandReadingsTags(markdown: string): string {
  return markdown.replace(
    /{%\s*readings\s+(\d{4}-\d{2}-\d{2})(?:\s+(required|optional))?\s*%}/gi,
    (_match, isoDate: string, which?: string) => {
      const meeting = baseTopics
        .flatMap((topic) => topic.meetings)
        .find((m) => m.isoDate === isoDate);
      if (!meeting) return `*No meeting on ${isoDate} in the schedule.*`;

      const mode = which?.toLowerCase();
      const props = {
        date: meeting.date,
        readings: mode === 'optional' ? [] : meeting.readings ?? [],
        optionalReadings: mode === 'required' ? [] : meeting.optionalReadings ?? [],
      };
      if (props.readings.length === 0 && props.optionalReadings.length === 0) {
        return '*No readings for this meeting.*';
      }

      const json = JSON.stringify(props)
        .replace(/&/g, '&amp;')
        .replace(/'/g, '&#39;')
        .replace(/</g, '&lt;');
      return `\n<div data-react-component="MeetingReadings" data-props='${json}'></div>\n`;
    },
  );
}
