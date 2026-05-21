import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../data/portfolio'
import { getCodeStatusLabel } from '../lib/projectDisplay'
import { getProjectCoverImage } from '../lib/projectImages'
import { ProjectImageFrame } from './ProjectImageFrame'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const coverImage = getProjectCoverImage(project)

  return (
    <Link
      to={`/projetos/${project.slug}`}
      className="soft-card group block overflow-hidden p-5 transition hover:-translate-y-0.5 hover:border-brand/30"
    >
      <ProjectImageFrame
        src={coverImage}
        alt={`Capa do projeto ${project.title}`}
        title={project.title}
        seed={project.slug}
        variant="cover"
        className="mb-4"
      />

      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            {project.category}
          </p>
          <h3 className="mt-2 text-lg font-semibold text-ink group-hover:text-brand">
            {project.title}
          </h3>
          {project.codeAvailability && project.codeAvailability !== 'public' ? (
            <span className="mt-2 inline-block rounded-full border border-line bg-white/60 px-2.5 py-1 text-xs text-muted">
              {getCodeStatusLabel(project.codeAvailability)}
            </span>
          ) : null}
        </div>
        <span className="shrink-0 text-sm text-muted">{project.year}</span>
      </div>

      <p className="mt-3 leading-7 text-muted">{project.summary}</p>

      <p className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand">
        Ver projeto
        <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </p>
    </Link>
  )
}
