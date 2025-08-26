import Link from "next/link"
import { Button } from "@/components/ui/button"
import { TextReveal } from "@/components/ui/text-reveal"
import { ArrowRight, CheckCircle } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center pt-20 sm:pt-24 pb-12 sm:pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        {/* Aurora gradient orbs - made responsive */}
        <div className="absolute top-1/4 left-1/4 w-48 h-48 sm:w-64 sm:h-64 lg:w-96 lg:h-96 bg-gradient-to-br from-blue-400/20 to-emerald-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-40 h-40 sm:w-56 sm:h-56 lg:w-80 lg:h-80 bg-gradient-to-br from-emerald-400/15 to-teal-400/15 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 right-1/3 w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64 bg-gradient-to-br from-teal-400/10 to-blue-400/10 rounded-full blur-3xl animate-pulse delay-2000" />
      </div>

      <div className="max-w-7xl mx-auto text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Headline with Text Reveal */}
          <TextReveal>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground mb-4 sm:mb-6 leading-tight">
              GST & Tax Filing,{" "}
              <span className="bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
                Done Right.
              </span>
            </h1>
          </TextReveal>

          {/* Subcopy */}
          <TextReveal delay={200}>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-3xl mx-auto leading-relaxed px-2">
              Expert GST filing, income tax returns, and comprehensive tax advisory services. Stay compliant, save time,
              and focus on growing your business while we handle your taxes.
            </p>
          </TextReveal>

          {/* Trust Indicators */}
          <TextReveal delay={400}>
            <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-3 sm:gap-6 mb-8 sm:mb-10 text-xs sm:text-sm text-muted-foreground px-2">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                <span className="whitespace-nowrap">15+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                <span className="whitespace-nowrap">10,000+ Returns Filed</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-emerald-500 flex-shrink-0" />
                <span className="whitespace-nowrap">99.9% Accuracy Rate</span>
              </div>
            </div>
          </TextReveal>

          {/* CTAs */}
          <TextReveal delay={600}>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4">
              <Button
                asChild
                size="lg"
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 text-base sm:text-lg min-h-[48px] hover:scale-105 transition-transform duration-300"
              >
                <Link href="/contact">
                  Start Filing
                  <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="w-full sm:w-auto px-6 sm:px-8 py-3 text-base sm:text-lg border-2 bg-transparent min-h-[48px] hover:scale-105 transition-transform duration-300"
              >
                <Link href="/contact">Talk to an Expert</Link>
              </Button>
            </div>
          </TextReveal>

          {/* Scroll Indicator */}
          <TextReveal delay={800}>
            <div className="mt-12 sm:mt-16">
              <Link
                href="#services"
                className="inline-flex flex-col items-center text-muted-foreground hover:text-foreground transition-colors group"
              >
                <span className="text-xs sm:text-sm mb-2">Explore Our Services</span>
                <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-current rounded-full flex justify-center">
                  <div className="w-1 h-2 sm:h-3 bg-current rounded-full mt-2 animate-bounce" />
                </div>
              </Link>
            </div>
          </TextReveal>
        </div>
      </div>
    </section>
  )
}
