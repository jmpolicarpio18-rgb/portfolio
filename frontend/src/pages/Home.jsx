import {
  contactItems,
  education,
  featuredProjects,
  hardwareSupportExperience,
  itExperience,
  profile,
  projectHighlights,
  quickFacts,
  skillGroups,
  trainings,
} from '../data/portfolio'
import SkillCarousel from '../components/SkillCarousel'

function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl">
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[color:var(--color-heading)] sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-8 text-[color:var(--color-muted)]">{description}</p>
    </div>
  )
}

function ProjectCard({ project }) {
  const isConverto = Boolean(project.terminalPreview)

  return (
    <article
      className={`rounded-[28px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6 shadow-[var(--shadow-soft)] backdrop-blur sm:p-7 ${
        isConverto ? 'lg:col-span-2' : ''
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--color-accent)]">{project.category}</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-[color:var(--color-heading)]">
            {project.title}
          </h3>
          <p className="mt-4 text-sm leading-7 text-[color:var(--color-muted)]">{project.summary}</p>
        </div>

        {project.href ? (
          <a
            href={project.href}
            target="_blank"
            rel="noreferrer"
            className="secondary-button shrink-0"
          >
            {project.linkLabel}
          </a>
        ) : (
          <span className="rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-surface-muted)] px-4 py-2 text-sm text-[color:var(--color-muted)]">
            {project.note}
          </span>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-2.5">
        {project.stack.map((item) => (
          <span
            key={`${project.title}-${item}`}
            className="rounded-full border border-[rgba(215,181,109,0.22)] bg-[rgba(215,181,109,0.1)] px-3 py-1.5 text-sm text-[color:var(--color-accent)]"
          >
            {item}
          </span>
        ))}
      </div>

      <div className={`mt-7 grid gap-6 ${isConverto ? 'lg:grid-cols-[0.95fr_1.05fr]' : ''}`}>
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-[color:var(--color-muted)]">Highlights</p>
          <ul className="mt-4 space-y-4">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[color:var(--color-accent)]" aria-hidden="true" />
                <p className="text-sm leading-7 text-[color:var(--color-muted)]">{item}</p>
              </li>
            ))}
          </ul>

          {project.note && project.href ? (
            <p className="mt-6 text-sm text-[color:var(--color-muted)]">{project.note}</p>
          ) : null}
        </div>

        {isConverto ? (
          <div className="overflow-hidden rounded-[24px] border border-[rgba(255,255,255,0.08)] bg-[#111111] shadow-[0_18px_42px_rgba(17,17,17,0.24)]">
            <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.08)] px-4 py-3">
              <p className="font-mono text-sm uppercase tracking-[0.18em] text-white/80">Desktop Preview</p>
              <div className="flex gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#7a7a7a]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#7a7a7a]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#7a7a7a]" />
              </div>
            </div>

            <pre className="overflow-x-auto px-5 py-5 font-mono text-[0.78rem] leading-7 text-[#e7e2da] sm:text-[0.83rem]">
              {project.terminalPreview.join('\n')}
            </pre>
          </div>
        ) : null}
      </div>
    </article>
  )
}

export default function Home() {
  return (
    <div id="top">
      <section className="mx-auto max-w-6xl px-6 pb-12 pt-14 sm:pt-20">
        <div className="section-fade-in grid gap-8 lg:grid-cols-[1.1fr_0.9fr]" data-reveal>
          <div>
            <p className="section-eyebrow">{profile.role}</p>
            <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-[1] tracking-[-0.06em] text-[color:var(--color-heading)] sm:text-6xl">
              {profile.headline}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-[color:var(--color-muted-strong)]">{profile.summary}</p>
            <p className="mt-4 max-w-3xl text-base leading-8 text-[color:var(--color-muted)]">{profile.intro}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a className="primary-button" href="#projects">
                View projects
              </a>
              <a className="secondary-button" href="#contact">
                Contact details
              </a>
            </div>
          </div>

          <div className="rounded-[28px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6 shadow-[var(--shadow-soft)] backdrop-blur">
            <p className="section-eyebrow">Quick Profile</p>

            <div className="mt-5 space-y-4">
              {projectHighlights.map((item) => (
                <div key={item} className="flex gap-3">
                  <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[color:var(--color-accent)]" aria-hidden="true" />
                  <p className="text-sm leading-7 text-[color:var(--color-muted)]">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[20px] bg-[color:var(--color-surface-muted)] p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-muted)]">Location</p>
                <p className="mt-2 text-base font-medium text-[color:var(--color-heading)]">{profile.location}</p>
              </div>
              <div className="rounded-[20px] bg-[color:var(--color-surface-muted)] p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-muted)]">Availability</p>
                <p className="mt-2 text-base font-medium text-[color:var(--color-heading)]">{profile.availability}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-8">
        <div className="section-fade-in grid gap-5 md:grid-cols-3" data-reveal>
          {quickFacts.map((fact) => (
            <article
              key={fact.title}
              className="rounded-[24px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6 shadow-[var(--shadow-soft)] backdrop-blur"
            >
              <h2 className="text-xl font-semibold tracking-[-0.03em] text-[color:var(--color-heading)]">{fact.title}</h2>
              <p className="mt-4 text-sm leading-7 text-[color:var(--color-muted)]">{fact.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6 py-16">
        <div className="section-fade-in" data-reveal>
          <SectionTitle
            eyebrow="Projects"
            title="Selected work"
            description="This version keeps the portfolio simple and focused on the projects that best represent the work I actually build."
          />
        </div>

        <div className="section-fade-in mt-10 grid gap-5 lg:grid-cols-2" data-reveal>
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-6xl px-6 py-16">
        <div className="section-fade-in" data-reveal>
          <SectionTitle
            eyebrow="Experience"
            title="IT experience and training"
            description="This section stays focused on IT-related experience, including your current AFC SME Finance role, software and QA work, and hardware support."
          />
        </div>

        <div className="section-fade-in mt-10 grid gap-5 lg:grid-cols-[0.58fr_0.42fr]" data-reveal>
          <div className="rounded-[28px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6 shadow-[var(--shadow-soft)] backdrop-blur sm:p-7">
            <p className="section-eyebrow">Software and QA</p>
            <div className="space-y-6">
              {itExperience.map((item) => (
                <article key={`${item.company}-${item.role}`} className="border-b border-[color:var(--color-border)] pb-6 last:border-b-0 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--color-accent)]">{item.location}</p>
                    {item.period ? (
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">{item.period}</p>
                    ) : null}
                  </div>
                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-[color:var(--color-heading)]">{item.role}</h3>
                  <p className="mt-1 text-sm font-medium text-[color:var(--color-muted-strong)]">{item.company}</p>
                  <p className="mt-3 text-sm leading-7 text-[color:var(--color-muted)]">{item.summary}</p>

                  {item.highlights ? (
                    <ul className="mt-5 space-y-3">
                      {item.highlights.map((detail) => (
                        <li key={detail} className="flex gap-3">
                          <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[color:var(--color-accent)]" aria-hidden="true" />
                          <p className="text-sm leading-7 text-[color:var(--color-muted)]">{detail}</p>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <aside className="rounded-[28px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6 shadow-[var(--shadow-soft)] backdrop-blur sm:p-7">
              <p className="section-eyebrow">IT Hardware Support</p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--color-accent)]">
                  {hardwareSupportExperience.location}
                </p>
                {hardwareSupportExperience.period ? (
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
                    {hardwareSupportExperience.period}
                  </p>
                ) : null}
              </div>
              <h3 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-[color:var(--color-heading)]">
                {hardwareSupportExperience.role}
              </h3>
              <p className="mt-2 text-sm font-medium text-[color:var(--color-muted-strong)]">{hardwareSupportExperience.company}</p>
              <p className="mt-4 text-sm leading-7 text-[color:var(--color-muted)]">{hardwareSupportExperience.summary}</p>

              <ul className="mt-5 space-y-4">
                {hardwareSupportExperience.highlights.map((detail) => (
                  <li key={detail} className="flex gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[color:var(--color-accent)]" aria-hidden="true" />
                    <p className="text-sm leading-7 text-[color:var(--color-muted)]">{detail}</p>
                  </li>
                ))}
              </ul>
            </aside>

            <aside className="rounded-[28px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6 shadow-[var(--shadow-soft)] backdrop-blur sm:p-7">
              <p className="section-eyebrow">Training</p>
              <div className="mt-5 space-y-5">
                {trainings.map((training) => (
                  <article key={training.title} className="border-b border-[color:var(--color-border)] pb-5 last:border-b-0 last:pb-0">
                    <h3 className="text-lg font-semibold tracking-[-0.03em] text-[color:var(--color-heading)]">{training.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[color:var(--color-muted)]">{training.description}</p>
                  </article>
                ))}
              </div>
            </aside>

            <aside className="rounded-[28px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-6 shadow-[var(--shadow-soft)] backdrop-blur sm:p-7">
              <p className="section-eyebrow">Education</p>
              <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-[color:var(--color-heading)]">{education.degree}</h3>
              <p className="mt-2 text-sm font-medium text-[color:var(--color-muted-strong)]">{education.school}</p>

              <ul className="mt-6 space-y-4">
                {education.details.map((detail) => (
                  <li key={detail} className="flex gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[color:var(--color-warm)]" aria-hidden="true" />
                    <p className="text-sm leading-7 text-[color:var(--color-muted)]">{detail}</p>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-6xl px-6 py-16">
        <div className="section-fade-in" data-reveal>
          <SectionTitle
            eyebrow="Skills"
            title="Core tools and strengths"
            description="These skill groups are based on the projects I have built and the kind of work I have already handled."
          />
        </div>

        <div className="section-fade-in mt-10" data-reveal>
          <SkillCarousel skillGroups={skillGroups} />
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 pb-24 pt-16">
        <div className="section-fade-in rounded-[28px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-8 shadow-[var(--shadow-soft)] backdrop-blur sm:p-10" data-reveal>
          <SectionTitle
            eyebrow="Contact"
            title="Simple and direct"
            description="This version is designed to work like a cleaner online CV: easy to scan, easy to understand, and ready for employers or clients to review."
          />

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {contactItems.map((item) => (
              <div key={item.label} className="rounded-[20px] bg-[color:var(--color-surface-muted)] p-5">
                <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-muted)]">{item.label}</p>
                {item.href ? (
                  <a
                    href={item.href}
                    className="mt-3 block text-lg font-medium text-[color:var(--color-heading)] hover:text-[color:var(--color-accent)]"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-3 text-lg font-medium text-[color:var(--color-heading)]">{item.value}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
