import { useCallback, useEffect, useRef, useState } from 'react'
import BookingModal from '../components/BookingModal'
import ContactBars, { ContactIcon } from '../components/ContactBars'
import { contactSteps, doctorContact, heroContent, images, international as copy } from '../data/content'
import { prefersReducedMotion, scrollToId } from '../hooks'

const waLink = (text) => `https://wa.me/${doctorContact.whatsapp}?text=${encodeURIComponent(text)}`

function GoIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function QaArrow() {
  return (
    <svg className="hv-qa-go" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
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
        </div>

        <div className="hv-bottom">
          <div className="hv-meta hv-meta--qa hv-pop" style={{ '--i': 0 }}>
            <div className="hv-metrics hv-metrics--two" role="list" aria-label="Quick actions">
              <button type="button" className="hv-metric hv-qa" role="listitem" onClick={() => scrollToId('ip-journey')}>
                <span className="hv-qa-k">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M4 19h4v-5h4V9h4V5h4" />
                  </svg>
                  Treatment Journey
                </span>
                <span className="hv-qa-v">06 Steps <QaArrow /></span>
              </button>
              <a
                href={waLink(copy.contactMessage)}
                target="_blank"
                rel="noreferrer"
                className="hv-metric hv-qa"
                role="listitem"
                aria-label={`WhatsApp enquiry: ${doctorContact.phoneLabel}`}
              >
                <span className="hv-qa-k"><ContactIcon name="whatsapp" size={14} /> WhatsApp Enquiry</span>
                <span className="hv-qa-v">{doctorContact.phoneLabel} <QaArrow /></span>
              </a>
            </div>
          </div>

          <div className="hv-bento hv-pop" style={{ '--i': 1 }}>
            <button type="button" className="hv-bcard hv-bcard-feature" onClick={onBook}>
              <span className="hv-bcard-top">
                <span className="hv-bcard-title">{copy.bookCta}</span>
                <span className="hv-bcard-go" aria-hidden="true"><GoIcon /></span>
              </span>
              <span className="hv-bcard-desc">{copy.bookText}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function JourneyMarquee() {
  const steps = copy.journey
  const total = String(steps.length).padStart(2, '0')
  const group = (hidden) => (
    <div className="jm-group" aria-hidden={hidden || undefined}>
      {[...steps, ...steps].map((s, i) => (
        <article key={`${s.no}-${i}`} className="jm-card" data-tone={Number(s.no) - 1}>
          <div className="jm-top">
            <span className="jm-no">{s.no}</span>
            <span className="jm-of">Step {s.no} / {total}</span>
          </div>
          <div className="jm-body">
            <h3 className="jm-t">{s.title}</h3>
            <p className="jm-x">{s.text}</p>
          </div>
        </article>
      ))}
    </div>
  )
  return (
    <section className="panel jm" id="ip-journey" aria-labelledby="jm-title">
      <header className="jm-head">
        <p className="ps-eye">{copy.journeyTag}</p>
        <h2 id="jm-title" className="ps-title">
          <span>{copy.journeyTitleLead}</span> <span className="ps-title-b">{copy.journeyTitleRest}</span>
        </h2>
      </header>
      <div className="jm-viewport">
        <div className="jm-track">
          {group(false)}
          {group(true)}
        </div>
      </div>
    </section>
  )
}

/* Journey section — commented out. To restore: remove this block comment and the matching one at its use below.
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
              <div className="ps-bar-hit">
                <div className="ps-bar-copy">
                  <h3 className="ps-bar-t">{s.title}</h3>
                  <p className="ps-bar-x">{s.text}</p>
                </div>
                <span className="ps-bar-n">{s.no}</span>
              </div>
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
*/

function Prepare({ onBook }) {
  const tickets = [
    {
      tone: 'light',
      label: copy.documentsLabel,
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
                <div className="lt-side"><span>{t.name}</span></div>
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

function Contact() {
  const img = images.processDoctor
  const steps = contactSteps({
    waText: copy.contactMessage,
    phoneNote: 'Consultation scheduling from abroad',
    emailNote: 'Send records and detailed reports',
  })

  return (
    <section className="panel ip-contact" id="ip-contact" aria-labelledby="contact-title">
      <div className="ps">
        <header className="ps-head">
          <div data-reveal="up">
            <p className="ps-eye">{copy.contactTag}</p>
            <h2 id="contact-title" className="ps-title">
              <span>{copy.contactTitleLead}</span>
              <span className="ps-title-b">{copy.contactTitleRest}</span>
            </h2>
          </div>
          <p className="ps-intro" data-reveal="up" style={{ '--d': '120ms' }}>{copy.contactLead}</p>
        </header>
        <ContactBars steps={steps} heading="h3" />
        <figure className="ps-figure">
          <img src={img.src} alt={img.alt} decoding="async" />
        </figure>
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
      <JourneyMarquee />
      {/* <Journey /> — section commented out */}
      <Prepare onBook={openBooking} />
      <Contact />
      {booking0 && <BookingModal onClose={closeBooking} />}
    </>
  )
}
