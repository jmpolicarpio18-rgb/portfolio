import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const slides = [
  {
    id: 1,
    eyebrow: 'Real Estate Mortgage',
    highlight: 'Sangla Titulo',
    title: 'Your property holds more value, we can discover what it can do for you.',
    description:
      'A practical loan option for borrowers who need speed, clear guidance, and flexible access to funds.',
    learnMoreHref: '/services/#product-mortgage',
    ctaLabel: 'Explore Sangla Titulo',
    image: '/images/products/pam.webp',
    imageFit: 'contain',
    imagePosition: 'object-center',
    points: ['Fast review', 'Guided process'],
  },
  {
    id: 2,
    eyebrow: 'Real Estate Takeout',
    highlight: 'Refinance with better flow',
    title: 'One smart move can transform your loan into something that works for you.',
    description:
      'Built for borrowers who want a smoother next step, clearer terms, and a more supportive refinancing process.',
    learnMoreHref: '/services/#product-takeout',
    ctaLabel: 'See Takeout Loan',
    image: '/images/products/bon.webp',
    imageFit: 'contain',
    imagePosition: 'object-center',
    points: ['Structured terms', 'Professional guidance'],
  },
  {
    id: 3,
    eyebrow: 'Acquisition Loan',
    highlight: 'Secure the property you want',
    title: 'Move forward with confidence toward the home you deserve.',
    description:
      'Designed for buyers who want a cleaner path from planning to purchase, with a simpler message at first glance.',
    learnMoreHref: '/services/#product-acquisition',
    ctaLabel: 'View Acquisition Loan',
    image: '/images/products/ria.webp',
    imageFit: 'contain',
    imagePosition: 'object-center',
    points: ['Buyer-ready', 'One-glance layout'],
  },
]

