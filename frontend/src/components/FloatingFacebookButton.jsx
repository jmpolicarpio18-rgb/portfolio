const facebookImage = '/images/products/fb.webp'
const facebookUrl = 'https://www.facebook.com/TheOfficialAFCSMEFinance/'

export default function FloatingFacebookButton() {
  return (
    <a
      href={facebookUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Visit AFC SME Finance on Facebook"
      className="facebook-float-bounce fixed bottom-5 right-4 z-[70] block rounded-full focus:outline-none focus:ring-4 focus:ring-[#1a1f4e]/20 sm:bottom-6 sm:right-6"
    >
      <span className="pointer-events-none absolute inset-1 rounded-full bg-[#1a1f4e]/22 blur-xl" aria-hidden="true" />
      <img
        src={facebookImage}
        alt="AFC SME Finance Facebook"
        className="relative h-16 w-16 rounded-full bg-transparent object-cover shadow-[0_24px_52px_rgba(13,18,55,0.42)] sm:h-[72px] sm:w-[72px]"
        loading="lazy"
        decoding="async"
      />
    </a>
  )
}
