"use client"

import { Button } from "@/components/ui/button"
import { Container } from "./Container"
import { Section } from "./Section"
import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface CTAProps {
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
  variant?: "default" | "primary" | "gradient"
  className?: string
}

export function CTA({
  title = "Ready to get started?",
  description = "Join hundreds of farmers already using Digikraal to manage their livestock.",
  primaryAction = {
    label: "Start Free Trial",
    href: "/signup",
  },
  secondaryAction,
  variant = "default",
  className,
}: CTAProps) {
  const variantClasses = {
    default: "bg-muted/50",
    primary: "bg-primary text-primary-foreground",
    gradient: "bg-gradient-to-r from-primary to-primary/80 text-primary-foreground",
  }

  return (
    <Section 
      background={variant === "primary" ? "primary" : "muted"}
      className={cn(variantClasses[variant], className)}
    >
      <Container size="lg">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            {title}
          </h2>
          <p className="mt-4 text-lg opacity-90 sm:text-xl">
            {description}
          </p>
          
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {primaryAction && (
              <Button 
                size="lg" 
                variant={variant === "primary" ? "secondary" : "default"}
                className="group w-full sm:w-auto"
                asChild
              >
                <Link href={primaryAction.href}>
                  {primaryAction.label}
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            )}
            {secondaryAction && (
              <Button 
                size="lg" 
                variant={variant === "primary" ? "outline" : "ghost"}
                className="w-full sm:w-auto"
                asChild
              >
                <Link href={secondaryAction.href}>
                  {secondaryAction.label}
                </Link>
              </Button>
            )}
          </div>
        </div>
      </Container>
    </Section>
  )
}


