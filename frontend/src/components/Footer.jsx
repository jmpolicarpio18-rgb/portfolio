import { profile } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="border-t border-[color:var(--color-border)] bg-[rgba(7,10,20,0.42)] backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-[color:var(--color-muted)] md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-semibold text-[color:var(--color-heading)]">{profile.name}</p>
          <p className="mt-1">{profile.role}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a href={profile.emailHref} className="hover:text-[color:var(--color-heading)]">
            {profile.emailLabel}
          </a>
          <span aria-hidden="true">/</span>
          <a href={profile.phoneHref} className="hover:text-[color:var(--color-heading)]">
            {profile.phoneLabel}
          </a>
        </div>

        <p>{profile.location}</p>
      </div>
    </footer>
  )
}
