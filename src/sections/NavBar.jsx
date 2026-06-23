import React from 'react'
import { Button } from '../components/core/Button.jsx'
import { Container } from '../helpers.jsx'
import logoSrc from '../assets/logo.svg'

export default function NavBar() {
  const [scrolled, setScrolled] = React.useState(false)
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['Solutions', 'Platform', 'Industries', 'Company']

  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: scrolled ? 'oklch(1 0 0 / 0.72)' : 'transparent',
      backdropFilter: scrolled ? 'var(--glass-blur)' : 'none',
      WebkitBackdropFilter: scrolled ? 'var(--glass-blur)' : 'none',
      borderBottom: `1px solid ${scrolled ? 'var(--border-default)' : 'transparent'}`,
      transition: 'background var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)',
    }}>
      <Container style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        <a href="#top" style={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none' }}>
          <img src={logoSrc} alt="UnrealSoft" style={{ height: 30 }} />
        </a>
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
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Button variant="ghost" size="sm">Sign in</Button>
          <Button variant="primary" size="sm">Request Demo</Button>
        </div>
      </Container>
    </header>
  )
}
