import { Card, CardContent } from "@/components/ui/card"
import { TextReveal } from "@/components/ui/text-reveal"
import { Heart, GraduationCap, Shield, Coffee, Car, Smartphone, Plane, Gift, Home, Zap } from "lucide-react"

const benefits = [
  {
    icon: Heart,
    title: "Health Insurance",
    description: "Comprehensive medical coverage for you and your family",
  },
  {
    icon: GraduationCap,
    title: "Learning & Development",
    description: "Annual budget for courses, certifications, and conferences",
  },
  {
    icon: Shield,
    title: "Life Insurance",
    description: "Group life insurance coverage with additional benefits",
  },
  {
    icon: Coffee,
    title: "Flexible Hours",
    description: "Work when you're most productive with flexible timing",
  },
  {
    icon: Car,
    title: "Transport Allowance",
    description: "Monthly transport reimbursement for commuting",
  },
  {
    icon: Smartphone,
    title: "Device Allowance",
    description: "Annual allowance for laptops, phones, and work equipment",
  },
  {
    icon: Plane,
    title: "Paid Time Off",
    description: "Generous vacation days plus sick leave and personal days",
  },
  {
    icon: Gift,
    title: "Performance Bonus",
    description: "Annual performance-based bonuses and recognition rewards",
  },
  {
    icon: Home,
    title: "Remote Work",
    description: "Option to work from home with full support and equipment",
  },
  {
    icon: Zap,
    title: "Wellness Programs",
    description: "Gym memberships, mental health support, and wellness activities",
  },
]

export function Benefits() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <TextReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Benefits & Perks</h2>
          </TextReveal>
          <TextReveal delay={200}>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We offer competitive benefits and perks to ensure our team members are well taken care of and motivated to
              do their best work.
            </p>
          </TextReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {benefits.map((benefit, index) => (
            <TextReveal key={benefit.title} delay={index * 100}>
              <Card className="text-center h-full hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{benefit.title}</h3>
                  <p className="text-sm text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            </TextReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
