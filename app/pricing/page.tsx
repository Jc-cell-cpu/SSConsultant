import { PricingHero } from "@/components/pricing/pricing-hero"
import { PricingPlans } from "@/components/pricing/pricing-plans"
import { PricingFAQ } from "@/components/pricing/pricing-faq"
import { ComplianceDisclaimer } from "@/components/pricing/compliance-disclaimer"

export default function PricingPage() {
  return (
    <main>
      <PricingHero />
      <PricingPlans />
      <PricingFAQ />
      <ComplianceDisclaimer />
    </main>
  )
}
