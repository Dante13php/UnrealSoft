import React from 'react'
import { Button } from '../components/core/Button.jsx'
import { Container } from '../helpers.jsx'
import { useBreakpoint } from '../hooks/useBreakpoint.js'
import logoSrc from '../assets/logo.svg'

export default function NavBar() {
  const { isMobile } = useBreakpoint()
  const [scrolled, setScrolled] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['Solutions', 'Platform', 'Industries', 'Company']

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: scrolled || menuOpen ? 'oklch(1 0 0 / 0.92)' : 'transparent',
      backdropFilter: scrolled || menuOpen ? 'var(--glass-blur)' : 'none',
      WebkitBackdropFilter: scrolled || menuOpen ? 'var(--glass-blur)' : 'none',
      borderBottom: `1px solid ${scrolled || menuOpen ? 'var(--border-default)' : 'transparent'}`,
      transition: 'background var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)',
    }}>
      <Container style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        <a href="#top" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
          <img src={logoSrc} alt="UnrealSoft" style={{ height: isMobile ? 26 : 30 }} />
        </a>

        {!isMobile && (
          <nav style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {links.map(l => (
              <a key={l} href="#" style={{
                padding: '8px 14px', borderRadius: 'var(--radius-sm)',
                font: 'var(--fw-medium) 14.5px var(--font-body)', color: 'var(--text-body)',
                textDecoration: 'none', transition: 'color var(--dur-fast), background var(--dur-fast)',
              }}
              onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-strong)'; e.currentTarget.style.background = 'var(--alpha-06)' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-body)'; e.currentTarget.style.background = 'transparent' }}
              >{l}</a>
            ))}
          </nav>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {!isMobile && <Button variant="ghost" size="sm">Sign in</Button>}
          <Button variant="primary" size="sm">Request Demo</Button>
          {isMobile && (
            <button
              onClick={() => setMenuOpen(o => !o)}
              style={{ background: 'none', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-sm)', padding: '6px 10px', cursor: 'pointer', color: 'var(--text-body)', display: 'flex', flexDirection: 'column', gap: 4 }}
              aria-label="Toggle menu"
            >
              <span style={{ width: 18, height: 1.5, background: 'currentColor', display: 'block', borderRadius: 2 }} />
              <span style={{ width: 18, height: 1.5, background: 'currentColor', display: 'block', borderRadius: 2 }} />
              <span style={{ width: 18, height: 1.5, background: 'currentColor', display: 'block', borderRadius: 2 }} />
            </button>
          )}
        </div>
      </Container>

      {isMobile && menuOpen && (
        <div style={{ borderTop: '1px solid var(--border-subtle)', background: 'oklch(1 0 0 / 0.96)' }}>
          <Container style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {links.map(l => (
              <a key={l} href="#" onClick={() => setMenuOpen(false)} style={{
                padding: '12px 14px', borderRadius: 'var(--radius-sm)',
                font: 'var(--fw-medium) 15px var(--font-body)', color: 'var(--text-body)',
                textDecoration: 'none', display: 'block',
              }}>{l}</a>
            ))}
            <div style={{ paddingTop: 12, borderTop: '1px solid var(--border-subtle)', marginTop: 8 }}>
              <Button variant="ghost" size="md" fullWidth>Sign in</Button>
            </div>
          </Container>
        </div>
      )}
    </header>
  )
}
