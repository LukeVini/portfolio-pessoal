import type { Project } from '../data/portfolio'

/** Imagem do card na home (capa) */
export function getProjectCoverImage(project: Project): string | undefined {
  return project.coverImage ?? project.imageUrl ?? project.detailImage
}

/** Imagem da página do projeto — só detailImage, sem fallback para capa */
export function getProjectDetailImage(project: Project): string | undefined {
  const url = project.detailImage?.trim()
  return url || undefined
}
