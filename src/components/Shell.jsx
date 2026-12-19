import { useCallback, useEffect, useRef, useState } from 'react'
import { booking, heroContent, heroNav, intlNav, locations, site } from '../data/content'
import BookingModal from './BookingModal'
import { goSection, lockBodyScroll, prefersReducedMotion, unlockBodyScroll } from '../hooks'

const INTL = '/international-patients'
const navFor = (path) => (path === INTL ? intlNav : heroNav)
const HERO_PAGES = ['/', INTL]

export function Arrow({ dir = 'right', className = '' }) {
  const rot = { right: 0, left: 180, up: -90, down: 90 }[dir] || 0
  return (
    <svg
      className={`ico ${className}`.trim()}
      viewBox="0 0 24 24"
      width="18"
      height="18"
      aria-hidden="true"
      focusable="false"
      style={rot ? { transform: `rotate(${rot}deg)` } : undefined}
    >
      <path d="M4 12h15M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Wordmark({ onClick, className = '' }) {
  return (
    <a href="#/" className={`wordmark ${className}`.trim()} onClick={onClick}>
      <span className="wordmark-name">{site.brand}</span>
      <span className="wordmark-role">{site.title}</span>
    </a>
  )
}

export function BrandMark({ className = '' }) {
  return (
    <svg className={`brand-mark ${className}`.trim()} viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true" focusable="false">
      <rect x="1.5" y="4" width="9" height="15" rx="4.5" transform="rotate(-14 6 11.5)" />
      <rect x="13.5" y="4" width="9" height="15" rx="4.5" transform="rotate(14 18 11.5)" />
      <rect x="8.5" y="12.5" width="7" height="2.4" rx="1.2" fill="currentColor" />
    </svg>
  )
}

/** Fixed site bar: transparent over the Home hero; glass island only while scrolling back up. */
export function SiteNav({ path, onMenu, menuOpen }) {
  const [scrolled, setScrolled] = useState(false)
  const [away, setAway] = useState(false)
  const [ready, setReady] = useState(() => prefersReducedMotion())
  const [activeId, setActiveId] = useState('')
  const lastY = useRef(0)

  useEffect(() => {
    if (prefersReducedMotion()) return undefined
    const t = window.setTimeout(() => setReady(true), 80)
    return () => window.clearTimeout(t)
  }, [])

  useEffect(() => {
    let raf = 0
    lastY.current = window.scrollY
    const sectionIds = navFor(path).filter((it) => it.target).map((it) => it.target)
    const on = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const y = window.scrollY
        const delta = y - lastY.current
        lastY.current = y
        const past = y > 80
        setScrolled(past)
        if (!past) {
          setAway(false)
        } else if (Math.abs(delta) > 4) {
          setAway(delta > 0)
        }
        const spy = y + 180
        let current = ''
        for (const id of sectionIds) {
          const el = document.getElementById(id)
          if (el && el.offsetTop <= spy) current = id
        }
        setActiveId(current)
      })
    }
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', on)
    }
  }, [path])
  const solid = scrolled || !HERO_PAGES.includes(path)
  const isHome = path === '/'

  return (
    <header className={`sn${solid ? ' is-solid' : ''}${away ? ' is-away' : ''}${ready ? ' is-ready' : ''}`}>
      <div className="sn-bar">
        <div className="sn-start sn-enter" style={{ '--i': 0 }}>
          {!isHome && (
            <a href="#/" className="sn-back" aria-label="Back to home">
              <Arrow dir="left" />
              <span className="sn-back-t">Home</span>
            </a>
          )}
          <a
            href="#/"
            className="sn-brand"
            onClick={(e) => {
              if (isHome) {
                e.preventDefault()
                window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
              }
            }}
          >
            <span className="sn-mark-wrap"><BrandMark /></span>
            <span className="sn-brand-t">{site.logo}</span>
          </a>
        </div>
        <nav className="sn-links sn-enter" style={{ '--i': 1 }} aria-label="Primary">
          {navFor(path).map((item) =>
            item.href ? (
              <a
                key={item.label}
                href={item.href}
                className={`sn-link${path === item.href.slice(1) ? ' is-on' : ''}`}
                aria-current={path === item.href.slice(1) ? 'page' : undefined}
              >
                {item.label}
              </a>
            ) : (
              <button
                key={item.label}
                type="button"
                className={`sn-link${activeId === item.target ? ' is-on' : ''}`}
                onClick={() => goSection(item.target)}
              >
                {item.label}
              </button>
            ),
          )}
        </nav>
        <div className="sn-end sn-enter" style={{ '--i': 2 }}>
          <button type="button" className="sn-cta" onClick={() => goSection('contact')}>
            <span className="sn-cta-t">{heroContent.cta}</span>
            <span className="sn-cta-i"><Arrow /></span>
          </button>
          <button type="button" className="sn-burger" aria-label="Open menu" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={onMenu}>
            <span className="sn-burger-lines" aria-hidden="true"><i /><i /><i /></span>
          </button>
        </div>
      </div>
    </header>
  )
}

