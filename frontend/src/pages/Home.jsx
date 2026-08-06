import { contactItems, credibilityPills, education, featuredProjects, hardwareSupportExperience, itExperience, operatingFocus, profile, projectHighlights, toolCategories, trainings } from '../data/portfolio'
import ExperienceAccordion from '../components/ExperienceAccordion'
import ProjectAccordion from '../components/ProjectAccordion'
import LogoMarquee from '../components/LogoMarquee'
import { marqueeLogos } from '../data/logoMarquee'
import profileImage from '../Images/profile/profile.jpg'

function SectionTitle({ eyebrow, title, description, centered = false }) {
  return (
    <div className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className={`section-eyebrow ${centered ? 'justify-center' : ''}`}>{eyebrow}</p>
      <h2 className="mt-4 text-xl font-semibold tracking-[-0.05em] text-[color:var(--color-heading)] sm:text-2xl md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-xs leading-6 text-[color:var(--color-muted)] sm:mt-4 sm:text-sm sm:leading-7 md:text-base md:leading-8">
          {description}
        </p>
      ) : null}
    </div>
  )
}

const caseStudyLabels = [
  ['Summary', 'summary'],
  ['What I Built', 'whatBuilt'],
  ['My Role', 'myRole'],
  ['Outcome', 'outcome'],
]

