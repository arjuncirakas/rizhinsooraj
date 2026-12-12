import { useCallback, useEffect, useRef, useState } from 'react'
import BookingModal from '../components/BookingModal'
import { booking, heroContent, images, international as copy } from '../data/content'
import { prefersReducedMotion, scrollToId } from '../hooks'

const waLink = (text) => {
  const q = `text=${encodeURIComponent(text)}`
  return booking.whatsapp ? `https://wa.me/${booking.whatsapp}?${q}` : `https://api.whatsapp.com/send?${q}`
}

function GoIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function IpHero({ onBook }) {
  const rootRef = useRef(null)
  const [ready, setReady] = useState(() => prefersReducedMotion())

  useEffect(() => {
    const el = rootRef.current
    if (!el || prefersReducedMotion() || !('IntersectionObserver' in window)) return undefined
    const io = new IntersectionObserver(([entry]) => setReady(entry.isIntersecting), {
      threshold: 0.18,
      rootMargin: '0px 0px -12% 0px',
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const bg = heroContent.background

  return (
    <section ref={rootRef} className={`panel hv ip-hv${ready ? ' is-ready' : ''}`} aria-labelledby="ip-title">
      <div className="hv-scene" aria-hidden="true">
        <div className="hv-depth">
          <img className="hv-bg hv-bg-far" src={bg.src} alt="" decoding="async" />
          <img className="hv-bg hv-bg-near" src={bg.src} alt="" fetchPriority="high" decoding="async" />
        </div>
        <span className="hv-shine hv-shine-a" />
        <span className="hv-shine hv-shine-b" />
        <span className="hv-pulse" />
      </div>
      <span className="hv-scrim" aria-hidden="true" />

      <div className="hv-inner">
        <div className="hv-mid">
          <div className="hv-copy">
            <h1 id="ip-title" className="hv-title">
              <span className="hv-mask"><span className="hv-mask-in">International</span></span>
              <span className="hv-mask"><span className="hv-mask-in">Patients</span></span>
            </h1>
            <p className="hv-role">
              <span className="hv-mask"><span className="hv-mask-in">{copy.subtitle}</span></span>
            </p>
            <p className="hv-quals hv-fade">{copy.focus}</p>
          </div>
          <p className="hv-intro hv-fade ip-hv-intro">{copy.paragraphs[0]}</p>
        </div>

        <div className="hv-bottom">
          <div className="hv-meta hv-pop" style={{ '--i': 0 }}>
            <div className="hv-metrics" role="list" aria-label="On this page">
              {copy.heroLinks.map((m) => (
                <button key={m.target} type="button" className="hv-metric" role="listitem" onClick={() => scrollToId(m.target)}>
                  <span className="hv-metric-v">{m.value}</span>
                  <span className="hv-metric-l">{m.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="hv-bento hv-pop" style={{ '--i': 1 }}>
            <button type="button" className="hv-bcard hv-bcard-feature" onClick={onBook}>
              <span className="hv-bcard-top">
                <span className="hv-bcard-title">{copy.bookCta}</span>
                <span className="hv-bcard-go" aria-hidden="true"><GoIcon /></span>
              </span>
              <span className="hv-bcard-desc">{copy.paragraphs[1]}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function Journey() {
  const img = images.intlWelcome
  return (
    <section className="panel ip-journey" id="ip-journey" aria-labelledby="journey-title">
      <div className="ps ps--six">
        <header className="ps-head">
          <div data-reveal="up">
            <p className="ps-eye">{copy.journeyTag}</p>
            <h2 id="journey-title" className="ps-title">
              <span>{copy.journeyTitleLead}</span>
              <span>{copy.journeyTitleRest}</span>
            </h2>
          </div>
        </header>

        <ol className="ps-bars" data-reveal>
          {copy.journey.map((s, i) => (
            <li key={s.no} className="ps-bar" style={{ '--i': i }}>
              <div className="ps-bar-copy">
                <h3 className="ps-bar-t">{s.title}</h3>
                <p className="ps-bar-x">{s.text}</p>
              </div>
              <span className="ps-bar-n">{s.no.padStart(2, '0')}</span>
            </li>
          ))}
        </ol>

        <figure className="ps-figure ps-figure--photo" data-reveal="up" style={{ '--d': '200ms' }}>
          <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
        </figure>
      </div>
    </section>
  )
}

function Prepare({ onBook }) {
  const tickets = [
    {
      tone: 'light',
      label: copy.documentsLabel,
      side: copy.documentsTag,
      points: copy.documents,
      cols: true,
      name: copy.documentsTag,
      sub: copy.documentsNote,
      action: (
        <a className="lt-book" href={waLink(copy.documentsMessage)} target="_blank" rel="noreferrer">
          <span>{copy.documentsCta}</span>
          <span className="lt-book-i" aria-hidden="true"><GoIcon /></span>
        </a>
      ),
    },
    {
      tone: 'brand',
      label: copy.planningLabel,
      side: copy.planningTag,
      points: copy.planning,
      name: copy.planningTag,
      sub: copy.planningNote,
      action: (
        <button type="button" className="lt-book" onClick={onBook}>
          <span>{copy.bookCta}</span>
          <span className="lt-book-i" aria-hidden="true"><GoIcon /></span>
        </button>
      ),
    },
  ]

  return (
    <section className="panel lt ip-prep" id="ip-docs" aria-labelledby="prep-title">
      <div className="lt-wrap">
        <header className="lt-head">
          <h2 id="prep-title" className="lt-title" data-reveal="up">
            <span>{copy.prepTitleLead}</span> <span className="lt-title-b">{copy.prepTitleRest}</span>
          </h2>
        </header>

        <ol className="lt-list">
          {tickets.map((t, i) => (
            <li key={t.label} id={i === 1 ? 'ip-plan' : undefined} className="lt-item" data-tone={t.tone} data-reveal="up" style={{ '--d': `${i * 110}ms` }}>
              <article className="lt-ticket">
                <div className="lt-label"><span>{t.label}</span></div>
                <ul className={`lt-points${t.cols ? ' lt-points--cols' : ''}`}>
                  {t.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
                <div className="lt-side"><span>{t.side}</span></div>
                <div className="lt-stub">
                  <h3 className="lt-name">{t.name}</h3>
                  <p className="lt-city">{t.sub}</p>
                  <div className="lt-actions">{t.action}</div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Contact({ onBook }) {
  const pattern = images.heroBackdrop
  const email = copy.contacts.find((c) => c.label === 'Email')
  const items = [
    {
      no: '01',
      title: 'WhatsApp',
      text: copy.contactLead,
      action: <a className="ip-band-btn" href={waLink(copy.contactMessage)} target="_blank" rel="noreferrer">Message on WhatsApp <GoIcon /></a>,
    },
    {
      no: '02',
      title: 'Email',
      text: email.value,
      action: copy.email ? <a className="ip-band-btn" href={`mailto:${copy.email}`}>Send an email <GoIcon /></a> : null,
    },
    {
      no: '03',
      title: copy.bookCta,
      text: copy.closing,
      action: <button type="button" className="ip-band-btn" onClick={onBook}>Book now <GoIcon /></button>,
    },
  ]

  return (
    <section className="panel tech ip-contact" id="ip-contact" aria-labelledby="contact-title">
      <div className="tp-stage" data-reveal>
        <div className="tp-stage-top" aria-hidden="true">
          <img className="tp-stage-bg" src={pattern.src} alt="" />
          <span className="tp-stage-veil" />
          <span className="tp-stage-lines" />
          <span className="tp-stage-swoosh" />
        </div>
        <div className="tp-band">
          <div className="tp-band-body">
            {items.map((it) => (
              <article key={it.no} className="tp-band-col">
                <p className="tp-band-n">{it.no}</p>
                <h3 className="tp-band-t">{it.title}</h3>
                <p className="tp-band-x">{it.text}</p>
                {it.action}
              </article>
            ))}
          </div>
          <div className="tp-band-bar" aria-hidden="true" />
        </div>
        <h2 id="contact-title" className="tp-stage-title">{copy.contactTag}</h2>
      </div>
    </section>
  )
}

export default function International() {
  const [booking0, setBooking0] = useState(false)
  const openBooking = useCallback(() => setBooking0(true), [])
  const closeBooking = useCallback(() => setBooking0(false), [])

  return (
    <>
      <IpHero onBook={openBooking} />
      <Journey />
      <Prepare onBook={openBooking} />
      <Contact onBook={openBooking} />
      {booking0 && <BookingModal onClose={closeBooking} />}
    </>
  )
}