function SlideCard({ slide, isActive }) {
  const headingColor = 'text-white'
  const eyebrowColor = 'text-[#d9e7ff]'
  const ctaClass = 'bg-[#f04b50] text-white shadow-[0_18px_40px_rgba(178,40,46,0.35)]'
  const badgeClass = 'bg-white/14 text-white border-white/16'
  const imageFitClass = slide.imageFit === 'contain' ? 'object-contain' : 'object-cover'
  const imageWidthClass = slide.imageWidthClass || 'w-full'
  const imagePaddingClass =
    slide.imagePaddingClass || (slide.imageFit === 'contain'
      ? 'px-3 pt-3 pb-0 sm:px-5 sm:pt-5 sm:pb-0 md:px-7 md:pt-7 md:pb-0 lg:px-10 lg:pt-10 lg:pb-0'
      : '')
  const imagePositionClass = slide.imageFit === 'contain' ? 'object-bottom' : slide.imagePosition
  const imageScaleClass = slide.imageScaleClass || (slide.imageFit === 'contain' ? 'scale-[1.08] sm:scale-[1.1] lg:scale-[1.12]' : '')
  const imageTransformClass = slide.imageTransformClass || ''
  const imageWrapperClass = slide.imageWrapperClass || 'overflow-hidden'
  const cardMotionClass = isActive
    ? 'opacity-100 translate-y-0 translate-x-0'
    : 'opacity-0 translate-y-5 translate-x-3'
  const titleMotionClass = isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
  const bodyMotionClass = isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
  const ctaMotionClass = isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
  return (
    <div
      className="group relative grid min-w-full h-full overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(96,165,250,0.22),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(34,197,94,0.12),transparent_24%),linear-gradient(135deg,#0b143c_0%,#14245c_36%,#1d3e8d_68%,#2a56b4_100%)] md:grid-cols-[minmax(0,1.18fr)_minmax(300px,0.82fr)]"
    >
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:48px_48px] opacity-14" />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-full bg-[linear-gradient(90deg,rgba(6,12,36,0.86)_0%,rgba(9,17,48,0.76)_48%,rgba(10,18,50,0.24)_78%,rgba(10,18,50,0)_100%)] md:w-[78%]" />
        <div className="pointer-events-none absolute -left-16 top-8 h-36 w-36 rounded-full bg-[#78a6ff]/15 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-56 w-56 rounded-full bg-[#2f62d0]/18 blur-3xl" />
        <div className="pointer-events-none absolute -left-6 top-16 h-28 w-[2px] bg-gradient-to-b from-white/0 via-white/45 to-white/0" />
        <div className="pointer-events-none absolute left-[-14rem] top-1/2 h-[420px] w-[170px] -translate-y-1/2 rotate-[80deg] rounded-[999px] border border-white/10 bg-white/6" />
        <div className="pointer-events-none absolute left-[-8.5rem] top-1/2 h-[320px] w-[110px] -translate-y-1/2 rotate-[80deg] rounded-[999px] border border-white/8" />

        <div className="relative z-10 flex h-full flex-col justify-center py-9 pl-14 pr-6 sm:py-10 sm:pl-16 sm:pr-8 md:py-12 md:pl-20 md:pr-8 lg:py-16 lg:pl-24 lg:pr-10">
          <div
            className={`relative max-w-[920px] pr-2 transition-all duration-700 ease-out md:pr-3 lg:pr-4 ${cardMotionClass}`}
          >
            <div className="relative">
              <div
                className={`inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.26em] shadow-[0_12px_30px_rgba(6,12,36,0.22)] transition-all duration-500 ease-out ${badgeClass}`}
                style={{ transitionDelay: isActive ? '90ms' : '0ms' }}
              >
                <span className="h-2 w-2 rounded-full bg-[#f04b50]" />
                {slide.eyebrow}
              </div>

              <p
                className={`mt-6 text-sm font-semibold uppercase tracking-[0.28em] transition-all duration-500 ease-out ${eyebrowColor} ${bodyMotionClass}`}
                style={{ transitionDelay: isActive ? '150ms' : '0ms' }}
              >
                {slide.highlight}
              </p>

              <h2
                className={`mt-3 max-w-[18ch] text-3xl font-bold leading-[1.14] tracking-[-0.02em] drop-shadow-[0_10px_28px_rgba(2,6,23,0.4)] transition-all duration-700 ease-out sm:max-w-[20ch] sm:text-[2.8rem] sm:leading-[1.09] lg:max-w-[22ch] lg:text-[3.7rem] lg:leading-[1.04] ${headingColor} ${titleMotionClass}`}
                style={{ transitionDelay: isActive ? '210ms' : '0ms' }}
              >
                {slide.title}
              </h2>

              <div
                className={`mt-8 flex flex-wrap items-center gap-4 transition-all duration-700 ease-out ${ctaMotionClass}`}
                style={{ transitionDelay: isActive ? '300ms' : '0ms' }}
              >
                <Link
                  to={slide.learnMoreHref}
                  className={`group inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-semibold transition-transform duration-300 hover:-translate-y-0.5 ${ctaClass}`}
                >
                  <span>{slide.ctaLabel}</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 transition-colors duration-300 group-hover:bg-white/30">
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </Link>

              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex items-end justify-center overflow-hidden px-5 pb-0 pt-0 sm:px-8 sm:pb-0 md:justify-end md:px-3 md:pb-0 md:pt-8 lg:px-4 lg:pb-0 lg:pt-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(255,255,255,0.18),transparent_28%)]" />
        <div className="pointer-events-none absolute right-10 top-8 h-20 w-20 rounded-full border border-white/12 bg-white/12 blur-[1px]" />
        <div className="pointer-events-none absolute bottom-6 left-8 h-24 w-24 rounded-[2rem] border border-white/12 bg-white/10" />

        <div className="pointer-events-none absolute bottom-8 right-[14%] h-[220px] w-[220px] rounded-full bg-[#8bb7ff]/20 blur-3xl md:h-[280px] md:w-[280px]" />

        <div className={`hero-banner-figure relative h-[320px] w-full max-w-none sm:h-[390px] md:-mr-8 md:h-[540px] md:w-[114%] lg:-mr-12 lg:h-[620px] lg:w-[124%] ${imageWrapperClass}`}>
          <img
            src={slide.image}
            alt={slide.highlight}
            className={`h-full ${imageWidthClass} ${imageFitClass} ${imagePaddingClass} ${imagePositionClass} ${imageScaleClass} ${imageTransformClass} origin-bottom drop-shadow-[0_30px_60px_rgba(5,10,31,0.45)]`}
            loading="eager"
            fetchPriority={slide.id === 1 ? 'high' : 'auto'}
            decoding="async"
          />
        </div>
      </div>
    </div>
  )
}

