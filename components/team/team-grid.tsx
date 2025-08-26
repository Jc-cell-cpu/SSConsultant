"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { HoverCardEffect } from "@/components/ui/hover-card-effect"
import { TextReveal } from "@/components/ui/text-reveal"
import { Skeleton } from "@/components/ui/skeleton"
import { Linkedin, Mail } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

interface TeamMember {
  name: string
  role: string
  bio: string
  image: string
  linkedin?: string
  email?: string
}

interface TeamGridProps {
  featuredFirst: TeamMember
  members: TeamMember[]
}

function TeamMemberCard({
  member,
  featured = false,
  priority = false,
}: { member: TeamMember; featured?: boolean; priority?: boolean }) {
  const [imageLoading, setImageLoading] = useState(true)

  return (
    <HoverCardEffect>
      <Card
        className={`h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${featured ? "border-2 border-blue-200 dark:border-blue-800" : ""}`}
      >
        <CardContent className="p-0">
          <div className="relative h-64">
            {imageLoading && <Skeleton className="absolute inset-0 w-full h-full" />}
            <Image
              src={member.image || "/placeholder.svg"}
              alt={member.name}
              fill
              className={`object-cover transition-opacity duration-300 ${imageLoading ? "opacity-0" : "opacity-100"}`}
              priority={priority}
              onLoad={() => setImageLoading(false)}
            />
            {featured && (
              <div className="absolute top-4 left-4">
                <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">Founder</span>
              </div>
            )}
          </div>
          <div className="p-6">
            <h3 className="text-xl font-semibold text-foreground mb-1">{member.name}</h3>
            <p className="text-blue-600 font-medium mb-3">{member.role}</p>
            <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{member.bio}</p>

            <div className="flex items-center space-x-4">
              {member.linkedin && (
                <Link
                  href={member.linkedin}
                  className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="h-4 w-4" />
                  <span className="text-sm">LinkedIn</span>
                </Link>
              )}
              {member.email && (
                <Link
                  href={`mailto:${member.email}`}
                  className="inline-flex items-center space-x-2 text-emerald-600 hover:text-emerald-700 transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  <span className="text-sm">Email</span>
                </Link>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </HoverCardEffect>
  )
}

export function TeamGrid({ featuredFirst, members }: TeamGridProps) {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Featured Member (Owner) */}
        <div className="mb-16">
          <TextReveal>
            <div className="max-w-2xl mx-auto">
              <TeamMemberCard member={featuredFirst} featured priority />
            </div>
          </TextReveal>
        </div>

        {/* Team Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {members.map((member, index) => (
            <TextReveal key={member.name} delay={index * 150}>
              <TeamMemberCard member={member} />
            </TextReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
