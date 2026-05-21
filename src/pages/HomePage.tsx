import { EducationSection } from '../components/EducationSection'
import { ProfilePhoto } from '../components/ProfilePhoto'
import { ProjectCard } from '../components/ProjectCard'
import { SectionTitle } from '../components/SectionTitle'
import { profile, socialLinks } from '../data/portfolio'
import { projects } from '../lib/projects'
import { getTopSkillsFromProjects } from '../lib/projectSkills'

export function HomePage() {
  const topSkills = getTopSkillsFromProjects(projects)

  return (
    <>
      <section className="soft-card mb-20 grid gap-8 p-6 sm:p-8 lg:grid-cols-[auto_1fr] lg:items-center">
        <ProfilePhoto size="lg" />

        <div>
          <p className="text-sm font-medium text-brand">{profile.availability}</p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {profile.name}
          </h1>
          <p className="mt-2 text-lg text-muted">{profile.role}</p>
          <p className="mt-5 max-w-2xl leading-8 text-muted">{profile.headline}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#projetos" className="btn-primary">
              Ver projetos
            </a>
            <a href={`mailto:${profile.email}`} className="btn-secondary">
              Entrar em contato
            </a>
          </div>
        </div>
      </section>

      <section id="projetos" className="mb-20">
        <SectionTitle
          eyebrow="Projetos"
          title="Trabalhos selecionados"
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section id="sobre" className="mb-20">
        <SectionTitle eyebrow="Sobre" title="Um pouco sobre mim" />
        <div className="soft-card space-y-4 p-6 leading-8 text-muted sm:p-8">
          <p>{profile.bio}</p>
          <p className="text-sm">{profile.location}</p>
        </div>
      </section>

      <EducationSection />

      <section id="stack" className="mb-20">
        <SectionTitle
          eyebrow="Stack"
          title="Tecnologias mais usadas nos projetos"
          description="Lista gerada automaticamente a partir da stack dos projetos do portfólio."
        />
        <div className="flex flex-wrap gap-2">
          {topSkills.map((skill) => (
            <span key={skill} className="skill-pill">
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section id="contato">
        <SectionTitle
          eyebrow="Contato"
          title="Vamos conversar?"
          description="Se você tem uma ideia, vaga ou parceria, será um prazer conversar."
        />

        <div className="soft-card flex flex-col gap-4 p-6 sm:flex-row sm:flex-wrap sm:p-8">
          <a href={`mailto:${profile.email}`} className="btn-primary">
            {profile.email}
          </a>
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              className="btn-secondary"
            >
              {link.label}
            </a>
          ))}
        </div>
      </section>
    </>
  )
}
