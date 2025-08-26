import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ServicesHero } from "@/components/services/services-hero"
import { ServicesList } from "@/components/services/services-list"
import { ComplianceCalendar } from "@/components/services/compliance-calendar"
import { PricingTeaser } from "@/components/services/pricing-teaser"

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <ServicesHero />
        <ServicesList />
        <ComplianceCalendar />
        <PricingTeaser />
      </main>
      <Footer />
    </div>
  )
}