function ProjectCard({ project }) {
  const cs = project.caseStudy

  return (
    <article className="rounded-[20px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-4 shadow-[var(--shadow-soft)] sm:rounded-[26px] sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3 sm:gap-4">
        <div className="max-w-2xl">
          <span className="inline-flex rounded-full border border-[color:var(--color-border)] bg-[rgba(7,10,20,0.52)] px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[color:var(--color-accent)]">
            {project.category}
          </span>
          <h3 className="mt-3 text-lg font-semibold tracking-[-0.04em] text-[color:var(--color-heading)] sm:text-xl">{project.title}</h3>
          <p className="mt-3 text-sm leading-7 text-[color:var(--color-muted)]">{cs.summary}</p>
        </div>

        {project.href ? (
          <a href={project.href} target="_blank" rel="noreferrer" className="secondary-button shrink-0">
            {project.linkLabel}
          </a>
        ) : project.note ? (
          <span className="rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-surface-muted)] px-3 py-1.5 text-xs text-[color:var(--color-muted)]">
            {project.note}
          </span>
        ) : null}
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

      <dl className="mt-6 space-y-3 border-t border-[color:var(--color-border)] pt-5">
        {caseStudyLabels.slice(1).map(([label, key]) => (
          <div key={key} className="grid gap-1 sm:grid-cols-[7.5rem_1fr] sm:gap-3">
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--color-muted)]">{label}</dt>
            <dd className="text-sm leading-7 text-[color:var(--color-muted)]">{cs[key]}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}

function ToolCategoryCard({ category }) {
  return (
    <article className="rounded-[20px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-4 shadow-[var(--shadow-soft)] sm:rounded-[26px] sm:p-5">
      <h3 className="text-lg font-semibold tracking-[-0.04em] text-[color:var(--color-heading)] sm:text-xl">{category.title}</h3>
      <div className="mt-4 flex flex-wrap gap-2.5">
        {category.items.map((item) => (
          <span key={item} className="rounded-full border border-[color:var(--color-border)] bg-[rgba(7,10,20,0.52)] px-3 py-1.5 text-xs text-[color:var(--color-muted-strong)]">
            {item}
          </span>
        ))}
      </div>
    </article>
  )
}

function ContactCard({ item }) {
  return (
    <div className="rounded-[14px] border border-[color:var(--color-border)] bg-[color:var(--color-surface-muted)] p-3 text-left sm:rounded-[18px] sm:p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-muted)]">{item.label}</p>
      {item.href ? (
        <a href={item.href} className="mt-1 block text-sm font-medium text-[color:var(--color-heading)] hover:text-[color:var(--color-accent)] sm:mt-2">
          {item.value}
        </a>
      ) : (
        <p className="mt-1 text-sm font-medium text-[color:var(--color-heading)] sm:mt-2">{item.value}</p>
      )}
    </div>
  )
}

export default function Home() {
  const resumeHref = profile.resumePdfUrl || profile.emailHref

  return (
    <div id="top">
      <section className="mx-auto max-w-6xl px-4 pb-8 pt-6 sm:px-6 sm:pb-12 sm:pt-10 md:pt-14">
        <div className="section-fade-in grid items-start gap-8 lg:grid-cols-[0.92fr_1.08fr]" data-reveal>
          <div className="order-1 lg:order-2">
            <div className="rounded-[26px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-4 shadow-[var(--shadow-soft)] sm:rounded-[34px] sm:p-6">
              <div className="rounded-[22px] bg-[linear-gradient(145deg,rgba(22,40,90,0.9)_0%,rgba(58,13,26,0.78)_58%,rgba(11,18,37,0.92)_100%)] p-4 sm:rounded-[28px] sm:p-6">
                <div className="rounded-[20px] border border-[rgba(255,255,255,0.08)] bg-[rgba(7,10,20,0.38)] p-3 shadow-[0_24px_60px_rgba(6,10,20,0.22)] sm:rounded-[24px] sm:p-5">
                  <div className="mx-auto flex aspect-[3/4] max-w-[200px] items-center justify-center rounded-[18px] bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12)_0%,rgba(22,40,90,0.48)_52%,rgba(7,10,20,0.82)_100%)] sm:max-w-none sm:rounded-[22px]">
                    <img
                      src={profileImage}
                      alt="Portrait of Jon Renzo Policarpio"
                      className="h-full w-full rounded-[18px] object-contain object-center sm:rounded-[22px]"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <p className="section-eyebrow">At a glance</p>
                <div className="mt-5 space-y-4">
                  {projectHighlights.map((item) => (
                    <div key={item} className="flex gap-3">
                      <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[color:var(--color-accent)]" aria-hidden="true" />
                      <p className="text-sm leading-7 text-[color:var(--color-muted)]">{item}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[18px] bg-[color:var(--color-surface-muted)] p-3.5 sm:rounded-[22px] sm:p-4">
                    <p className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-muted)]">Current Role</p>
                    <p className="mt-2 text-sm font-semibold text-[color:var(--color-heading)] sm:text-base">{profile.currentRole}</p>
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
            <p className="section-eyebrow mt-6">{profile.role}</p>
            <h1 className="mt-4 text-3xl font-semibold tracking-[-0.06em] text-[color:var(--color-heading)] sm:mt-5 sm:text-4xl md:text-5xl md:tracking-[-0.08em]">
              {profile.heroHeadline}
            </h1>

            <div className="mt-6 max-w-3xl space-y-4">
              {profile.heroParagraphs.map((paragraph, index) => (
                <p key={`hero-p-${index}`} className="text-base leading-8 text-[color:var(--color-muted-strong)] sm:text-lg sm:leading-8">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a className="primary-button" href="#projects">
                View Projects
              </a>
              <a className="secondary-button" href="#focus">
                See Focus
              </a>
              <a className="secondary-button" href="#contact">
                Contact Me
              </a>
            </div>
            <div className="mt-4">
              <a className="secondary-button" href={resumeHref} download={profile.resumePdfUrl ? true : undefined}>
                Download CV
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5" role="list" aria-label="Credibility highlights">
              {credibilityPills.map((label) => (
                <span
                  key={label}
                  role="listitem"
                  className="rounded-full border border-[color:var(--color-border)] bg-[rgba(7,10,20,0.52)] px-3 py-1.5 text-[11px] text-[color:var(--color-heading)] sm:px-4 sm:py-2 sm:text-xs"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="logo-marquee-section mx-auto max-w-6xl px-4 pb-8 pt-2 sm:px-6 sm:pb-10 sm:pt-0" aria-label="Tools and platforms">
        <div className="section-fade-in" data-reveal>
          <LogoMarquee items={marqueeLogos} durationSeconds={40} />
        </div>
      </section>

      <section id="projects" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="section-fade-in" data-reveal>
          <SectionTitle
            eyebrow="Projects"
            title="Project Showcase"
            description="Selected websites, tools, and internal systems I created or helped deliver for business use."
          />
        </div>

        <div className="section-fade-in mt-10" data-reveal>
          <ProjectAccordion />
        </div>

        <div className="section-fade-in mt-10 hidden gap-5 lg:grid lg:grid-cols-2" data-reveal>
          {featuredProjects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section id="focus" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="section-fade-in" data-reveal>
          <SectionTitle
            eyebrow="Focus"
            title="Operating Focus"
            description="The practical areas where I create value beyond building websites."
          />
        </div>

        <div className="section-fade-in mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" data-reveal>
          {operatingFocus.map((item) => (
            <article
              key={item.title}
              className="rounded-[22px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-4 shadow-[var(--shadow-soft)] sm:rounded-[28px] sm:p-6"
            >
              <h3 className="text-lg font-semibold tracking-[-0.04em] text-[color:var(--color-heading)] sm:text-xl">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-[color:var(--color-muted)] sm:mt-4 sm:leading-7">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="section-fade-in" data-reveal>
          <SectionTitle
            eyebrow="Experience"
            title="Experience Snapshot"
            description="Hands-on role covering business websites, internal tools, QA, implementation support, documentation, and IT support coordination for finance operations."
          />
        </div>

        <div className="section-fade-in mt-10" data-reveal>
          <ExperienceAccordion />
        </div>

        <div className="section-fade-in mt-10 hidden gap-5 lg:grid lg:grid-cols-[0.63fr_0.37fr]" data-reveal>
          <div className="rounded-[24px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-5 shadow-[var(--shadow-soft)] sm:rounded-[30px] sm:p-7">
            <h3 className="text-xl font-semibold tracking-[-0.04em] text-[color:var(--color-heading)]">{itExperience[0].role}</h3>
            <p className="mt-1 text-sm font-medium text-[color:var(--color-muted-strong)]">{itExperience[0].company}</p>
            <p className="mt-4 text-sm leading-7 text-[color:var(--color-muted)]">{itExperience[0].scope}</p>
            <ul className="mt-5 space-y-3">
              {itExperience[0].keyContributions.map((detail) => (
                <li key={detail} className="flex gap-3">
                  <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[color:var(--color-accent)]" aria-hidden="true" />
                  <p className="text-sm leading-7 text-[color:var(--color-muted)]">{detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            {[itExperience[1], hardwareSupportExperience, itExperience[2]].map((item) => (
              <article key={`${item.company}-${item.role}`} className="rounded-[20px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-4 shadow-[var(--shadow-soft)] sm:rounded-[24px]">
                <h4 className="text-base font-semibold text-[color:var(--color-heading)]">{item.role}</h4>
                <p className="mt-1 text-sm text-[color:var(--color-muted-strong)]">{item.company}</p>
                <p className="mt-2 text-sm leading-6 text-[color:var(--color-muted)]">{item.summary}</p>
              </article>
            ))}
            <article className="rounded-[20px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] p-4 shadow-[var(--shadow-soft)] sm:rounded-[24px]">
              <h4 className="text-base font-semibold text-[color:var(--color-heading)]">{education.degree}</h4>
              <p className="mt-1 text-sm text-[color:var(--color-muted-strong)]">{education.school}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {trainings.map((item) => (
                  <span key={item.title} className="rounded-full border border-[color:var(--color-border)] px-3 py-1 text-xs text-[color:var(--color-muted)]">
                    {item.title}
                  </span>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="skills" className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="section-fade-in" data-reveal>
          <SectionTitle
            eyebrow="Tools"
            title="Tools & Capabilities"
            description="A practical stack for building, testing, supporting, and improving business-facing systems."
          />
        </div>

        <div className="section-fade-in mt-10 grid gap-4 md:grid-cols-2" data-reveal>
          {toolCategories.map((category) => (
            <ToolCategoryCard key={category.title} category={category} />
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-4 pb-24 pt-8 sm:px-6">
        <div
          className="section-fade-in rounded-[26px] border border-[color:var(--color-border)] bg-[linear-gradient(145deg,rgba(11,18,37,0.86)_0%,rgba(22,40,90,0.7)_38%,rgba(58,13,26,0.62)_100%)] p-6 shadow-[var(--shadow-soft)] sm:rounded-[34px] sm:p-10"
          data-reveal
        >
          <SectionTitle
            eyebrow="Contact"
            title="Need a website developer who understands systems and business operations?"
            description="I’m open to roles and collaborations where I can build websites, internal tools, and workflow systems that are practical, supportable, and useful after launch."
            centered
          />

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a className="primary-button" href={profile.emailHref}>
              Send Email
            </a>
            <a className="secondary-button" href={resumeHref} download={profile.resumePdfUrl ? true : undefined}>
              View Resume
            </a>
          </div>

          <div className="mt-10 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
            {contactItems.map((item) => (
              <ContactCard key={item.label} item={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
