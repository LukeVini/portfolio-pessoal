import { BriefcaseBusiness, CodeXml, Mail } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type ProjectRepository = {
  label: string
  url: string
}

/** public = repos linkáveis | private = não público | closed = código proprietário */
export type CodeAvailability = 'public' | 'private' | 'closed'

export type Project = {
  slug: string
  title: string
  category: string
  year: string
  summary: string
  description: string
  impact: string
  stack: string[]
  /** Capa do card na home — ex: "/projects/atlas2b-cover.jpg" */
  coverImage?: string
  /** Imagem grande na página do projeto — ex: "/projects/atlas2b-detail.jpg" */
  detailImage?: string
  /** @deprecated Use coverImage e detailImage */
  imageUrl?: string
  liveUrl?: string
  codeAvailability?: CodeAvailability
  /** Texto quando o código não pode ser compartilhado (NDA, produto fechado, etc.) */
  codeNote?: string
  /** Repositórios com labels customizados (1 ou mais) */
  repositories?: ProjectRepository[]
  /** Um único repositório (monorepo, Laravel, etc.) */
  repositoryUrl?: string
  /** Dois repos: preencha só o que existir */
  repositoryFrontend?: string
  repositoryBackend?: string
}

export const profile = {
  name: 'Lucas Martins',
  role: 'Full-stack Developer',
  photo: '/foto-perfil.png',
  headline:
    'Construo produtos web completos, sistemas web e aplicativos mobile, bem como soluções personalizadas para atender às necessidades específicas de cada cliente.',
  bio: 'Tenho 20 anos, Brasileiro, sou desenvolvedor full-stack e atuo no mercado desde 2023, com foco em desenvolvimento web e mobile. Sou nível C1 em inglês e tenho conhecimento em inglês técnico.',
  location: 'Brasil',
  availability: 'Disponível para projetos, freelas e oportunidades',
  email: 'lucasvinipessoal@gmail.com',
}

export const socialLinks: {
  label: string
  href: string
  icon: LucideIcon
}[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/LukeVini',
    icon: CodeXml,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/lucas-v-martins/',
    icon: BriefcaseBusiness,
  },
  {
    label: 'Email',
    href: `mailto:${profile.email}`,
    icon: Mail,
  },
]
