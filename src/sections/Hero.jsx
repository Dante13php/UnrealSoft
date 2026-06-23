import React from 'react'
import { Button } from '../components/core/Button.jsx'
import { Badge } from '../components/core/Badge.jsx'
import { Icon, Container, Reveal } from '../helpers.jsx'
import { useBreakpoint } from '../hooks/useBreakpoint.js'

function NetworkCanvas() {
  const ref = React.useRef(null)
  React.useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf, w, h
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const nodes = []
    const COUNT = 38

    function resize() {
      const r = canvas.parentElement.getBoundingClientRect()
      w = r.width; h = r.height
      canvas.width = w * dpr; canvas.height = h * dpr
      canvas.style.width = w + 'px'; canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function init() {
      nodes.length = 0
      for (let i = 0; i < COUNT; i++) {
        nodes.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18,
          r: Math.random() * 1.6 + 1, hub: Math.random() < 0.18,
        })
      }
    }

    function draw() {
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        a.x += a.vx; a.y += a.vy
        if (a.x < 0 || a.x > w) a.vx *= -1
        if (a.y < 0 || a.y > h) a.vy *= -1
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x, dy = a.y - b.y
          const d = Math.hypot(dx, dy)
          if (d < 150) {
            const o = (1 - d / 150) * 0.5
            ctx.strokeStyle = `oklch(0.66 0.185 48 / ${o * 0.55})`
            ctx.lineWidth = 1
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
      }
      for (const n of nodes) {
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.hub ? n.r + 1.6 : n.r, 0, Math.PI * 2)
        if (n.hub) {
          ctx.fillStyle = 'oklch(0.66 0.185 48 / 0.95)'
          ctx.shadowColor = 'oklch(0.66 0.185 48 / 0.8)'; ctx.shadowBlur = 12
        } else {
          ctx.fillStyle = 'oklch(0.50 0.03 255 / 0.6)'; ctx.shadowBlur = 0
        }
        ctx.fill(); ctx.shadowBlur = 0
      }
      raf = requestAnimationFrame(draw)
    }

    resize(); init(); draw()
    const onResize = () => { resize(); init() }
    window.addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', onResize) }
  }, [])

  return <canvas ref={ref} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />
}

function FloatCard({ icon, label, value, delta, tone = 'accent', spark = [], pos, float: floatDelay = 0 }) {
  const c = tone === 'azure' ? 'var(--accent-2)' : tone === 'warm' ? 'var(--accent-warm)' : 'var(--accent)'
  const max = Math.max(...spark, 1)
  return (
    <div style={{
      position: 'absolute', ...pos, width: 200,
      background: 'var(--glass-bg)', backdropFilter: 'var(--glass-blur)', WebkitBackdropFilter: 'var(--glass-blur)',
      border: 'var(--glass-border)', borderRadius: 'var(--radius-md)', padding: 14,
      boxShadow: 'var(--shadow-lg), var(--hairline-top)',
      animation: `usFloat 7s ease-in-out ${floatDelay}s infinite`,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 10 }}>
        <span style={{ width: 28, height: 28, borderRadius: 7, display: 'grid', placeItems: 'center', background: 'var(--alpha-08)', color: c }}>
          <Icon name={icon} size={15} />
        </span>
        <span style={{ font: 'var(--fw-medium) 12px var(--font-body)', color: 'var(--text-muted)' }}>{label}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
        <span style={{ font: 'var(--fw-bold) 21px var(--font-display)', color: 'var(--text-strong)', letterSpacing: '-0.02em' }}>{value}</span>
        <span style={{ font: 'var(--fw-semibold) 11px var(--font-mono)', color: c }}>{delta}</span>
      </div>
      {spark.length > 0 && (
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 2, height: 24, marginTop: 10 }}>
          {spark.map((v, i) => (
            <div key={i} style={{ flex: 1, height: `${(v / max) * 100}%`, background: c, opacity: 0.35 + 0.65 * (i / spark.length), borderRadius: 2 }} />
          ))}
        </div>
      )}
    </div>
  )
}

