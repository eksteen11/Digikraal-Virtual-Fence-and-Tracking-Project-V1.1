import { Container } from "./Container"
import { Section } from "./Section"
import { cn } from "@/lib/utils"

export interface Stat {
  value: string
  label: string
  description?: string
}

interface StatsProps {
  stats: Stat[]
  title?: string
  description?: string
  columns?: 2 | 3 | 4
  className?: string
}

export function Stats({
  stats,
  title,
  description,
  columns = 4,
  className,
}: StatsProps) {
  const gridClasses = {
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-3",
    4: "grid-cols-2 md:grid-cols-4",
  }

  return (
    <Section className={className}>
      <Container>
        {(title || description) && (
          <div className="mx-auto max-w-2xl text-center mb-16">
            {title && (
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-4 text-lg text-muted-foreground">
                {description}
              </p>
            )}
          </div>
        )}
        
        <div className={cn("grid gap-8", gridClasses[columns])}>
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-primary sm:text-5xl md:text-6xl">
                {stat.value}
              </div>
              <div className="mt-2 text-lg font-semibold">
                {stat.label}
              </div>
              {stat.description && (
                <div className="mt-1 text-sm text-muted-foreground">
                  {stat.description}
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  )
}


