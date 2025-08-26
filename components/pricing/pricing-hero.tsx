import { TextReveal } from "@/components/ui/text-reveal"
import { CheckCircle } from "lucide-react"

export function PricingHero() {
  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <TextReveal>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">Simple, Transparent Pricing</h1>
        </TextReveal>
        <TextReveal delay={200}>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Choose the perfect plan for your business needs. All plans include our core compliance services with no
            hidden fees or surprise charges.
          </p>
        </TextReveal>
        <TextReveal delay={400}>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              <span>No Setup Fees</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              <span>Cancel Anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              <span>24/7 Support</span>
            </div>
          </div>
        </TextReveal>
      </div>
    </section>
  )
}
