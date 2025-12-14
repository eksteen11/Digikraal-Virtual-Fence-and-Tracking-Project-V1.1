"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { LivestockMap } from "@/components/dashboard/LivestockMap"
import { ChartCard } from "@/components/dashboard/ChartCard"
import {
  Fence,
  AlertTriangle,
  CheckCircle2,
  MapPin,
  Clock,
} from "lucide-react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import type { FenceEvent, Livestock } from "@/types"
import { formatDistanceToNow, format } from "date-fns"
import { cn } from "@/lib/utils"

export default function FencingPage() {
  const [fenceEvents, setFenceEvents] = useState<FenceEvent[]>([])
  const [livestock, setLivestock] = useState<Livestock[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 30000)
    return () => clearInterval(interval)
  }, [])

  const fetchData = async () => {
    try {
      const [fenceRes, livestockRes] = await Promise.all([
        fetch("/api/data/fencing"),
        fetch("/api/data/livestock"),
      ])

      const fenceData = await fenceRes.json()
      const livestockData = await livestockRes.json()

      setFenceEvents(fenceData.data || [])
      setLivestock(livestockData.data || [])
      setLoading(false)
    } catch (error) {
      console.error("Error fetching data:", error)
      setLoading(false)
    }
  }

  const breaches = fenceEvents.filter((e) => e.type === "breach")
  const recentBreaches = breaches.slice(0, 10)
  const returns = fenceEvents.filter((e) => e.type === "return")
  const nearBreaches = fenceEvents.filter((e) => e.type === "near_breach")

  const getSeverityColor = (severity: FenceEvent["severity"]) => {
    switch (severity) {
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-orange-500"
      case "low":
        return "bg-yellow-500"
      default:
        return "bg-gray-500"
    }
  }

  // Chart data - breaches over time
  const breachData = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - i))
    const dayBreaches = breaches.filter((e) => {
      const eventDate = new Date(e.timestamp)
      return eventDate.toDateString() === date.toDateString()
    }).length
    return {
      date: format(date, "MMM d"),
      breaches: dayBreaches,
    }
  })

  // Event type distribution
  const eventTypeData = [
    { name: "Breaches", count: breaches.length },
    { name: "Returns", count: returns.length },
    { name: "Near Breaches", count: nearBreaches.length },
    {
      name: "Zone Entries",
      count: fenceEvents.filter((e) => e.type === "zone_entry").length,
    },
    {
      name: "Zone Exits",
      count: fenceEvents.filter((e) => e.type === "zone_exit").length,
    },
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-muted-foreground">Loading fencing data...</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Virtual Fencing</h1>
        <p className="text-muted-foreground mt-1">
          Monitor virtual fence boundaries and breach events
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-red-500" />
              Total Breaches
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{breaches.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Last 24 hours</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              Returns
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {returns.length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Auto-returned</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <MapPin className="h-4 w-4 text-yellow-500" />
              Near Breaches
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {nearBreaches.length}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Warnings</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Clock className="h-4 w-4 text-blue-500" />
              Avg. Duration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {breaches.length > 0
                ? Math.round(
                    breaches.reduce((sum, b) => sum + (b.duration || 0), 0) /
                      breaches.length
                  )
                : 0}
            </div>
            <p className="text-xs text-muted-foreground mt-1">Minutes</p>
          </CardContent>
        </Card>
      </div>

      {/* Content Tabs */}
      <Tabs defaultValue="events" className="space-y-4">
        <TabsList>
          <TabsTrigger value="events">Recent Events</TabsTrigger>
          <TabsTrigger value="map">Map View</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="events" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Fence Breaches</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentBreaches.length === 0 ? (
                  <p className="text-center text-muted-foreground py-8">
                    No breaches in the last 24 hours
                  </p>
                ) : (
                  recentBreaches.map((event) => (
                    <div
                      key={event.id}
                      className="flex items-start gap-4 p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                    >
                      <div
                        className={cn(
                          "p-2 rounded-full text-white",
                          getSeverityColor(event.severity)
                        )}
                      >
                        <Fence className="h-4 w-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <h4 className="font-medium">
                              {event.livestockName} - {event.type}
                            </h4>
                            <p className="text-sm text-muted-foreground mt-1">
                              Zone: {event.fenceZone}
                            </p>
                            {event.duration && (
                              <p className="text-sm text-muted-foreground">
                                Duration: {event.duration} minutes
                              </p>
                            )}
                          </div>
                          <Badge
                            variant={
                              event.severity === "high"
                                ? "destructive"
                                : event.severity === "medium"
                                ? "secondary"
                                : "outline"
                            }
                          >
                            {event.severity}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 mt-2">
                          <span className="text-xs text-muted-foreground">
                            {formatDistanceToNow(new Date(event.timestamp), {
                              addSuffix: true,
                            })}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            Farm: {event.farmName}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="map" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Fence Events Map</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[600px] rounded-lg overflow-hidden">
                <LivestockMap
                  livestock={livestock.filter((l) =>
                    fenceEvents.some((e) => e.livestockId === l.id)
                  )}
                  className="rounded-lg"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2">
            <ChartCard
              title="Breaches Over Time"
              description="Daily fence breach events (last 7 days)"
            >
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={breachData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="breaches"
                    stroke="hsl(var(--destructive))"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </ChartCard>

            <ChartCard
              title="Event Type Distribution"
              description="Breakdown of fence events by type"
            >
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={eventTypeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="count" fill="hsl(var(--primary))" />
                </BarChart>
              </ResponsiveContainer>
            </ChartCard>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

