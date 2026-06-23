import React from 'react'

export function Badge({ children, tone = 'neutral', dot = false, style = {}, ...rest }) {
  const tones = {
    neutral: { bg: 'var(--alpha-08)', fg: 'var(--text-body)', bd: 'var(--border-default)', dotc: 'var(--text-muted)' },
    accent:  { bg: 'oklch(0.66 0.185 48 / 0.12)', fg: 'var(--accent-soft)', bd: 'oklch(0.66 0.185 48 / 0.28)', dotc: 'var(--accent)' },
    azure:   { bg: 'oklch(0.55 0.03 255 / 0.10)', fg: 'var(--slate-600)', bd: 'oklch(0.55 0.03 255 / 0.26)', dotc: 'var(--accent-2)' },
    warm:    { bg: 'oklch(0.70 0.13 68 / 0.14)', fg: 'var(--amber-600)', bd: 'oklch(0.70 0.13 68 / 0.30)', dotc: 'var(--accent-warm)' },
    success: { bg: 'oklch(0.66 0.185 48 / 0.12)', fg: 'var(--accent-soft)', bd: 'oklch(0.66 0.185 48 / 0.28)', dotc: 'var(--accent)' },
    warn:    { bg: 'oklch(0.74 0.14 78 / 0.16)', fg: 'var(--amber-600)', bd: 'oklch(0.74 0.14 78 / 0.32)', dotc: 'var(--status-warn)' },
    error:   { bg: 'oklch(0.60 0.20 27 / 0.10)', fg: 'var(--red-400)', bd: 'oklch(0.60 0.20 27 / 0.28)', dotc: 'var(--status-error)' },
  }
  const t = tones[tone] || tones.neutral
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 7,
        height: 26,
        padding: '0 11px',
        background: t.bg,
        color: t.fg,
        border: `1px solid ${t.bd}`,
        borderRadius: 'var(--radius-full)',
        font: 'var(--fw-medium) 12.5px/1 var(--font-body)',
        letterSpacing: '0.01em',
        whiteSpace: 'nowrap',
        ...style,
      }}
      {...rest}
    >
      {dot && (
        <span style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: t.dotc,
          boxShadow: `0 0 8px ${t.dotc}`,
        }} />
      )}
      {children}
    </span>
  )
}
