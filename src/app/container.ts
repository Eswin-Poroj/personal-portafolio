/**
 * Composition root. The only file that imports infrastructure.
 * Swap the repository here to change where the content comes from.
 */

import { makeGetPortfolio, type PortfolioView } from '../application/getPortfolio';
import type { Locale, YearMonth } from '../domain/portfolio';
import { StaticPortfolioRepository } from '../infrastructure/StaticPortfolioRepository';
import type { Dependencies } from '../presentation/context/dependencies';

// The clock is injected, so use cases stay pure and testable with any date.
const today = (): YearMonth => {
  const now = new Date();
  return { year: now.getFullYear(), month: now.getMonth() + 1 };
};

const getPortfolio = makeGetPortfolio(new StaticPortfolioRepository(), today);

// React's use() needs the same promise on every render, so one is cached per language.
const cache = new Map<Locale, Promise<PortfolioView>>();

export const container: Dependencies = {
  loadPortfolio(locale) {
    let promise = cache.get(locale);
    if (!promise) {
      promise = getPortfolio(locale);
      cache.set(locale, promise);
    }
    return promise;
  },
};
