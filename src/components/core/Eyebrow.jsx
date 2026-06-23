import React from 'react'

export function Eyebrow({ children, color = 'var(--accent)', style = {}, ...rest }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        font: 'var(--fw-semibold) 13px/1 var(--font-mono)',
        letterSpacing: 'var(--ls-caps)',
        textTransform: 'uppercase',
        color,
        ...style,
      }}
      {...rest}
    >
      <span style={{ width: 22, height: 1.5, background: 'currentColor', opacity: 0.6, borderRadius: 2 }} />
      {children}
    </span>
  )
}
