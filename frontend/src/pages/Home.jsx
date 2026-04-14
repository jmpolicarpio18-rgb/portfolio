import {
  bestFitRoles,
  contactItems,
  deliveryApproach,
  education,
  featuredProjects,
  featuredSkills,
  hardwareSupportExperience,
  itExperience,
  profile,
  projectHighlights,
  quickFacts,
  skillGroups,
  trainings,
} from '../data/portfolio'
import SkillCarousel from '../components/SkillCarousel'
import profileImage from '../Images/profile/profile.jpg'

const skillTones = [
  'from-[#eff6ff] to-[#dbeafe] text-[#1d4ed8]',
  'from-[#fff7ed] to-[#ffedd5] text-[#c2410c]',
  'from-[#ecfeff] to-[#cffafe] text-[#0f766e]',
  'from-[#f5f3ff] to-[#ede9fe] text-[#6d28d9]',
  'from-[#ecfdf5] to-[#d1fae5] text-[#047857]',
  'from-[#f8fafc] to-[#e2e8f0] text-[#0f172a]',
]

function SectionTitle({ eyebrow, title, description, centered = false }) {
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className={`section-eyebrow ${centered ? 'justify-center' : ''}`}>{eyebrow}</p>
      <h2 className="mt-4 text-2xl font-semibold tracking-[-0.05em] text-[color:var(--color-heading)] sm:text-4xl">
        {title}
      </h2>
      <p className="mt-3 text-sm leading-7 text-[color:var(--color-muted)] sm:mt-4 sm:text-base sm:leading-8">{description}</p>
    </div>
  )
}

