import { useId, useState } from 'react'
import { featuredProjects } from '../data/portfolio'

const caseStudyLabels = [
  ['What I Built', 'whatBuilt'],
  ['My Role', 'myRole'],
  ['Outcome', 'outcome'],
]

function ChevronIcon({ open }) {
  return (
    <svg
      className={`h-5 w-5 shrink-0 text-[color:var(--color-accent)] transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
        clipRule="evenodd"
      />
    </svg>
  )
}

function ProjectBody({ project }) {
  const cs = project.caseStudy

  return (
    <>
      <p className="text-sm leading-7 text-[color:var(--color-muted)]">{cs.summary}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <span
            key={`${project.title}-${item}`}
            className="rounded-full border border-[rgba(215,181,109,0.22)] bg-[rgba(215,181,109,0.1)] px-2.5 py-1 text-xs text-[color:var(--color-accent)]"
          >
            {item}
          </span>
        ))}
      </div>

      <dl className="mt-5 space-y-3 border-t border-[color:var(--color-border)] pt-4">
        {caseStudyLabels.map(([label, key]) => (
          <div key={key} className="grid gap-1">
            <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-[color:var(--color-muted)]">{label}</dt>
            <dd className="text-sm leading-7 text-[color:var(--color-muted)]">{cs[key]}</dd>
          </div>
        ))}
      </dl>

      {project.href ? (
        <a href={project.href} target="_blank" rel="noreferrer" className="secondary-button mt-5 inline-flex">
          {project.linkLabel}
        </a>
      ) : project.note ? (
        <span className="mt-5 inline-flex rounded-full border border-[color:var(--color-border)] bg-[color:var(--color-surface-muted)] px-3 py-1.5 text-xs text-[color:var(--color-muted)]">
          {project.note}
        </span>
      ) : null}
    </>
  )
}

export default function ProjectAccordion() {
  const baseId = useId()
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index))
  }

  return (
    <div className="space-y-3 lg:hidden">
      {featuredProjects.map((project, index) => {
        const isOpen = openIndex === index
        const panelId = `${baseId}-panel-${index}`
        const buttonId = `${baseId}-button-${index}`

        return (
          <article
            key={project.title}
            className="rounded-[20px] border border-[color:var(--color-border)] bg-[color:var(--color-surface)] shadow-[var(--shadow-soft)]"
          >
            <button
              id={buttonId}
              type="button"
              className="flex w-full items-start justify-between gap-3 p-4 text-left sm:p-5"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => toggle(index)}
            >
              <div className="min-w-0">
                <span className="inline-flex rounded-full border border-[color:var(--color-border)] bg-[rgba(7,10,20,0.52)] px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[color:var(--color-accent)]">
                  {project.category}
                </span>
                <h3 className="mt-3 text-base font-semibold tracking-[-0.04em] text-[color:var(--color-heading)]">{project.title}</h3>
              </div>
              <ChevronIcon open={isOpen} />
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-[grid-template-rows] duration-200 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
              <div className="overflow-hidden">
                <div className="border-t border-[color:var(--color-border)] px-4 pb-4 pt-3 sm:px-5 sm:pb-5 sm:pt-4">
                  <ProjectBody project={project} />
                </div>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
