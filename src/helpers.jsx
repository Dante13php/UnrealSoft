import React from 'react'
import {
  TrendingUp, BedDouble, Package, Utensils, ArrowRight, LayoutGrid,
  ShieldCheck, Clock, MapPin, Building2, Warehouse, ShoppingCart,
  Workflow, Fingerprint, Settings2, Database, BarChart3, Award, Cpu,
  Hexagon, Quote, CalendarCheck, Linkedin, Facebook, Youtube,
} from 'lucide-react'
import { Eyebrow } from './components/core/Eyebrow.jsx'

const ICON_MAP = {
  'trending-up': TrendingUp, 'bed-double': BedDouble, 'package': Package,
  'utensils': Utensils, 'arrow-right': ArrowRight, 'layout-grid': LayoutGrid,
  'shield-check': ShieldCheck, 'clock': Clock, 'map-pin': MapPin,
  'building-2': Building2, 'warehouse': Warehouse, 'shopping-cart': ShoppingCart,
  'workflow': Workflow, 'fingerprint': Fingerprint, 'settings-2': Settings2,
  'database': Database, 'bar-chart-3': BarChart3, 'award': Award, 'cpu': Cpu,
  'hexagon': Hexagon, 'quote': Quote, 'calendar-check': CalendarCheck,
  'linkedin': Linkedin, 'facebook': Facebook, 'youtube': Youtube,
}

export function Icon({ name, size = 20, color, style = {} }) {
  const IconComp = ICON_MAP[name]
  if (!IconComp) return null
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, ...style }}>
      <IconComp size={size} color={color} />
    </span>
  )
}

export function Container({ children, wide = false, style = {} }) {
  return (
    <div style={{
      width: '100%',
      maxWidth: wide ? 'var(--container-wide)' : 'var(--container)',
      margin: '0 auto',
      padding: '0 28px',
      boxSizing: 'border-box',
      ...style,
    }}>
      {children}
    </div>
  )
}

export function Reveal({ children, delay = 0, y = 24, style = {} }) {
  const ref = React.useRef(null)
  const [shown, setShown] = React.useState(false)
  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (es) => es.forEach(e => { if (e.isIntersecting) { setShown(true); io.disconnect() } }),
      { threshold: 0.15 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} style={{
      opacity: shown ? 1 : 0,
      transform: shown ? 'none' : `translateY(${y}px)`,
      transition: `opacity var(--dur-slow) var(--ease-out) ${delay}ms, transform var(--dur-slow) var(--ease-out) ${delay}ms`,
      ...style,
    }}>
      {children}
    </div>
  )
}

export function SectionHeading({ eyebrow, title, lead, align = 'left', max = 680 }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      alignItems: align === 'center' ? 'center' : 'flex-start',
      textAlign: align,
      maxWidth: align === 'center' ? max : 'none',
      margin: align === 'center' ? '0 auto' : 0,
    }}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 style={{
        margin: 0,
        font: 'var(--fw-semibold) clamp(30px, 4vw, 46px)/1.08 var(--font-display)',
        letterSpacing: 'var(--ls-tight)',
        color: 'var(--text-strong)',
        textWrap: 'balance',
      }}>
        {title}
      </h2>
      {lead && (
        <p style={{
          margin: 0,
          font: 'var(--fw-regular) var(--text-md)/1.6 var(--font-body)',
          color: 'var(--text-muted)',
          maxWidth: max,
          textWrap: 'pretty',
        }}>
          {lead}
        </p>
      )}
    </div>
  )
}

export function Section({ children, id, style = {} }) {
  return (
    <section id={id} style={{ padding: 'var(--section-y) 0', position: 'relative', ...style }}>
      {children}
    </section>
  )
}
