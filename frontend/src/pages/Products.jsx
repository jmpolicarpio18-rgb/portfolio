import { Link } from 'react-router-dom'
import { productSections } from '../data/products'

export default function Products() {
  return (
    <div>
      <section className="relative overflow-hidden py-16 text-white">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(130deg,#0d143d_0%,#1a1f4e_45%,#304a9b_100%)]" />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-red-200">Services</p>
          <h1 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold mb-4">SME loans and real estate financing services in the Philippines</h1>
          <p className="mx-auto max-w-3xl text-lg text-white/85">
            Explore property-backed financing options designed for entrepreneurs, property owners, and growing businesses that need clearer terms, faster guidance, and practical loan support.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-full border border-white/18 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/16"
            >
              Back to Home
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
            >
              Talk to Our Team
            </Link>
          </div>
        </div>
      </section>

      {productSections.map((product) => (
        <section key={product.id} id={product.id} className="group relative py-16 scroll-mt-24 overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-60"
            style={{ backgroundImage: `url(${product.image})` }}
          />
          <div className="absolute inset-0 bg-white/45 transition-colors duration-500 group-hover:bg-white/35" />

          <div className="relative max-w-6xl mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center bg-white/70 backdrop-blur-sm rounded-3xl border border-white/60 shadow-sm p-4 sm:p-6 md:p-8 transition-all duration-300 group-hover:shadow-2xl group-hover:-translate-y-0.5">
              <div className={`${product.reverse ? 'order-2 md:order-1' : ''}`}>
                <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-4">{product.title}</h2>
                <p className="text-sm sm:text-base text-gray-600 mb-6">{product.description}</p>

                <div className="mb-8">
                  <h3 className="font-bold text-navy mb-4 text-sm sm:text-base">Quick Highlights</h3>
                  <ul className="space-y-2 text-sm sm:text-base text-gray-700">
                    {product.highlights.map((item) => (
                      <li key={item}>- {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="mb-8">
                  <h3 className="font-bold text-navy mb-4 text-sm sm:text-base">Basic Requirements</h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-gray-700">
                    {product.requirements.map((item) => (
                      <li key={item}>- {item}</li>
                    ))}
                  </ul>
                </div>

                <Link
                  to="/#inquiry-form"
                  className="inline-flex items-center justify-center gap-2 sm:gap-3 bg-red-600 text-white font-semibold px-4 sm:px-7 py-2.5 sm:py-3 text-sm sm:text-base rounded-2xl transition-all duration-200 hover:bg-red-700 hover:shadow-lg hover:shadow-red-600/25 min-h-[40px]"
                >
                  {product.ctaLabel}
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </Link>
              </div>

              <div className={`${product.reverse ? 'order-1 md:order-2' : ''}`}>
                <div className="rounded-2xl overflow-hidden shadow-xl ring-1 ring-[#1a1f4e]/10 aspect-[4/3] lg:aspect-[16/10]">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
              </div>
            </div>

            <div className={`mt-6 sm:mt-12 p-4 sm:p-6 md:p-8 rounded-2xl border border-[#1a1f4e]/10 shadow-sm transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-0.5 ${product.processBg}`}>
              <h3 className="font-bold text-navy mb-4 text-sm sm:text-base">Process Steps</h3>
              <ol className="space-y-3 text-xs sm:text-sm text-gray-700">
                {product.steps.map((step, index) => (
                  <li key={step} className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600 text-sm font-semibold">
                      {index + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}
