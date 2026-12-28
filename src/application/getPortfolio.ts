/**
 * Use case: everything the site shows, in the order it shows it.
 * Depends only on the domain port, never on a concrete repository.
 */

import type { Locale, Organization, Portfolio, PortfolioRepository, Project, Role, YearMonth } from '../domain/portfolio';
import { describeTenure } from './tenure';
import { monthsBetween } from './yearMonth';

export interface OrganizationView extends Organization {
  /** Roles newest first, so the current title is read first. */
  rolesNewestFirst: Role[];
  /** Human text such as "2 años y 2 meses"; empty when unknown. */
  tenure: string;
}

export interface PortfolioView extends Omit<Portfolio, 'organizations'> {
  organizations: OrganizationView[];
  findProject(slug: string): Project | undefined;
  findProjectByLegacyId(id: string): Project | undefined;
}

function toOrganizationView(org: Organization, today: YearMonth, locale: Locale): OrganizationView {
  const first = org.roles[0];
  const last = org.roles[org.roles.length - 1];
  return {
    ...org,
    rolesNewestFirst: [...org.roles].reverse(),
    tenure: first && last ? describeTenure(monthsBetween(first.start, last.end, today), locale) : '',
  };
}

export function makeGetPortfolio(repository: PortfolioRepository, today: () => YearMonth) {
  return async function getPortfolio(locale: Locale): Promise<PortfolioView> {
    const portfolio = await repository.load(locale);
    // Project order is editorial: as listed in the content file.
    const { projects } = portfolio;

    return {
      ...portfolio,
      organizations: portfolio.organizations.map((org) => toOrganizationView(org, today(), locale)),
      findProject: (slug) => projects.find((p) => p.slug === slug),
      findProjectByLegacyId: (id) => projects.find((p) => p.legacyId === id),
    };
  };
}
