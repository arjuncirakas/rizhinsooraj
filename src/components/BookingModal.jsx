import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { booking, locations } from '../data/content'

const todayISO = () => {
  const d = new Date()
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 10)
}

const prettyDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })

function buildBookingMessage({ name, hospital, date, time, reason }) {
  const slot = booking.times.find((t) => t.id === time)
  const lines = [
    `Hello ${booking.doctor},`,
    '',
    'I would like to book a consultation.',
    '',
    `*Name:* ${name.trim()}`,
    `*Hospital:* ${hospital.name}, ${hospital.city}`,
    `*Preferred date:* ${prettyDate(date)}`,
    `*Preferred time:* ${slot.label} (${slot.range})`,
  ]
  if (reason.trim()) lines.push(`*Reason for visit:* ${reason.trim()}`)
  lines.push('', 'Please let me know an available slot. Thank you.')
  return lines.join('\n')
}

function whatsappUrl(text) {
  const q = `text=${encodeURIComponent(text)}`
  return booking.whatsapp ? `https://wa.me/${booking.whatsapp}?${q}` : `https://api.whatsapp.com/send?${q}`
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.24 8.24 0 0 1 8.24 8.25c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.56.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.04-.38-1.99-1.23-.73-.66-1.23-1.47-1.37-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.16 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.46-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  )
}

/** Mount only while open so each opening starts with a fresh form. */
export default function BookingModal({ hospitalIndex = 0, onClose }) {
  const uid = useId()
  const dialogRef = useRef(null)
  const firstRef = useRef(null)
  const [form, setForm] = useState({ name: '', hospital: hospitalIndex, date: '', time: '', reason: '' })
  const [tried, setTried] = useState(false)

  useEffect(() => {
    const prev = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const t = window.setTimeout(() => firstRef.current?.focus(), 60)
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab' || !dialogRef.current) return
      const f = [...dialogRef.current.querySelectorAll('button, input, select, textarea, a[href]')].filter((el) => !el.disabled)
      if (!f.length) return
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(t)
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      prev?.focus?.({ preventScroll: true })
    }
  }, [onClose])

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const errors = {
    name: !form.name.trim(),
    date: !form.date,
    time: !form.time,
  }
  const valid = !errors.name && !errors.date && !errors.time

  const submit = (e) => {
    e.preventDefault()
    setTried(true)
    if (!valid) return
    const hospital = locations.items[Number(form.hospital)]
    const url = whatsappUrl(buildBookingMessage({ ...form, hospital }))
    window.open(url, '_blank', 'noopener')
    onClose()
  }

  const err = (k) => tried && errors[k]

  return createPortal(
    <div className="bk" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div className="bk-dialog" role="dialog" aria-modal="true" aria-labelledby={`${uid}-t`} ref={dialogRef}>
        <button type="button" className="bk-close" aria-label="Close" onClick={onClose}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        </button>

        <header className="bk-head">
          <p className="bk-kicker"><WhatsAppIcon /> WhatsApp booking</p>
          <h2 id={`${uid}-t`} className="bk-title">{booking.title}</h2>
          <p className="bk-intro">{booking.intro}</p>
        </header>

        <form className="bk-form" onSubmit={submit} noValidate>
          <label className={`bk-field${err('name') ? ' is-err' : ''}`}>
            <span>Full name</span>
            <input ref={firstRef} type="text" autoComplete="name" placeholder="Your name" value={form.name} onChange={set('name')} aria-invalid={err('name')} />
          </label>

          <label className="bk-field">
            <span>Hospital</span>
            <select value={form.hospital} onChange={set('hospital')}>
              {locations.items.map((l, i) => (
                <option key={l.name} value={i}>{l.name}</option>
              ))}
            </select>
          </label>

          <label className={`bk-field${err('date') ? ' is-err' : ''}`}>
            <span>Preferred date</span>
            <input type="date" min={todayISO()} value={form.date} onChange={set('date')} aria-invalid={err('date')} />
          </label>

          <fieldset className={`bk-field bk-times${err('time') ? ' is-err' : ''}`}>
            <legend>Preferred time</legend>
            <div className="bk-chips">
              {booking.times.map((t) => (
                <label key={t.id} className="bk-chip">
                  <input type="radio" name={`${uid}-time`} value={t.id} checked={form.time === t.id} onChange={set('time')} />
                  <span><strong>{t.label}</strong><em>{t.range}</em></span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="bk-field bk-span">
            <span>Reason for visit <em>(optional)</em></span>
            <textarea rows={2} placeholder="e.g. Thyroid nodule, second opinion" value={form.reason} onChange={set('reason')} />
          </label>

          {tried && !valid && <p className="bk-error" role="alert">Please add your name, a preferred date and a time of day.</p>}

          <button type="submit" className="bk-submit">
            <WhatsAppIcon />
            {booking.submit}
          </button>
          <p className="bk-foot">{booking.footnote}</p>
        </form>
      </div>
    </div>,
    document.body,
  )
}
