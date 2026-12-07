import { useEffect, useRef, useState } from 'react'

/**
 * Editorial Scroll Reveal component driven by IntersectionObserver.
 * Enforces exact kinetic spec:
 * - Initial: translateY(45px), opacity: 0.5
 * - Delay: 180ms base (+ optional stagger)
 * - Duration: 720ms with cubic-bezier(0.22, 1, 0.36, 1)
 * - Final: translateY(0), opacity: 1
 * - Zero layout shift (transform & opacity only)
 */
export default function ScrollReveal({
  children,
  className = '',
  delay = 180,
  staggerIndex = 0,
  staggerStep = 95,
  as: Component = 'div',
  threshold = 0.14,
}) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold,
        rootMargin: '0px 0px -36px 0px',
      }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold])

  const totalDelay = Math.min(Math.max(delay + staggerIndex * staggerStep, 150), 650)

  return (
    <Component
      ref={ref}
      className={`reveal-item ${isVisible ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${totalDelay}ms` }}
    >
      {children}
    </Component>
  )
}
