import { Card, CardContent } from "@/components/ui/card"
import { TextReveal } from "@/components/ui/text-reveal"
import { Target, Heart, Shield } from "lucide-react"

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for accuracy and precision in every tax filing and advisory service we provide.",
  },
  {
    icon: Heart,
    title: "Trust",
    description: "Building long-term relationships through transparency, reliability, and ethical practices.",
  },
  {
    icon: Shield,
    title: "Integrity",
    description: "Maintaining the highest standards of professional conduct and confidentiality.",
  },
]

export function MissionValues() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <TextReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Mission & Values</h2>
          </TextReveal>
          <TextReveal delay={200}>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We're committed to simplifying tax compliance while building lasting relationships based on trust and
              excellence.
            </p>
          </TextReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <TextReveal key={value.title} delay={index * 200}>
              <Card className="text-center h-full hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <value.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-4">{value.title}</h3>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            </TextReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
