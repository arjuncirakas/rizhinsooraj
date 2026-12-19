import { images, instagram, techShowcase } from '../data/content'

function IgGlyph({ size = 16 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function ReelCard({ reel, n, hidden }) {
  const ig = instagram
  const no = String(n).padStart(2, '0')
  const tab = hidden ? -1 : undefined
  return (
    <article className="ig-card" data-cover={reel.cover ? 'true' : undefined}>
      {reel.cover && <img className="ig-cover" src={reel.cover} alt="" decoding="async" />}
      <span className="ig-sheen" aria-hidden="true" />
      <a className="ig-hit" href={reel.url} target="_blank" rel="noreferrer" tabIndex={tab} aria-label={`${ig.watch} ${no} on Instagram`} />
      <header className="ig-top">
        <span className="ig-avatar" aria-hidden="true">RS</span>
        <span className="ig-handle">@{ig.handle}</span>
        <span className="ig-type" aria-hidden="true"><IgGlyph size={15} /></span>
      </header>
      <span className="ig-play" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="20" height="20"><path d="M8 5.5v13l10.5-6.5L8 5.5Z" fill="currentColor" /></svg>
      </span>
      <span className="ig-no" aria-hidden="true">{no}</span>
      <footer className="ig-foot">
        <a className="ig-visit" href={ig.profile} target="_blank" rel="noreferrer" tabIndex={tab}>
          {ig.cta}
          <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </a>
      </footer>
    </article>
  )
}

export default function ReelMarquee() {
  const ig = instagram
  const group = (hidden) => (
    <div className="ig-group" aria-hidden={hidden || undefined}>
      {ig.reels.map((r, i) => <ReelCard key={r.id} reel={r} n={i + 1} hidden={hidden} />)}
    </div>
  )
  return (
    <div className="ig">
      <div className="ig-head">
        <div>
          <p className="ig-eyebrow"><IgGlyph size={14} /> {ig.eyebrow}</p>
          <h3 className="ig-title">{ig.title}</h3>
        </div>
        <a className="lt-book ig-head-cta" href={ig.profile} target="_blank" rel="noreferrer">
          <span>{ig.cta}</span>
          <span className="lt-book-i" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="15" height="15"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
        </a>
      </div>
      <div className="ig-viewport" style={{ '--ig-dur': `${ig.reels.length * 5}s` }}>
        <div className="ig-track">
          {group(false)}
          {group(true)}
        </div>
      </div>
    </div>
  )
}

export function ReelStage() {
  const pattern = images[techShowcase.band.pattern]
  return (
    <div className="tp-stage" data-reveal>
      <div className="tp-stage-top" aria-hidden="true">
        <img className="tp-stage-bg" src={pattern.src} alt="" loading="lazy" decoding="async" />
        <span className="tp-stage-veil" />
        <span className="tp-stage-lines" />
        <span className="tp-stage-swoosh" />
      </div>
      <ReelMarquee />
    </div>
  )
}
