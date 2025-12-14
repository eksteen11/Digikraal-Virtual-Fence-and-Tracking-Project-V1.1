"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"
import type { Livestock } from "@/types"

// Dynamically import the map to avoid SSR issues
const MapView = dynamic(() => import("./MapView"), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full bg-muted">
      <p className="text-muted-foreground">Loading map...</p>
    </div>
  ),
})

interface LivestockMapProps {
  livestock: Livestock[]
  center?: [number, number]
  zoom?: number
  className?: string
}

export function LivestockMap(props: LivestockMapProps) {
  return <MapView {...props} />
}


