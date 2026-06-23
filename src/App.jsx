import NavBar from './sections/NavBar.jsx'
import Hero from './sections/Hero.jsx'
import { TrustStats, SolutionsGrid } from './sections/TrustAndSolutions.jsx'
import { DashboardShowcase, AutomationFlow } from './sections/ShowcaseAndAutomation.jsx'
import { WhyUnrealSoft, CustomerSuccess, CompanyTimeline } from './sections/WhyAndProof.jsx'
import { FinalCTA, Footer } from './sections/CTAAndFooter.jsx'

export default function App() {
  return (
    <>
      <NavBar />
      <main>
        <Hero />
        <TrustStats />
        <SolutionsGrid />
        <DashboardShowcase />
        <AutomationFlow />
        <WhyUnrealSoft />
        <CustomerSuccess />
        <CompanyTimeline />
        <FinalCTA />
      </main>
      <Footer />
    </>
  )
}
