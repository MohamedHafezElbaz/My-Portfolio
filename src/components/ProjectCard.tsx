import type { content } from '../data/content'

type Project = (typeof content)['en']['projects']['items'][number]

type ProjectCardProps = {
  project: Project
  projectIndex: number
  liveDemoLabel: string
  sourceCodeLabel: string
  technologiesLabel: string
  featured?: boolean
}

export function ProjectCard({
  project,
  projectIndex,
  liveDemoLabel,
  sourceCodeLabel,
  technologiesLabel,
  featured = false,
}: ProjectCardProps) {
  return (
    <article className={`project-card${featured ? ' project-card--featured' : ''}`} data-motion-card>
      <div className="project-card-motion">
        <div className="project-preview">
          <a
            className="project-preview-link"
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="view"
            aria-label={`${project.name}: ${liveDemoLabel}`}
          >
            <img
              src={project.previewUrl}
              alt={project.previewAlt}
              width="1200"
              height="768"
              loading="lazy"
              decoding="async"
            />
            <span className="project-preview-index" aria-hidden="true">{String(projectIndex).padStart(2, '0')}</span>
            <span className="project-preview-action" aria-hidden="true">{liveDemoLabel}<span>↗</span></span>
          </a>
        </div>

        <div className="project-card-content">
          <div>
            <h3 className="project-title">{project.name}</h3>
            <p className="project-description">{project.description}</p>
          </div>

          <div className="project-details">
            <ul aria-label={`${project.name}: ${technologiesLabel}`} className="project-tech-list">
              {project.technologies.map((technology) => (
                <li key={technology} className="tech-chip">{technology}</li>
              ))}
            </ul>

            <div className="project-links">
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="text-link">
                {liveDemoLabel}<span aria-hidden="true"> ↗</span>
              </a>
              <a href={project.repositoryUrl} target="_blank" rel="noreferrer" className="text-link text-link--muted">
                {sourceCodeLabel}<span aria-hidden="true"> ↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
