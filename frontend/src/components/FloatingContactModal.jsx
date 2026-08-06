import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/portfolio'

const LINKS = [
  {
    label: 'Email me',
    href: profile.emailHref,
    external: false,
    icon: 'mail',
    className: 'floating-contact-orbit__item--email',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/jmpolicarpio18-rgb',
    external: true,
    icon: 'github',
    className: 'floating-contact-orbit__item--github',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/jon-renzo-policarpio-771323284/',
    external: true,
    icon: 'linkedin',
    className: 'floating-contact-orbit__item--linkedin',
  },
  {
    label: 'Call / Message',
    href: profile.phoneHref,
    external: false,
    icon: 'phone',
    className: 'floating-contact-orbit__item--phone',
  },
]

function ContactIcon({ type }) {
  const commonProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: 'h-5 w-5',
    'aria-hidden': true,
  }

  if (type === 'mail') {
    return (
      <svg {...commonProps}>
        <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5v-9Z" />
        <path d="m5 8 7 5 7-5" />
      </svg>
    )
  }

  if (type === 'phone') {
    return (
      <svg {...commonProps}>
        <path d="M22 16.92v2.25a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 3.4 2 2 0 0 1 4.11 1.25h2.25a2 2 0 0 1 2 1.72c.12.91.33 1.8.62 2.65a2 2 0 0 1-.45 2.11L7.58 8.68a16 16 0 0 0 7.74 7.74l.95-.95a2 2 0 0 1 2.11-.45c.85.29 1.74.5 2.65.62A2 2 0 0 1 22 16.92Z" />
      </svg>
    )
  }

  if (type === 'github') {
    return (
      <svg {...commonProps}>
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5a10.4 10.4 0 0 0-6 0C8 2 7 2 7 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 6 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    )
  }

  return (
    <svg {...commonProps}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function ContactToggleIcon({ open }) {
  const commonProps = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    className: 'h-5 w-5',
    'aria-hidden': true,
  }

  if (open) {
    return (
      <svg {...commonProps}>
        <path d="M18 6 6 18" />
        <path d="m6 6 12 12" />
      </svg>
    )
  }

  return (
    <svg {...commonProps}>
      <path d="M7.9 20A9 9 0 1 0 4 16.3L2 22Z" />
    </svg>
  )
}

export default function FloatingContactModal() {
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }

    const handleMouseDown = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('mousedown', handleMouseDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('mousedown', handleMouseDown)
    }
  }, [])

  return (
    <div
      ref={wrapperRef}
      className={`floating-contact-orbit fixed bottom-24 right-5 z-50 md:bottom-auto md:right-7 md:top-1/2 md:-translate-y-1/2 ${
        open ? 'floating-contact-orbit--open' : ''
      }`}
    >
      {LINKS.map((item, index) => (
        <a
          key={item.label}
          href={item.href}
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noreferrer' : undefined}
          className={`floating-contact-orbit__item ${item.className}`}
          style={{ '--orbit-delay': `${index * 45}ms` }}
          aria-label={item.label}
          title={item.label}
          tabIndex={open ? 0 : -1}
          onClick={() => setOpen(false)}
        >
          <ContactIcon type={item.icon} />
          <span className="floating-contact-orbit__label">{item.label}</span>
        </a>
      ))}

      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="floating-contact-orbit__button"
        aria-label={open ? 'Close contact options' : 'Open contact options'}
        aria-expanded={open}
      >
        <ContactToggleIcon open={open} />
      </button>
    </div>
  )
}
