"use client"

import type React from "react"

import { useEffect, useRef } from "react"
import { useInView } from "framer-motion"
import { cn } from "@/lib/utils"

interface TextRevealProps {
  children: React.ReactNode
  className?: string
  delay?: number
}

export function TextReveal({ children, className, delay = 0 }: TextRevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  useEffect(() => {
    if (!ref.current || !isInView) return

    const element = ref.current
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    if (prefersReducedMotion) {
      element.style.opacity = "1"
      element.style.transform = "translateY(0)"
      return
    }

    setTimeout(() => {
      element.style.opacity = "1"
      element.style.transform = "translateY(0)"
    }, delay)
  }, [isInView, delay])

  return (
    <div
      ref={ref}
      className={cn("opacity-0 translate-y-4 transition-all duration-700 ease-out", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}
