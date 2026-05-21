import type { Project } from '../data/portfolio'

export function getTopSkillsFromProjects(
  projectList: Project[],
  limit = 12,
): string[] {
  const counts = new Map<string, { label: string; count: number }>()

  for (const project of projectList) {
    for (const tech of project.stack) {
      const label = tech.trim()
      const key = label.toLowerCase()
      if (!key) continue

      const existing = counts.get(key)
      if (existing) {
        existing.count += 1
      } else {
        counts.set(key, { label, count: 1 })
      }
    }
  }

  return [...counts.values()]
    .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label, 'pt-BR'))
    .slice(0, limit)
    .map((item) => item.label)
}
