import { Link, useParams } from 'react-router-dom'
import { ProjectImageFrame } from '../components/ProjectImageFrame'
import { ProjectLinks } from '../components/ProjectLinks'
import { getProjectBySlug } from '../lib/projects'
import { getProjectDetailImage } from '../lib/projectImages'

export function ProjectPage() {
  const { slug } = useParams()
  const project = slug ? getProjectBySlug(slug) : undefined

  if (!project) {
    return (
      <section className="soft-card p-8">
        <p className="text-muted">Projeto não encontrado.</p>
        <Link to="/" className="link mt-4 inline-block">
          Voltar para a home
        </Link>
      </section>
    )
  }

  const detailImage = getProjectDetailImage(project)

  return (
    <article>
      <Link to="/" className="link text-sm">
        ← Voltar
      </Link>

      <header className="mt-8">
        <p className="text-sm text-muted">
          {project.category} · {project.year}
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-ink sm:text-4xl">{project.title}</h1>
        <p className="mt-4 text-lg leading-8 text-muted">{project.summary}</p>
      </header>

      {detailImage ? (
        <ProjectImageFrame
          src={detailImage}
          alt={`Imagem do projeto ${project.title}`}
          title={project.title}
          seed={project.slug}
          variant="detail"
          showFallback={false}
          className="mt-8"
        />
      ) : null}

      <section className="mt-10 grid gap-5 sm:grid-cols-2">
        <div className="soft-card p-6 leading-8 text-muted">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-ink">
            Sobre o projeto
          </h2>
          <p>{project.description}</p>
        </div>
        <div className="soft-card border-brand/20 bg-brand/5 p-6 leading-8 text-muted">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-ink">
            Impacto
          </h2>
          <p>{project.impact}</p>
        </div>
      </section>

      <section className="soft-card mt-5 p-6">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-ink">
          Stack
        </h2>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span key={tech} className="skill-pill">
              {tech}
            </span>
          ))}
        </div>
      </section>

      <ProjectLinks project={project} />
    </article>
  )
}
