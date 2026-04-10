import { Link } from 'react-router-dom'
import { homeProductExplorer } from '../data/products'

const PRODUCT_CARD_SPAWN_BASE_DELAY_MS = 220
const PRODUCT_CARD_SPAWN_STAGGER_MS = 160

const PROCESS_TILES = [
  {
    id: 'apply',
    label: 'Apply',
    image: '/images/process/Apply.svg',
  },
  {
    id: 'submit',
    label: 'Submit Requirements',
    image: '/images/process/Submit.svg',
  },
  {
    id: 'evaluate',
    label: 'Evaluate',
    image: '/images/process/Evaluation.svg',
  },
  {
    id: 'release',
    label: 'Release',
    image: '/images/process/Release.svg',
  },
]

function ProductServiceCard({ service, index }) {
  const highlights = Array.isArray(service.highlights) ? service.highlights : []
  const flipDirectionClass = index % 2 === 0 ? 'product-card-flip-left' : 'product-card-flip-right'

  return (
    <article
      className={`product-card-intro ${flipDirectionClass} group relative flex h-full min-h-[388px] flex-col overflow-hidden rounded-[28px] border border-[#d7e1ff] bg-[linear-gradient(180deg,#ffffff_0%,#f5f8ff_100%)] shadow-[0_18px_34px_rgba(15,23,42,0.09)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#afc4ff] hover:shadow-[0_24px_44px_rgba(15,23,42,0.16)]`}
      style={{ '--product-card-delay': `${PRODUCT_CARD_SPAWN_BASE_DELAY_MS + index * PRODUCT_CARD_SPAWN_STAGGER_MS}ms` }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#102056] via-[#2f62d0] to-[#f04b50]" />
      <div className="pointer-events-none absolute -right-12 top-14 h-28 w-28 rounded-full bg-[#92b8ff]/22 blur-3xl" />
      <div className="pointer-events-none absolute -left-10 bottom-10 h-24 w-24 rounded-full bg-[#f04b50]/14 blur-3xl" />

      <div className="relative h-44 overflow-hidden border-b border-[#e5ebfb]">
        <img
          src={service.sectionBgImage}
          alt={service.title}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,18,56,0.18)_0%,rgba(8,18,56,0.08)_35%,rgba(8,18,56,0.82)_100%)]" />
        <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#07153e]/50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-white/90 shadow-[0_14px_28px_rgba(4,10,31,0.26)] backdrop-blur-sm">
          <span className="h-2 w-2 rounded-full bg-[#f04b50]" />
          Featured Service
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 py-5 md:px-6 md:py-6">
        <div className="mb-3 flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#dce6ff] bg-white shadow-[0_10px_22px_rgba(17,24,39,0.08)]">
            <img
              src={service.thumbImage}
              alt=""
              loading="lazy"
              className="max-h-6 w-auto object-contain"
            />
          </div>
          <div className="min-w-0">
           
            <h3 className="mt-1 text-base font-bold leading-tight text-[#101b49] md:text-[1.12rem]">{service.title}</h3>
          </div>
        </div>
        <p className="text-sm leading-relaxed text-[#475569]">{service.description}</p>

        <div className="mt-5 rounded-[24px] border border-[#dbe5ff] bg-white/88 px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1a1f4e]/55">Quick Highlights</p>
          <ul className="mt-3 space-y-2.5 text-xs text-[#475569]">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#2f62d0] to-[#f04b50]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <Link
          to={service.href}
          className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[linear-gradient(135deg,#101b49_0%,#1d3f8b_100%)] px-4 py-3.5 text-sm font-semibold text-white shadow-[0_18px_34px_rgba(16,27,73,0.24)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_42px_rgba(16,27,73,0.32)]"
        >
          Click to Learn More
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/16 text-white">
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </span>
        </Link>
      </div>
    </article>
  )
}

export default function ProductExplorer({ middleContent = null }) {
  return (
    <div>
      <section id="services" className="section-fade-in py-10 md:py-12 bg-white" data-reveal>
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-7 md:mb-8">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-red-600 md:text-sm">Our Products and Services</p>
            <h2 className="text-xl md:text-3xl font-bold text-[#1a1f4e]">Fast, Secure and Personalized Financing Products and Services</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#475569] md:text-base">
              Explore AFC SME Finance financing options for property-backed borrowing, refinancing, and acquisition support in the Philippines, all in one clear service section.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
            {homeProductExplorer.map((service, index) => (
              <div
                key={service.id}
                className="group h-full"
              >
                <ProductServiceCard
                  service={service}
                  index={index}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f8fafc] py-4 md:py-5">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center mb-2">
            <p className="text-xs font-semibold tracking-wider uppercase text-red-600 md:text-sm">How it works</p>
            <p className="mt-1 text-xl md:text-3xl font-bold text-[#1a1f4e]">Just this 4 simple steps</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
            {PROCESS_TILES.map((tile) => (
              <div
                key={tile.id}
                className="min-h-[96px] md:min-h-[128px] lg:min-h-[144px] px-1 py-1 text-center rounded-xl border border-transparent"
              >
                <img
                  src={tile.image}
                  alt={tile.label}
                  loading="lazy"
                  className="mx-auto h-10 w-10 md:h-14 md:w-14 lg:h-16 lg:w-16 object-contain"
                />
                <p className="mt-1 text-xs md:text-sm font-bold text-[#1a1f4e] leading-tight">
                  {tile.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {middleContent}
    </div>
  )
}
