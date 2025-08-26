import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { HoverCardEffect } from "@/components/ui/hover-card-effect"
import { TextReveal } from "@/components/ui/text-reveal"
import { FileText, Calculator, Shield, Calendar, TrendingUp, AlertCircle } from "lucide-react"

const services = [
  {
    icon: FileText,
    title: "GST Filing",
    description: "Monthly and quarterly GST returns filed accurately and on time with complete compliance.",
    features: ["GSTR-1, GSTR-3B", "Input Tax Credit", "Compliance Calendar"],
  },
  {
    icon: Calculator,
    title: "Income Tax Filing",
    description: "Individual and business income tax returns with maximum deductions and refund optimization.",
    features: ["ITR Filing", "Tax Planning", "Refund Processing"],
  },
  {
    icon: Shield,
    title: "Tax Advisory",
    description: "Strategic tax planning and advisory services to minimize tax liability legally.",
    features: ["Tax Strategy", "Compliance Review", "Risk Assessment"],
  },
  {
    icon: Calendar,
    title: "Compliance Calendar",
    description: "Never miss a deadline with our comprehensive compliance tracking and reminders.",
    features: ["Due Date Alerts", "Filing Reminders", "Penalty Avoidance"],
  },
  {
    icon: TrendingUp,
    title: "Business Registration",
    description: "GST registration, business incorporation, and all regulatory compliance setup.",
    features: ["GST Registration", "Company Formation", "License Support"],
  },
  {
    icon: AlertCircle,
    title: "Notice Handling",
    description: "Expert assistance with tax notices, assessments, and dispute resolution.",
    features: ["Notice Response", "Assessment Support", "Appeal Filing"],
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <TextReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Comprehensive Tax Services</h2>
          </TextReveal>
          <TextReveal delay={200}>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              From GST filing to tax advisory, we provide end-to-end tax solutions for individuals and businesses across
              India.
            </p>
          </TextReveal>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <TextReveal key={service.title} delay={index * 100}>
              <HoverCardEffect>
                <Card className="h-full border-2 hover:border-blue-200 dark:hover:border-blue-800 transition-colors">
                  <CardHeader>
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center mb-4">
                      <service.icon className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-xl font-semibold">{service.title}</CardTitle>
                    <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-center text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-3" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </HoverCardEffect>
            </TextReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