function ProjectCard({ project }) {
  const isConverto = Boolean(project.terminalPreview)

  return (
    <article
      className={`rounded-[24px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-4 shadow-[var(--shadow-soft)] sm:rounded-[30px] sm:p-7 ${
        isConverto ? 'lg:col-span-2' : ''
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 sm:gap-4">
        <div className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[color:var(--color-accent)]">{project.category}</p>
          <h3 className="mt-2 text-xl font-semibold tracking-[-0.04em] text-[color:var(--color-heading)] sm:mt-3 sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-6 text-[color:var(--color-muted)] sm:mt-4 sm:leading-7">{project.summary}</p>
        </div>

        {project.href ? (
          <a href={project.href} target="_blank" rel="noreferrer" className="secondary-button shrink-0">
            {project.linkLabel}
          </a>
        ) : (
          <span className="rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-surface-muted)] px-3 py-1.5 text-xs text-[color:var(--color-muted)] sm:px-4 sm:py-2 sm:text-sm">
            {project.note}
          </span>
        )}
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <span
            key={`${project.title}-${item}`}
            className="rounded-full border border-[rgba(215,181,109,0.22)] bg-[rgba(215,181,109,0.1)] px-2.5 py-1 text-xs text-[color:var(--color-accent)] sm:px-3 sm:py-1.5 sm:text-sm"
          >
            {item}
          </span>
        ))}
      </div>

      <div className={`mt-6 grid gap-5 sm:mt-7 sm:gap-6 ${isConverto ? 'lg:grid-cols-[0.95fr_1.05fr]' : ''}`}>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[color:var(--color-muted)] sm:text-sm">Why it matters</p>
          <ul className="mt-3 space-y-3 sm:mt-4 sm:space-y-4">
            {project.highlights.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[color:var(--color-accent)]" aria-hidden="true" />
                <p className="text-sm leading-6 text-[color:var(--color-muted)] sm:leading-7">{item}</p>
              </li>
            ))}
          </ul>

          {project.note && project.href ? (
            <p className="mt-5 text-sm text-[color:var(--color-muted)] sm:mt-6">{project.note}</p>
          ) : null}
        </div>

        {isConverto ? (
          <div className="overflow-hidden rounded-[22px] border border-[#d8dee8] bg-[#111827] shadow-[0_24px_50px_rgba(15,23,42,0.18)] sm:rounded-[26px]">
            <div className="flex items-center justify-between border-b border-white/10 px-3 py-2.5 sm:px-4 sm:py-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/80">Desktop Utility Preview</p>
              <div className="flex gap-2" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              </div>
            </div>

            <pre className="overflow-x-auto px-4 py-4 font-mono text-[0.74rem] leading-6 text-[#ede9dd] sm:px-5 sm:py-5 sm:text-[0.8rem] sm:leading-7">
              {project.terminalPreview.join('\n')}
            </pre>
          </div>
        ) : null}
      </div>
    </article>
  )
}

function FeaturedSkillCard({ item, index }) {
  const tone = skillTones[index % skillTones.length]

  return (
    <article className="rounded-[20px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-4 text-center shadow-[var(--shadow-soft)] sm:rounded-[26px] sm:p-5">
      <div
        className={`mx-auto flex h-12 w-12 items-center justify-center rounded-[18px] bg-gradient-to-br ${tone} text-base font-semibold tracking-[-0.05em] sm:h-16 sm:w-16 sm:rounded-[22px] sm:text-xl`}
      >
        {item.short}
      </div>
      <p className="mt-3 text-xs font-medium text-[color:var(--color-heading)] sm:mt-4 sm:text-sm">{item.label}</p>
    </article>
  )
}

function ContactCard({ item }) {
  return (
    <div className="rounded-[18px] border border-[color:var(--color-border)] bg-[color:var(--color-surface-muted)] p-4 text-left sm:rounded-[22px] sm:p-5">
      <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-muted)]">{item.label}</p>
      {item.href ? (
        <a href={item.href} className="mt-2 block text-sm font-medium text-[color:var(--color-heading)] hover:text-[color:var(--color-accent)] sm:mt-3 sm:text-base">
          {item.value}
        </a>
      ) : (
        <p className="mt-2 text-sm font-medium text-[color:var(--color-heading)] sm:mt-3 sm:text-base">{item.value}</p>
      )}
    </div>
  )
}

export default function Home() {
  return (
    <div id="top">
      <section className="mx-auto max-w-6xl px-6 pb-12 pt-10 sm:pt-14">
        <div className="section-fade-in grid items-start gap-8 lg:grid-cols-[0.92fr_1.08fr]" data-reveal>
          <div className="order-1 lg:order-2">
            <div className="rounded-[26px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-4 shadow-[var(--shadow-soft)] sm:rounded-[34px] sm:p-6">
              <div className="rounded-[22px] bg-[linear-gradient(145deg,rgba(22,40,90,0.9)_0%,rgba(58,13,26,0.78)_58%,rgba(11,18,37,0.92)_100%)] p-4 sm:rounded-[28px] sm:p-6">
                <div className="rounded-[20px] border border-[rgba(255,255,255,0.08)] bg-[rgba(7,10,20,0.38)] p-3 shadow-[0_24px_60px_rgba(6,10,20,0.22)] sm:rounded-[24px] sm:p-5">
                  <div className="flex aspect-[3/4] items-center justify-center rounded-[18px] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12)_0%,rgba(22,40,90,0.48)_52%,rgba(7,10,20,0.82)_100%)] sm:rounded-[22px]">
                    <img
                      src={profileImage}
                      alt="Portrait of Jon Renzo Policarpio"
                      className="h-full w-full rounded-[18px] object-contain object-center sm:rounded-[22px]"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <p className="section-eyebrow">Candidate Snapshot</p>
                <div className="mt-5 space-y-4">
                  {projectHighlights.map((item) => (
                    <div key={item} className="flex gap-3">
                      <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[color:var(--color-accent)]" aria-hidden="true" />
                      <p className="text-sm leading-7 text-[color:var(--color-muted)]">{item}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[18px] bg-[color:var(--color-surface-muted)] p-3.5 sm:rounded-[22px] sm:p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-muted)]">Current Role</p>
                    <p className="mt-2 text-sm font-semibold text-[color:var(--color-heading)] sm:text-base">
                      {profile.currentRole}
                    </p>
                    <p className="mt-1 text-sm text-[color:var(--color-muted)]">{profile.currentCompany}</p>
                  </div>
                  <div className="rounded-[18px] bg-[color:var(--color-surface-muted)] p-3.5 sm:rounded-[22px] sm:p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-muted)]">Based In</p>
                    <p className="mt-2 text-sm font-semibold text-[color:var(--color-heading)] sm:text-base">{profile.location}</p>
                  </div>
                  <div className="rounded-[18px] bg-[color:var(--color-surface-muted)] p-3.5 sm:col-span-2 sm:rounded-[22px] sm:p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-muted)]">Current Focus</p>
                    <p className="mt-2 text-sm leading-7 text-[color:var(--color-muted-strong)]">{profile.currentFocus}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="order-2 lg:order-1">
            <span className="inline-flex rounded-full border border-[color:var(--color-border)] bg-[rgba(7,10,20,0.52)] px-3 py-1.5 text-xs text-[color:var(--color-heading)] shadow-[0_10px_30px_rgba(6,10,20,0.18)] sm:px-4 sm:py-2 sm:text-sm">
              {profile.availabilityNote}
            </span>
            <p className="section-eyebrow mt-6">{profile.role}</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.08em] text-[color:var(--color-heading)] sm:mt-5 sm:text-6xl">
              Hi, I&apos;m Jon Renzo.
            </h1>
            <p className="mt-4 max-w-3xl text-xl leading-[1.3] tracking-[-0.04em] text-[color:var(--color-heading)] sm:mt-5 sm:text-[2rem]">
              {profile.headline}
            </p>

            <div className="mt-6 max-w-3xl space-y-4">
              <p className="text-lg leading-8 text-[color:var(--color-muted-strong)]">{profile.summary}</p>
              <p className="text-base leading-8 text-[color:var(--color-muted)]">{profile.intro}</p>
              <p className="text-base leading-8 text-[color:var(--color-muted)]">{profile.valueStatement}</p>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a className="primary-button" href="#projects">
                View projects
              </a>
              <a className="secondary-button" href={profile.emailHref}>
                Email me
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {bestFitRoles.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-[color:var(--color-border)] bg-[rgba(7,10,20,0.52)] px-3 py-1.5 text-xs text-[color:var(--color-heading)] sm:px-4 sm:py-2 sm:text-sm"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="section-fade-in" data-reveal>
          <SectionTitle
            eyebrow="What I Do"
            title="What you can hire me for"
            description="The strongest fit is where development, testing, internal operations, and practical delivery overlap."
          />
        </div>

        <div className="section-fade-in mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4" data-reveal>
          {quickFacts.map((fact, index) => (
            <article
              key={fact.title}
              className="rounded-[22px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-4 shadow-[var(--shadow-soft)] sm:rounded-[28px] sm:p-6"
            >
              <p className="text-xs font-semibold tracking-[0.2em] text-[color:var(--color-accent)] sm:text-sm">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-3 text-lg font-semibold tracking-[-0.04em] text-[color:var(--color-heading)] sm:mt-4 sm:text-xl">{fact.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[color:var(--color-muted)] sm:mt-4 sm:leading-7">{fact.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-6xl px-6 py-12">
        <div className="section-fade-in" data-reveal>
          <SectionTitle
            eyebrow="Skills"
            title="A cleaner view of the tools behind the work"
            description="This section mirrors the simple, scannable skill presentation you asked for while keeping the stack grounded in the tools I actually use."
          />
        </div>

        <div className="section-fade-in mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4" data-reveal>
          {featuredSkills.map((item, index) => (
            <FeaturedSkillCard key={item.label} item={item} index={index} />
          ))}
        </div>

        <div className="section-fade-in mt-10" data-reveal>
          <SkillCarousel skillGroups={skillGroups} />
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-6 py-12">
        <div className="section-fade-in" data-reveal>
          <SectionTitle
            eyebrow="Projects"
            title="Selected work that shows how I think and build"
            description="These projects are practical by design. They focus on clarity, trust, and making a workflow easier to use in the real world."
          />
        </div>

        <div className="section-fade-in mt-10 grid gap-5 lg:grid-cols-2" data-reveal>
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-6xl px-6 py-12">
        <div className="section-fade-in" data-reveal>
          <SectionTitle
            eyebrow="Experience"
            title="Experience across development, QA, support, and implementation"
            description="The through-line in my work is reliability: building useful solutions, validating them carefully, and helping teams adopt them."
          />
        </div>

        <div className="section-fade-in mt-10 grid gap-5 lg:grid-cols-[0.6fr_0.4fr]" data-reveal>
          <div className="rounded-[24px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-4 shadow-[var(--shadow-soft)] sm:rounded-[30px] sm:p-7">
            <p className="section-eyebrow">Core Roles</p>
            <div className="mt-4 space-y-5 sm:mt-5 sm:space-y-6">
              {itExperience.map((item) => (
                <article key={`${item.company}-${item.role}`} className="border-b border-[color:var(--color-border)] pb-5 last:border-b-0 last:pb-0 sm:pb-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--color-accent)]">{item.location}</p>
                    {item.period ? (
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">{item.period}</p>
                    ) : null}
                  </div>
                  <h3 className="mt-3 text-lg font-semibold tracking-[-0.04em] text-[color:var(--color-heading)] sm:text-xl">{item.role}</h3>
                  <p className="mt-1 text-sm font-medium text-[color:var(--color-muted-strong)]">{item.company}</p>
                  <p className="mt-3 text-sm leading-6 text-[color:var(--color-muted)] sm:mt-4 sm:leading-7">{item.summary}</p>

                  {item.highlights ? (
                    <ul className="mt-4 space-y-3 sm:mt-5">
                      {item.highlights.map((detail) => (
                        <li key={detail} className="flex gap-3">
                          <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[color:var(--color-accent)]" aria-hidden="true" />
                          <p className="text-sm leading-6 text-[color:var(--color-muted)] sm:leading-7">{detail}</p>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </article>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <aside className="rounded-[24px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-4 shadow-[var(--shadow-soft)] sm:rounded-[30px] sm:p-7">
              <p className="section-eyebrow">Support Background</p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--color-accent)]">
                  {hardwareSupportExperience.location}
                </p>
                {hardwareSupportExperience.period ? (
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[color:var(--color-muted)]">
                    {hardwareSupportExperience.period}
                  </p>
                ) : null}
              </div>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.04em] text-[color:var(--color-heading)] sm:text-2xl">
                {hardwareSupportExperience.role}
              </h3>
              <p className="mt-2 text-sm font-medium text-[color:var(--color-muted-strong)]">{hardwareSupportExperience.company}</p>
              <p className="mt-3 text-sm leading-6 text-[color:var(--color-muted)] sm:mt-4 sm:leading-7">{hardwareSupportExperience.summary}</p>

              <ul className="mt-4 space-y-3 sm:mt-5 sm:space-y-4">
                {hardwareSupportExperience.highlights.map((detail) => (
                  <li key={detail} className="flex gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[color:var(--color-accent)]" aria-hidden="true" />
                    <p className="text-sm leading-6 text-[color:var(--color-muted)] sm:leading-7">{detail}</p>
                  </li>
                ))}
              </ul>
            </aside>

            <aside className="rounded-[24px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-4 shadow-[var(--shadow-soft)] sm:rounded-[30px] sm:p-7">
              <p className="section-eyebrow">Training</p>
              <div className="mt-4 space-y-4 sm:mt-5 sm:space-y-5">
                {trainings.map((training) => (
                  <article key={training.title} className="border-b border-[color:var(--color-border)] pb-4 last:border-b-0 last:pb-0 sm:pb-5">
                    <h3 className="text-base font-semibold tracking-[-0.03em] text-[color:var(--color-heading)] sm:text-lg">{training.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-[color:var(--color-muted)] sm:leading-7">{training.description}</p>
                  </article>
                ))}
              </div>
            </aside>

            <aside className="rounded-[24px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-4 shadow-[var(--shadow-soft)] sm:rounded-[30px] sm:p-7">
              <p className="section-eyebrow">Education</p>
              <h3 className="mt-3 text-xl font-semibold tracking-[-0.04em] text-[color:var(--color-heading)] sm:text-2xl">{education.degree}</h3>
              <p className="mt-2 text-sm font-medium text-[color:var(--color-muted-strong)]">{education.school}</p>

              <ul className="mt-5 space-y-3 sm:mt-6 sm:space-y-4">
                {education.details.map((detail) => (
                  <li key={detail} className="flex gap-3">
                    <span className="mt-2 h-2.5 w-2.5 rounded-full bg-[color:var(--color-accent)]" aria-hidden="true" />
                    <p className="text-sm leading-6 text-[color:var(--color-muted)] sm:leading-7">{detail}</p>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="section-fade-in" data-reveal>
          <SectionTitle
            eyebrow="How I Work"
            title="The value is not only shipping the work, but helping it land well"
            description="This is the part that makes the portfolio feel more hireable from start to finish: clear workflow thinking, cleaner implementation, testing discipline, and stronger follow-through."
          />
        </div>

        <div className="section-fade-in mt-10 grid gap-5 md:grid-cols-2" data-reveal>
          {deliveryApproach.map((item, index) => (
            <article
              key={item.title}
              className="rounded-[22px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-4 shadow-[var(--shadow-soft)] sm:rounded-[28px] sm:p-6"
            >
              <p className="text-xs font-semibold tracking-[0.2em] text-[color:var(--color-accent)] sm:text-sm">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-3 text-lg font-semibold tracking-[-0.04em] text-[color:var(--color-heading)] sm:mt-4 sm:text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[color:var(--color-muted)] sm:mt-4 sm:leading-7">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 pb-24 pt-12">
        <div
          className="section-fade-in rounded-[26px] border border-[color:var(--color-border)] bg-[linear-gradient(145deg,rgba(11,18,37,0.86)_0%,rgba(22,40,90,0.7)_38%,rgba(58,13,26,0.62)_100%)] p-6 shadow-[var(--shadow-soft)] sm:rounded-[34px] sm:p-10"
          data-reveal
        >
          <SectionTitle
            eyebrow="Contact"
            title="If you&apos;re hiring, I&apos;m ready for the conversation"
            description="This portfolio is now built to read clearly on first visit, especially on mobile. If the mix of development, QA, internal tools, and implementation support matches what you need, reach out directly."
            centered
          />

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a className="primary-button" href={profile.emailHref}>
              Send an email
            </a>
            <a className="secondary-button" href={profile.phoneHref}>
              Call my primary number
            </a>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {contactItems.map((item) => (
              <ContactCard key={item.label} item={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
