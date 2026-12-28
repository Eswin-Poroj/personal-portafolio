/**
 * Use case: how long someone has been at an organization, written for people.
 * Shown next to each company in the experience section:
 *   es: "Carla.money, 2 años y 2 meses"   en: "Carla.money, 2 yrs 2 mos"
 */

import type { Locale } from '../domain/portfolio';

/**
 * TODO(eswin): turn a number of months into readable text (5–10 lines).
 *
 * Decisions that are yours to make:
 *   - 26 months: "2 años y 2 meses" / "2 years, 2 months", or round to "más de 2 años"?
 *   - Singular: "1 año" / "1 year". Spanish and English pluralise the same way here.
 *   - 0 months (started this month): show nothing?
 *
 * Return '' to hide the tenure. Until you write it, nothing is shown.
 */
export function describeTenure(months: number, locale: Locale): string {
  void months; // remove these two lines once you use them
  void locale;
  return '';
}
