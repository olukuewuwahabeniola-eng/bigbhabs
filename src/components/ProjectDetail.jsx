import { Link, Navigate, useParams } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react'
import {
  flattenTechnologies,
  getAdjacentProjects,
  getProjectById,
  projectPath,
  statusLabels,
} from '../data/portfolio'
import { usePageMeta } from '../hooks/usePageMeta'
import './ProjectDetail.css'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
}

function GithubGlyph({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.35 6.84 9.71.5.1.68-.22.68-.48 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.9-1.32 2.74-1.05 2.74-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .26.18.59.69.48A10.03 10.03 0 0 0 22 12.26C22 6.58 17.52 2 12 2Z" />
    </svg>
  )
}

function DetailBlock({ id, title, children, reduceMotion, variants }) {
  return (
    <motion.section
      className="project-detail__block"
      aria-labelledby={id}
      initial={reduceMotion ? false : 'hidden'}
      whileInView={reduceMotion ? undefined : 'show'}
      viewport={{ once: true, amount: 0.2 }}
      variants={reduceMotion ? undefined : variants}
    >
      <h2 id={id}>{title}</h2>
      {children}
    </motion.section>
  )
}

function ProjectDetail() {
  const { id } = useParams()
  const project = getProjectById(id)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [id, reduceMotion])

  usePageMeta({
    title: project
      ? `${project.title} | BIGBHABS`
      : 'Project not found | BIGBHABS',
    description: project
      ? project.description || project.overview || `${project.title} — BIGBHABS portfolio`
      : 'The requested project could not be found.',
  })

  if (!project) {
    return <Navigate to="/404" replace />
  }

  const { previous, next } = getAdjacentProjects(project.id)
  const status = statusLabels[project.status] || project.status
  const hasFeatures = project.features?.length > 0
  const techItems = flattenTechnologies(project.technologies)
  const hasTech = techItems.length > 0
  const techIsGrouped =
    Array.isArray(project.technologies) &&
    project.technologies.length > 0 &&
    typeof project.technologies[0] === 'object'
  const hasLive = Boolean(project.url)
  const hasGithub = Boolean(project.github)
  const hasLinks = hasLive || hasGithub

  return (
    <article className="project-detail" aria-labelledby="project-title">
      <div className="container project-detail__shell">
        <motion.div
          initial={reduceMotion ? false : 'hidden'}
          animate={reduceMotion ? undefined : 'show'}
          variants={reduceMotion ? undefined : fadeUp}
        >
          <Link className="project-detail__back" to="/#projects">
            <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
            Back to Projects
          </Link>

          <header className="project-detail__header">
            <div className="project-detail__meta">
              <span
                className={`project-detail__status project-detail__status--${project.status}`}
              >
                {status}
              </span>
              {project.tagline && (
                <span className="project-detail__tagline">{project.tagline}</span>
              )}
            </div>
            <h1 id="project-title">{project.title}</h1>
            {project.description && (
              <p className="project-detail__intro">{project.description}</p>
            )}
          </header>
        </motion.div>

        <div className="project-detail__layout">
          <div className="project-detail__main">
            <motion.section
              className="project-detail__cover"
              aria-labelledby="cover-heading"
              initial={reduceMotion ? false : { opacity: 0, y: 24 }}
              animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 id="cover-heading" className="sr-only">
                Project cover
              </h2>
              <div
                className={`project-detail__cover-frame project-detail__cover-frame--${project.tone}${project.image ? ' project-detail__cover-frame--photo' : ''}`}
              >
                {project.image ? (
                  <img
                    className="project-detail__shot"
                    src={project.image}
                    alt={project.imageAlt || `${project.title} website screenshot`}
                    loading="eager"
                    decoding="async"
                  />
                ) : (
                  <span className="project-detail__monogram" aria-hidden="true">
                    {project.title.slice(0, 1)}
                  </span>
                )}
              </div>
            </motion.section>

            {project.overview && (
              <DetailBlock
                id="overview-heading"
                title="Overview"
                reduceMotion={reduceMotion}
                variants={fadeUp}
              >
                <p>{project.overview}</p>
              </DetailBlock>
            )}

            {project.purpose && (
              <DetailBlock
                id="purpose-heading"
                title="Purpose"
                reduceMotion={reduceMotion}
                variants={fadeUp}
              >
                <p>{project.purpose}</p>
              </DetailBlock>
            )}

            {hasFeatures && (
              <DetailBlock
                id="features-heading"
                title="Key features"
                reduceMotion={reduceMotion}
                variants={fadeUp}
              >
                <ul className="project-detail__features">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </DetailBlock>
            )}

            {hasTech && (
              <DetailBlock
                id="stack-heading"
                title="Technology stack"
                reduceMotion={reduceMotion}
                variants={fadeUp}
              >
                {techIsGrouped ? (
                  <div className="project-detail__stack-groups">
                    {project.technologies.map((group) => (
                      <div
                        className="project-detail__stack-group"
                        key={group.group}
                      >
                        <h3 className="project-detail__stack-label">
                          {group.group}
                        </h3>
                        <ul className="project-detail__stack">
                          {group.items.map((tech) => (
                            <li key={tech}>{tech}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <ul className="project-detail__stack">
                    {techItems.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                )}
              </DetailBlock>
            )}
          </div>

          <aside className="project-detail__aside">
            <div className="project-detail__panel">
              <h3>Project links</h3>
              {hasLinks ? (
                <div className="project-detail__links">
                  {hasLive && (
                    <a
                      className="project-detail__link"
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink size={18} strokeWidth={1.75} aria-hidden="true" />
                      <span>View live</span>
                      <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                    </a>
                  )}
                  {hasGithub && (
                    <a
                      className="project-detail__link"
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <GithubGlyph size={18} />
                      <span>View code</span>
                      <ArrowUpRight size={16} strokeWidth={2} aria-hidden="true" />
                    </a>
                  )}
                </div>
              ) : (
                <p className="project-detail__empty">
                  {project.status === 'development'
                    ? 'Live and repository links will appear here when available.'
                    : 'No external links are listed for this project yet.'}
                </p>
              )}
            </div>
          </aside>
        </div>

        <nav className="project-detail__pager" aria-label="Project navigation">
          {previous && (
            <Link
              className="project-detail__pager-link"
              to={projectPath(previous.id)}
            >
              <span className="project-detail__pager-label">
                <ArrowLeft size={14} strokeWidth={2} aria-hidden="true" />
                Previous
              </span>
              <span className="project-detail__pager-title">{previous.title}</span>
            </Link>
          )}
          {next && (
            <Link
              className="project-detail__pager-link project-detail__pager-link--next"
              to={projectPath(next.id)}
            >
              <span className="project-detail__pager-label">
                Next
                <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="project-detail__pager-title">{next.title}</span>
            </Link>
          )}
        </nav>
      </div>
    </article>
  )
}

export default ProjectDetail
