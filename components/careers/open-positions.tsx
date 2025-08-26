"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { HoverCardEffect } from "@/components/ui/hover-card-effect"
import { TextReveal } from "@/components/ui/text-reveal"
import { ApplyModal } from "@/components/careers/apply-modal"
import { MapPin, Clock, Users } from "lucide-react"

const jobCategories = ["All", "Tax", "Advisory", "Operations", "Sales", "Support"]

const openPositions = [
  {
    id: 1,
    title: "Senior Tax Consultant",
    department: "Tax",
    level: "Senior",
    location: "Mumbai",
    workType: "Hybrid",
    description: "Lead GST and income tax compliance for enterprise clients with complex requirements.",
    requirements: ["CA qualification", "5+ years tax experience", "GST expertise", "Client management skills"],
  },
  {
    id: 2,
    title: "Tax Associate",
    department: "Tax",
    level: "Junior",
    location: "Mumbai",
    workType: "Office",
    description: "Support tax filing and compliance activities for individual and small business clients.",
    requirements: ["Commerce graduate", "1-2 years experience", "Attention to detail", "Communication skills"],
  },
  {
    id: 3,
    title: "Business Development Executive",
    department: "Sales",
    level: "Mid",
    location: "Remote",
    workType: "Remote",
    description: "Drive new client acquisition and expand our market presence in the SME segment.",
    requirements: ["MBA preferred", "3+ years B2B sales", "Fintech experience", "Target achievement record"],
  },
  {
    id: 4,
    title: "Compliance Manager",
    department: "Operations",
    level: "Senior",
    location: "Mumbai",
    workType: "Hybrid",
    description: "Oversee compliance processes and ensure quality standards across all client deliverables.",
    requirements: ["CA/CS qualification", "4+ years compliance", "Process improvement", "Team leadership"],
  },
  {
    id: 5,
    title: "Customer Success Specialist",
    department: "Support",
    level: "Junior",
    location: "Mumbai",
    workType: "Office",
    description: "Provide exceptional support to clients and ensure their success with our services.",
    requirements: ["Graduate degree", "Customer service experience", "Problem-solving skills", "Empathy"],
  },
]

export function OpenPositions() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedJob, setSelectedJob] = useState<(typeof openPositions)[0] | null>(null)
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false)

  const filteredPositions =
    selectedCategory === "All" ? openPositions : openPositions.filter((job) => job.department === selectedCategory)

  const handleApply = (job: (typeof openPositions)[0]) => {
    setSelectedJob(job)
    setIsApplyModalOpen(true)
  }

  return (
    <section id="open-positions" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <TextReveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Open Positions</h2>
          </TextReveal>
          <TextReveal delay={200}>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Explore exciting opportunities to grow your career in tax and compliance. We're always looking for
              talented individuals to join our team.
            </p>
          </TextReveal>
        </div>

        {/* Category Filter */}
        <TextReveal delay={400}>
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {jobCategories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className="mb-2"
              >
                {category}
              </Button>
            ))}
          </div>
        </TextReveal>

        {/* Job Listings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredPositions.map((job, index) => (
            <TextReveal key={job.id} delay={index * 150}>
              <HoverCardEffect>
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl font-semibold mb-2">{job.title}</CardTitle>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                          <div className="flex items-center">
                            <Users className="h-4 w-4 mr-1" />
                            {job.department}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1" />
                            {job.location}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1" />
                            {job.workType}
                          </div>
                        </div>
                        <Badge variant="secondary">{job.level} Level</Badge>
                      </div>
                    </div>
                    <CardDescription className="mt-4">{job.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-6">
                      <h4 className="font-medium text-foreground mb-3">Key Requirements:</h4>
                      <ul className="space-y-2">
                        {job.requirements.map((req, idx) => (
                          <li key={idx} className="flex items-start text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mr-3 mt-2 flex-shrink-0" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Button
                      onClick={() => handleApply(job)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      Apply Now
                    </Button>
                  </CardContent>
                </Card>
              </HoverCardEffect>
            </TextReveal>
          ))}
        </div>

        {filteredPositions.length === 0 && (
          <TextReveal delay={300}>
            <div className="text-center py-12">
              <p className="text-muted-foreground">No positions available in this category at the moment.</p>
            </div>
          </TextReveal>
        )}
      </div>

      <ApplyModal isOpen={isApplyModalOpen} onClose={() => setIsApplyModalOpen(false)} job={selectedJob} />
    </section>
  )
}
