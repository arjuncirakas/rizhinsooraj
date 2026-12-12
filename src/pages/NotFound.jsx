import { Arrow, NavSpacer } from '../components/Shell'

export default function NotFound() {
  return (
    <section className="panel hero nf" aria-labelledby="nf-title">
      <NavSpacer />
      <div className="nf-body">
        <h1 id="nf-title" className="h-two">
          <span className="tw-light">Page</span> <span className="tw-dark">not found.</span>
        </h1>
        <a className="pill-btn pill-btn-accent" href="#/">
          <span>Back to home</span>
          <span className="pill-btn-ico"><Arrow /></span>
        </a>
      </div>
    </section>
  )
}
