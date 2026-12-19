const ICONS = {
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  whatsapp: (
    <>
      <path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3.2 3.1L3.5 20.5Z" />
      <path d="M9.2 8.6c.2-.4.5-.4.7-.4h.5c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3 0 .5.6 1 1.4 1.8 2.5 2.3.2.1.4.1.5-.1l.6-.7c.2-.2.3-.2.6-.1l1.5.7c.2.1.4.2.4.4 0 .5-.2 1.2-.6 1.5-.5.4-1.3.6-2.1.4-1.4-.4-2.8-1.2-4-2.5-1-1-1.6-2.1-1.9-3.1-.2-.8 0-1.6.4-2.1Z" fill="currentColor" stroke="none" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </>
  ),
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  facebook: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M13.2 20.9V10.6a2.1 2.1 0 0 1 2.1-2.1h1.4M10.2 13.2h5.6" />
    </>
  ),
  file: (
    <>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </>
  ),
}

export function ContactIcon({ name, size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name]}
    </svg>
  )
}

const ext = (x) => (x.external ? { target: '_blank', rel: 'noreferrer' } : {})

/** Staircase list of contact channels. Bars without `href` or `actions` render muted. */
export default function ContactBars({ steps, heading: Heading = 'h4' }) {
  return (
    <ol className="ps-bars" data-reveal>
      {steps.map((s, i) => {
        const inner = (
          <>
            <span className="ps-bar-ic" aria-hidden="true"><ContactIcon name={s.icon} /></span>
            <div className="ps-bar-copy">
              <p className="ps-bar-k">{s.label}</p>
              <Heading className="ps-bar-t">{s.value}</Heading>
              <p className="ps-bar-x">{s.note}</p>
            </div>
            <div className="ps-bar-end">
              {s.actions && (
                <div className="ps-bar-links">
                  {s.actions.map((a) => (
                    <a key={a.label} className="ps-bar-chip" href={a.href} {...ext(a)}>
                      <ContactIcon name={a.icon} size={14} />
                      {a.label}
                    </a>
                  ))}
                </div>
              )}
              <span className="ps-bar-n">{s.no}</span>
            </div>
          </>
        )
        return (
          <li key={s.no} className="ps-bar" style={{ '--i': i }} data-off={!s.href && !s.actions ? 'true' : undefined}>
            {s.href ? (
              <a className="ps-bar-hit" href={s.href} {...ext(s)}>{inner}</a>
            ) : (
              <div className="ps-bar-hit">{inner}</div>
            )}
          </li>
        )
      })}
    </ol>
  )
}
