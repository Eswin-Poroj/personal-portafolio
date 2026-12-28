import { createContext, use } from 'react';
import type { PortfolioView } from '../../application/getPortfolio';
import type { Locale } from '../../domain/portfolio';
import { LocaleContext } from './locale';

/** What the UI needs from the outside world. Provided by src/app/container.ts. */
export interface Dependencies {
  /** Must return the same promise for the same locale on every call (React's use() relies on it). */
  loadPortfolio(locale: Locale): Promise<PortfolioView>;
}

export const DependenciesContext = createContext<Dependencies | null>(null);

/** Suspends until the portfolio for the current language is loaded. Wrap callers in <Suspense>. */
export function usePortfolio(): PortfolioView {
  const deps = use(DependenciesContext);
  const locale = use(LocaleContext);
  if (!deps) throw new Error('usePortfolio needs <DependenciesContext> from src/app/App.tsx');
  return use(deps.loadPortfolio(locale));
}
