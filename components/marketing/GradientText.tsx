import { cn } from "@/lib/utils"
import { ReactNode } from "react"

interface GradientTextProps {
  children: ReactNode
  className?: string
  gradient?: "primary" | "green" | "blue"
}

export function GradientText({ 
  children, 
  className,
  gradient = "primary"
}: GradientTextProps) {
  const gradientClasses = {
    primary: "bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent",
    green: "bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent",
    blue: "bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent",
  }

  return (
    <span className={cn(gradientClasses[gradient], className)}>
      {children}
    </span>
  )
}


