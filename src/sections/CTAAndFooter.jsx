import React from 'react'
import { Button } from '../components/core/Button.jsx'
import { Badge } from '../components/core/Badge.jsx'
import { Icon, Container, Reveal, Section } from '../helpers.jsx'
import { useBreakpoint } from '../hooks/useBreakpoint.js'
import logoSrc from '../assets/logo.svg'

export function FinalCTA() {
  const { isMobile } = useBreakpoint()
  return (
    <Section id="cta">
      <Container>
        <Reveal>
          <div style={{ position: 'relative', overflow: 'hidden', borderRadius: 'var(--radius-xl)', border: '1px solid var(--border-default)', background: 'radial-gradient(120% 160% at 50% 0%, oklch(0.93 0.045 60) 0%, var(--surface-card) 58%)', padding: isMobile ? '48px 24px' : '72px 48px', textAlign: 'center', boxShadow: 'var(--shadow-lg)' }}>
            <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(var(--grid-line) 1px,transparent 1px),linear-gradient(90deg,var(--grid-line) 1px,transparent 1px)', backgroundSize: 'var(--grid-size) var(--grid-size)', maskImage: 'radial-gradient(100% 100% at 50% 0%, #000 20%, transparent 70%)' }} />
            <div style={{ position: 'absolute', width: 480, height: 320, borderRadius: '50%', background: 'radial-gradient(circle, var(--glow-accent) 0%, transparent 70%)', filter: 'blur(50px)', top: -150, left: '50%', transform: 'translateX(-50%)', opacity: 0.85 }} />
            <div style={{ position: 'relative', zIndex: 2 }}>
              <Badge tone="accent" dot>Let's talk</Badge>
              <h2 style={{ margin: '20px auto 0', maxWidth: 720, font: `var(--fw-bold) clamp(28px, ${isMobile ? '8vw' : '4.5vw'}, 56px)/1.05 var(--font-display)`, letterSpacing: 'var(--ls-tight)', color: 'var(--text-strong)', textWrap: 'balance' }}>
                Ready to modernize your operations?
              </h2>
              <p style={{ margin: '18px auto 0', maxWidth: 520, font: 'var(--fw-regular) var(--text-md)/1.6 var(--font-body)', color: 'var(--text-muted)' }}>
                See how UnrealSoft connects your hotels, venues, warehouses and stores into one intelligent platform.
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginTop: 32, flexWrap: 'wrap' }}>
                <Button variant="primary" size={isMobile ? 'md' : 'lg'} iconRight={<Icon name="calendar-check" size={18} />}>Schedule a Consultation</Button>
                <Button variant="outline" size={isMobile ? 'md' : 'lg'}>Talk to Sales</Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}

export function Footer() {
  const { isMobile } = useBreakpoint()
  const groups = [
    { h: 'Solutions', links: ['Hotels', 'Restaurants & Bars', 'Warehouses', 'Retail', 'CRM & ERP', 'Access Control'] },
    { h: 'Products', links: ['FourSeasons', 'TouchSale', 'Aton', 'MultiPass', 'TickSys'] },
    { h: 'Company', links: ['About', 'Careers', 'Customers', 'Updates', 'Contact'] },
  ]
  return (
    <footer style={{ borderTop: '1px solid var(--border-subtle)', background: 'var(--bg-raised)', paddingTop: 'var(--space-7)' }}>
      <Container>
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr 1fr' : '1.6fr repeat(3, 1fr)',
          gap: isMobile ? '32px 24px' : 32,
          paddingBottom: 'var(--space-6)',
        }}>
          <div style={{ gridColumn: isMobile ? '1 / -1' : 'auto' }}>
            <img src={logoSrc} alt="UnrealSoft" style={{ height: 28 }} />
            <p style={{ margin: '16px 0 0', maxWidth: 280, font: 'var(--fw-regular) 14px/1.6 var(--font-body)', color: 'var(--text-faint)' }}>
              Enterprise software for hospitality, retail, warehousing and business automation. Engineered in Bulgaria since 1992.
            </p>
            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              {['linkedin', 'facebook', 'youtube'].map(s => (
                <a key={s} href="#" style={{ width: 36, height: 36, borderRadius: 'var(--radius-sm)', display: 'grid', placeItems: 'center', border: '1px solid var(--border-default)', color: 'var(--text-muted)', textDecoration: 'none' }}>
                  <Icon name={s} size={15} />
                </a>
              ))}
            </div>
          </div>
          {groups.map(g => (
            <div key={g.h}>
              <div style={{ font: 'var(--fw-semibold) 13px var(--font-body)', color: 'var(--text-strong)', marginBottom: 14, letterSpacing: '0.01em' }}>{g.h}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {g.links.map(l => (
                  <a key={l} href="#" style={{ font: 'var(--fw-regular) 13.5px var(--font-body)', color: 'var(--text-faint)', textDecoration: 'none', transition: 'color var(--dur-fast)' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--text-body)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-faint)'}>{l}</a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, padding: '20px 0 32px', borderTop: '1px solid var(--border-subtle)' }}>
          <span style={{ font: 'var(--fw-regular) 12.5px var(--font-body)', color: 'var(--text-faint)' }}>© 1992–2026 UnrealSoft Ltd. All rights reserved.</span>
          {!isMobile && (
            <div style={{ display: 'flex', gap: 20 }}>
              {['Privacy', 'Terms', 'ISO 9001-2015'].map(l => (
                <span key={l} style={{ font: 'var(--fw-regular) 12.5px var(--font-body)', color: 'var(--text-faint)' }}>{l}</span>
              ))}
            </div>
          )}
        </div>
      </Container>
    </footer>
  )
}
