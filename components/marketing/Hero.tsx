"use client"

import { Button } from "@/components/ui/button"
import { Container } from "./Container"
import { GradientText } from "./GradientText"
import { ArrowRight, Play } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface HeroProps {
  title?: string
  description?: string
  primaryAction?: {
    label: string
    href: string
  }
  secondaryAction?: {
    label: string
    href: string
  }
  className?: string
}

export function Hero({
  title = "Digital Infrastructure for African Livestock",
  description = "Live tracking, virtual fencing, theft prevention, and health intelligence for livestock management across South Africa.",
  primaryAction = {
    label: "Get Started",
    href: "/signup",
  },
  secondaryAction = {
    label: "Watch Demo",
    href: "#demo",
  },
  className,
}: HeroProps) {
  return (
    <section className={cn("relative overflow-hidden pt-20 pb-16 sm:pt-24 sm:pb-20 lg:pt-32 lg:pb-28", className)}>
      <Container size="lg" className="relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center rounded-full border bg-muted/50 px-4 py-1.5 text-sm">
            <span className="mr-2 h-2 w-2 animate-pulse rounded-full bg-primary"></span>
            <span>Now available in South Africa</span>
          </div>
          
          <h1 className="mb-6 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            {title.split(" ").map((word, i) => 
              i === 0 ? (
                <GradientText key={i} gradient="primary">
                  {word}{" "}
                </GradientText>
              ) : (
                <span key={i}>{word}{" "}</span>
              )
            )}
          </h1>
          
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground sm:text-xl">
            {description}
          </p>
          
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            {primaryAction && (
              <Button size="lg" className="group w-full sm:w-auto" asChild>
                <Link href={primaryAction.href}>
                  {primaryAction.label}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            )}
            {secondaryAction && (
              <Button 
                size="lg" 
                variant="outline" 
                className="w-full sm:w-auto"
                asChild
              >
                <Link href={secondaryAction.href}>
                  <Play className="mr-2 h-4 w-4" />
                  {secondaryAction.label}
                </Link>
              </Button>
            )}
          </div>
          
          <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary sm:text-4xl">24/7</div>
              <div className="mt-1 text-sm text-muted-foreground">Live Tracking</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary sm:text-4xl">99.9%</div>
              <div className="mt-1 text-sm text-muted-foreground">Uptime</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary sm:text-4xl">500+</div>
              <div className="mt-1 text-sm text-muted-foreground">Farms</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary sm:text-4xl">50K+</div>
              <div className="mt-1 text-sm text-muted-foreground">Livestock</div>
            </div>
          </div>
        </div>
      </Container>
      
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-primary/20 blur-3xl"></div>
        <div className="absolute -right-40 -bottom-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl"></div>
      </div>
    </section>
  )
}


