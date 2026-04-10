import { profile } from '../data/portfolio'

const navItems = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--color-border)] bg-[rgba(7,10,20,0.68)] backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <a href="#top" className="min-w-0">
          <p className="truncate text-lg font-semibold tracking-[-0.03em] text-[color:var(--color-heading)]">
            {profile.name}
          </p>
          <p className="truncate text-xs uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
            {profile.role}
          </p>
        </a>

        <nav className="hidden items-center gap-5 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-[color:var(--color-muted)] transition-colors duration-200 hover:text-[color:var(--color-heading)]"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
