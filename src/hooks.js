import { useEffect, useState } from 'react'

/** Toggles `.is-in` on [data-reveal] as elements enter/leave view so reveals replay on scroll. */
export function useReveal(key) {
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          e.target.classList.toggle('is-in', e.isIntersecting)
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [key])
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

/** Hash path, e.g. `/`, `/international-patients`. */
export function readHash() {
  const raw = window.location.hash.replace(/^#/, '')
  if (!raw || raw === '/') return '/'
  return raw.startsWith('/') ? raw : `/${raw}`
}

export function useHashRoute() {
  const [path, setPath] = useState(() => (typeof window === 'undefined' ? '/' : readHash()))
  useEffect(() => {
    const on = () => setPath(readHash())
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return path
}

/** Smoothly scroll to an element id (no hash change, so the hash router is untouched). */
export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })
}

/** Consultation action: scrolls to the locations panel on Home, or the contact panel on International. */
export function consultClick(e) {
  const target = document.getElementById('locations') ? 'locations' : document.getElementById('ip-contact') ? 'ip-contact' : null
  if (!target) return
  e.preventDefault()
  scrollToId(target)
}


/** Hash-route navigation helper (keeps the router untouched; no full reload). */
export function goToRoute(hash) {
  window.location.hash = hash
}

/** Scroll to a Home section; from another page, return Home first. `contact` resolves per page. */
export function goSection(target) {
  let id = target
  if (target === 'contact') id = document.getElementById('ip-contact') ? 'ip-contact' : 'locations'
  if (document.getElementById(id)) {
    scrollToId(id)
    return
  }
  goToRoute('#/')
  window.setTimeout(() => scrollToId(id), 180)
}
