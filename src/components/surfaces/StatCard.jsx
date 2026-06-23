import React from 'react'

export function StatCard({ value, suffix = '', prefix = '', label, sublabel = '', accent = 'var(--accent)', style = {} }) {
  const ref = React.useRef(null)
  const [display, setDisplay] = React.useState(0)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    let started = false
    const run = () => {
      if (started) return
      started = true
      const dur = 1400
      const t0 = performance.now()
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur)
        const eased = 1 - Math.pow(1 - p, 3)
        setDisplay(value * eased)
        if (p < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(
      (es) => es.forEach(e => e.isIntersecting && run()),
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [value])

  const rounded = Number.isInteger(value) ? Math.round(display) : display.toFixed(1)
  const formatted = Number(rounded).toLocaleString('en-US')

  return (
    <div ref={ref} style={{ display: 'flex', flexDirection: 'column', gap: 6, ...style }}>
      <div style={{ font: 'var(--fw-bold) var(--text-4xl)/1 var(--font-display)', letterSpacing: 'var(--ls-tight)', color: 'var(--text-strong)' }}>
        {prefix}<span style={{ color: accent }}>{formatted}</span>{suffix}
      </div>
      <div style={{ font: 'var(--fw-semibold) var(--text-md)/1.3 var(--font-body)', color: 'var(--text-body)' }}>{label}</div>
      {sublabel && <div style={{ font: 'var(--fw-regular) var(--text-sm)/1.4 var(--font-body)', color: 'var(--text-faint)' }}>{sublabel}</div>}
    </div>
  )
}
