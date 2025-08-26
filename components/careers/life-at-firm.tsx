import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { HoverCardEffect } from "@/components/ui/hover-card-effect"
import { TextReveal } from "@/components/ui/text-reveal"
import { TrendingUp, Users, Clock } from "lucide-react"

const lifeAspects = [
  {
    icon: TrendingUp,
    title: "Professional Growth",
    description:
      "Continuous learning opportunities with certifications, training programs, and mentorship from industry experts.",
    features: [
      "Regular skill development",
      "Career advancement paths",
      "Industry certifications",
      "Conference attendance",
    ],
  },
  {
    icon: Users,
    title: "Mentorship & Support",
    description:
      "Work alongside experienced professionals who are committed to your success and professional development.",
    features: ["One-on-one mentoring", "Peer learning groups", "Regular feedback sessions", "Knowledge sharing"],
  },
  {
    icon: Clock,
    title: "Work-Life Balance",
    description:
      "Flexible working arrangements that help you maintain a healthy balance between professional and personal life.",
    features: ["Flexible hours", "Remote work options", "Wellness programs", "Paid time off"],
  },
]

export function LifeAtFirm() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <TextReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Life at GST & Tax Pro</h2>
          </TextReveal>
          <TextReveal delay={200}>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We believe in creating an environment where our team members can thrive both professionally and
              personally.
            </p>
          </TextReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {lifeAspects.map((aspect, index) => (
            <TextReveal key={aspect.title} delay={index * 200}>
              <HoverCardEffect>
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200 dark:hover:border-blue-800">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <aspect.icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl font-semibold">{aspect.title}</CardTitle>
                    <CardDescription>{aspect.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {aspect.features.map((feature) => (
                        <li key={feature} className="flex items-center text-sm text-muted-foreground">
                          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-3 flex-shrink-0" />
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
