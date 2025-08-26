import { Card, CardContent } from "@/components/ui/card"
import { TextReveal } from "@/components/ui/text-reveal"
import { Badge } from "@/components/ui/badge"
import { Linkedin, Mail } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function OwnerSpotlight() {
  return (
    <section className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <TextReveal>
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">About GST & Tax Pro</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Founded with a vision to simplify tax compliance for businesses across India, we bring expertise,
              technology, and personalized service together.
            </p>
          </div>
        </TextReveal>

        <TextReveal delay={300}>
          <Card className="max-w-4xl mx-auto overflow-hidden shadow-xl border-2">
            <CardContent className="p-0">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Owner Photo */}
                <div className="relative h-96 lg:h-auto">
                  <Image
                    src="/ca-rajesh-founder.png"
                    alt="CA Rajesh Kumar - Founder & Managing Director"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>

                {/* Owner Info */}
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="mb-6">
                    <h2 className="text-3xl font-bold text-foreground mb-2">CA Rajesh Kumar</h2>
                    <p className="text-xl text-blue-600 font-semibold mb-4">Founder & Managing Director</p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      <Badge variant="secondary">CA, CPA</Badge>
                      <Badge variant="secondary">15+ Years Experience</Badge>
                      <Badge variant="secondary">Tax Expert</Badge>
                    </div>
                  </div>

                  <div className="space-y-4 text-muted-foreground mb-6">
                    <p>
                      With over 15 years of experience in taxation and compliance, CA Rajesh Kumar founded GST & Tax Pro
                      with a mission to make tax compliance simple and accessible for businesses of all sizes.
                    </p>
                    <p>
                      A Chartered Accountant and Certified Public Accountant, Rajesh has helped thousands of businesses
                      navigate complex tax regulations while optimizing their tax strategies for growth.
                    </p>
                    <p>
                      His expertise spans across GST, Income Tax, Corporate Law, and Financial Advisory, making him a
                      trusted advisor for businesses across various industries.
                    </p>
                  </div>

                  <div className="flex items-center space-x-4">
                    <Link
                      href="https://linkedin.com/in/rajeshkumar-ca"
                      className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
                    >
                      <Linkedin className="h-5 w-5" />
                      <span>LinkedIn</span>
                    </Link>
                    <Link
                      href="mailto:rajesh@gsttaxpro.com"
                      className="flex items-center space-x-2 text-emerald-600 hover:text-emerald-700 transition-colors"
                    >
                      <Mail className="h-5 w-5" />
                      <span>Email</span>
                    </Link>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TextReveal>
      </div>
    </section>
  )
}