export default function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [touchStart, setTouchStart] = useState(0)
  const [isAutoPaused, setIsAutoPaused] = useState(false)
  const resumeTimeoutRef = useRef(null)
  const autoSlideDelay = 5000
  const resumeDelay = 3000

  const clearResumeTimeout = () => {
    if (resumeTimeoutRef.current) {
      window.clearTimeout(resumeTimeoutRef.current)
      resumeTimeoutRef.current = null
    }
  }

  const pauseAutoSlide = () => {
    clearResumeTimeout()
    setIsAutoPaused(true)
  }

  const scheduleAutoResume = () => {
    clearResumeTimeout()
    resumeTimeoutRef.current = window.setTimeout(() => {
      setIsAutoPaused(false)
      resumeTimeoutRef.current = null
    }, resumeDelay)
  }

  const goToSlide = (index) => {
    pauseAutoSlide()
    setCurrent(index)
    scheduleAutoResume()
  }

  const nextSlide = () => {
    pauseAutoSlide()
    setCurrent((prev) => (prev + 1) % slides.length)
    scheduleAutoResume()
  }

  const prevSlide = () => {
    pauseAutoSlide()
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
    scheduleAutoResume()
  }

  const handleTouchStart = (e) => {
    pauseAutoSlide()
    if (e.targetTouches?.length > 0) {
      setTouchStart(e.targetTouches[0].clientX)
    }
  }

  const handleTouchEnd = (e) => {
    if (touchStart && e.changedTouches?.length) {
      const distance = touchStart - e.changedTouches[0].clientX
      if (distance > 50) {
        setCurrent((prev) => (prev + 1) % slides.length)
      }
      if (distance < -50) {
        setCurrent((prev) => (prev - 1 + slides.length) % slides.length)
      }
    }

    setTouchStart(0)
    scheduleAutoResume()
  }

  const handleBlurCapture = (e) => {
    if (e.currentTarget.contains(e.relatedTarget)) return
    scheduleAutoResume()
  }

  useEffect(() => {
    const preloadedImages = slides.map((slide) => {
      const image = new Image()
      image.decoding = 'async'
      image.src = slide.image
      return image
    })

    return () => {
      preloadedImages.length = 0
    }
  }, [])

  useEffect(() => {
    if (isAutoPaused) return undefined

    const intervalId = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length)
    }, autoSlideDelay)

    return () => clearInterval(intervalId)
  }, [isAutoPaused])

  useEffect(() => () => clearResumeTimeout(), [])

  return (
    <div className="w-full max-w-[1920px] mx-auto">
      <div
        className="relative w-full overflow-hidden bg-[#141b57]"
        onMouseEnter={pauseAutoSlide}
        onMouseLeave={scheduleAutoResume}
        onFocusCapture={pauseAutoSlide}
        onBlurCapture={handleBlurCapture}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex w-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {slides.map((slide, index) => (
            <SlideCard key={slide.id} slide={slide} isActive={index === current} />
          ))}
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/80 p-3 sm:p-3.5 md:p-4 text-[#1a1f4e] shadow-md hover:bg-white hover:shadow-lg transition-all min-h-[48px] min-w-[48px]"
          aria-label="Previous slide"
        >
          <svg className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/80 p-3 sm:p-3.5 md:p-4 text-[#1a1f4e] shadow-md hover:bg-white hover:shadow-lg transition-all min-h-[48px] min-w-[48px]"
          aria-label="Next slide"
        >
          <svg className="h-5 w-5 sm:h-6 sm:w-6 md:h-7 md:w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="flex justify-center gap-2.5 py-4 md:gap-3 md:py-8">
        {slides.map((slide, idx) => (
          <button
            key={slide.id}
            onClick={() => goToSlide(idx)}
            className={
              idx === current
                ? 'h-2.5 w-8 rounded-full bg-[#1a1f4e]'
                : 'h-2.5 w-2.5 rounded-full bg-[#9aa7d1]'
            }
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
