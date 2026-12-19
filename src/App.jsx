import { useCallback, useEffect, useState } from 'react'
import { Footer, MobileMenu, SiteNav } from './components/Shell'
import { useHashRoute, useReveal } from './hooks'
import Home from './pages/Home'
import International from './pages/International'
import NotFound from './pages/NotFound'

function route(path, navProps) {
  if (path === '/') return { key: 'home', node: <Home {...navProps} /> }
  if (path === '/international-patients') return { key: 'international', node: <International {...navProps} /> }
  return { key: 'missing', node: <NotFound {...navProps} /> }
}

export default function App() {
  const path = useHashRoute()
  const [menuOpen, setMenuOpen] = useState(false)
  const openMenu = useCallback(() => setMenuOpen(true), [])
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const current = route(path, { onMenu: openMenu, menuOpen })

  useReveal(current.key)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    const raf = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    })
    document.getElementById('main')?.focus({ preventScroll: true })
    return () => window.cancelAnimationFrame(raf)
  }, [path])

  const [menuFor, setMenuFor] = useState(path)
  if (menuFor !== path) {
    setMenuFor(path)
    if (menuOpen) setMenuOpen(false)
  }

  return (
    <>
      <button
        type="button"
        className="skip"
        onClick={() => {
          const m = document.getElementById('main')
          m?.focus({ preventScroll: true })
          m?.scrollIntoView()
        }}
      >
        Skip to content
      </button>
      <SiteNav path={path} onMenu={openMenu} menuOpen={menuOpen} />
      <main id="main" tabIndex={-1}>
        {current.node}
      </main>
      <Footer />
      <MobileMenu open={menuOpen} onClose={closeMenu} path={path} />
    </>
  )
}
