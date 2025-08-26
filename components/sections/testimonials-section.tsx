import { Card, CardContent } from "@/components/ui/card"
import { TextReveal } from "@/components/ui/text-reveal"
import { Star } from "lucide-react"
import Image from "next/image"

const testimonials = [
  {
    name: "Rajesh Kumar",
    company: "Kumar Enterprises",
    role: "Managing Director",
    content:
      "GST & Tax Pro has been handling our tax compliance for 3 years. Their expertise and timely service have saved us from penalties and helped optimize our tax planning.",
    rating: 5,
    avatar: "/professional-indian-businessman.png",
  },
  {
    name: "Priya Sharma",
    company: "Sharma Textiles",
    role: "Finance Head",
    content:
      "Excellent service and very professional team. They handle all our GST filings and income tax returns with complete accuracy. Highly recommended for businesses.",
    rating: 5,
    avatar: "/team-member-2.png",
  },
  {
    name: "Amit Patel",
    company: "TechStart Solutions",
    role: "Founder & CEO",
    content:
      "As a startup, we needed reliable tax support. Their team guided us through GST registration, compliance, and tax planning. Great value for money.",
    rating: 5,
    avatar: "/young-indian-entrepreneur.png",
  },
  {
    name: "Sunita Agarwal",
    company: "Agarwal Traders",
    role: "Partner",
    content:
      "Very satisfied with their services. They are always available for queries and provide clear explanations. Our tax filings are always on time and accurate.",
    rating: 5,
    avatar: "/middle-aged-indian-businesswoman.png",
  },
  {
    name: "Vikram Singh",
    company: "Singh Manufacturing",
    role: "Director",
    content:
      "Professional, reliable, and cost-effective. They've helped us navigate complex tax regulations and saved us significant time and money. Excellent team!",
    rating: 5,
    avatar: "/senior-indian-businessman.png",
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <TextReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">What Our Clients Say</h2>
          </TextReveal>
          <TextReveal delay={200}>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our satisfied clients have to say about our tax services and
              support.
            </p>
          </TextReveal>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TextReveal key={testimonial.name} delay={index * 150}>
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  {/* Rating */}
                  <div className="flex items-center mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  {/* Content */}
                  <blockquote className="text-muted-foreground mb-6 italic">"{testimonial.content}"</blockquote>

                  {/* Author */}
                  <div className="flex items-center">
                    <Image
                      src={testimonial.avatar || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={48}
                      height={48}
                      className="rounded-full mr-4"
                    />
                    <div>
                      <div className="font-semibold text-foreground">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.role}, {testimonial.company}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TextReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
