"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { HoverCardEffect } from "@/components/ui/hover-card-effect"
import { TextReveal } from "@/components/ui/text-reveal"
import { AnimatedCounter } from "@/components/ui/animated-counter"
import { Check, Star, Sparkles, Crown, Zap } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: 5000,
    period: "/month",
    description: "Perfect for small businesses and startups",
    monthlyFilings: 5,
    icon: Zap,
    gradient: "from-blue-500 to-cyan-500",
    bgGradient: "from-blue-50/80 to-cyan-50/80 dark:from-blue-950/30 dark:to-cyan-950/30",
    features: [
      "Monthly GST filing (GSTR-1, GSTR-3B)",
      "Basic income tax advisory",
      "Email support (48hr response)",
      "Compliance calendar access",
      "Basic financial reports",
    ],
    limitations: ["Up to 5 monthly filings", "Email support only", "Standard processing time"],
    popular: false,
    cta: "Start with Starter",
  },
  {
    name: "Growth",
    price: 12000,
    period: "/month",
    description: "Ideal for growing businesses",
    monthlyFilings: 15,
    icon: Sparkles,
    gradient: "from-emerald-500 to-teal-500",
    bgGradient: "from-emerald-50/80 to-teal-50/80 dark:from-emerald-950/30 dark:to-teal-950/30",
    features: [
      "All Starter features",
      "Income tax filing (ITR-1 to ITR-4)",
      "Quarterly tax reviews",
      "Phone & email support (24hr response)",
      "Notice handling assistance",
      "Advanced financial reports",
      "GST audit support",
    ],
    limitations: ["Up to 15 monthly filings", "Standard notice handling"],
    popular: true,
    cta: "Choose Growth",
  },
  {
    name: "Business",
    price: 25000,
    period: "/month",
    description: "For established businesses with complex needs",
    monthlyFilings: 50,
    icon: Crown,
    gradient: "from-purple-500 to-pink-500",
    bgGradient: "from-purple-50/80 to-pink-50/80 dark:from-purple-950/30 dark:to-pink-950/30",
    features: [
      "All Growth features",
      "All ITR types (ITR-1 to ITR-7)",
      "Monthly tax planning sessions",
      "Priority support (4hr response)",
      "Dedicated account manager",
      "Custom financial reporting",
      "Annual compliance review",
      "Business advisory services",
    ],
    limitations: ["Up to 50 monthly filings"],
    popular: false,
    cta: "Go Business",
  },
  {
    name: "Enterprise",
    price: null,
    period: "",
    description: "Custom solutions for large enterprises",
    monthlyFilings: null,
    icon: Star,
    gradient: "from-orange-500 to-red-500",
    bgGradient: "from-orange-50/80 to-red-50/80 dark:from-orange-950/30 dark:to-red-950/30",
    features: [
      "All Business features",
      "Unlimited monthly filings",
      "24/7 priority support",
      "On-site consultations",
      "Custom integrations",
      "Multi-entity management",
      "Dedicated tax team",
      "Regulatory compliance monitoring",
      "Strategic tax planning",
    ],
    limitations: [],
    popular: false,
    cta: "Contact Sales",
  },
]

