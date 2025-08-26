import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { HoverCardEffect } from "@/components/ui/hover-card-effect"
import { TextReveal } from "@/components/ui/text-reveal"
import { FileText, Calculator, Shield, Building, AlertTriangle, BookOpen, Calendar, ArrowRight } from "lucide-react"

const services = [
  {
    icon: FileText,
    title: "GST Filing",
    description: "Monthly and quarterly GST returns filed accurately with complete compliance and optimization.",
    features: [
      "GSTR-1, GSTR-3B, GSTR-9 filing",
      "Input Tax Credit reconciliation",
      "Late fee and penalty minimization",
      "GST audit and compliance review",
    ],
    pricing: "Starting ₹2,500/month",
  },
  {
    icon: Calculator,
    title: "Income Tax Filing",
    description: "Individual and business income tax returns with maximum deductions and refund optimization.",
    features: [
      "ITR-1 to ITR-7 filing",
      "Tax planning and optimization",
      "Refund processing and tracking",
      "Assessment and scrutiny support",
    ],
    pricing: "Starting ₹1,500/return",
  },
  {
    icon: Building,
    title: "GST Registration",
    description: "Complete GST registration process with documentation support and compliance setup.",
    features: [
      "New GST registration",
      "GST cancellation/surrender",
      "Amendment in GST registration",
      "Composition scheme registration",
    ],
    pricing: "Starting ₹3,000",
  },
  {
    icon: Shield,
    title: "Tax Advisory & Planning",
    description: "Strategic tax planning and advisory services to minimize tax liability legally and efficiently.",
    features: [
      "Tax structure optimization",
      "Investment planning for tax savings",
      "Business restructuring advice",
      "Compliance risk assessment",
    ],
    pricing: "Starting ₹5,000/consultation",
  },
  {
    icon: BookOpen,
    title: "Annual Returns",
    description: "Comprehensive annual return filing for companies, LLPs, and other business entities.",
    features: [
      "Annual return preparation",
      "Board resolution drafting",
      "Statutory compliance review",
      "ROC filing and follow-up",
    ],
    pricing: "Starting ₹8,000",
  },
  {
    icon: AlertTriangle,
    title: "Notice Handling",
    description: "Expert assistance with tax notices, assessments, appeals, and dispute resolution.",
    features: [
      "Notice analysis and response",
      "Assessment proceedings support",
      "Appeal filing and representation",
      "Settlement and negotiation",
    ],
    pricing: "Starting ₹10,000/case",
  },
  {
    icon: Calendar,
    title: "Bookkeeping Services",
    description: "Professional bookkeeping and accounting services to maintain accurate financial records.",
    features: [
      "Daily transaction recording",
      "Bank reconciliation",
      "Financial statements preparation",
      "MIS reporting and analysis",
    ],
    pricing: "Starting ₹5,000/month",
  },
]

export function ServicesList() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <TextReveal key={service.title} delay={index * 100}>
              <HoverCardEffect>
                <Card className="h-full border-2 hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center">
                          <service.icon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-xl font-semibold">{service.title}</CardTitle>
                          <div className="text-sm text-emerald-600 font-medium mt-1">{service.pricing}</div>
                        </div>
                      </div>
                    </div>
                    <CardDescription className="text-muted-foreground mt-4">{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3 mb-6">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-start text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-3 mt-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button asChild variant="outline" className="w-full group bg-transparent">
                      <Link href="/contact">
                        Know More
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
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
