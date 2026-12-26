import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import {
  flattenTechnologies,
  projectPath,
  statusLabels,
} from '../data/portfolio'
import './ProjectCard.css'

function ProjectCard({ project }) {
  const status = statusLabels[project.status] || project.status
  const techItems = flattenTechnologies(project.technologies)
  const hasTech = techItems.length > 0
  const hasFeatures = project.features?.length > 0
  const detailPath = projectPath(project.id)
  const hasLive = Boolean(project.url)

  return (
    <article className={`project-card project-card--${project.tone}`}>
      <Link
        className="project-card__media-link"
        to={detailPath}
        aria-label={`Open case study: ${project.title}`}
      >
        <div className="project-card__media" aria-hidden={!project.image}>
          <div className="project-card__visual">
            {project.image ? (
              <img
                className="project-card__shot"
                src={project.image}
                alt={project.imageAlt || `${project.title} website screenshot`}
                loading="lazy"
                decoding="async"
              />
            ) : (
              <span className="project-card__monogram" aria-hidden="true">
                {project.title.slice(0, 1)}
              </span>
            )}
          </div>
        </div>
      </Link>

      <div className="project-card__body">
        <div className="project-card__top">
          <span className={`project-card__status project-card__status--${project.status}`}>
            {status}
          </span>
          <h3 className="project-card__title">
            <Link to={detailPath}>{project.title}</Link>
          </h3>
          {project.description && (
            <p className="project-card__description">{project.description}</p>
          )}
        </div>

        {hasFeatures && (
          <ul className="project-card__tags" aria-label="Key features">
            {project.features.slice(0, 4).map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        )}

        {hasTech && (
          <ul className="project-card__tags project-card__tags--tech" aria-label="Technologies">
            {techItems.slice(0, 4).map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        )}

        <div className="project-card__footer">
          <Link
            className="project-card__link"
            to={detailPath}
            aria-label={`View project: ${project.title}`}
          >
            View project
            <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
          </Link>

          {hasLive && (
            <a
              className="project-card__link project-card__link--external"
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View live website: ${project.title}`}
            >
              Live site
              <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
