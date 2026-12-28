/**
 * Infrastructure: implements the domain port with content bundled in the app.
 * Content is stored bilingual; this class picks one language and hands the
 * application a plain, single-language Portfolio.
 *
 * To move to an API or a CMS, write another class with the same `load(locale)`
 * and swap it in src/app/container.ts. Nothing in presentation/ changes.
 */

import type { Locale, Portfolio, PortfolioRepository } from '../domain/portfolio';
import { awards, demo, gallery, organizations, skills } from './content/career';
import { resolveImage } from './content/localized';
import { profile } from './content/profile';
import { projects } from './content/projects';

export class StaticPortfolioRepository implements PortfolioRepository {
  async load(locale: Locale): Promise<Portfolio> {
    return {
      profile: {
        name: profile.name,
        role: profile.role[locale],
        location: profile.location[locale],
        tagline: profile.tagline[locale],
        about: profile.about[locale],
        avatar: profile.avatar,
        cvUrl: profile.cvUrl,
        education: profile.education.map((e) => ({
          title: e.title[locale],
          institution: e.institution,
          period: e.period[locale],
          note: e.note?.[locale],
        })),
        languages: profile.languages.map((l) => ({ name: l.name[locale], level: l.level[locale] })),
        volunteering: profile.volunteering[locale],
        contact: profile.contact.map((c) => ({ ...c, label: c.label[locale] })),
      },
      demo: demo[locale],
      organizations: organizations.map((org) => ({
        ...org,
        description: org.description[locale],
        roles: org.roles.map((role) => ({ ...role, title: role.title[locale], highlights: role.highlights[locale] })),
      })),
      projects: projects.map((p) => ({
        ...p,
        title: p.title[locale],
        context: p.context[locale],
        summary: p.summary[locale],
        body: p.body[locale],
        distinction: p.distinction?.[locale],
        image: p.image && resolveImage(p.image, locale),
      })),
      awards: awards.map((a) => ({ ...a, title: a.title[locale], detail: a.detail[locale] })),
      gallery: gallery.map((image) => resolveImage(image, locale)),
      skills: skills.map((s) => ({ name: s.name[locale], items: s.items[locale] })),
    };
  }
}
