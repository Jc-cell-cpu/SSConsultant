import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Marquee } from "@/components/ui/marquee"
import { TextReveal } from "@/components/ui/text-reveal"
import { Calendar, Clock } from "lucide-react"

const complianceDates = [
  { date: "10th", task: "GSTR-1 Filing", type: "Monthly" },
  { date: "11th", task: "TDS Return Filing", type: "Monthly" },
  { date: "15th", task: "PF & ESI Returns", type: "Monthly" },
  { date: "20th", task: "GSTR-3B Filing", type: "Monthly" },
  { date: "25th", task: "TCS Return Filing", type: "Quarterly" },
  { date: "30th", task: "GST Payment", type: "Monthly" },
  { date: "31st", task: "ITR Filing", type: "Annual" },
]

export function ComplianceCalendar() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <TextReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Never Miss a Deadline</h2>
          </TextReveal>
          <TextReveal delay={200}>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Stay on top of all your compliance requirements with our comprehensive calendar and reminder system.
            </p>
          </TextReveal>
        </div>

        <TextReveal delay={400}>
          <Card className="mb-8">
            <CardHeader className="text-center">
              <CardTitle className="flex items-center justify-center space-x-2">
                <Calendar className="h-5 w-5 text-blue-500" />
                <span>Important Compliance Dates</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Marquee speed={30} pauseOnHover className="py-4">
                <div className="flex space-x-8">
                  {complianceDates.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center space-x-4 bg-white dark:bg-slate-800 rounded-lg p-4 shadow-sm border min-w-max"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-lg flex items-center justify-center text-white font-bold">
                        {item.date}
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{item.task}</div>
                        <div className="text-sm text-muted-foreground flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {item.type}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Marquee>
            </CardContent>
          </Card>
        </TextReveal>

        <TextReveal delay={600}>
          <div className="text-center">
            <p className="text-muted-foreground">
              <strong>Pro Tip:</strong> Our automated reminder system ensures you never miss any compliance deadline.
              Get alerts 7 days, 3 days, and 1 day before each due date.
            </p>
          </div>
        </TextReveal>
      </div>
    </section>
  )
}
