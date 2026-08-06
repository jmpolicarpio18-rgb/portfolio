import { useId, useState } from 'react'
import { education, hardwareSupportExperience, itExperience, trainings } from '../data/portfolio'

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

function ContributionList({ items }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((detail) => (
        <li key={detail} className="flex gap-3">
          <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[color:var(--color-accent)]" aria-hidden="true" />
          <p className="text-sm leading-7 text-[color:var(--color-muted)]">{detail}</p>
        </li>
      ))}
    </ul>
  )
}

function ExperienceBody({ item, isEducation = false }) {
  if (isEducation) {
    return (
      <div className="flex flex-wrap gap-2">
        {trainings.map((training) => (
          <span
            key={training.title}
            className="rounded-full border border-[color:var(--color-border)] px-3 py-1 text-xs text-[color:var(--color-muted)]"
          >
            {training.title}
          </span>
        ))}
      </div>
    )
  }

  if (item.keyContributions) {
    return (
      <>
        <p className="text-sm leading-7 text-[color:var(--color-muted)]">{item.scope}</p>
        <ContributionList items={item.keyContributions} />
      </>
    )
  }

  if (item.summary) {
    return (
      <>
        <p className="text-sm leading-6 text-[color:var(--color-muted)]">{item.summary}</p>
        {item.highlights?.length ? <ContributionList items={item.highlights} /> : null}
      </>
    )
  }

  return null
}

const secondaryExperience = [itExperience[1], hardwareSupportExperience, itExperience[2]]

const accordionItems = [
  itExperience[0],
  ...secondaryExperience,
  { role: education.degree, company: education.school, isEducation: true },
]

export default function ExperienceAccordion() {
  const baseId = useId()
  const [openIndex, setOpenIndex] = useState(0)

  const toggle = (index) => {
    setOpenIndex((current) => (current === index ? -1 : index))
  }

  return (
    <div className="space-y-3 lg:hidden">
      {accordionItems.map((item, index) => {
        const isOpen = openIndex === index
        const panelId = `${baseId}-panel-${index}`
        const buttonId = `${baseId}-button-${index}`

        return (
          <article
            key={`${item.company}-${item.role}`}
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
                <h3 className="text-base font-semibold tracking-[-0.04em] text-[color:var(--color-heading)]">{item.role}</h3>
                <p className="mt-1 text-sm text-[color:var(--color-muted-strong)]">{item.company}</p>
                {item.period ? (
                  <p className="mt-1 text-xs text-[color:var(--color-muted)]">{item.period}</p>
                ) : null}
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
                  <ExperienceBody item={item} isEducation={Boolean(item.isEducation)} />
                </div>
              </div>
            </div>
          </article>
        )
      })}
    </div>
  )
}
