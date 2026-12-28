import { Link } from 'react-router-dom';
import type { Project } from '../../domain/portfolio';
import { useLocale, useMessages } from '../context/locale';
import { paths } from '../i18n/paths';
import './Projects.css';

export function Projects({ projects }: { projects: Project[] }) {
  const t = useMessages();
  const locale = useLocale();
  const { id } = t.sections.projects;

  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="section__title">
        {t.projects.title}
      </h2>

      <ul className="projects">
        {projects.map((project) => (
          <li key={project.slug} className="project">
            <p className="project__context">
              {project.context}, {project.date.year}
              {t.projects.status[project.status] && <span className="project__live">{t.projects.status[project.status]}</span>}
              {project.distinction && <span className="project__live">{project.distinction}</span>}
            </p>
            <h3 className="project__title">
              <Link to={paths.project(locale, project.slug)}>{project.title}</Link>
            </h3>
            <p className="project__summary">{project.summary}</p>
            <ul className="stack-list" aria-label={t.projects.stack}>
              {project.stack.slice(0, 6).map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
