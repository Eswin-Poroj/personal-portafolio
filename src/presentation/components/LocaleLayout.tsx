import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { LOCALES, type Locale } from '../../domain/portfolio';
import { LocaleContext } from '../context/locale';
import { messages } from '../i18n/messages';
import { alternatePath } from '../i18n/paths';

const OG_LOCALE: Record<Locale, string> = { es: 'es_GT', en: 'en_US' };

function upsertLink(selector: string, attributes: Record<string, string>) {
  let link = document.head.querySelector<HTMLLinkElement>(selector);
  if (!link) {
    link = document.createElement('link');
    document.head.appendChild(link);
  }
  for (const [name, value] of Object.entries(attributes)) link.setAttribute(name, value);
}

function upsertAlternate(hreflang: string, href: string) {
  upsertLink(`link[rel="alternate"][hreflang="${hreflang}"]`, { rel: 'alternate', hreflang, href });
}

/**
 * Wraps every route of one language: provides the locale, sets <html lang>,
 * and tells search engines where the other language's version lives.
 */
export function LocaleLayout({ locale }: { locale: Locale }) {
  const { pathname } = useLocation();
  const t = messages[locale];

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.querySelector('meta[property="og:locale"]')?.setAttribute('content', OG_LOCALE[locale]);
    document.querySelector('meta[property="og:locale:alternate"]')?.setAttribute('content', OG_LOCALE[locale === 'es' ? 'en' : 'es']);
    const origin = window.location.origin;
    // Runs on every route change, so the canonical never points at the previous page.
    upsertLink('link[rel="canonical"]', { rel: 'canonical', href: origin + pathname });
    document.querySelector('meta[property="og:url"]')?.setAttribute('content', origin + pathname);
    for (const other of LOCALES) upsertAlternate(other, origin + alternatePath(pathname, other));
    upsertAlternate('x-default', origin + alternatePath(pathname, 'es'));
  }, [locale, pathname, t.htmlLang]);

  return (
    <LocaleContext value={locale}>
      <a className="skip-link" href="#contenido">
        {t.skipToContent}
      </a>
      <Outlet />
    </LocaleContext>
  );
}
