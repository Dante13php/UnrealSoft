import React from 'react'

export function Card({ children, variant = 'solid', glow = false, interactive = false, padding = 24, style = {}, ...rest }) {
  const [hover, setHover] = React.useState(false)

  const variants = {
    solid:   { background: 'var(--surface-card)', border: '1px solid var(--border-default)' },
    glass:   { background: 'var(--glass-bg)', border: 'var(--glass-border)', backdropFilter: 'var(--glass-blur)', WebkitBackdropFilter: 'var(--glass-blur)' },
    outline: { background: 'transparent', border: '1px solid var(--border-default)' },
  }

  const hoverStyle = interactive && hover
    ? { borderColor: 'var(--border-strong)', background: variant === 'outline' ? 'var(--alpha-04)' : 'var(--surface-hover)', transform: 'translateY(-3px)' }
    : {}

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative',
        borderRadius: 'var(--radius-lg)',
        padding,
        boxShadow: glow ? 'var(--glow-md), var(--hairline-top)' : 'var(--hairline-top)',
        transition: 'transform var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out), background var(--dur-base) var(--ease-out)',
        ...variants[variant],
        ...hoverStyle,
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  )
}