/** Reserves room under the fixed bar on pages whose first panel is not the photo hero. */
export function NavSpacer() {
  return <div className="sn-spacer" aria-hidden="true" />
}

export function PlusIcon() {
  return (
    <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true" className="hero-cta-plus">
      <path d="M8 2.5v11M2.5 8h11" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export function MobileMenu({ open, onClose, path }) {
  const ref = useRef(null)
  const [bookOpen, setBookOpen] = useState(false)
  const closeBook = useCallback(() => setBookOpen(false), [])
  const isHome = path === '/'
  const links = navFor(path)
  const wa = `https://wa.me/${booking.whatsapp}?text=${encodeURIComponent(booking.greeting)}`

  useEffect(() => {
    if (!open) return undefined
    const root = ref.current
    const focusables = () => [...root.querySelectorAll('a, button')]
    const t = window.setTimeout(() => root.querySelector('.mm-close')?.focus(), 40)
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab') return
      const f = focusables()
      if (!f.length) return
      const i = f.indexOf(document.activeElement)
      if (e.shiftKey && i <= 0) {
        e.preventDefault()
        f[f.length - 1].focus()
      } else if (!e.shiftKey && i === f.length - 1) {
        e.preventDefault()
        f[0].focus()
      }
    }
    lockBodyScroll()
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(t)
      unlockBodyScroll()
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const go = (item) => {
    onClose()
    if (item.target) window.setTimeout(() => goSection(item.target), 60)
  }

  return (
    <>
      {open && (
        <div className="mm" id="mobile-menu" ref={ref} role="dialog" aria-modal="true" aria-label="Menu">
          <span className="mm-glow" aria-hidden="true" />
          <div className="mm-bar">
            <a href="#/" className="mm-brand" onClick={onClose}>
              <span className="mm-mark"><BrandMark /></span>
              <span>
                <span className="mm-brand-t">{site.logo}</span>
                <span className="mm-brand-r">{site.title}</span>
              </span>
            </a>
            <button type="button" className="mm-close" aria-label="Close menu" onClick={onClose}>
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          {!isHome && (
            <a
              href="#/"
              className="mm-back"
              onClick={(e) => {
                e.preventDefault()
                window.location.hash = '#/'
                onClose()
              }}
              style={{ '--i': 0 }}
            >
              <Arrow dir="left" />
              Back to home
            </a>
          )}

          <p className="mm-k" style={{ '--i': 0 }}>{isHome ? 'Menu' : 'International Patients'}</p>
          <nav className="mm-nav" aria-label="Mobile">
            {links.map((item, i) => {
              const n = <span className="mm-n">{String(i + 1).padStart(2, '0')}</span>
              const body = (
                <>
                  {n}
                  <span className="mm-t">{item.label}</span>
                  <span className="mm-go" aria-hidden="true"><Arrow /></span>
                </>
              )
              const style = { '--i': i + 1 }
              if (item.href) {
                const on = path === item.href.slice(1)
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className={on ? 'is-on' : ''}
                    aria-current={on ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault()
                      window.location.hash = item.href
                      onClose()
                    }}
                    style={style}
                  >
                    {body}
                  </a>
                )
              }
              return (
                <button key={item.label} type="button" onClick={() => go(item)} style={style}>
                  {body}
                </button>
              )
            })}
          </nav>

          <div className="mm-foot" style={{ '--i': links.length + 1 }}>
            <button
              type="button"
              className="mm-cta"
              onClick={() => {
                onClose()
                setBookOpen(true)
              }}
            >
              <span>{site.cta}</span>
              <span className="mm-cta-i" aria-hidden="true"><Arrow /></span>
            </button>
            <a className="mm-wa" href={wa} target="_blank" rel="noreferrer">
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d={SOCIAL_ICONS.whatsapp} fill="currentColor" /></svg>
              Chat on WhatsApp
            </a>
            <p className="mm-meta">{site.region}</p>
          </div>
        </div>
      )}
      {bookOpen && <BookingModal onClose={closeBook} />}
    </>
  )
}

const SOCIAL_ICONS = {
  whatsapp: 'M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.24 8.24 0 0 1 8.24 8.25c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.04-.38-1.99-1.23-.73-.66-1.23-1.47-1.37-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.16 1.75 2.67 4.23 3.74 1.65.71 2.31.77 3.14.65.51-.08 1.46-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z',
  instagram: 'M12 7.3A4.7 4.7 0 1 0 12 16.7 4.7 4.7 0 0 0 12 7.3Zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm4.9-8.95a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2ZM7.6 2h8.8A5.6 5.6 0 0 1 22 7.6v8.8a5.6 5.6 0 0 1-5.6 5.6H7.6A5.6 5.6 0 0 1 2 16.4V7.6A5.6 5.6 0 0 1 7.6 2Zm0 1.8A3.8 3.8 0 0 0 3.8 7.6v8.8a3.8 3.8 0 0 0 3.8 3.8h8.8a3.8 3.8 0 0 0 3.8-3.8V7.6a3.8 3.8 0 0 0-3.8-3.8H7.6Z',
  facebook: 'M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.69V4.14A22.6 22.6 0 0 0 14.32 4c-2.44 0-4.1 1.49-4.1 4.22v2.38H7.45v3.2h2.77V22h3.28Z',
  linkedin: 'M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM3 9.75h3.96V21H3V9.75Zm6.45 0h3.8v1.54h.05c.53-1 1.82-2.05 3.75-2.05 4 0 4.75 2.64 4.75 6.07V21h-3.96v-5.04c0-1.2-.02-2.75-1.67-2.75-1.68 0-1.93 1.31-1.93 2.66V21H9.45V9.75Z',
}

export function Footer() {
  const [booking0, setBooking0] = useState(false)
  const closeBooking = useCallback(() => setBooking0(false), [])
  const waText = `text=${encodeURIComponent(booking.greeting)}`
  const wa = booking.whatsapp ? `https://wa.me/${booking.whatsapp}?${waText}` : `https://api.whatsapp.com/send?${waText}`
  const socials = [['whatsapp', wa], ...Object.entries(site.social)].filter(([, href]) => href)
  const links = heroNav.filter((n) => n.target !== 'contact')
  const toTop = () => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })

  return (
    <footer className="fw" id="contact">
      <div className="fw-wrap">
        <div className="fw-cta">
          <div>
            <p className="fw-eye">{site.title}</p>
            <h2 className="fw-cta-t">{site.footerLead}<span>{site.footerRest}</span></h2>
          </div>
          <button type="button" className="fw-cta-btn" onClick={() => setBooking0(true)}>
            <span>{site.cta}</span>
            <span className="fw-cta-i" aria-hidden="true"><Arrow /></span>
          </button>
        </div>

        <div className="fw-grid">
          <div className="fw-brand">
            <p className="fw-name">{site.brand}</p>
            <p className="fw-muted">{site.qualifications}</p>
            <p className="fw-muted">{site.region}</p>
            <ul className="fw-social">
              {socials.map(([k, href]) => (
                <li key={k}>
                  <a href={href} target="_blank" rel="noreferrer" aria-label={k[0].toUpperCase() + k.slice(1)}>
                    <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path d={SOCIAL_ICONS[k]} fill="currentColor" /></svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav className="fw-col" aria-label="Footer">
            <p className="fw-k">Explore</p>
            {links.map((item) =>
              item.href ? (
                <a key={item.label} href={item.href}>{item.label}</a>
              ) : (
                <button key={item.label} type="button" onClick={() => goSection(item.target)}>{item.label}</button>
              ),
            )}
          </nav>

          <div className="fw-col">
            <p className="fw-k">Hospitals</p>
            {locations.items.map((l) => (
              <button key={l.name} type="button" onClick={() => goSection('locations')}>
                {l.name}
                <em>{l.city.replace(', Kerala', '')}</em>
              </button>
            ))}
          </div>

          <div className="fw-col">
            <p className="fw-k">Contact</p>
            <a href={wa} target="_blank" rel="noreferrer">WhatsApp</a>
            {site.email && <a href={`mailto:${site.email}`}>{site.email}</a>}
            {site.phone && <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>}
            <a href="#/international-patients">International enquiries</a>
          </div>
        </div>

        <div className="fw-base">
          <p>{site.copyright}</p>
          <p>{site.disclaimer}</p>
          <button type="button" className="fw-top" onClick={toTop}>
            Back to top <Arrow dir="up" />
          </button>
        </div>
      </div>
      {booking0 && <BookingModal onClose={closeBooking} />}
    </footer>
  )
}

