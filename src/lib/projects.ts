import projectsData from '../data/projects.json'
import type { Project } from '../data/portfolio'

export const projects = projectsData as Project[]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