export default function Hero() {
  const { isMobile } = useBreakpoint()

  return (
    <section id="top" style={{ position: 'relative', overflow: 'hidden', minHeight: isMobile ? 'auto' : 'min(94vh, 880px)', display: 'flex', alignItems: 'center', borderBottom: '1px solid var(--border-subtle)', padding: isMobile ? '80px 0 60px' : 0 }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(var(--grid-line) 1px,transparent 1px),linear-gradient(90deg,var(--grid-line) 1px,transparent 1px)', backgroundSize: 'var(--grid-size) var(--grid-size)', maskImage: 'radial-gradient(130% 110% at 60% 10%, #000 35%, transparent 78%)' }} />
      <div style={{ position: 'absolute', width: 560, height: 560, borderRadius: '50%', background: 'radial-gradient(circle, var(--glow-accent) 0%, transparent 70%)', filter: 'blur(50px)', top: -180, right: -60, opacity: 0.55 }} />
      <div style={{ position: 'absolute', width: 460, height: 460, borderRadius: '50%', background: 'radial-gradient(circle, var(--glow-slate) 0%, transparent 70%)', filter: 'blur(50px)', bottom: -200, left: -80, opacity: 0.6 }} />

      <Container wide style={{ position: 'relative', zIndex: 2, display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1.05fr 0.95fr', gap: 40, alignItems: 'center' }}>
        <div>
          <Reveal>
            <Badge tone="accent" dot>Enterprise software since 1992</Badge>
          </Reveal>
          <Reveal delay={80}>
            <h1 style={{ margin: '22px 0 0', font: `var(--fw-bold) clamp(36px, ${isMobile ? '9vw' : '5.4vw'}, 76px)/1.02 var(--font-display)`, letterSpacing: 'var(--ls-tight)', color: 'var(--text-strong)', textWrap: 'balance' }}>
              Enterprise software that{' '}
              <span style={{ background: 'linear-gradient(100deg, var(--orange-600), var(--orange-400))', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
                runs your business
              </span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p style={{ margin: '20px 0 0', maxWidth: 540, font: 'var(--fw-regular) var(--text-md)/1.6 var(--font-body)', color: 'var(--text-muted)', textWrap: 'pretty' }}>
              Integrated solutions for hotels, restaurants, warehouses, retail operations, CRM and business automation.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div style={{ display: 'flex', gap: 12, marginTop: 32, flexWrap: 'wrap' }}>
              <Button variant="primary" size={isMobile ? 'md' : 'lg'} iconRight={<Icon name="arrow-right" size={18} />}>Request Demo</Button>
              <Button variant="secondary" size={isMobile ? 'md' : 'lg'} iconLeft={<Icon name="layout-grid" size={18} />}>Explore Solutions</Button>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <div style={{ display: 'flex', alignItems: 'center', gap: isMobile ? 14 : 22, marginTop: 32, color: 'var(--text-faint)', font: 'var(--fw-medium) 12.5px var(--font-body)', flexWrap: 'wrap' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}><Icon name="shield-check" size={15} color="var(--accent)" />ISO 9001-2015</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}><Icon name="clock" size={15} color="var(--accent)" />24/7 support</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}><Icon name="map-pin" size={15} color="var(--accent)" />Nationwide</span>
            </div>
          </Reveal>
        </div>

        {!isMobile && (
          <div style={{ position: 'relative', height: 520 }}>
            <NetworkCanvas />
            <FloatCard icon="trending-up" label="Real-time sales" value="€48.2K" delta="+12.4%" tone="accent" spark={[4,6,5,8,7,10,9,12]} pos={{ top: 12, left: 0 }} float={0} />
            <FloatCard icon="bed-double" label="Hotel occupancy" value="92.4%" delta="+5.1%" tone="azure" spark={[6,7,7,8,9,9,11,12]} pos={{ top: 96, right: 0 }} float={1.4} />
            <FloatCard icon="package" label="Inventory tracking" value="1,284" delta="live" tone="warm" pos={{ bottom: 120, left: 18 }} float={2.6} />
            <FloatCard icon="utensils" label="Restaurant perf." value="218 ord" delta="+8.0%" tone="accent" spark={[5,4,6,7,6,9,8,11]} pos={{ bottom: 8, right: 26 }} float={0.8} />
          </div>
        )}

        {isMobile && (
          <Reveal delay={360}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[
                { icon: 'trending-up', label: 'Real-time sales', value: '€48.2K', delta: '+12.4%', c: 'var(--accent)' },
                { icon: 'bed-double', label: 'Hotel occupancy', value: '92.4%', delta: '+5.1%', c: 'var(--accent-2)' },
                { icon: 'package', label: 'Inventory', value: '1,284', delta: 'live', c: 'var(--accent-warm)' },
                { icon: 'utensils', label: 'Restaurant', value: '218 ord', delta: '+8.0%', c: 'var(--accent)' },
              ].map((item, i) => (
                <div key={i} style={{ background: 'var(--surface-card)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-md)', padding: 14, boxShadow: 'var(--shadow-sm)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8 }}>
                    <span style={{ color: item.c }}><Icon name={item.icon} size={14} /></span>
                    <span style={{ font: 'var(--fw-medium) 11px var(--font-body)', color: 'var(--text-faint)' }}>{item.label}</span>
                  </div>
                  <div style={{ font: 'var(--fw-bold) 18px var(--font-display)', color: 'var(--text-strong)', letterSpacing: '-0.02em' }}>{item.value}</div>
                  <div style={{ font: 'var(--fw-semibold) 11px var(--font-mono)', color: item.c, marginTop: 2 }}>{item.delta}</div>
                </div>
              ))}
            </div>
          </Reveal>
        )}
      </Container>
    </section>
  )
}
