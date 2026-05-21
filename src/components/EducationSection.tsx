import { education } from '../lib/education'
import { SectionTitle } from './SectionTitle'

export function EducationSection() {
  if (education.length === 0) return null

  return (
    <section id="formacao" className="mb-20">
      <SectionTitle
        eyebrow="Formação"
        title="Educação e aprendizado"
        description="Cursos, graduação e certificações que contribuíram para minha trajetória."
      />

      <div className="space-y-4">
        {education.map((item) => (
          <article key={item.id} className="soft-card p-6 sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand">
                  {item.institution}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-ink">{item.course}</h3>
              </div>
              <span className="shrink-0 text-sm text-muted">{item.period}</span>
            </div>
            {item.description ? (
              <p className="mt-4 leading-7 text-muted">{item.description}</p>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  )
}
