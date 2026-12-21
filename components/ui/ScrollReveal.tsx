'use client'

import React, { useEffect, useRef } from 'react'

interface ScrollRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

const revealCallbacks = new WeakMap<Element, () => void>()
let sharedObserver: IntersectionObserver | null = null

function getObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null
  }

  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const reveal = revealCallbacks.get(entry.target)
            if (reveal) {
              reveal()
              revealCallbacks.delete(entry.target)
            }
            sharedObserver?.unobserve(entry.target)
          }
        }
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -20px 0px',
      },
    )
  }

  return sharedObserver
}

/**
 * Lightweight scroll-triggered reveal wrapper using a shared IntersectionObserver.
 */
export default function ScrollReveal({ children, className = '', delay = 0 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reveal = () => {
      el.dataset.visible = 'true'
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reveal()
      return
    }

    const observer = getObserver()
    if (!observer) {
      reveal()
      return
    }

    revealCallbacks.set(el, reveal)
    observer.observe(el)

    return () => {
      revealCallbacks.delete(el)
      observer.unobserve(el)
    }
  }, [])

  return (
    <div
      ref={ref}
      style={delay > 0 ? { transitionDelay: `${delay}ms` } : undefined}
      className={`scroll-reveal ${className}`.trim()}
    >
      {children}
    </div>
  )
}
