import { useState } from 'react'
import { profile } from '../data/portfolio'

const navItems = [
  { label: 'About', href: '#top' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-40 border-b border-[color:var(--color-border)] bg-[rgba(7,10,20,0.68)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <a href="#top" className="flex min-w-0 items-center gap-3" onClick={closeMenu}>
          <span className="flex h-11 w-11 items-center justify-center rounded-[16px] bg-[color:var(--color-accent)] text-sm font-semibold tracking-[0.12em] text-[#1a1306]">
            JR
          </span>
          <div className="min-w-0">
            <p className="truncate text-base font-semibold tracking-[-0.03em] text-[color:var(--color-heading)]">{profile.name}</p>
            <p className="truncate text-xs uppercase tracking-[0.2em] text-[color:var(--color-muted)]">{profile.role}</p>
          </div>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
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

        <div className="flex items-center gap-3">
          <a href={profile.emailHref} className="hidden sm:inline-flex secondary-button !px-5 !py-2.5">
            Email me
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((current) => !current)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[16px] border border-[color:var(--color-border)] bg-[rgba(7,10,20,0.72)] text-[color:var(--color-heading)] md:hidden"
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            <span className="flex flex-col gap-1.5">
              <span className="block h-0.5 w-5 rounded-full bg-current" />
              <span className="block h-0.5 w-5 rounded-full bg-current" />
              <span className="block h-0.5 w-5 rounded-full bg-current" />
            </span>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="border-t border-[color:var(--color-border)] bg-[rgba(7,10,20,0.92)] md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="rounded-[16px] px-4 py-3 text-sm text-[color:var(--color-heading)] transition-colors duration-200 hover:bg-[color:var(--color-surface-muted)]"
              >
                {item.label}
              </a>
            ))}
            <a href={profile.emailHref} onClick={closeMenu} className="primary-button mt-2 w-full">
              Start a conversation
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
