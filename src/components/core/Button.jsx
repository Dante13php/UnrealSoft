import React from 'react'

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft = null,
  iconRight = null,
  fullWidth = false,
  disabled = false,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: { padding: '0 14px', height: 36, font: 14, gap: 8 },
    md: { padding: '0 20px', height: 44, font: 15, gap: 9 },
    lg: { padding: '0 28px', height: 54, font: 17, gap: 10 },
  }
  const s = sizes[size] || sizes.md

  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: s.gap,
    height: s.height,
    padding: s.padding,
    width: fullWidth ? '100%' : 'auto',
    font: `var(--fw-semibold) ${s.font}px/1 var(--font-body)`,
    letterSpacing: '-0.01em',
    borderRadius: 'var(--radius-sm)',
    border: '1px solid transparent',
    cursor: disabled ? 'not-allowed' : 'pointer',
    whiteSpace: 'nowrap',
    transition: 'background var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), opacity var(--dur-fast) var(--ease-out)',
    opacity: disabled ? 0.45 : 1,
  }

  const variants = {
    primary: {
      background: 'var(--accent)',
      color: 'var(--text-on-accent)',
      boxShadow: '0 0 0 1px oklch(0.66 0.185 48 / 0.0), 0 8px 26px -10px var(--glow-accent)',
    },
    secondary: {
      background: 'var(--alpha-08)',
      color: 'var(--text-strong)',
      borderColor: 'var(--border-strong)',
      backdropFilter: 'var(--glass-blur)',
    },
    outline: {
      background: 'transparent',
      color: 'var(--text-strong)',
      borderColor: 'var(--border-strong)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-body)',
    },
  }

  const [hover, setHover] = React.useState(false)
  const [active, setActive] = React.useState(false)

  const hoverStyle = !disabled && hover ? ({
    primary: { background: 'var(--accent-strong)', boxShadow: '0 0 0 1px oklch(0.66 0.185 48 / 0.35), 0 12px 36px -8px var(--glow-accent)' },
    secondary: { background: 'var(--alpha-12)', borderColor: 'var(--alpha-16)' },
    outline: { borderColor: 'var(--accent)', color: 'var(--accent-soft)' },
    ghost: { background: 'var(--alpha-06)', color: 'var(--text-strong)' },
  }[variant]) : {}

  return (
    <button
      type="button"
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false) }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      style={{
        ...base,
        ...variants[variant],
        ...hoverStyle,
        transform: active && !disabled ? 'scale(0.98)' : 'scale(1)',
        ...style,
      }}
      {...rest}
    >
      {iconLeft}
      {children}
      {iconRight}
    </button>
  )
}
