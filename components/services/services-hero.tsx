import { TextReveal } from "@/components/ui/text-reveal"

export function ServicesHero() {
  return (
    <section className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Aurora Background Header Band */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 right-0 h-full bg-gradient-to-br from-blue-50/50 to-emerald-50/50 dark:from-blue-950/20 dark:to-emerald-950/20" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-gradient-to-br from-blue-400/10 to-emerald-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-gradient-to-br from-emerald-400/8 to-teal-400/8 rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto text-center">
        <TextReveal>
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            Comprehensive Tax & Compliance Services
          </h1>
        </TextReveal>
        <TextReveal delay={200}>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From GST filing to tax advisory, we provide end-to-end solutions for all your tax and compliance needs. Our
            expert team ensures accuracy, timeliness, and complete peace of mind.
          </p>
        </TextReveal>
      </div>
    </section>
  )
}
