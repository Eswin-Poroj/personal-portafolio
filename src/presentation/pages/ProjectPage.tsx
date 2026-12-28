import { Link, useParams } from 'react-router-dom';
import { formatYearMonth } from '../../application/yearMonth';
import { LanguageSwitch } from '../components/IntroPanel';
import { Picture } from '../components/Picture';
import { usePortfolio } from '../context/dependencies';
import { useLocale, useMessages } from '../context/locale';
import { usePageMeta } from '../hooks/usePageMeta';
import { paths } from '../i18n/paths';
import NotFoundPage from './NotFoundPage';
import './ProjectPage.css';

export default function ProjectPage() {
  const { slug = '' } = useParams();
  const project = usePortfolio().findProject(slug);
  const t = useMessages();
  const locale = useLocale();

  usePageMeta({
    title: `${project?.title ?? t.project.notFoundTitle} | Eswin Poroj`,
    description: project?.summary ?? t.project.notFoundDescription,
  });

  if (!project) return <NotFoundPage />;

  return (
    <main id="contenido" className="project-page">
      <div className="project-page__bar">
        <Link to={paths.section(locale, t.sections.projects.id)} className="project-page__back">
          {t.project.back}
        </Link>
        <LanguageSwitch />
      </div>

      <header>
        <p className="project-page__context">
          {project.context}, {formatYearMonth(project.date, locale)}
        </p>
        <h1 className="project-page__title">{project.title}</h1>
        <p className="project-page__summary">{project.summary}</p>
      </header>

      <div className="project-page__body">
        {project.body.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}

        <h2 className="project-page__subtitle">{t.project.stack}</h2>
        <ul className="stack-list">
          {project.stack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        {project.liveUrl || project.repoUrl ? (
          <div className="project-page__links">
            {project.liveUrl && (
              <a className="button" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                {t.project.openSite}
              </a>
            )}
            {project.repoUrl && (
              <a className="button button--quiet" href={project.repoUrl} target="_blank" rel="noopener noreferrer">
                {t.project.viewCode}
              </a>
            )}
          </div>
        ) : (
          <p className="project-page__private">{t.project.private}</p>
        )}
      </div>

      {project.image && (
        <Picture className="project-page__image" image={project.image} sizes="(min-width: 64rem) 40vw, 100vw" />
      )}
    </main>
  );
}
