import type { CodeAvailability, Project, ProjectRepository } from '../data/portfolio'

export function getProjectRepositories(project: Project): ProjectRepository[] {
  const fromList = (project.repositories ?? []).filter((repo) => repo.url?.trim())

  if (fromList.length > 0) return fromList

  const merged: ProjectRepository[] = []

  if (project.repositoryUrl?.trim()) {
    merged.push({ label: 'Repositório', url: project.repositoryUrl.trim() })
  }

  if (project.repositoryFrontend?.trim()) {
    merged.push({ label: 'Frontend', url: project.repositoryFrontend.trim() })
  }

  if (project.repositoryBackend?.trim()) {
    merged.push({ label: 'Backend', url: project.repositoryBackend.trim() })
  }

  return merged
}

const defaultCodeNotes: Record<Exclude<CodeAvailability, 'public'>, string> = {
  private:
    'Repositório não público. Atuei no desenvolvimento, mas o código não está disponível para compartilhamento.',
  closed:
    'Código proprietário em produção. Desenvolvimento autoral com autorização para divulgação no portfólio.',
}

export function getCodeNote(project: Project): string | undefined {
  if (project.codeNote) return project.codeNote

  if (project.codeAvailability === 'private' || project.codeAvailability === 'closed') {
    return defaultCodeNotes[project.codeAvailability]
  }

  return undefined
}

export function getCodeStatusLabel(availability: CodeAvailability): string {
  switch (availability) {
    case 'public':
      return 'Código público'
    case 'private':
      return 'Código não público'
    case 'closed':
      return 'Código fechado'
  }
}

export function hasProjectLinks(project: Project): boolean {
  return Boolean(
    project.liveUrl?.trim() ||
      getProjectRepositories(project).length ||
      getCodeNote(project) ||
      (project.codeAvailability && project.codeAvailability !== 'public'),
  )
}
