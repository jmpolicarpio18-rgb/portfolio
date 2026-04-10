import { useEffect, useRef } from 'react'

export default function InteractiveBackdrop() {
  const backdropRef = useRef(null)

  useEffect(() => {
    const backdrop = backdropRef.current

    if (!backdrop) {
      return undefined
    }

    let frameId = 0

    const setPointer = (clientX, clientY) => {
      if (frameId) {
        cancelAnimationFrame(frameId)
      }

      frameId = requestAnimationFrame(() => {
        backdrop.style.setProperty('--pointer-x', `${clientX}px`)
        backdrop.style.setProperty('--pointer-y', `${clientY}px`)
      })
    }

    setPointer(window.innerWidth * 0.5, window.innerHeight * 0.22)

    const handlePointerMove = (event) => {
      setPointer(event.clientX, event.clientY)
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)

      if (frameId) {
        cancelAnimationFrame(frameId)
      }
    }
  }, [])

  return (
    <div ref={backdropRef} className="interactive-backdrop" aria-hidden="true">
      <div className="interactive-backdrop__orb interactive-backdrop__orb--blue" />
      <div className="interactive-backdrop__orb interactive-backdrop__orb--red" />
      <div className="interactive-backdrop__orb interactive-backdrop__orb--gold" />
      <div className="interactive-backdrop__mesh" />
      <div className="interactive-backdrop__grain" />
    </div>
  )
}
