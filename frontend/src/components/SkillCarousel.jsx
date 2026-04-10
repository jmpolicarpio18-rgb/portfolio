import { useState } from 'react'

function getCircularOffset(index, activeIndex, total) {
  let offset = index - activeIndex

  if (offset > total / 2) {
    offset -= total
  }

  if (offset < -total / 2) {
    offset += total
  }

  return offset
}

const positionMap = {
  '-2': { translate: -138, scale: 0.76, opacity: 0.28, zIndex: 10 },
  '-1': { translate: -74, scale: 0.88, opacity: 0.72, zIndex: 20 },
  0: { translate: 0, scale: 1, opacity: 1, zIndex: 30 },
  1: { translate: 74, scale: 0.88, opacity: 0.72, zIndex: 20 },
  2: { translate: 138, scale: 0.76, opacity: 0.28, zIndex: 10 },
}

function SkillCard({ group, offset, isActive, onClick }) {
  const position = positionMap[offset] ?? { translate: 0, scale: 0.7, opacity: 0, zIndex: 0 }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={`absolute left-1/2 top-0 w-[min(22rem,calc(100vw-3rem))] rounded-[30px] border p-6 text-left shadow-[0_30px_60px_rgba(6,10,20,0.22)] transition-[transform,opacity,box-shadow,background-color,border-color] duration-500 ease-out sm:p-7 ${
        isActive
          ? 'border-[rgba(215,181,109,0.24)] bg-[rgba(255,255,255,0.995)]'
          : 'border-[rgba(215,181,109,0.14)] bg-[rgba(255,255,255,0.9)]'
      }`}
      style={{
        zIndex: position.zIndex,
        opacity: position.opacity,
        transform: `translateX(calc(-50% + ${position.translate}%)) scale(${position.scale})`,
        boxShadow: isActive ? '0 34px 80px rgba(6, 10, 20, 0.28)' : undefined,
      }}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#7b88aa]">Project-driven</p>
          <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-[#111c25]">{group.title}</h3>
        </div>
        <span className="rounded-full border border-[#e7e9f5] bg-[#f7f8fd] px-3 py-1 text-xs font-medium text-[#66708d]">
          {group.skills.length} skills
        </span>
      </div>

      <p className="mt-4 text-sm leading-7 text-[#5f6d78]">{group.description}</p>

      <div className="mt-5 flex flex-wrap gap-2.5">
        {group.skills.map((skill) => (
          <span
            key={`${group.title}-${skill}`}
            className="rounded-full border border-[rgba(123,136,170,0.18)] bg-[#f1f4fb] px-3 py-1.5 text-sm text-[#314062]"
          >
            {skill}
          </span>
        ))}
      </div>
    </button>
  )
}

export default function SkillCarousel({ skillGroups }) {
  const [activeIndex, setActiveIndex] = useState(0)

  const previous = () => {
    setActiveIndex((current) => (current - 1 + skillGroups.length) % skillGroups.length)
  }

  const next = () => {
    setActiveIndex((current) => (current + 1) % skillGroups.length)
  }

  return (
    <div className="space-y-8">
      <div className="hidden overflow-hidden rounded-[34px] border border-[color:var(--color-border)] bg-[rgba(255,255,255,0.06)] px-6 py-7 shadow-[var(--shadow-soft)] backdrop-blur md:block">
        <div className="mb-8 flex items-center justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--color-accent)]">Interactive Skill View</p>
            <p className="mt-2 text-sm leading-7 text-[color:var(--color-muted)]">
              Click a card or use the arrows to move through the skills shaped by your projects.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={previous}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[color:var(--color-border)] bg-[rgba(7,10,20,0.52)] text-lg text-[color:var(--color-heading)] transition-colors duration-200 hover:border-[rgba(215,181,109,0.34)]"
              aria-label="Show previous skill group"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={next}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[color:var(--color-border)] bg-[rgba(7,10,20,0.52)] text-lg text-[color:var(--color-heading)] transition-colors duration-200 hover:border-[rgba(215,181,109,0.34)]"
              aria-label="Show next skill group"
            >
              ›
            </button>
          </div>
        </div>

        <div className="relative h-[24rem]">
          {skillGroups.map((group, index) => {
            const offset = getCircularOffset(index, activeIndex, skillGroups.length)

            if (Math.abs(offset) > 2) {
              return null
            }

            return (
              <SkillCard
                key={group.title}
                group={group}
                offset={offset}
                isActive={offset === 0}
                onClick={() => setActiveIndex(index)}
              />
            )
          })}
        </div>

        <div
          className="mt-5 grid gap-3"
          style={{ gridTemplateColumns: `repeat(${skillGroups.length}, minmax(0, 1fr))` }}
        >
          {skillGroups.map((group, index) => (
            <button
              key={group.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`rounded-[18px] border px-3 py-3 text-center text-sm transition-all duration-300 ${
                activeIndex === index
                  ? 'border-[rgba(215,181,109,0.26)] bg-[rgba(255,255,255,0.14)] text-[color:var(--color-heading)] shadow-[0_14px_30px_rgba(6,10,20,0.18)]'
                  : 'border-transparent bg-transparent text-[color:var(--color-muted)] hover:bg-[rgba(255,255,255,0.08)]'
              }`}
            >
              {group.title}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 md:hidden">
        {skillGroups.map((group) => (
          <article
            key={group.title}
            className="rounded-[24px] border border-[color:var(--color-border)] bg-[rgba(255,255,255,0.96)] p-6 shadow-[0_24px_48px_rgba(6,10,20,0.22)]"
          >
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#7b88aa]">Project-driven</p>
            <h3 className="mt-3 text-xl font-semibold tracking-[-0.03em] text-[#111c25]">{group.title}</h3>
            <p className="mt-3 text-sm leading-7 text-[#5f6d78]">{group.description}</p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {group.skills.map((skill) => (
                <span
                  key={`${group.title}-${skill}`}
                  className="rounded-full border border-[rgba(123,136,170,0.18)] bg-[#f1f4fb] px-3 py-1.5 text-sm text-[#314062]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
