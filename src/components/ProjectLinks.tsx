import type { Project } from '../data/portfolio'
import {
  getCodeNote,
  getCodeStatusLabel,
  getProjectRepositories,
  hasProjectLinks,
} from '../lib/projectDisplay'

type ProjectLinksProps = {
  project: Project
}

export function ProjectLinks({ project }: ProjectLinksProps) {
  if (!hasProjectLinks(project)) return null

  const codeNote = getCodeNote(project)
  const repositories = getProjectRepositories(project)

  return (
    <section className="mt-8 space-y-4">
      <h2 className="text-sm font-semibold uppercase tracking-[0.2em] text-ink">
        Links e código
      </h2>

      {(project.liveUrl || repositories.length > 0) && (
        <div className="flex flex-wrap gap-3">
          {project.liveUrl ? (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary">
              Ver produto
            </a>
          ) : null}
          {repositories.map((repo) => (
            <a
              key={`${repo.label}-${repo.url}`}
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className="btn-secondary"
            >
              {repo.label}
            </a>
          ))}
        </div>
      )}

      {project.codeAvailability && project.codeAvailability !== 'public' && codeNote ? (
        <div className="soft-card border-brand/20 bg-brand/5 p-5">
          <p className="text-sm font-semibold text-ink">
            {getCodeStatusLabel(project.codeAvailability)}
          </p>
          <p className="mt-2 leading-7 text-muted">{codeNote}</p>
        </div>
      ) : null}

      {!project.codeAvailability && codeNote ? (
        <div className="soft-card p-5">
          <p className="leading-7 text-muted">{codeNote}</p>
        </div>
      ) : null}
    </section>
  )
}