export function PricingPlans() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <TextReveal key={plan.name} delay={index * 150}>
              <HoverCardEffect>
                <Card
                  className={`relative h-full transition-all duration-500 group overflow-hidden ${
                    plan.popular
                      ? "border-2 border-emerald-400 shadow-2xl lg:scale-105 ring-4 ring-emerald-100 dark:ring-emerald-900/30"
                      : "border border-border hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-xl hover:scale-[1.02]"
                  }`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${plan.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  />

                  {plan.popular && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10">
                      <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-4 py-2 text-sm font-semibold flex items-center gap-2 shadow-xl animate-pulse">
                        <Star className="h-4 w-4 fill-current" />
                        Most Popular
                      </Badge>
                    </div>
                  )}

                  <CardHeader className="text-center pb-4 pt-8 relative z-10">
                    <div
                      className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${plan.gradient} p-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <plan.icon className="w-full h-full text-white" />
                    </div>

                    <CardTitle className="text-xl sm:text-2xl font-bold text-foreground mb-2">{plan.name}</CardTitle>
                    <div className="mt-3 sm:mt-4">
                      {plan.price ? (
                        <div className="flex flex-col items-center">
                          <span
                            className={`text-4xl sm:text-5xl font-bold bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`}
                          >
                            ₹{plan.price.toLocaleString()}
                          </span>
                          <span className="text-sm text-muted-foreground font-medium">{plan.period}</span>
                        </div>
                      ) : (
                        <span
                          className={`text-4xl sm:text-5xl font-bold bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`}
                        >
                          Custom
                        </span>
                      )}
                    </div>
                    <CardDescription className="mt-3 text-sm leading-relaxed font-medium">
                      {plan.description}
                    </CardDescription>

                    {plan.monthlyFilings && (
                      <div
                        className={`mt-6 p-4 bg-gradient-to-r ${plan.bgGradient} rounded-xl border-2 border-white/20 shadow-inner`}
                      >
                        <div
                          className={`text-3xl font-bold bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`}
                        >
                          <AnimatedCounter to={plan.monthlyFilings} />
                        </div>
                        <div className="text-xs sm:text-sm text-muted-foreground font-semibold mt-1">
                          Monthly filings included
                        </div>
                      </div>
                    )}
                  </CardHeader>

                  <CardContent className="flex-1 flex flex-col px-4 sm:px-6 relative z-10">
                    <ul className="space-y-3 mb-8 flex-1">
                      {plan.features.map((feature, idx) => (
                        <li key={feature} className="flex items-start text-xs sm:text-sm group/item">
                          <div
                            className={`w-5 h-5 rounded-full bg-gradient-to-r ${plan.gradient} p-1 mr-3 flex-shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform duration-200`}
                          >
                            <Check className="w-full h-full text-white" />
                          </div>
                          <span className="text-muted-foreground leading-relaxed font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {plan.limitations.length > 0 && (
                      <div className="mb-6 p-3 bg-muted/50 rounded-lg border border-border/50">
                        <h4 className="text-xs sm:text-sm font-semibold text-muted-foreground mb-2">Plan Limits:</h4>
                        <ul className="space-y-1">
                          {plan.limitations.map((limitation) => (
                            <li key={limitation} className="text-xs text-muted-foreground/80 font-medium">
                              • {limitation}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <Button
                      asChild
                      className={`w-full py-3 sm:py-4 text-sm font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 ${
                        plan.popular
                          ? `bg-gradient-to-r ${plan.gradient} hover:shadow-emerald-500/25 text-white border-0`
                          : `bg-gradient-to-r ${plan.gradient} hover:shadow-lg text-white border-0`
                      }`}
                    >
                      <Link href="/contact" className="flex items-center justify-center gap-2">
                        {plan.cta}
                        <plan.icon className="w-4 h-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              </HoverCardEffect>
            </TextReveal>
          ))}
        </div>

        <TextReveal delay={600}>
          <div className="text-center mt-12 sm:mt-16">
            <div className="max-w-3xl mx-auto p-8 bg-gradient-to-r from-blue-50 to-emerald-50 dark:from-blue-950/30 dark:to-emerald-950/30 rounded-2xl border border-blue-200 dark:border-blue-800">
              <h3 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent mb-4">
                Need Something Different?
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground mb-6 leading-relaxed">
                We understand every business is unique. Let us create a tailored solution that perfectly fits your
                specific requirements and budget.
              </p>
              <Button
                asChild
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-700 hover:to-emerald-700 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              >
                <Link href="/contact" className="flex items-center gap-2">
                  Get Custom Quote
                  <Sparkles className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </div>
        </TextReveal>
      </div>
    </section>
  )
}
