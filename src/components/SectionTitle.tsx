type SectionTitleProps = {
  eyebrow: string
  title: string
  description?: string
}

export function SectionTitle({ eyebrow, title, description }: SectionTitleProps) {
  return (
    <div className="mb-8">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-semibold text-ink sm:text-3xl">{title}</h2>
      {description ? (
        <p className="mt-3 max-w-2xl leading-8 text-muted">{description}</p>
      ) : null}
    </div>
  )
}
