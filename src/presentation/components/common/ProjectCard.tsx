/**
 * ProjectCard Component
 * Tarjeta de proyecto con hover effects y navegación
 */

import { Link } from 'react-router-dom';
import type { Project } from '../../../domain/entities/Project';
import { trackEvent } from '../../utils/analytics';
import './ProjectCard.css';

interface ProjectCardProps {
  project: Project;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const statusLabel: Record<Project['status'], string> = {
    completed: 'Completado',
    'in-progress': 'En curso',
    concept: 'Concepto',
  };

  const keyFocus = (project.engineeredFor ?? []).slice(0, 2);

  return (
    <article
      className="project-card"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      <Link
        to={`/projects/${project.id}`}
        className="project-card-link"
        onClick={() => trackEvent('project_card_click', { projectId: project.id, title: project.title })}
      >
        <div className="project-image-wrapper">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="project-image"
            loading="lazy"
            onError={(event) => {
              event.currentTarget.src = '/assets/images/events/devfest-1.webp';
            }}
          />
          {project.featured && (
            <span className="project-featured-badge">⭐ Destacado</span>
          )}
        </div>

        <div className="project-content">
          <div className="project-header">
            <h3 className="project-title">{project.title}</h3>
            {project.badges && project.badges.length > 0 && (
              <div className="project-badges">
                {project.badges.map((badge) => (
                  <span key={badge} className="project-badge">
                    {badge}
                  </span>
                ))}
              </div>
            )}
          </div>

          <p className="project-description">{project.description}</p>

          <div className="project-insights" aria-label="foco tecnico">
            {keyFocus.length > 0 ? (
              keyFocus.map((focus) => (
                <span key={focus} className="project-insight-tag">
                  {focus}
                </span>
              ))
            ) : (
              <span className="project-insight-tag">Producto digital</span>
            )}
          </div>

          <div className="project-technologies">
            {project.technologies.slice(0, 4).map((tech) => (
              <span key={tech} className="tech-badge">
                {tech}
              </span>
            ))}
            {project.technologies.length > 4 && (
              <span className="tech-badge-more">
                +{project.technologies.length - 4}
              </span>
            )}
          </div>

          {project.engineeredFor && project.engineeredFor.length > 0 && (
            <div className="project-engineered">
              <span className="engineered-label">Engineered for:</span>
              <span className="engineered-value">
                {project.engineeredFor[0]}
              </span>
            </div>
          )}

          <div className="project-footer">
            <div className="project-meta">
              <span className="project-date">
                {new Date(project.date).toLocaleDateString('es-GT', {
                  year: 'numeric',
                  month: 'short',
                })}
              </span>
              <span className={`project-status ${project.status}`}>{statusLabel[project.status]}</span>
            </div>
            <span className="project-cta">Ver detalles →</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
