import { useRef, useState } from 'react'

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

function DesktopSkillCard({ group, offset, isActive, onClick }) {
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

function MobileSkillCard({ group }) {
  return (
    <article className="rounded-[20px] border border-[rgba(215,181,109,0.14)] bg-[rgba(255,255,255,0.96)] p-4 shadow-[0_24px_48px_rgba(6,10,20,0.22)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#7b88aa]">Project-driven</p>
          <h3 className="mt-2 text-lg font-semibold tracking-[-0.03em] text-[#111c25]">{group.title}</h3>
        </div>
        <span className="rounded-full border border-[#e7e9f5] bg-[#f7f8fd] px-2.5 py-1 text-[11px] font-medium text-[#66708d]">
          {group.skills.length} skills
        </span>
      </div>

      <p className="mt-3 text-sm leading-6 text-[#5f6d78]">{group.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {group.skills.map((skill) => (
          <span
            key={`${group.title}-${skill}`}
            className="rounded-full border border-[rgba(123,136,170,0.18)] bg-[#f1f4fb] px-2.5 py-1 text-xs text-[#314062]"
          >
            {skill}
          </span>
        ))}
      </div>
    </article>
  )
}

export default function SkillCarousel({ skillGroups }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const touchStartX = useRef(0)

  if (!skillGroups.length) {
    return null
  }

  const previous = () => {
    setActiveIndex((current) => (current - 1 + skillGroups.length) % skillGroups.length)
  }

  const next = () => {
    setActiveIndex((current) => (current + 1) % skillGroups.length)
  }

  const handleTouchStart = (event) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? 0
  }

  const handleTouchEnd = (event) => {
    const touchEndX = event.changedTouches[0]?.clientX ?? 0
    const delta = touchEndX - touchStartX.current

    if (Math.abs(delta) < 40) {
      return
    }

    if (delta > 0) {
      previous()
      return
    }

    next()
  }

  const activeGroup = skillGroups[activeIndex]

  return (
    <div className="space-y-8">
      <div className="rounded-[24px] border border-[color:var(--color-border)] bg-[rgba(7,10,20,0.42)] p-4 shadow-[var(--shadow-soft)] md:hidden">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[color:var(--color-accent)]">Interactive Skill View</p>
            <p className="mt-2 text-sm leading-6 text-[color:var(--color-muted)]">
              Swipe or tap through the skill groups.
            </p>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={previous}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--color-border)] bg-[rgba(7,10,20,0.6)] text-sm text-[color:var(--color-heading)]"
              aria-label="Show previous skill group"
            >
              {'<'}
            </button>
            <button
              type="button"
              onClick={next}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--color-border)] bg-[rgba(7,10,20,0.6)] text-sm text-[color:var(--color-heading)]"
              aria-label="Show next skill group"
            >
              {'>'}
            </button>
          </div>
        </div>

        <div className="mt-5" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
          <MobileSkillCard group={activeGroup} />
        </div>

        <div className="mt-3 flex items-center justify-center gap-2">
          {skillGroups.map((group, index) => (
            <button
              key={group.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === activeIndex ? 'w-8 bg-[color:var(--color-accent)]' : 'w-2.5 bg-white/25'
              }`}
              aria-label={`Show ${group.title} skill group`}
            />
          ))}
        </div>

        <div className="-mx-1 mt-3 flex gap-2 overflow-x-auto px-1 pb-1">
          {skillGroups.map((group, index) => (
            <button
              key={group.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`shrink-0 rounded-full border px-3 py-1.5 text-xs transition-all duration-300 ${
                activeIndex === index
                  ? 'border-[rgba(215,181,109,0.26)] bg-[rgba(255,255,255,0.14)] text-[color:var(--color-heading)]'
                  : 'border-[color:var(--color-border)] bg-[rgba(7,10,20,0.45)] text-[color:var(--color-muted)]'
              }`}
            >
              {group.title}
            </button>
          ))}
        </div>
      </div>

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
              {'<'}
            </button>
            <button
              type="button"
              onClick={next}
              className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[color:var(--color-border)] bg-[rgba(7,10,20,0.52)] text-lg text-[color:var(--color-heading)] transition-colors duration-200 hover:border-[rgba(215,181,109,0.34)]"
              aria-label="Show next skill group"
            >
              {'>'}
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
              <DesktopSkillCard
                key={group.title}
                group={group}
                offset={offset}
                isActive={offset === 0}
                onClick={() => setActiveIndex(index)}
              />
            )
          })}
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          {skillGroups.map((group, index) => (
            <button
              key={group.title}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`min-w-[11rem] flex-1 rounded-[18px] border px-3 py-3 text-center text-sm transition-all duration-300 ${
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
    </div>
  )
}
