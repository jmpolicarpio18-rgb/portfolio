import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(180deg,#f8fafc_0%,#eef2ff_100%)] py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-8rem] top-10 h-56 w-56 rounded-full bg-[#304a9b]/10 blur-3xl" />
        <div className="absolute bottom-0 right-[-6rem] h-64 w-64 rounded-full bg-[#ef4444]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto flex max-w-3xl flex-col items-center px-4 sm:px-6 text-center">
        <span className="rounded-full border border-[#304a9b]/15 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-[#304a9b] shadow-sm">
          Error 404
        </span>
        <h1 className="mt-6 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1a1f4e]">
          Page Not Found
        </h1>
        <p className="mt-4 max-w-xl text-sm sm:text-base md:text-lg leading-7 text-[#475569]">
          The page you entered does not exist or may have been moved. Check the URL, or head back to the main pages below.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          <Link
            to="/"
            className="rounded-full bg-[#1a1f4e] px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-white transition hover:bg-[#24306f] min-h-[40px] flex items-center"
          >
            Back to Home
          </Link>
          <Link
            to="/services/"
            className="rounded-full border border-[#cbd5e1] bg-white px-4 sm:px-6 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-[#1a1f4e] transition hover:border-[#304a9b] hover:text-[#304a9b] min-h-[40px] flex items-center"
          >
            View Services
          </Link>
        </div>
      </div>
    </section>
  )
}
