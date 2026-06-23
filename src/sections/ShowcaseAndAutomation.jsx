import React from 'react'
import { Badge } from '../components/core/Badge.jsx'
import { Icon, Container, Reveal, Section, SectionHeading } from '../helpers.jsx'
import { useBreakpoint } from '../hooks/useBreakpoint.js'

function MiniChart({ data, color }) {
  const max = Math.max(...data)
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 120, padding: '0 2px' }}>
      {data.map((v, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', height: '100%' }}>
          <div style={{ height: `${(v / max) * 100}%`, background: `linear-gradient(180deg, ${color}, ${color}00)`, borderRadius: '4px 4px 0 0', border: `1px solid ${color}`, borderBottom: 'none', opacity: 0.85 }} />
        </div>
      ))}
    </div>
  )
}

function DashboardMock({ view }) {
  const views = {
    hotel: {
      title: 'FourSeasons · Front Desk', nav: ['Reservations', 'Rooms', 'Housekeeping', 'Revenue', 'Reports'], active: 'Revenue', color: 'var(--accent-2)',
      kpis: [['Occupancy', '92.4%', '+5.1%'], ['ADR', '€142', '+3.2%'], ['RevPAR', '€131', '+8.4%'], ['Arrivals', '38', 'today']],
      chart: [42,55,48,67,61,78,72,85,80,92,88,96],
      rows: [['Deluxe King · 412', 'Checked in', 'ok'], ['Suite · 701', 'Arriving 15:00', 'warn'], ['Twin · 218', 'Cleaning', 'warn'], ['King · 305', 'Vacant', 'ok']],
    },
    pos: {
      title: 'TouchSale · Restaurant Analytics', nav: ['Orders', 'Tables', 'Kitchen', 'Sales', 'Staff'], active: 'Sales', color: 'var(--accent)',
      kpis: [['Net sales', '€4,820', '+12%'], ['Covers', '218', '+8%'], ['Avg check', '€22.1', '+1.4%'], ['Open tabs', '14', 'live']],
      chart: [30,38,28,45,52,40,60,72,55,80,68,90],
      rows: [['Table 12 · 4 covers', '€86.40', 'ok'], ['Bar · tab #38', '€44.00', 'warn'], ['Table 7 · 2 covers', '€31.20', 'ok'], ['Takeaway #221', '€18.90', 'ok']],
    },
    warehouse: {
      title: 'Aton · Inventory Monitoring', nav: ['Stock', 'Receiving', 'Dispatch', 'Locations', 'Audit'], active: 'Stock', color: 'var(--accent-warm)',
      kpis: [['SKUs tracked', '8,402', ''], ['Low stock', '23', 'alert'], ['Inbound', '6', 'today'], ['Accuracy', '99.6%', '+0.2%']],
      chart: [60,58,64,55,70,66,72,68,75,71,78,74],
      rows: [['SKU-48201 · Lot A7', '1,284 u', 'ok'], ['SKU-31109 · Lot C2', '38 u', 'warn'], ['SKU-90043 · Lot B1', '512 u', 'ok'], ['SKU-22765 · Lot A9', '0 u', 'err']],
    },
    crm: {
      title: 'UnrealSoft CRM · Pipeline', nav: ['Leads', 'Deals', 'Accounts', 'Tasks', 'Automation'], active: 'Automation', color: 'var(--accent-2)',
      kpis: [['Open deals', '142', '+9'], ['Win rate', '38%', '+4%'], ['Value', '€1.2M', '+15%'], ['Tasks due', '27', 'today']],
      chart: [20,28,35,30,44,52,48,60,58,70,82,90],
      rows: [['Acme Hotels · Renewal', '€48,000', 'ok'], ['Bistro Group · New', '€12,500', 'warn'], ['MegaMart · Expansion', '€96,000', 'ok'], ['Port Logistics · Demo', '€31,000', 'warn']],
    },
  }
  const v = views[view]
  const statusColor = { ok: 'var(--status-ok)', warn: 'var(--status-warn)', err: 'var(--status-error)', alert: 'var(--status-error)' }

  return (
    <div style={{ overflowX: 'auto', borderRadius: 'var(--radius-lg)' }}>
      <div style={{ minWidth: 700, background: 'var(--bg-raised)', border: '1px solid var(--border-default)', borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-xl), var(--hairline-top)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px', borderBottom: '1px solid var(--border-subtle)', background: 'var(--surface-card)' }}>
          <span style={{ width: 11, height: 11, borderRadius: '50%', background: 'var(--ink-700)' }} />
          <span style={{ width: 11, height: 11, borderRadius: '50%', background: 'var(--ink-700)' }} />
          <span style={{ width: 11, height: 11, borderRadius: '50%', background: 'var(--ink-700)' }} />
          <span style={{ marginLeft: 12, font: 'var(--fw-medium) 12.5px var(--font-mono)', color: 'var(--text-faint)' }}>{v.title}</span>
          <span style={{ marginLeft: 'auto' }}><Badge tone="success" dot>Live</Badge></span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '184px 1fr' }}>
          <div style={{ borderRight: '1px solid var(--border-subtle)', padding: 14, display: 'flex', flexDirection: 'column', gap: 4, background: 'var(--surface-card)' }}>
            {v.nav.map(n => (
              <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '9px 11px', borderRadius: 'var(--radius-sm)', font: 'var(--fw-medium) 13px var(--font-body)', color: n === v.active ? 'var(--text-strong)' : 'var(--text-faint)', background: n === v.active ? 'var(--alpha-08)' : 'transparent' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: n === v.active ? v.color : 'var(--ink-700)' }} />{n}
              </div>
            ))}
          </div>
          <div style={{ padding: 20 }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginBottom: 18 }}>
              {v.kpis.map(([k, val, d], i) => (
                <div key={i} style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: 14 }}>
                  <div style={{ font: 'var(--fw-medium) 11px var(--font-body)', color: 'var(--text-faint)', marginBottom: 8 }}>{k}</div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                    <span style={{ font: 'var(--fw-bold) 19px var(--font-display)', color: 'var(--text-strong)' }}>{val}</span>
                    {d && <span style={{ font: 'var(--fw-semibold) 10.5px var(--font-mono)', color: (d.includes('alert') || d.includes('!')) ? 'var(--status-error)' : v.color }}>{d}</span>}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 14 }}>
              <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: 16 }}>
                <div style={{ font: 'var(--fw-medium) 12px var(--font-body)', color: 'var(--text-muted)', marginBottom: 14 }}>Last 12 periods</div>
                <MiniChart data={v.chart} color={v.color} />
              </div>
              <div style={{ background: 'var(--surface-card)', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', padding: 8 }}>
                {v.rows.map((r, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 10px', borderBottom: i < v.rows.length - 1 ? '1px solid var(--border-subtle)' : 'none' }}>
                    <span style={{ width: 7, height: 7, borderRadius: '50%', background: statusColor[r[2]], flexShrink: 0 }} />
                    <span style={{ flex: 1, font: 'var(--fw-regular) 12px var(--font-body)', color: 'var(--text-body)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r[0]}</span>
                    <span style={{ font: 'var(--fw-medium) 12px var(--font-mono)', color: 'var(--text-muted)' }}>{r[1]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function DashboardShowcase() {
  const tabs = [['hotel', 'Hotel PMS'], ['pos', 'Restaurant POS'], ['warehouse', 'Warehouse'], ['crm', 'CRM']]
  const [tab, setTab] = React.useState('hotel')
  return (
    <Section id="platform" style={{ background: 'var(--bg-raised)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
      <Container>
        <SectionHeading align="center" eyebrow="Product Showcase" title="Enterprise interfaces, refined to the pixel" lead="Every UnrealSoft product shares one design language — fast, dense where it counts, and calm under pressure." />
        <Reveal>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 8, margin: '36px 0 28px', flexWrap: 'wrap' }}>
            {tabs.map(([k, label]) => (
              <button key={k} onClick={() => setTab(k)} style={{
                padding: '9px 16px', borderRadius: 'var(--radius-full)', cursor: 'pointer',
                font: 'var(--fw-medium) 14px var(--font-body)',
                border: `1px solid ${tab === k ? 'var(--accent)' : 'var(--border-default)'}`,
                background: tab === k ? 'oklch(0.66 0.185 48 / 0.10)' : 'transparent',
                color: tab === k ? 'var(--accent-soft)' : 'var(--text-muted)',
                transition: 'all var(--dur-fast) var(--ease-out)',
              }}>{label}</button>
            ))}
          </div>
        </Reveal>
        <Reveal>
          <div style={{ maxWidth: 980, margin: '0 auto' }}>
            <DashboardMock view={tab} />
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}

export function AutomationFlow() {
  const { isMobile } = useBreakpoint()
  const steps = [
    { icon: 'settings-2', title: 'Operations', desc: 'Daily transactions across every venue.' },
    { icon: 'database', title: 'Data Collection', desc: 'Unified into a single live core.' },
    { icon: 'workflow', title: 'Automation', desc: 'Rules trigger actions without manual work.' },
    { icon: 'bar-chart-3', title: 'Analytics', desc: 'Insight surfaces in real time.' },
    { icon: 'trending-up', title: 'Growth', desc: 'Decisions compound into results.' },
  ]

  if (isMobile) {
    return (
      <Section id="automation">
        <Container>
          <SectionHeading eyebrow="Business Automation" title="From operation to outcome, automatically" lead="UnrealSoft connects every stage of your business into one continuous loop — no exports, no silos, no manual reconciliation." />
          <div style={{ position: 'relative', marginTop: 40, display: 'flex', flexDirection: 'column', gap: 0 }}>
            <div style={{ position: 'absolute', left: 33, top: 0, bottom: 0, width: 2, background: 'linear-gradient(180deg, var(--accent), var(--accent-2))', opacity: 0.3 }} />
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, padding: '0 0 28px' }}>
                  <div style={{ width: 68, height: 68, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'var(--surface-card)', border: '1px solid var(--border-default)', color: 'var(--accent)', boxShadow: 'var(--shadow-md), 0 0 28px -10px var(--glow-accent)', flexShrink: 0, position: 'relative', zIndex: 2 }}>
                    <Icon name={s.icon} size={24} />
                  </div>
                  <div style={{ paddingTop: 14 }}>
                    <div style={{ font: 'var(--fw-semibold) 17px var(--font-display)', color: 'var(--text-strong)' }}>{s.title}</div>
                    <div style={{ font: 'var(--fw-regular) 14px/1.5 var(--font-body)', color: 'var(--text-faint)', marginTop: 5 }}>{s.desc}</div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    )
  }

  return (
    <Section id="automation">
      <Container>
        <SectionHeading eyebrow="Business Automation" title="From operation to outcome, automatically" lead="UnrealSoft connects every stage of your business into one continuous loop — no exports, no silos, no manual reconciliation." />
        <div style={{ position: 'relative', marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 0 }}>
          <div style={{ position: 'absolute', top: 33, left: '10%', right: '10%', height: 2, background: 'linear-gradient(90deg, var(--accent), var(--accent-2))', opacity: 0.3 }} />
          <div style={{ position: 'absolute', top: 32.5, left: '10%', right: '10%', height: 3, background: 'linear-gradient(90deg, transparent, var(--accent), transparent)', backgroundSize: '40% 100%', animation: 'usFlow 3s linear infinite', opacity: 0.9 }} />
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 120} style={{ position: 'relative', zIndex: 2 }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '0 12px' }}>
                <div style={{ width: 68, height: 68, borderRadius: '50%', display: 'grid', placeItems: 'center', background: 'var(--surface-card)', border: '1px solid var(--border-default)', color: 'var(--accent)', boxShadow: 'var(--shadow-md), 0 0 28px -10px var(--glow-accent)' }}>
                  <Icon name={s.icon} size={26} />
                </div>
                <div style={{ font: 'var(--fw-semibold) 17px var(--font-display)', color: 'var(--text-strong)', marginTop: 18 }}>{s.title}</div>
                <div style={{ font: 'var(--fw-regular) 13px/1.5 var(--font-body)', color: 'var(--text-faint)', marginTop: 7, maxWidth: 170 }}>{s.desc}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}
