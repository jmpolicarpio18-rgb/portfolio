import { useEffect, useRef, useState } from 'react'

const EMPTY_IMAGE_DATA_URI = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw=='

export default function DeferredImage({
  src,
  alt,
  eager = false,
  rootMargin = '120px',
  fetchPriority,
  decoding = 'async',
  loading,
  ...rest
}) {
  const imageRef = useRef(null)
  const [shouldLoad, setShouldLoad] = useState(Boolean(eager))

  useEffect(() => {
    if (shouldLoad) return undefined

    const node = imageRef.current
    if (!node) return undefined

    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true)
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries
        if (!entry?.isIntersecting) return
        setShouldLoad(true)
        observer.disconnect()
      },
      { rootMargin },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [rootMargin, shouldLoad])

  return (
    <img
      ref={imageRef}
      src={shouldLoad ? src : EMPTY_IMAGE_DATA_URI}
      alt={alt}
      loading={loading || (eager ? 'eager' : 'lazy')}
      fetchPriority={fetchPriority || (eager ? 'high' : 'low')}
      decoding={decoding}
      {...rest}
    />
  )
}
