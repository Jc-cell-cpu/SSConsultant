import { Card, CardContent } from "@/components/ui/card"
import { AnimatedCounter } from "@/components/ui/animated-counter"
import { TextReveal } from "@/components/ui/text-reveal"
import { Award, Users, Clock, Shield } from "lucide-react"

const stats = [
  {
    icon: Award,
    value: 15,
    suffix: "+",
    label: "Years Experience",
    description: "Trusted expertise in tax and compliance",
  },
  {
    icon: Users,
    value: 10000,
    suffix: "+",
    label: "Returns Filed",
    description: "Successfully processed tax returns",
  },
  {
    icon: Clock,
    value: 99.9,
    suffix: "%",
    label: "On-Time Filing",
    description: "Never miss a deadline with us",
  },
  {
    icon: Shield,
    value: 500,
    suffix: "+",
    label: "Happy Clients",
    description: "Businesses trust us for their taxes",
  },
]

const features = [
  {
    title: "Expert Team",
    description: "Certified tax professionals with deep industry knowledge and experience.",
  },
  {
    title: "Technology Driven",
    description: "Modern tools and processes for accurate, efficient tax filing and compliance.",
  },
  {
    title: "Personalized Service",
    description: "Dedicated support tailored to your specific business needs and requirements.",
  },
  {
    title: "Transparent Pricing",
    description: "Clear, upfront pricing with no hidden fees or surprise charges.",
  },
]

export function WhyChooseUsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <TextReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Why Choose GST & Tax Pro?</h2>
          </TextReveal>
          <TextReveal delay={200}>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              With over a decade of experience and thousands of satisfied clients, we're your trusted partner for all
              tax and compliance needs.
            </p>
          </TextReveal>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <TextReveal key={stat.label} delay={index * 100}>
              <Card className="text-center p-6 hover:shadow-lg transition-shadow">
                <CardContent className="p-0">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">
                    <AnimatedCounter to={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="font-semibold text-foreground mb-1">{stat.label}</div>
                  <div className="text-sm text-muted-foreground">{stat.description}</div>
                </CardContent>
              </Card>
            </TextReveal>
          ))}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <TextReveal key={feature.title} delay={index * 150}>
              <div className="flex items-start space-x-4">
                <div className="w-2 h-2 bg-emerald-500 rounded-full mt-3 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            </TextReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
