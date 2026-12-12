import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Arrow, PlusIcon } from '../components/Shell'
import BookingModal from '../components/BookingModal'
import { consultClick, goToRoute, prefersReducedMotion, scrollToId } from '../hooks'
import { aboutShowcase, areas, heroContent, images, locations, techShowcase, technology } from '../data/content'


function Hero() {
  const h = heroContent
  const rootRef = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return undefined
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      setReady(true)
      return undefined
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        setReady(entry.isIntersecting)
      },
      { threshold: 0.18, rootMargin: '0px 0px -12% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section ref={rootRef} className={`panel hv${ready ? ' is-ready' : ''}`} aria-labelledby="hero-title">
      <div className="hv-scene" aria-hidden="true">
        <div className="hv-depth">
          <img className="hv-bg hv-bg-far" src={h.background.src} alt="" decoding="async" />
          <img className="hv-bg hv-bg-near" src={h.background.src} alt="" fetchPriority="high" decoding="async" />
        </div>
        <span className="hv-shine hv-shine-a" />
        <span className="hv-shine hv-shine-b" />
        <span className="hv-pulse" />
      </div>
      <span className="hv-scrim" aria-hidden="true" />

      <div className="hv-inner">
        <div className="hv-mid">
          <div className="hv-copy">
            <h1 id="hero-title" className="hv-title">
              <span className="hv-mask"><span className="hv-mask-in">{h.title}</span></span>
            </h1>
            <p className="hv-role">
              <span className="hv-mask"><span className="hv-mask-in">{h.role}</span></span>
            </p>
            <p className="hv-quals hv-fade">{h.qualifications}</p>
          </div>
          <p className="hv-intro hv-fade">{h.intro}</p>
        </div>

        <div className="hv-bottom">
          <div className="hv-meta hv-pop" style={{ '--i': 0 }}>
            <div className="hv-metrics" role="list" aria-label="Practice highlights">
              <button type="button" className="hv-metric" onClick={() => scrollToId('locations')}>
                <span className="hv-metric-v">04</span>
                <span className="hv-metric-l">Hospital Locations</span>
              </button>
              <button type="button" className="hv-metric" onClick={() => scrollToId('about')}>
                <span className="hv-metric-v">MRCS</span>
                <span className="hv-metric-l">Edin · Super-Specialist</span>
              </button>
              <button type="button" className="hv-metric" onClick={() => scrollToId('technology')}>
                <span className="hv-metric-v">IONM</span>
                <span className="hv-metric-l">&amp; SPY Guided Care</span>
              </button>
            </div>
          </div>

          <div className="hv-bento hv-pop" style={{ '--i': 1 }} role="list" aria-label="Quick links">
            {h.bento.map((card) => (
              <button
                key={card.title}
                type="button"
                className="hv-bcard hv-bcard-feature"
                role="listitem"
                onClick={() => (card.route ? goToRoute(card.route) : scrollToId(card.target))}
              >
                <span className="hv-bcard-top">
                  <span className="hv-bcard-title">{card.title}</span>
                  <span className="hv-bcard-go" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="14" height="14">
                      <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </span>
                <span className="hv-bcard-desc">{card.text}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function AboutModal({ card, onClose, onAction }) {
  const closeRef = useRef(null)
  useEffect(() => {
    if (!card) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const t = window.setTimeout(() => closeRef.current?.focus(), 30)
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(t)
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [card, onClose])

  if (!card) return null
  const img = images[card.image]
  return createPortal(
    <div className="abm-wrap" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="abm" role="dialog" aria-modal="true" aria-labelledby="abm-title">
        <div className={`abm-media${card.glowArt ? ' is-art' : ''}`}>
          <img src={img.src} alt={img.alt} style={{ objectPosition: card.pos }} />
          <span className="abm-media-scrim" aria-hidden="true" />
          <span className="abm-pill">{card.pill}</span>
          <button ref={closeRef} type="button" className="abm-close" onClick={onClose} aria-label="Close details">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="abm-body">
          <h3 id="abm-title" className="abm-title">{card.title}</h3>
          <p className="abm-summary">{card.summary}</p>
          {card.highlights?.length > 0 && (
            <ul className="abm-list">
              {card.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}
          <div className="abm-foot">
            <button type="button" className="abm-cta" onClick={() => onAction(card)}>
              <span>{card.actionLabel || card.cta}</span>
              <span className="abm-cta-i"><Arrow /></span>
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

function About() {
  const a = aboutShowcase
  const rootRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [modalCard, setModalCard] = useState(null)
  const offerCards = a.offer.featuredIds
    .map((id) => a.cards.find((c) => c.id === id))
    .filter(Boolean)

  useEffect(() => {
    const el = rootRef.current
    if (!el) return undefined
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      setReady(true)
      return undefined
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        setReady(entry.isIntersecting)
      },
      { threshold: 0.14, rootMargin: '0px 0px -10% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const closeModal = useCallback(() => setModalCard(null), [])

  const handleAction = useCallback((card) => {
    setModalCard(null)
    if (card.actionRoute || card.route) {
      goToRoute(card.actionRoute || card.route)
    } else if ((card.actionTarget || card.target) === 'top') {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
    } else {
      scrollToId(card.actionTarget || card.target)
    }
  }, [])

  return (
    <section
      ref={rootRef}
      className={`panel about${ready ? ' is-ready' : ''}`}
      id="about"
      aria-labelledby="about-title"
    >
      <div className="ab-wrap">
        <div className="ab-showcase">
          <header className="ab-top">
            <p className="ab-eyebrow ab-rise" style={{ '--i': 0 }}>{a.eyebrow}</p>
            <div className="ab-top-grid">
              <h2 id="about-title" className="ab-title">
                {a.lines.map((l, i) => (
                  <span key={l.text} className={`ab-line ab-${l.tone}`}>
                    <span className="ab-mask">
                      <span className="ab-mask-in" style={{ '--i': i + 1 }}>{l.text}</span>
                    </span>
                  </span>
                ))}
              </h2>
              <p className="ab-lead ab-rise" style={{ '--i': 3 }}>{a.lead}</p>
            </div>
          </header>

          <div className="ab-main">
            <div className="ab-cols">
              <p className="ab-side ab-rise" style={{ '--i': 4 }}>{a.left}</p>
              <p className="ab-side ab-rise" style={{ '--i': 5 }}>{a.right}</p>
            </div>

            <figure className="ab-visual ab-visual-in">
              <div className="ab-visual-frame">
                <img
                  src={images[a.portrait.image].src}
                  alt={images[a.portrait.image].alt}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: a.portrait.pos }}
                />
                <span className="ab-visual-scrim" aria-hidden="true" />
              </div>
              <figcaption className="ab-visual-cap">
                <span className="ab-visual-name">{a.portrait.name}</span>
                <span className="ab-visual-role">{a.portrait.role}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="ab-offer">
          <div className="ab-offer-side" data-reveal="up">
            <h3 className="ab-offer-title">
              {a.offer.title}
              <span className="ab-offer-chev" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 5v14M6 13l6 6 6-6" />
                </svg>
              </span>
            </h3>
            <p className="ab-offer-note">{a.offer.note}</p>
          </div>

          <ul className="ab-offer-grid" aria-label="Practice focus">
            {offerCards.map((c, i) => {
              const featured = i === 0
              return (
                <li
                  key={c.id}
                  className="ab-offer-item"
                  data-reveal="up"
                  style={{ '--d': `${120 + i * 110}ms` }}
                >
                  <button
                    type="button"
                    className={`ab-offer-card${featured ? ' is-feature' : ''}`}
                    onClick={() => setModalCard(c)}
                  >
                    {featured ? (
                      <span className="ab-offer-hero">
                        <span className="ab-offer-badge" aria-hidden="true">
                          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M4.5 12a7.5 7.5 0 0 1 12.8-5.3" />
                            <path d="M19.5 12a7.5 7.5 0 0 1-12.8 5.3" />
                            <path d="M16.5 3.8V6.8H13.5" />
                            <path d="M7.5 20.2V17.2H10.5" />
                          </svg>
                        </span>
                        <span className="ab-offer-media" aria-hidden="false">
                          <svg className="ab-offer-shape" viewBox="0 0 400 360" preserveAspectRatio="none" aria-hidden="true">
                            <defs>
                              <clipPath id="ab-offer-notch">
                                {/* Reference silhouette: deep L-notch for badge, raised tab, right square cutout */}
                                <path d="
                                  M 0 78
                                  H 64
                                  C 78 78 84 72 84 58
                                  V 28
                                  C 84 16 92 10 104 10
                                  H 186
                                  C 196 10 202 6 202 0
                                  H 286
                                  C 292 0 296 4 296 10
                                  H 312
                                  C 324 10 330 16 330 28
                                  V 52
                                  C 330 64 338 72 350 72
                                  H 400
                                  V 336
                                  C 400 350 388 360 374 360
                                  H 26
                                  C 12 360 0 350 0 336
                                  Z
                                " />
                              </clipPath>
                              <linearGradient id="ab-offer-shade" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#6d28d9" stopOpacity="0.05" />
                                <stop offset="100%" stopColor="#2e1065" stopOpacity="0.5" />
                              </linearGradient>
                            </defs>
                            <image
                              href={images[c.pattern || c.image].src}
                              width="400"
                              height="360"
                              preserveAspectRatio="xMidYMid slice"
                              clipPath="url(#ab-offer-notch)"
                            />
                            <rect
                              width="400"
                              height="360"
                              fill="url(#ab-offer-shade)"
                              clipPath="url(#ab-offer-notch)"
                              pointerEvents="none"
                            />
                          </svg>
                          <span className="ab-offer-media-t">{c.featureLine || c.title}</span>
                        </span>
                      </span>
                    ) : (
                      <span className="ab-offer-heading">{c.title}</span>
                    )}
                    <span className="ab-offer-rule" aria-hidden="true" />
                    <span className="ab-offer-text">{c.summary}</span>
                    {!featured && Array.isArray(c.highlights) && c.highlights.length > 0 && (
                      <span className="ab-offer-points">
                        {c.highlights.map((h) => (
                          <span key={h} className="ab-offer-point">{h}</span>
                        ))}
                      </span>
                    )}
                    {!featured && (
                      <span className="ab-offer-go" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M7 17 17 7M9 7h8v8" />
                        </svg>
                      </span>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <AboutModal card={modalCard} onClose={closeModal} onAction={handleAction} />
    </section>
  )
}

/* ── Specialities: fanned arc carousel ───────────────────────────── */

const ARC_EASE_IN = (t) => 1 - Math.pow(1 - t, 3)

/** Geometry per breakpoint: card size, arc radius and angular step between cards. */
function arcGeometry(width) {
  if (width >= 1180) return { w: 316, h: 396, r: 760, step: 28, drag: 330 }
  if (width >= 860) return { w: 296, h: 370, r: 680, step: 28, drag: 300 }
  return { w: 262, h: 328, r: 410, step: 30, drag: 220 }
}

function wrapDelta(d, n) {
  let x = ((d % n) + n) % n
  if (x >= n / 2) x -= n
  return x
}

function arcCards() {
  return areas.cards.map((c) => {
    if (c.kind === 'area') {
      const a = areas.items.find((it) => it.id === c.id)
      return { ...c, title: a.title, list: a.list }
    }
    const t = technology.techs.find((it) => it.id === c.id)
    return { ...c, fullTitle: t.title, paragraphs: t.paragraphs, listLead: t.listLead, list: t.list, after: t.after }
  })
}

const ARC_CARDS = arcCards()

function CardArrow() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
      <path d="M5 12h13M13 6.5 18.5 12 13 17.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function AreaSheet({ card, onClose, returnFocus }) {
  const closeRef = useRef(null)
  const sheetRef = useRef(null)
  useEffect(() => {
    if (!card) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const t = window.setTimeout(() => closeRef.current?.focus(), 30)
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
        return
      }
      if (e.key !== 'Tab') return
      const f = [...sheetRef.current.querySelectorAll('a, button')]
      const i = f.indexOf(document.activeElement)
      if (e.shiftKey && i <= 0) {
        e.preventDefault()
        f[f.length - 1].focus()
      } else if (!e.shiftKey && i === f.length - 1) {
        e.preventDefault()
        f[0].focus()
      }
    }
    window.addEventListener('keydown', onKey)
    const back = returnFocus.current
    return () => {
      window.clearTimeout(t)
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      back?.focus?.({ preventScroll: true })
    }
  }, [card, onClose, returnFocus])

  if (!card) return null
  const img = images[card.image]
  return createPortal(
    <div className="sheet-wrap" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sheet" ref={sheetRef} role="dialog" aria-modal="true" aria-labelledby="sheet-title">
        <div className={`sheet-media ${card.studio ? 'is-studio' : ''}`}>
          <img src={img.src} alt="" />
          <span className="sheet-media-tag">{card.subtitle}</span>
        </div>
        <div className="sheet-body">
          <button ref={closeRef} type="button" className="sheet-close" onClick={onClose} aria-label="Close details">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
          <p className="sheet-k">{card.kind === 'area' ? areas.tag : technology.tag}</p>
          <h3 id="sheet-title" className="sheet-title">{card.fullTitle || card.title}</h3>
          {card.paragraphs?.map((p) => (
            <p key={p} className="sheet-p">{p}</p>
          ))}
          {card.listLead && <p className="sheet-p sheet-lead">{card.listLead}</p>}
          {card.list?.length > 0 && (
            <ul className="sheet-list">
              {card.list.map((li) => (
                <li key={li}>{li}</li>
              ))}
            </ul>
          )}
          {card.after?.map((p) => (
            <p key={p} className="sheet-p">{p}</p>
          ))}
          <a
            className="sheet-cta"
            href="#/"
            onClick={(e) => {
              onClose()
              consultClick(e)
            }}
          >
            <span>{heroContent.cta}</span>
            <PlusIcon />
          </a>
        </div>
      </div>
    </div>,
    document.body,
  )
}

function createArcEngine({ n, stage, section, cards, onActive, reduced }) {
  const s = {
    pos: 0, vel: 0, target: 0,
    reveal: reduced ? 1 : 0, revealStart: 0, revealing: false, revealDir: 1,
    mode: reduced ? 'idle' : 'pre', revTarget: 1, revVel: 0, op: reduced ? 1 : 0,
    drag: null, geo: arcGeometry(stage.clientWidth || 1440), raf: 0, active: 0, last: undefined, suppressUntil: 0, pendingTap: -1,
  }

  const render = () => {
    const { r, step } = s.geo
    const rv = ARC_EASE_IN(Math.min(1, s.reveal))
    const e = Math.min(1, s.reveal)
    // dir 1: clustered + tucked down (scroll-down entry / fold-back). dir -1: wider + lifted (scroll-up entry from below).
    const spread = s.revealDir < 0 ? 1 + (1 - e) * 0.22 : 0.62 + 0.38 * rv
    for (let i = 0; i < n; i++) {
      const el = cards[i]
      if (!el) continue
      const d = wrapDelta(i - s.pos, n)
      const ad = Math.abs(d)
      const theta = (d * step * spread * Math.PI) / 180
      const x = r * Math.sin(theta)
      const y = r * (1 - Math.cos(theta)) + (1 - rv) * 70 * s.revealDir
      const rot = (theta * 180) / Math.PI
      const scale = 1 - Math.min(ad, 3) * 0.04
      const fade = ad <= 2.25 ? 1 : Math.max(0, 1 - (ad - 2.25) / 0.55)
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(3)}deg) scale(${scale.toFixed(4)})`
      el.style.opacity = (fade * s.op).toFixed(3)
      el.style.zIndex = String(100 - Math.round(ad * 10))
      el.style.pointerEvents = fade < 0.5 ? 'none' : ''
      el.dataset.slot = ad < 0.5 ? 'center' : 'side'
    }
    const idx = ((Math.round(s.pos) % n) + n) % n
    if (idx !== s.active) {
      s.active = idx
      onActive(idx)
    }
  }

  const tick = (now) => {
    const dt = Math.min(0.034, (now - (s.last ?? now)) / 1000)
    s.last = now
    let busy = false
    if (s.revealing) {
      s.reveal = Math.max(0, Math.min(1, (now - s.revealStart) / 1150))
      if (s.reveal < 1) busy = true
      else {
        s.revealing = false
        s.mode = 'open'
      }
    } else if (s.mode === 'fold' || s.mode === 'return') {
      // Damped spring toward the scroll-driven fold target (or back to fully open).
      const goal = s.mode === 'fold' ? s.revTarget : 1
      const acc = 170 * (goal - s.reveal) - 26 * s.revVel
      s.revVel += acc * dt
      s.reveal += s.revVel * dt
      if (Math.abs(goal - s.reveal) < 0.001 && Math.abs(s.revVel) < 0.001) {
        s.reveal = goal
        s.revVel = 0
        if (s.mode === 'return') s.mode = 'open'
      } else busy = true
    }
    // Opacity: fades in with the entry reveal; stays fully visible while folding.
    const opGoal = s.mode === 'pre' ? 0 : s.mode === 'entry' ? Math.min(1, Math.max(0, s.reveal) * 1.6) : 1
    if (s.mode === 'entry' || s.revealing) s.op = opGoal
    else if (Math.abs(opGoal - s.op) > 0.001) {
      s.op += (opGoal - s.op) * Math.min(1, dt * 9)
      if (Math.abs(opGoal - s.op) < 0.004) s.op = opGoal
      else busy = true
    }
    if (s.drag?.moved) busy = true
    else if (!s.drag) {
      // Damped spring toward the target slot.
      const acc = 150 * (s.target - s.pos) - 23 * s.vel
      s.vel += acc * dt
      s.pos += s.vel * dt
      if (Math.abs(s.target - s.pos) < 0.0006 && Math.abs(s.vel) < 0.0006) {
        s.pos = s.target
        s.vel = 0
      } else busy = true
    }
    render()
    if (busy) s.raf = requestAnimationFrame(tick)
    else {
      s.raf = 0
      s.last = undefined
    }
  }

  const kick = () => {
    if (reduced) {
      s.pos = s.target
      s.vel = 0
      s.reveal = 1
      render()
      return
    }
    if (!s.raf) s.raf = requestAnimationFrame(tick)
  }

  const api = {
    render,
    setGeometry() {
      s.geo = arcGeometry(stage.clientWidth)
      stage.style.setProperty('--cw', `${s.geo.w}px`)
      stage.style.setProperty('--ch', `${s.geo.h}px`)
      render()
    },
    reveal(dir = 1) {
      section.classList.add('is-revealed')
      if (reduced) {
        s.reveal = 1
        render()
        return
      }
      if (s.mode === 'entry' || s.mode === 'open') return
      if (s.mode === 'fold') {
        // Came back into the focal zone: glide back to the full fan.
        s.mode = 'return'
        s.revealing = false
        kick()
        return
      }
      s.revealDir = dir
      s.mode = 'entry'
      s.op = 0
      s.revealing = true
      s.revealStart = performance.now() + 120
      kick()
    },
    /** Put the cards back in their clustered pre-fan state (only ever called while the section is off-screen). */
    resetReveal() {
      if (reduced) return
      s.revealing = false
      s.reveal = 0
      s.revVel = 0
      s.mode = 'pre'
      s.op = 0
      section.classList.remove('is-revealed')
      render()
    },
    /** Scroll-up fold: t = 0 fully fanned … 1 fully folded back into the lower cluster. */
    fold(t) {
      if (reduced) return
      if (s.mode === 'pre') return
      if (s.mode === 'entry') {
        if (t <= 0) return
        s.revealing = false
      }
      s.revealDir = 1
      s.mode = 'fold'
      s.revTarget = 1 - Math.max(0, Math.min(1, t))
      kick()
    },
    unfold() {
      if (reduced) return
      if (s.mode !== 'fold') return
      s.mode = 'return'
      kick()
    },
    isFolded: () => s.mode === 'fold',
    goBy(d) {
      s.target = Math.round(s.target) + d
      kick()
    },
    goTo(i) {
      s.target = Math.round(s.pos) + Math.round(wrapDelta(i - s.pos, n))
      kick()
    },
    isCenter: (i) => Math.abs(wrapDelta(i - s.pos, n)) < 0.5,
    clickSuppressed: () => performance.now() < s.suppressUntil,
    down(e) {
      if (e.button !== 0) return
      const cardEl = e.target.closest?.('.arc-card')
      s.drag = {
        x0: e.clientX, y0: e.clientY, pos0: s.pos, lastX: e.clientX, lastT: performance.now(), v: 0, moved: false, id: e.pointerId,
        card: cardEl ? cards.indexOf(cardEl) : -1, far: 0, type: e.pointerType,
      }
    },
    move(e) {
      const d = s.drag
      if (!d || d.id !== e.pointerId) return
      d.far = Math.max(d.far, Math.hypot(e.clientX - d.x0, e.clientY - d.y0))
      const dx = e.clientX - d.x0
      if (!d.moved) {
        if (Math.abs(dx) < 7) return
        if (Math.abs(e.clientY - d.y0) > Math.abs(dx)) {
          s.drag = null
          return
        }
        d.moved = true
        d.pos0 = s.pos + 7 * Math.sign(dx) / s.geo.drag
        stage.setPointerCapture?.(e.pointerId)
        stage.classList.add('is-dragging')
        s.vel = 0
        kick()
      }
      const now = performance.now()
      const inst = -(e.clientX - d.lastX) / s.geo.drag / Math.max(0.008, (now - d.lastT) / 1000)
      d.v = d.v * 0.6 + inst * 0.4
      d.lastX = e.clientX
      d.lastT = now
      s.pos = d.pos0 - dx / s.geo.drag
      s.target = s.pos
    },
    up(e) {
      const d = s.drag
      if (!d || d.id !== e.pointerId) return
      s.drag = null
      stage.classList.remove('is-dragging')
      d.far = Math.max(d.far, Math.hypot(e.clientX - d.x0, e.clientY - d.y0))
      if (!d.moved) {
        // A press that never became a drag is a click/tap on the card that was pressed,
        // even if the pointer drifted a few pixels or slipped onto a neighbouring card.
        const tol = d.type === 'touch' ? 10 : 8
        if (e.type !== 'pointercancel' && d.card >= 0 && d.far <= tol) s.pendingTap = d.card
        return
      }
      s.suppressUntil = performance.now() + 250
      const v = performance.now() - d.lastT > 90 ? 0 : d.v
      s.target = Math.round(s.pos + Math.max(-2.2, Math.min(2.2, v * 0.22)))
      s.vel = Math.max(-9, Math.min(9, v))
      kick()
    },
    /** Returns the card index of a pending tap (once), or -1. */
    takeTap() {
      const i = s.pendingTap ?? -1
      s.pendingTap = -1
      return i
    },
    destroy() {
      cancelAnimationFrame(s.raf)
      s.raf = 0
    },
  }
  return api
}

function Areas() {
  const n = ARC_CARDS.length
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const cardRefs = useRef([])
  const returnFocus = useRef(null)
  const engine = useRef(null)
  const [active, setActive] = useState(0)
  const [sheet, setSheet] = useState(null)

  useEffect(() => {
    const reduced = prefersReducedMotion()
    const eng = createArcEngine({ n, stage: stageRef.current, section: sectionRef.current, cards: cardRefs.current, onActive: setActive, reduced })
    engine.current = eng
    eng.setGeometry()
    const ro = new ResizeObserver(() => eng.setGeometry())
    ro.observe(stageRef.current)
    let io
    let cleanupScroll = () => {}
    if (reduced || !('IntersectionObserver' in window)) eng.reveal()
    else {
      const sheetOpen = () => !!document.querySelector('.sheet-wrap')
      io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting && e.intersectionRatio >= 0.18) {
            eng.reveal(e.boundingClientRect.top < 0 ? -1 : 1)
          } else if (!e.isIntersecting || e.intersectionRatio === 0) {
            // (a section sitting exactly at the viewport's bottom edge can report isIntersecting with ratio 0)
            if (!sheetOpen()) eng.resetReveal()
          }
        },
        { threshold: [0, 0.18] },
      )
      io.observe(sectionRef.current)

      // Scroll-up fold-back: as the user scrolls up and the section slides down out of the
      // focal zone toward the bottom of the viewport, fold the cards back into the cluster.
      let raf = 0
      let lastY = window.scrollY
      let dir = 0
      const update = () => {
        raf = 0
        if (sheetOpen()) return
        const y = window.scrollY
        if (y < lastY - 1) dir = -1
        else if (y > lastY + 1) dir = 1
        lastY = y
        const r = sectionRef.current.getBoundingClientRect()
        const vh = window.innerHeight
        if (r.bottom <= 0 || r.top >= vh) {
          if (!sheetOpen()) eng.resetReveal()
          return
        }
        const start = vh * 0.2
        const end = vh * 0.8
        if (dir < 0 && r.top > start) {
          eng.fold((r.top - start) / (end - start))
        } else if (dir > 0 || r.top <= start) {
          eng.unfold()
        }
      }
      const onScroll = () => {
        if (!raf) raf = requestAnimationFrame(update)
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      cleanupScroll = () => {
        window.removeEventListener('scroll', onScroll)
        cancelAnimationFrame(raf)
      }
    }
    return () => {
      cleanupScroll()
      ro.disconnect()
      io?.disconnect()
      eng.destroy()
      engine.current = null
    }
  }, [n])

  const goBy = (d) => engine.current?.goBy(d)

  // Auto-rotation: advance exactly one card every 2s while the carousel is idle and on screen.
  const auto = useRef({ hover: false, down: false, inView: false, last: 0 })
  const resetAuto = () => { auto.current.last = performance.now() }
  useEffect(() => {
    if (prefersReducedMotion() || !('IntersectionObserver' in window)) return undefined
    const a = auto.current
    a.last = performance.now()
    const io = new IntersectionObserver(([e]) => { a.inView = e.isIntersecting && e.intersectionRatio >= 0.35 }, { threshold: [0, 0.35, 0.6] })
    io.observe(stageRef.current)
    const id = window.setInterval(() => {
      if (a.hover || a.down || document.hidden || !a.inView) { a.last = performance.now(); return }
      if (document.querySelector('.sheet-wrap')) { a.last = performance.now(); return }
      if (performance.now() - a.last < 2000) return
      a.last = performance.now()
      engine.current?.goBy(1)
    }, 200)
    return () => { io.disconnect(); window.clearInterval(id) }
  }, [])

  const activate = (i, focusEl) => {
    const eng = engine.current
    if (!eng || eng.clickSuppressed()) return
    if (eng.isCenter(i)) {
      returnFocus.current = focusEl
      setSheet(ARC_CARDS[i])
    } else eng.goTo(i)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goBy(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goBy(-1)
    }
  }

  const closeSheet = useCallback(() => { auto.current.last = performance.now(); setSheet(null) }, [])

  return (
    <section className="panel arc" id="areas" aria-labelledby="areas-title" ref={sectionRef}>
      <div className="arc-head">
        <p className="arc-tag">{areas.tag}</p>
        <h2 id="areas-title" className="arc-title">
          {areas.titleLines.map((l) => (
            <span key={l} className="arc-title-line">{l}</span>
          ))}
        </h2>
        <div
          className="arc-nav"
          onPointerEnter={(e) => { if (e.pointerType === 'mouse') auto.current.hover = true }}
          onPointerLeave={(e) => { if (e.pointerType === 'mouse') { auto.current.hover = false; resetAuto() } }}
        >
          <button type="button" className="arc-btn" onClick={() => { resetAuto(); goBy(-1) }} aria-label="Previous speciality" aria-controls="arc-stage">
            <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true">
              <path d="M19 12H6M11 6.5 5.5 12 11 17.5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button type="button" className="arc-btn" onClick={() => { resetAuto(); goBy(1) }} aria-label="Next speciality" aria-controls="arc-stage">
            <CardArrow />
          </button>
        </div>
      </div>

      <div
        id="arc-stage"
        className="arc-stage"
        ref={stageRef}
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label={`${areas.tag}. Use the left and right arrow keys to browse.`}
        onKeyDown={(e) => { resetAuto(); onKeyDown(e) }}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') auto.current.hover = true }}
        onPointerLeave={(e) => { if (e.pointerType === 'mouse') { auto.current.hover = false; resetAuto() } }}
        onPointerDown={(e) => { auto.current.down = true; resetAuto(); engine.current?.down(e) }}
        onPointerMove={(e) => engine.current?.move(e)}
        onPointerUp={(e) => { auto.current.down = false; resetAuto(); engine.current?.up(e) }}
        onPointerCancel={(e) => { auto.current.down = false; resetAuto(); engine.current?.up(e) }}
        onClick={(e) => {
          const eng = engine.current
          if (!eng) return
          const tapped = eng.takeTap()
          if (tapped >= 0) {
            activate(tapped, cardRefs.current[tapped] || null)
            return
          }
          // Keyboard activation (Enter/Space) arrives as a click with detail 0.
          const cardEl = e.detail === 0 ? e.target.closest?.('.arc-card') : null
          if (cardEl) activate(cardRefs.current.indexOf(cardEl), cardEl)
        }}
      >
        {ARC_CARDS.map((c, i) => {
          const img = images[c.image]
          const isActive = i === active
          return (
            <div
              key={c.id}
              ref={(el) => (cardRefs.current[i] = el)}
              className={`arc-card ${isActive ? 'is-active' : ''}`}
              role="button"
              aria-roledescription="slide"
              aria-label={isActive ? `${c.title}, ${i + 1} of ${n}. Open details` : `${c.title}, ${i + 1} of ${n}. Show this speciality`}
              tabIndex={isActive ? 0 : -1}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  e.stopPropagation()
                  activate(i, e.currentTarget)
                }
              }}
            >
              <div className="arc-inner">
                <div className={`arc-media ${c.studio ? 'is-studio' : ''}`}>
                  <img src={img.src} alt={img.alt} draggable="false" loading={i < 3 ? 'eager' : 'lazy'} />
                </div>
                <div className="arc-pill">
                  <span className="arc-pill-txt">
                    <span className="arc-pill-t">{c.title}</span>
                    <span className="arc-pill-x">{c.subtitle}</span>
                  </span>
                  <span className="arc-go" aria-hidden="true">
                    <CardArrow />
                  </span>
                </div>
              </div>
            </div>
          )
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {ARC_CARDS[active].title}, {active + 1} of {n}
      </p>

      <AreaSheet card={sheet} onClose={closeSheet} returnFocus={returnFocus} />
    </section>
  )
}

/* ── Technology: process after story ── */

function Capabilities({ t }) {
  const p = t.process

  const img = images[p.image]

  return (
    <div className="ps" id="tech-capabilities">
      <header className="ps-head">
        <div data-reveal="up">
          <p className="ps-eye">{p.eyebrow}</p>
          <h3 className="ps-title">
            <span>{p.titleLead}</span>
            <span className="ps-title-b">{p.titleRest}</span>
          </h3>
        </div>
        <p className="ps-intro" data-reveal="up" style={{ '--d': '120ms' }}>{p.intro}</p>
      </header>

      <ol className="ps-bars" data-reveal>
          {p.steps.map((s, i) => (
            <li key={s.no} className="ps-bar" style={{ '--i': i }}>
              <div className="ps-bar-copy">
                <h4 className="ps-bar-t">{s.title}</h4>
                <p className="ps-bar-x">{s.text}</p>
              </div>
              <span className="ps-bar-n">{s.no}</span>
            </li>
          ))}
      </ol>
      <figure className="ps-figure" data-reveal="up" style={{ '--d': '200ms' }}>
        <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
      </figure>
    </div>
  )
}

function Technology() {
  const t = techShowcase
  const band = t.band
  const pattern = images[band.pattern]
  const [active, setActive] = useState(0)

  return (
    <section className="panel tech" id="technology" aria-labelledby="tech-title">
      <div className="tc-wrap">
        <div className="tp-stage" data-reveal>
          <div className="tp-stage-top" aria-hidden="true">
            <img className="tp-stage-bg" src={pattern.src} alt="" loading="lazy" decoding="async" />
            <span className="tp-stage-veil" />
            <span className="tp-stage-lines" />
            <span className="tp-stage-swoosh" />
          </div>

          <div className="tp-stage-bottom" aria-hidden="true" />

          <div className="tp-band">
            <div className="tp-band-body">
              {band.items.map((item, i) => (
                <article
                  key={item.no}
                  className={`tp-band-col${active === i ? ' is-on' : ''}`}
                  onMouseEnter={() => setActive(i)}
                >
                  <p className="tp-band-n">{item.no}</p>
                  <h3 className="tp-band-t">{item.title}</h3>
                  <p className="tp-band-x">{item.text}</p>
                </article>
              ))}
            </div>
            <div className="tp-band-bar" aria-hidden="true" />
          </div>

          <h2 id="tech-title" className="tp-stage-title">
            {band.footerTitle}
          </h2>
        </div>

        <Capabilities t={t} />
      </div>
    </section>
  )
}

const LT_TONES = ['light', 'brand', 'dark', 'lav']

function Locations() {
  const items = locations.items
  const mapUrl = (l) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${l.name}, ${l.city}`)}`
  const [bookIdx, setBookIdx] = useState(null)
  const closeBooking = useCallback(() => setBookIdx(null), [])

  return (
    <section className="panel lt" id="locations" aria-labelledby="locs-title">
      <div className="lt-wrap">
        <header className="lt-head">
          <h2 id="locs-title" className="lt-title" data-reveal="up">
            <span>{locations.titleLead}</span> <span className="lt-title-b">{locations.titleRest}</span>
          </h2>
          <p className="lt-intro" data-reveal="up" style={{ '--d': '120ms' }}>{locations.intro}</p>
        </header>

        <ol className="lt-list">
          {items.map((l, i) => (
            <li key={l.name} className="lt-item" data-tone={LT_TONES[i % LT_TONES.length]} data-reveal="up" style={{ '--d': `${i * 90}ms` }}>
              <article className="lt-ticket">
                <div className="lt-label"><span>{l.label}</span></div>
                <ul className="lt-points">
                  {l.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <div className="lt-side"><span>{l.side}</span></div>
                <div className="lt-stub">
                  <h3 className="lt-name">{l.name}</h3>
                  <p className="lt-city">{l.city}</p>
                  <div className="lt-actions">
                    <button type="button" className="lt-book" onClick={() => setBookIdx(i)}>
                      <span>{locations.bookCta}</span>
                      <span className="lt-book-i" aria-hidden="true">
                        <svg viewBox="0 0 24 24" width="15" height="15"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      </span>
                    </button>
                    <a className="lt-map" href={mapUrl(l)} target="_blank" rel="noreferrer">
                      <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" fill="none" stroke="currentColor" strokeWidth="1.8" /><circle cx="12" cy="10" r="2.3" fill="currentColor" /></svg>
                      {locations.mapCta}
                    </a>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>

        <p className="lt-note" data-reveal>{locations.note}</p>
      </div>
      {bookIdx !== null && <BookingModal hospitalIndex={bookIdx} onClose={closeBooking} />}
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Technology />
      <Areas />
      <Locations />
    </>
  )
}
