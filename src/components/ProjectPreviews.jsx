import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Pause, Play } from 'lucide-react'
import { projectPreviews, projectPath, statusLabels } from '../data/portfolio'
import './ProjectPreviews.css'

const COPIES = [0, 1, 2]

function PreviewCard({ project, inert = false }) {
  const statusKey = project.status || 'live'
  const statusLabel = statusLabels[statusKey] || statusKey
  const to = project.href || projectPath(project.id)

  return (
    <li className="project-previews__item">
      <Link
        className={`project-previews__card project-previews__card--${project.tone}`}
        to={to}
        aria-label={`View ${project.title} (${statusLabel})`}
        tabIndex={inert ? -1 : undefined}
      >
        <div className="project-previews__frame" aria-hidden="true">
          <span className="project-previews__chrome">
            <i />
            <i />
            <i />
          </span>
          <div className="project-previews__screen">
            {project.image ? (
              <img
                className="project-previews__shot"
                src={project.image}
                alt=""
                loading="lazy"
                decoding="async"
              />
            ) : (
              <>
                <span className="project-previews__monogram">
                  {project.title.slice(0, 1)}
                </span>
                <div className="project-previews__bars">
                  <span />
                  <span />
                  <span />
                </div>
              </>
            )}
          </div>
        </div>

        <div className="project-previews__meta">
          <span
            className={`project-previews__kind project-previews__kind--${statusKey}`}
          >
            {statusLabel}
          </span>
          <h3 className="project-previews__title">{project.title}</h3>
          {project.tagline && (
            <p className="project-previews__tagline">{project.tagline}</p>
          )}
        </div>
      </Link>
    </li>
  )
}

function ProjectPreviews() {
  const [paused, setPaused] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduceMotion(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  const isPaused = paused || reduceMotion

  return (
    <section
      className="project-previews"
      aria-label="Animated project previews"
      id="project-previews"
    >
      <div
        id="project-gallery"
        className="project-previews__gallery"
        data-paused={isPaused ? 'true' : 'false'}
      >
        <div className="project-previews__track">
          {COPIES.map((copy) => (
            <ul
              key={copy}
              className="project-previews__group"
              data-copy={copy > 0 ? 'true' : 'false'}
              aria-hidden={copy > 0 ? true : undefined}
            >
              {projectPreviews.map((project) => (
                <PreviewCard
                  key={`${copy}-${project.id}`}
                  project={project}
                  inert={copy > 0}
                />
              ))}
            </ul>
          ))}
        </div>
      </div>

      {!reduceMotion && (
        <div className="project-previews__controls container">
          <button
            type="button"
            className="project-previews__pause"
            aria-controls="project-gallery"
            aria-pressed={paused}
            onClick={() => setPaused((value) => !value)}
          >
            {paused ? (
              <>
                <Play size={14} strokeWidth={2} aria-hidden="true" />
                Play previews
              </>
            ) : (
              <>
                <Pause size={14} strokeWidth={2} aria-hidden="true" />
                Pause previews
              </>
            )}
          </button>
        </div>
      )}
    </section>
  )
}

export default ProjectPreviews
