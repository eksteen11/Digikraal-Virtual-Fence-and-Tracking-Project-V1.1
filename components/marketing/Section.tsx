import { cn } from "@/lib/utils"
import { ReactNode } from "react"

interface SectionProps {
  children: ReactNode
  className?: string
  spacing?: "none" | "sm" | "md" | "lg" | "xl"
  background?: "default" | "muted" | "primary"
}

export function Section({ 
  children, 
  className,
  spacing = "lg",
  background = "default"
}: SectionProps) {
  const spacingClasses = {
    none: "",
    sm: "py-12 sm:py-16",
    md: "py-16 sm:py-20",
    lg: "py-20 sm:py-24 lg:py-28",
    xl: "py-24 sm:py-32 lg:py-40",
  }

  const backgroundClasses = {
    default: "bg-background",
    muted: "bg-muted/50",
    primary: "bg-primary/5",
  }

  return (
    <section 
      className={cn(
        spacingClasses[spacing],
        backgroundClasses[background],
        className
      )}
    >
      {children}
    </section>
  )
}


