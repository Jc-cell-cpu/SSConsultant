import { Card, CardContent } from "@/components/ui/card"
import { Marquee } from "@/components/ui/marquee"
import { TextReveal } from "@/components/ui/text-reveal"
import Image from "next/image"

const cultureImages = [
  {
    src: "/office-team-meeting.png",
    alt: "Team collaboration meeting",
  },
  {
    src: "/office-workspace.png",
    alt: "Modern office workspace",
  },
  {
    src: "/team-celebration.png",
    alt: "Team celebrating success",
  },
  {
    src: "/training-session.png",
    alt: "Professional training session",
  },
]

export function WorkCulture() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <TextReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Our Work Culture</h2>
          </TextReveal>
          <TextReveal delay={200}>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We foster a collaborative environment where continuous learning, innovation, and work-life balance are at
              the core of everything we do.
            </p>
          </TextReveal>
        </div>

        <TextReveal delay={400}>
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <Marquee speed={40} pauseOnHover className="py-8">
                <div className="flex space-x-6">
                  {cultureImages.map((image, index) => (
                    <div key={index} className="relative w-80 h-48 rounded-lg overflow-hidden shadow-lg">
                      <Image src={image.src || "/placeholder.svg"} alt={image.alt} fill className="object-cover" />
                    </div>
                  ))}
                </div>
              </Marquee>
            </CardContent>
          </Card>
        </TextReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <TextReveal delay={600}>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-foreground mb-3">Continuous Learning</h3>
              <p className="text-muted-foreground">
                Regular training sessions and certifications to stay updated with the latest tax regulations and
                technology.
              </p>
            </div>
          </TextReveal>
          <TextReveal delay={700}>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-foreground mb-3">Work-Life Balance</h3>
              <p className="text-muted-foreground">
                Flexible working hours and remote work options to ensure our team maintains a healthy work-life balance.
              </p>
            </div>
          </TextReveal>
          <TextReveal delay={800}>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-foreground mb-3">Team Collaboration</h3>
              <p className="text-muted-foreground">
                Open communication and collaborative approach to problem-solving and client service delivery.
              </p>
            </div>
          </TextReveal>
        </div>
      </div>
    </section>
  )
}
