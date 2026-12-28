import { Link, useLocation } from 'react-router-dom';
import type { Profile } from '../../domain/portfolio';
import { trackEvent } from '../../shared/analytics';
import { useMessages } from '../context/locale';
import { useActiveSection } from '../hooks/useActiveSection';
import { SECTION_ORDER } from '../i18n/messages';
import { alternatePath } from '../i18n/paths';
import './IntroPanel.css';

/** Link to the same page in the other language. Marked with its own lang so it is read correctly. */
export function LanguageSwitch() {
  const { pathname } = useLocation();
  const { switchLanguage } = useMessages();

  return (
    <Link
      className="language-switch"
      to={alternatePath(pathname, switchLanguage.lang)}
      lang={switchLanguage.lang}
      hrefLang={switchLanguage.lang}
      onClick={() => trackEvent('language_switch', { to: switchLanguage.lang })}
    >
      {switchLanguage.label}
    </Link>
  );
}

/** Left column on desktop (stays in view while the content scrolls); top block on mobile. */
export function IntroPanel({ profile }: { profile: Profile }) {
  const t = useMessages();
  const sections = SECTION_ORDER.map((key) => t.sections[key]);
  const active = useActiveSection(sections.map((s) => s.id));
  const links = profile.contact.filter((link) => link.kind === 'github' || link.kind === 'linkedin' || link.kind === 'email');

  return (
    <header className="intro">
      <div className="intro__top">
        <div className="intro__id">
          <img className="intro__avatar" src={profile.avatar} alt="" width={56} height={56} />
          <div>
            <h1 className="intro__name">{profile.name}</h1>
            <p className="intro__role">{profile.role}</p>
          </div>
        </div>
        <LanguageSwitch />
      </div>

      <p className="intro__tagline">{profile.tagline}</p>
      <p className="intro__location">{profile.location}</p>

      <nav className="intro__nav" aria-label={t.sectionsLabel}>
        <ul>
          {sections.map((section) => (
            <li key={section.id}>
              <a href={`#${section.id}`} aria-current={active === section.id ? 'true' : undefined}>
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="intro__actions">
        <a className="button" href={profile.cvUrl} download onClick={() => trackEvent('cv_download', { source: 'intro' })}>
          {t.downloadCv}
        </a>
        <ul className="intro__links">
          {links.map((link) => (
            <li key={link.kind}>
              <a href={link.url} target={link.kind === 'email' ? undefined : '_blank'} rel="noopener noreferrer">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
