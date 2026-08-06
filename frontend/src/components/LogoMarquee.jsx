/**
 * Infinite horizontal logo marquee. Higher `durationSeconds` = slower drift.
 *
 * @param {{ name: string, src: string }[]} items
 * @param {number} [durationSeconds=100] ~80–140 feels calm; lower = faster.
 * @param {string} [className]
 */
export default function LogoMarquee({
  items,
  durationSeconds = 100,
  className = '',
}) {
  if (!items?.length) return null

  const duration = `${Number(durationSeconds) || 100}s`

  const renderItems = (suffix) =>
    items.map((item, index) => (
      <div
        key={`${item.name}-${suffix}-${index}`}
        className="flex shrink-0 items-center justify-center px-3 sm:px-4 md:px-5"
      >
        <img
          src={item.src}
          alt={item.name}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="block h-12 w-auto max-w-[9rem] bg-transparent object-contain object-center opacity-45 grayscale transition-[opacity,filter] duration-[800ms] ease-out hover:opacity-100 hover:grayscale-0 sm:h-14 sm:max-w-[10.5rem] md:h-16 md:max-w-[12rem]"
        />
      </div>
    ))

  return (
    <section
      className={`logo-marquee w-full overflow-hidden bg-transparent py-4 ${className}`}
    >
      <div
        className="logo-marquee__track flex w-max items-center"
        style={{
          animationDuration: duration,
        }}
      >
        <div className="flex shrink-0 items-center">
          {renderItems('first')}
        </div>

        <div className="flex shrink-0 items-center" aria-hidden="true">
          {renderItems('second')}
        </div>
      </div>
    </section>
  )
}