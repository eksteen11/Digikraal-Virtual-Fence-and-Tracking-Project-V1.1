"use client"

import { useEffect } from "react"
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import type { Livestock } from "@/types"

// Fix for default marker icons in Next.js
if (typeof window !== "undefined") {
  delete (L.Icon.Default.prototype as any)._getIconUrl
  L.Icon.Default.mergeOptions({
    iconRetinaUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
    iconUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
    shadowUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  })
}

interface MapViewProps {
  livestock: Livestock[]
  center?: [number, number]
  zoom?: number
  className?: string
}

export default function MapView({
  livestock,
  center = [-26.2041, 28.0473], // Default to South Africa center
  zoom = 10,
  className,
}: MapViewProps) {
  // Calculate center from livestock if not provided
  let mapCenter = center
  if (livestock.length > 0 && !center) {
    const avgLat =
      livestock.reduce((sum, a) => sum + a.location.lat, 0) / livestock.length
    const avgLng =
      livestock.reduce((sum, a) => sum + a.location.lng, 0) / livestock.length
    mapCenter = [avgLat, avgLng]
  }

  // Group livestock by location for clustering
  const locations = livestock.map((animal) => ({
    lat: animal.location.lat,
    lng: animal.location.lng,
    animal,
  }))

  return (
    <div className={`h-full w-full ${className}`}>
      <MapContainer
        center={mapCenter}
        zoom={zoom}
        style={{ height: "100%", width: "100%" }}
        className="rounded-lg"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {locations.map((loc, idx) => (
          <Marker key={`${loc.animal.id}-${idx}`} position={[loc.lat, loc.lng]}>
            <Popup>
              <div className="p-2">
                <h3 className="font-semibold">{loc.animal.name}</h3>
                <p className="text-sm text-muted-foreground">
                  Tag: {loc.animal.tagId}
                </p>
                {loc.animal.breed && <p className="text-sm">Breed: {loc.animal.breed}</p>}
                <p className="text-sm">
                  Health:{" "}
                  <span
                    className={
                      loc.animal.health.status === "healthy"
                        ? "text-green-600"
                        : loc.animal.health.status === "warning"
                        ? "text-yellow-600"
                        : "text-red-600"
                    }
                  >
                    {loc.animal.health.status}
                  </span>
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Battery: {loc.animal.collar.batteryLevel}%
                </p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}


