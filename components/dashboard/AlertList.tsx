"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Bell, CheckCircle2, XCircle } from "lucide-react"
import type { Alert } from "@/types"
import { formatDistanceToNow } from "date-fns"
import { cn } from "@/lib/utils"

interface AlertListProps {
  alerts: Alert[]
  onAcknowledge?: (alertId: string) => void
  onResolve?: (alertId: string) => void
  maxItems?: number
}

export function AlertList({
  alerts,
  onAcknowledge,
  onResolve,
  maxItems = 10,
}: AlertListProps) {
  const getSeverityColor = (severity: Alert["severity"]) => {
    switch (severity) {
      case "critical":
        return "bg-red-500"
      case "high":
        return "bg-orange-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-blue-500"
      default:
        return "bg-gray-500"
    }
  }

  const getTypeIcon = (type: Alert["type"]) => {
    switch (type) {
      case "theft":
        return <AlertTriangle className="h-4 w-4" />
      case "health":
        return <XCircle className="h-4 w-4" />
      case "fence_breach":
        return <Bell className="h-4 w-4" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  const displayedAlerts = alerts.slice(0, maxItems)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Recent Alerts
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {displayedAlerts.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">
              No alerts at this time
            </p>
          ) : (
            displayedAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-start gap-3 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
              >
                <div
                  className={cn(
                    "p-2 rounded-full text-white",
                    getSeverityColor(alert.severity)
                  )}
                >
                  {getTypeIcon(alert.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{alert.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        {alert.description}
                      </p>
                      {alert.livestockName && (
                        <p className="text-xs text-muted-foreground mt-1">
                          Livestock: {alert.livestockName}
                        </p>
                      )}
                    </div>
                    <Badge
                      variant={
                        alert.status === "active"
                          ? "destructive"
                          : alert.status === "acknowledged"
                          ? "secondary"
                          : "outline"
                      }
                      className="ml-2"
                    >
                      {alert.status}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(alert.timestamp), {
                        addSuffix: true,
                      })}
                    </span>
                    {alert.status === "active" && (
                      <div className="flex gap-2">
                        {onAcknowledge && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => onAcknowledge(alert.id)}
                            className="h-7 text-xs"
                          >
                            Acknowledge
                          </Button>
                        )}
                        {onResolve && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => onResolve(alert.id)}
                            className="h-7 text-xs"
                          >
                            Resolve
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  )
}

