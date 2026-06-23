import React from 'react'
import { Card } from '../components/surfaces/Card.jsx'
import { StatCard } from '../components/surfaces/StatCard.jsx'
import { SolutionCard } from '../components/surfaces/SolutionCard.jsx'
import { Icon, Container, Reveal, Section, SectionHeading } from '../helpers.jsx'
import { useBreakpoint } from '../hooks/useBreakpoint.js'

export function TrustStats() {
  const { isMobile } = useBreakpoint()
  const stats = [
    { value: 30, suffix: '+', label: 'Years of experience', sublabel: 'Engineering since 1992', accent: 'var(--accent)' },
    { value: 24, suffix: '/7', label: 'Operational reliability', sublabel: 'Always-on support', accent: 'var(--accent-2)' },
    { value: 6, suffix: '', label: 'Industry platforms', sublabel: 'Hospitality to logistics', accent: 'var(--accent-warm)' },
    { value: 9500, suffix: '+', label: 'Active daily users', sublabel: 'Across Bulgaria', accent: 'var(--accent)' },
  ]
  return (
    <Section style={{ paddingTop: 'var(--space-9)' }}>
      <Container>
        <Reveal>
          <Card variant="solid" padding={0} style={{ overflow: 'hidden' }}>
            <div style={{ display: 'grid', gridTemplateColumns: isMobile ? 'repeat(2, 1fr)' : 'repeat(4, 1fr)' }}>
              {stats.map((s, i) => (
                <div key={i} style={{
                  padding: isMobile ? '24px 20px' : '36px 32px',
                  borderLeft: isMobile
                    ? (i % 2 === 1 ? '1px solid var(--border-subtle)' : 'none')
                    : (i ? '1px solid var(--border-subtle)' : 'none'),
                  borderTop: isMobile && i >= 2 ? '1px solid var(--border-subtle)' : 'none',
                }}>
                  <StatCard {...s} />
                </div>
              ))}
            </div>
          </Card>
        </Reveal>
      </Container>
    </Section>
  )
}

export function SolutionsGrid() {
  const { isMobile, isTablet } = useBreakpoint()
  const cols = isMobile ? '1fr' : isTablet ? 'repeat(2, 1fr)' : 'repeat(3, 1fr)'

  const items = [
    { icon: <Icon name="building-2" size={22} />, title: 'Hotels', tagline: 'FourSeasons PMS for front desk, housekeeping and revenue.', details: ['Reservations & channel manager', 'Housekeeping automation', 'Occupancy & revenue analytics'], tone: 'accent' },
    { icon: <Icon name="utensils" size={22} />, title: 'Restaurants & Bars', tagline: 'TouchSale POS engineered for speed of service.', details: ['TouchScreen ordering', 'Kitchen display & routing', 'Real-time sales reporting'], tone: 'warm' },
    { icon: <Icon name="warehouse" size={22} />, title: 'Warehouses & Distribution', tagline: 'Aton inventory and logistics control.', details: ['Batch & lot tracking', 'Goods receipt & dispatch', 'Stock reconciliation'], tone: 'azure' },
    { icon: <Icon name="shopping-cart" size={22} />, title: 'Retail & Supermarkets', tagline: 'Multi-store retail operations at scale.', details: ['Chain-wide pricing', 'Loyalty & promotions', 'Fiscal device integration'], tone: 'accent' },
    { icon: <Icon name="workflow" size={22} />, title: 'CRM & ERP', tagline: 'Online CRM tying customers to operations.', details: ['Customer & deal pipeline', 'Document automation', 'Cross-module reporting'], tone: 'azure' },
    { icon: <Icon name="fingerprint" size={22} />, title: 'Access Control', tagline: 'MultiPass for entry, time & attendance.', details: ['Card & biometric entry', 'Zone permissions', 'Time & attendance logs'], tone: 'warm' },
  ]
  return (
    <Section id="solutions">
      <Container>
        <SectionHeading
          eyebrow="Solutions Ecosystem"
          title="One platform for every operation you run"
          lead="Six purpose-built systems that share a common data core — so hospitality, retail, logistics and back office work as one."
        />
        <div style={{ display: 'grid', gridTemplateColumns: cols, gap: 18, marginTop: 40 }}>
          {items.map((it, i) => (
            <Reveal key={it.title} delay={isMobile ? 0 : (i % 3) * 80}>
              <SolutionCard {...it} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  )
}
