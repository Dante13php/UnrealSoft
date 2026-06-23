import React from 'react'
import { Card } from '../components/surfaces/Card.jsx'
import { Badge } from '../components/core/Badge.jsx'
import { Icon, Container, Reveal, Section, SectionHeading } from '../helpers.jsx'

export function WhyUnrealSoft() {
  const cols = [
    { icon: 'shield-check', title: 'Reliability', desc: 'Built for mission-critical operations that cannot stop. Redundant, monitored and supported around the clock.' },
    { icon: 'award', title: 'Experience', desc: 'More than three decades of industry expertise, refined across thousands of live deployments since 1992.' },
    { icon: 'cpu', title: 'Innovation', desc: 'Modern software architecture and cloud-ready services designed for the way your business will work next.' },
  ]
  return (
    <Section id="why">
      <Container>
        <SectionHeading align="center" eyebrow="Why UnrealSoft" title="A technology partner, not a vendor" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22, marginTop: 48 }}>
          {cols.map((c, i) => (
            <Reveal key={c.title} delay={i * 90}>
              <Card variant="solid" interactive padding={32} style={{ height: '100%' }}>
                <div style={{ width: 54, height: 54, borderRadius: 'var(--radius-md)', display: 'grid', placeItems: 'center', background: 'var(--alpha-06)', border: '1px solid var(--border-default)', color: 'var(--accent)', marginBottom: 22 }}>
                  <Icon name={c.icon} size={26} />
                </div>
                <h3 style={{ margin: 0, font: 'var(--fw-semibold) var(--text-xl)/1.2 var(--font-display)', color: 'var(--text-strong)' }}>{c.title}</h3>
                <p style={{ margin: '12px 0 0', font: 'var(--fw-regular) 15px/1.6 var(--font-body)', color: 'var(--text-muted)' }}>{c.desc}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}

export function CustomerSuccess() {
  const logos = ['GrandHotel', 'BistroGroup', 'MegaMart', 'PortLogistics', 'CityRetail', 'SeaResort']
  const cases = [
    { quote: 'UnrealSoft unified five properties onto one platform. We finally see occupancy, revenue and housekeeping in real time — no spreadsheets.', name: 'Ivan Petrov', role: 'Operations Director, GrandHotel Group', metric: '+18%', metricLabel: 'RevPAR in 12 months', tone: 'azure' },
    { quote: 'TouchSale keeps 14 restaurants running through peak service without a hitch. Support answers in minutes, any hour.', name: 'Maria Dimitrova', role: 'COO, BistroGroup', metric: '99.98%', metricLabel: 'POS uptime', tone: 'accent' },
  ]
  return (
    <Section id="customers" style={{ background: 'var(--bg-raised)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
      <Container>
        <SectionHeading align="center" eyebrow="Customer Success" title="Trusted where downtime isn't an option" />
        <Reveal>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 14, margin: '40px 0 48px' }}>
            {logos.map(l => (
              <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '12px 20px', border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)', background: 'var(--surface-card)' }}>
                <Icon name="hexagon" size={18} color="var(--text-faint)" />
                <span style={{ font: 'var(--fw-semibold) 15px var(--font-display)', color: 'var(--text-muted)', letterSpacing: '-0.01em' }}>{l}</span>
              </div>
            ))}
          </div>
        </Reveal>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
          {cases.map((c, i) => (
            <Reveal key={i} delay={i * 100}>
              <Card variant="solid" padding={32} style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <Icon name="quote" size={26} color="var(--accent)" />
                <p style={{ margin: '16px 0 0', font: 'var(--fw-regular) var(--text-md)/1.6 var(--font-body)', color: 'var(--text-body)', flex: 1, textWrap: 'pretty' }}>{c.quote}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 26, paddingTop: 22, borderTop: '1px solid var(--border-subtle)' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ font: 'var(--fw-semibold) 14.5px var(--font-body)', color: 'var(--text-strong)' }}>{c.name}</div>
                    <div style={{ font: 'var(--fw-regular) 13px var(--font-body)', color: 'var(--text-faint)' }}>{c.role}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ font: 'var(--fw-bold) 24px var(--font-display)', color: c.tone === 'azure' ? 'var(--accent-2)' : 'var(--accent)' }}>{c.metric}</div>
                    <div style={{ font: 'var(--fw-regular) 11.5px var(--font-body)', color: 'var(--text-faint)' }}>{c.metricLabel}</div>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}

export function CompanyTimeline() {
  const milestones = [
    { year: '1992', title: 'Founded', desc: 'UnrealSoft is established in Bulgaria to build software for hospitality and trade.' },
    { year: '2006', title: 'ISO 9001 certified', desc: 'Quality management certified by Bureau Veritas — renewed every year since.' },
    { year: '2014', title: 'Nationwide expansion', desc: 'Deployments scale across hotels, restaurants and retail chains countrywide.' },
    { year: '2020', title: 'Mobile & web platform', desc: 'Aton Mobile and online CRM bring operations to any device.' },
    { year: 'Today', title: 'Cloud-native suite', desc: 'A unified, cloud-ready platform powering thousands of daily operations.' },
  ]
  return (
    <Section id="company">
      <Container>
        <SectionHeading eyebrow="Company Story" title="Three decades of building reliable software" lead="From a single product in 1992 to an integrated platform — engineered, supported and continuously improved in Bulgaria." />
        <div style={{ marginTop: 56, position: 'relative' }}>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 7, height: 1, background: 'var(--border-default)' }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 18 }}>
            {milestones.map((m, i) => (
              <Reveal key={m.year} delay={i * 90}>
                <div style={{ position: 'relative', paddingTop: 30 }}>
                  <span style={{ position: 'absolute', top: 0, left: 0, width: 15, height: 15, borderRadius: '50%', background: i === milestones.length - 1 ? 'var(--accent)' : 'var(--bg-base)', border: `2px solid ${i === milestones.length - 1 ? 'var(--accent)' : 'var(--border-strong)'}`, boxShadow: i === milestones.length - 1 ? '0 0 16px var(--glow-accent)' : 'none' }} />
                  <div style={{ font: 'var(--fw-bold) 22px var(--font-display)', color: i === milestones.length - 1 ? 'var(--accent)' : 'var(--text-strong)', letterSpacing: '-0.02em' }}>{m.year}</div>
                  <div style={{ font: 'var(--fw-semibold) 14.5px var(--font-body)', color: 'var(--text-body)', marginTop: 8 }}>{m.title}</div>
                  <div style={{ font: 'var(--fw-regular) 13px/1.5 var(--font-body)', color: 'var(--text-faint)', marginTop: 6 }}>{m.desc}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  )
}
