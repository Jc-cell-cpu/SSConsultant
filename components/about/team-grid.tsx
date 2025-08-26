import { Card, CardContent } from "@/components/ui/card"
import { HoverCardEffect } from "@/components/ui/hover-card-effect"
import { TextReveal } from "@/components/ui/text-reveal"
import { Linkedin } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const teamMembers = [
  {
    name: "CA Rajesh Kumar",
    role: "Founder & Managing Director",
    specialization: "Tax Strategy & Compliance",
    bio: "15+ years experience in taxation and business advisory",
    image: "/ca-rajesh-founder.png",
    linkedin: "https://linkedin.com/in/rajeshkumar-ca",
    featured: true,
  },
  {
    name: "CA Priya Sharma",
    role: "Senior Tax Consultant",
    specialization: "GST & Indirect Tax",
    bio: "Expert in GST compliance and indirect taxation",
    image: "/ca-priya-sharma.png",
    linkedin: "https://linkedin.com/in/priyasharma-ca",
  },
  {
    name: "Amit Patel",
    role: "Tax Associate",
    specialization: "Income Tax & TDS",
    bio: "Specialized in individual and corporate income tax",
    image: "/amit-patel-associate.png",
    linkedin: "https://linkedin.com/in/amitpatel-tax",
  },
  {
    name: "Sunita Agarwal",
    role: "Compliance Manager",
    specialization: "Regulatory Compliance",
    bio: "Ensures timely compliance across all regulations",
    image: "/sunita-agarwal-manager.png",
    linkedin: "https://linkedin.com/in/sunitaagarwal-compliance",
  },
  {
    name: "Vikram Singh",
    role: "Business Advisor",
    specialization: "Corporate Advisory",
    bio: "Strategic business and financial advisory services",
    image: "/vikram-singh-advisor.png",
    linkedin: "https://linkedin.com/in/vikramsingh-advisor",
  },
]

export function TeamGrid() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <TextReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Meet Our Expert Team</h2>
          </TextReveal>
          <TextReveal delay={200}>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Our team of certified professionals brings decades of combined experience in taxation, compliance, and
              business advisory.
            </p>
          </TextReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <TextReveal key={member.name} delay={index * 150}>
              <HoverCardEffect>
                <Card
                  className={`h-full overflow-hidden ${member.featured ? "border-2 border-blue-200 dark:border-blue-800" : ""}`}
                >
                  <CardContent className="p-0">
                    <div className="relative h-64">
                      <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                      {member.featured && (
                        <div className="absolute top-4 left-4">
                          <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                            Founder
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-foreground mb-1">{member.name}</h3>
                      <p className="text-blue-600 font-medium mb-2">{member.role}</p>
                      <p className="text-sm text-emerald-600 mb-3">{member.specialization}</p>
                      <p className="text-muted-foreground text-sm mb-4">{member.bio}</p>
                      <Link
                        href={member.linkedin}
                        className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
                      >
                        <Linkedin className="h-4 w-4" />
                        <span className="text-sm">Connect</span>
                      </Link>
                    </div>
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
