import { profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-[color:var(--color-border)] bg-[rgba(7,10,20,0.4)] backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-[color:var(--color-muted)] md:flex-row md:items-center md:justify-between">
        <p>Copyright 2026 {profile.name}</p>
        <p>
          {profile.role} based in {profile.location}
        </p>
      </div>
    </footer>
  )
}
