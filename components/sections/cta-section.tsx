import Link from "next/link";
import { Button } from "@/components/ui/button";
import { TextReveal } from "@/components/ui/text-reveal";
import { ArrowRight, Phone } from "lucide-react";

export function CtaSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <TextReveal>
          <div className="bg-gradient-to-r from-blue-600 to-emerald-500 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full -translate-x-16 -translate-y-16" />
              <div className="absolute bottom-0 right-0 w-40 h-40 bg-white rounded-full translate-x-20 translate-y-20" />
              <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-white rounded-full -translate-y-12" />
            </div>

            {/* Content */}
            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                Join thousands of businesses who trust us with their tax
                compliance. Get expert help with your GST filing and tax returns
                today.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-white text-white hover:bg-blue-50 px-8 py-3 text-lg "
                >
                  <Link href="/contact">
                    Start Filing Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white dark:text-white px-8 py-3 text-lg bg-transparent"
                >
                  <Link href="tel:+919876543210">
                    <Phone className="mr-2 h-5 w-5" />
                    Call Us Now
                  </Link>
                </Button>
              </div>

              {/* Trust Indicator */}
              <div className="mt-8 text-blue-100 text-sm">
                <p>Free consultation • No hidden fees • 15+ years experience</p>
              </div>
            </div>
          </div>
        </TextReveal>
      </div>
    </section>
  );
}
