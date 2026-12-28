import { Link } from 'react-router-dom';
import { useLocale, useMessages } from '../context/locale';
import { usePageMeta } from '../hooks/usePageMeta';
import { paths } from '../i18n/paths';

export default function NotFoundPage() {
  const t = useMessages();
  const locale = useLocale();

  usePageMeta({ title: `${t.notFound.title} | Eswin Poroj`, description: t.notFound.metaDescription });

  return (
    <main id="contenido" style={{ maxWidth: '48rem', marginInline: 'auto', padding: 'var(--space-8) var(--gutter)', display: 'grid', gap: 'var(--space-5)', justifyItems: 'start' }}>
      <h1 style={{ fontSize: 'var(--step-4)' }}>{t.notFound.title}</h1>
      <p style={{ color: 'var(--text-muted)', maxWidth: 'var(--measure)' }}>{t.notFound.body}</p>
      <Link className="button" to={paths.home(locale)}>
        {t.notFound.home}
      </Link>
    </main>
  );
}
