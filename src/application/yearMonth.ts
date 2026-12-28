import type { Locale, YearMonth } from '../domain/portfolio';

const MONTHS: Record<Locale, string[]> = {
  es: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

const PRESENT: Record<Locale, string> = { es: 'hoy', en: 'present' };

/** Negative when a is earlier than b. A missing month counts as January. */
export function compareYearMonth(a: YearMonth, b: YearMonth): number {
  return a.year - b.year || (a.month ?? 1) - (b.month ?? 1);
}

/** "oct 2024" / "Oct 2024", or "2024" when the month is unknown. No Date, so no time-zone drift. */
export function formatYearMonth(value: YearMonth, locale: Locale): string {
  return value.month ? `${MONTHS[locale][value.month - 1]} ${value.year}` : String(value.year);
}

/** "oct 2024 – hoy" / "Oct 2024 – present". */
export function formatRange(start: YearMonth, end: YearMonth | undefined, locale: Locale): string {
  return `${formatYearMonth(start, locale)} – ${end ? formatYearMonth(end, locale) : PRESENT[locale]}`;
}

/** Whole months between two dates; `end` undefined means today. */
export function monthsBetween(start: YearMonth, end: YearMonth | undefined, today: YearMonth): number {
  const to = end ?? today;
  return (to.year - start.year) * 12 + ((to.month ?? 1) - (start.month ?? 1));
}
