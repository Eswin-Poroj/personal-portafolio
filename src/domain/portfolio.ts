/**
 * Domain layer: the portfolio aggregate.
 * Plain TypeScript, no React and no data. Every other layer depends on this file;
 * this file depends on nothing.
 */

/** Languages the site is published in. */
export type Locale = 'es' | 'en';

export const LOCALES: readonly Locale[] = ['es', 'en'];

/** A month in the calendar, without time zone. Example: { year: 2024, month: 10 }. */
export interface YearMonth {
  year: number;
  /** 1–12. Omit when only the year is known. */
  month?: number;
}

export interface ImageAsset {
  /** Base path without size suffix, e.g. "/img/devfest-sala". Served as -640.webp and -1200.webp. */
  src: string;
  alt: string;
  /** Intrinsic aspect ratio, width / height, to reserve space and avoid layout shift. */
  ratio: number;
  /** Visible caption, when the image is shown in a gallery. */
  caption?: string;
}

/** One position held inside an organization. */
export interface Role {
  title: string;
  start: YearMonth;
  /** Undefined means current. */
  end?: YearMonth;
  highlights: string[];
}

/** A company or community, with the roles held there in chronological order (oldest first). */
export interface Organization {
  id: string;
  name: string;
  url?: string;
  description: string;
  roles: Role[];
}

export interface Project {
  slug: string;
  /** Old numeric id, kept so links to /projects/:id keep working. */
  legacyId?: string;
  title: string;
  /** Where it was built, e.g. "Carla.money". */
  context: string;
  /** One sentence for the list. */
  summary: string;
  /** Paragraphs for the detail page. */
  body: string[];
  stack: string[];
  date: YearMonth;
  /** A code, not a label: the UI words it in each language. */
  status: 'live' | 'finished';
  /** Short distinction shown next to the title, e.g. "Medalla de oro". */
  distinction?: string;
  repoUrl?: string;
  liveUrl?: string;
  image?: ImageAsset;
}

export interface Award {
  id: string;
  title: string;
  detail: string;
  date: YearMonth;
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface Education {
  title: string;
  institution: string;
  period: string;
  note?: string;
}

export interface Language {
  name: string;
  level: string;
}

export interface ContactLink {
  kind: 'email' | 'whatsapp' | 'github' | 'linkedin' | 'x';
  label: string;
  handle: string;
  url: string;
}

/** A scripted chat shown at the top to illustrate the kind of product Eswin builds. */
export interface ChatDemo {
  title: string;
  caption: string;
  messages: { from: 'user' | 'assistant' | 'event'; text: string }[];
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  /** One line under the name. */
  tagline: string;
  about: string[];
  avatar: string;
  cvUrl: string;
  education: Education[];
  languages: Language[];
  volunteering: string;
  contact: ContactLink[];
}

export interface Portfolio {
  profile: Profile;
  demo: ChatDemo;
  organizations: Organization[];
  projects: Project[];
  awards: Award[];
  gallery: ImageAsset[];
  skills: SkillGroup[];
}

/**
 * Port: the only way the application layer reads portfolio data.
 * Infrastructure implements it (static files today, an API or CMS tomorrow).
 */
export interface PortfolioRepository {
  load(locale: Locale): Promise<Portfolio>;
}
