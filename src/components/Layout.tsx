import { Link, Outlet, useLocation } from 'react-router-dom'
import { ProfilePhoto } from './ProfilePhoto'
import { profile, socialLinks } from '../data/portfolio'

const navItems = [
  { label: 'Projetos', href: '/#projetos' },
  { label: 'Sobre', href: '/#sobre' },
  { label: 'Formação', href: '/#formacao' },
  { label: 'Contato', href: '/#contato' },
]

export function Layout() {
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <div className="page">
      <header className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
        <Link to="/" className="flex items-center gap-3">
          <ProfilePhoto size="sm" />
          <div>
            <p className="font-semibold text-ink">{profile.name}</p>
            <p className="text-sm text-muted">{profile.role}</p>
          </div>
        </Link>

        <nav className="flex flex-wrap gap-5 text-sm text-muted">
          {isHome
            ? navItems.map((item) => (
                <a key={item.href} href={item.href} className="hover:text-brand">
                  {item.label}
                </a>
              ))
            : (
                <Link to="/" className="hover:text-brand">
                  Início
                </Link>
              )}
        </nav>
      </header>

      <Outlet />

      <footer className="mt-20 border-t border-line pt-8">
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith('http') ? '_blank' : undefined}
              rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              className="link"
            >
              {link.label}
            </a>
          ))}
        </div>
        <p className="mt-6 text-xs text-muted">
          © {new Date().getFullYear()} {profile.name}
        </p>
      </footer>
    </div>
  )
}
