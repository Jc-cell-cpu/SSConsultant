import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TextReveal } from "@/components/ui/text-reveal"
import { Check, ArrowRight } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: "₹5,000",
    period: "/month",
    description: "Perfect for small businesses and startups",
    features: ["Monthly GST filing", "Basic tax advisory", "Email support", "Compliance calendar"],
    popular: false,
  },
  {
    name: "Growth",
    price: "₹12,000",
    period: "/month",
    description: "Ideal for growing businesses",
    features: ["All Starter features", "Income tax filing", "Quarterly reviews", "Phone support", "Notice handling"],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    description: "For large businesses with complex needs",
    features: [
      "All Growth features",
      "Dedicated account manager",
      "Custom reporting",
      "Priority support",
      "On-site consultations",
    ],
    popular: false,
  },
]

export function PricingTeaser() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <TextReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Simple, Transparent Pricing</h2>
          </TextReveal>
          <TextReveal delay={200}>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Choose the plan that fits your business needs. All plans include our core compliance services with no
              hidden fees.
            </p>
          </TextReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => (
            <TextReveal key={plan.name} delay={index * 150}>
              <Card className={`relative h-full ${plan.popular ? "border-2 border-blue-500 shadow-lg" : "border-2"}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                <CardHeader className="text-center">
                  <CardTitle className="text-xl font-semibold">{plan.name}</CardTitle>
                  <div className="mt-4">
                    <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>
                  <CardDescription className="mt-2">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center text-sm">
                        <Check className="h-4 w-4 text-emerald-500 mr-3 flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </TextReveal>
          ))}
        </div>

        <TextReveal delay={600}>
          <div className="text-center">
            <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white">
              <Link href="/pricing">
                Compare All Plans
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </TextReveal>
      </div>
    </section>
  )
}
