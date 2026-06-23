import React from 'react'

export function SolutionCard({ icon = null, title, tagline, details = [], tone = 'accent', style = {} }) {
  const [hover, setHover] = React.useState(false)
  const tones = {
    accent: 'var(--accent)',
    azure:  'var(--accent-2)',
    warm:   'var(--accent-warm)',
  }
  const c = tones[tone] || tones.accent

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--surface-card)',
        border: '1px solid var(--border-default)',
        borderRadius: 'var(--radius-lg)',
        padding: 28,
        cursor: 'pointer',
        transition: 'transform var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out), box-shadow var(--dur-slow) var(--ease-out)',
        transform: hover ? 'translateY(-4px)' : 'none',
        borderColor: hover ? 'oklch(0.66 0.185 48 / 0.35)' : 'var(--border-default)',
        boxShadow: hover ? 'var(--shadow-lg), var(--hairline-top)' : 'var(--hairline-top)',
        ...style,
      }}
    >
      <div style={{
        position: 'absolute', top: -60, right: -60, width: 180, height: 180, borderRadius: '50%',
        background: `radial-gradient(circle, ${c} 0%, transparent 70%)`,
        opacity: hover ? 0.18 : 0.08, filter: 'blur(20px)',
        transition: 'opacity var(--dur-slow) var(--ease-out)', pointerEvents: 'none',
      }} />

      <div style={{
        width: 52, height: 52, borderRadius: 'var(--radius-md)',
        display: 'grid', placeItems: 'center',
        background: 'var(--alpha-06)', border: '1px solid var(--border-default)',
        color: c, marginBottom: 20,
        boxShadow: hover ? `0 0 24px -6px ${c}` : 'none',
        transition: 'box-shadow var(--dur-slow) var(--ease-out)',
      }}>
        {icon}
      </div>

      <h3 style={{ margin: 0, font: 'var(--fw-semibold) var(--text-xl)/1.2 var(--font-display)', letterSpacing: 'var(--ls-snug)', color: 'var(--text-strong)' }}>{title}</h3>
      <p style={{ margin: '8px 0 0', font: 'var(--fw-regular) var(--text-base)/1.55 var(--font-body)', color: 'var(--text-muted)' }}>{tagline}</p>

      <div style={{
        display: 'grid',
        gridTemplateRows: hover ? '1fr' : '0fr',
        transition: 'grid-template-rows var(--dur-slow) var(--ease-out)',
      }}>
        <div style={{ overflow: 'hidden' }}>
          <ul style={{ listStyle: 'none', margin: '18px 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: 9 }}>
            {details.map((d, i) => (
              <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, font: 'var(--fw-regular) var(--text-sm)/1.4 var(--font-body)', color: 'var(--text-body)' }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: c, flexShrink: 0 }} />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div style={{
        marginTop: 18, display: 'inline-flex', alignItems: 'center', gap: 7,
        font: 'var(--fw-semibold) var(--text-sm)/1 var(--font-body)', color: c,
        opacity: hover ? 1 : 0.7, transform: hover ? 'translateX(3px)' : 'none',
        transition: 'opacity var(--dur-base) var(--ease-out), transform var(--dur-base) var(--ease-out)',
      }}>
        Learn more
        <span style={{ transition: 'transform var(--dur-base) var(--ease-out)', transform: hover ? 'translateX(3px)' : 'none' }}>→</span>
      </div>
    </div>
  )
}
