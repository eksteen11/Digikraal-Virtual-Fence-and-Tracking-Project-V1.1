import { cn } from "@/lib/utils"
import Link from "next/link"

interface LogoProps {
  className?: string
  href?: string
  size?: "sm" | "md" | "lg"
}

export function Logo({ 
  className, 
  href = "/",
  size = "md"
}: LogoProps) {
  const sizeClasses = {
    sm: "text-lg",
    md: "text-xl",
    lg: "text-2xl",
  }

  const Comp = href ? Link : "div"

  return (
    <Comp 
      href={href}
      className={cn(
        "font-bold tracking-tight",
        sizeClasses[size],
        className
      )}
    >
      <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
        Digikraal
      </span>
    </Comp>
  )
}


