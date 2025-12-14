import { Hero } from "@/components/marketing/Hero"
import { FeatureGrid, type Feature } from "@/components/marketing/FeatureGrid"
import { Stats, type Stat } from "@/components/marketing/Stats"
import { Testimonial, type TestimonialData } from "@/components/marketing/Testimonial"
import { CTA } from "@/components/marketing/CTA"
import {
  MapPin,
  Shield,
  Activity,
  Heart,
  Bell,
  TrendingUp,
  Radio,
  Zap,
} from "lucide-react"

export default function MarketingHome() {
  const features: Feature[] = [
    {
      icon: MapPin,
      title: "Real-Time Tracking",
      description: "Track your livestock 24/7 with GPS-enabled smart collars. Know exactly where every animal is at all times.",
    },
    {
      icon: Shield,
      title: "Virtual Fencing",
      description: "Create and manage virtual boundaries without physical fences. Get instant alerts when animals breach zones.",
    },
    {
      icon: Heart,
      title: "Health Monitoring",
      description: "Monitor vital signs, activity levels, and health metrics. Early detection of health issues saves lives.",
    },
    {
      icon: Bell,
      title: "Theft Prevention",
      description: "Instant alerts for unauthorized movement. Protect your valuable livestock with advanced monitoring.",
    },
    {
      icon: Activity,
      title: "Pasture Management",
      description: "Optimize grazing patterns and pasture utilization with data-driven insights and recommendations.",
    },
    {
      icon: TrendingUp,
      title: "Analytics & Insights",
      description: "Comprehensive analytics on movement patterns, health trends, and operational efficiency.",
    },
  ]

  const stats: Stat[] = [
    {
      value: "500+",
      label: "Active Farms",
      description: "Trusted across South Africa",
    },
    {
      value: "50K+",
      label: "Livestock Tracked",
      description: "Real-time monitoring",
    },
    {
      value: "99.9%",
      label: "System Uptime",
      description: "Reliable infrastructure",
    },
    {
      value: "24/7",
      label: "Live Monitoring",
      description: "Always connected",
    },
  ]

  const testimonials: TestimonialData[] = [
    {
      name: "Johan van der Merwe",
      role: "Farm Owner",
      company: "Klein Karoo Farm",
      content: "Digikraal has transformed how we manage our cattle. The virtual fencing alone has saved us thousands in fence maintenance costs, and the theft alerts have already prevented two incidents.",
      rating: 5,
    },
    {
      name: "Sarah Nkomo",
      role: "Livestock Manager",
      company: "Highveld Ranch",
      content: "The health monitoring features are incredible. We caught a sick animal early thanks to the temperature alerts, and it made all the difference. This system pays for itself.",
      rating: 5,
    },
    {
      name: "Pieter Botha",
      role: "Operations Director",
      company: "Western Cape Agri",
      content: "Managing 2000+ head of cattle used to be overwhelming. Now with Digikraal, we have complete visibility and control. The analytics help us make better decisions every day.",
      rating: 5,
    },
  ]

  return (
    <>
      <Hero />
      
      <Stats stats={stats} />
      
      <FeatureGrid
        title="Everything You Need for Modern Livestock Management"
        description="Comprehensive tools and features designed for South African farms"
        features={features}
        columns={3}
      />
      
      <Testimonial
        title="Trusted by Farmers Across South Africa"
        description="See what our customers are saying about Digikraal"
        testimonials={testimonials}
      />
      
      <CTA
        title="Ready to Transform Your Livestock Management?"
        description="Join hundreds of farms already using Digikraal to improve operations and protect their livestock."
        primaryAction={{
          label: "Get Started Today",
          href: "/signup",
        }}
        secondaryAction={{
          label: "Schedule a Demo",
          href: "/contact",
        }}
      />
    </>
  )
}


