import Link from "next/link"
import { Button } from "@/components/ui/button"
import { TextReveal } from "@/components/ui/text-reveal"
import { ArrowRight, Users } from "lucide-react"

export function CareersHero() {
  return (
    <section className="relative pt-24 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-400/10 to-emerald-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-br from-emerald-400/8 to-teal-400/8 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto text-center">
        <TextReveal>
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8">
            <Users className="h-8 w-8 text-white" />
          </div>
        </TextReveal>

        <TextReveal delay={200}>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">Build Fintech Confidence with Us</h1>
        </TextReveal>

        <TextReveal delay={400}>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            Join our team of tax professionals and help businesses across India achieve compliance excellence. We're
            looking for passionate individuals who want to make a difference in the fintech space.
          </p>
        </TextReveal>

        <TextReveal delay={600}>
          <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg">
            <Link href="#open-positions">
              View Open Roles
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </TextReveal>
      </div>
    </section>
  )
}
