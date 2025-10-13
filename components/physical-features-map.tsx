"use client"

import React, { useEffect, useState } from "react"
import { MapContainer, TileLayer, Marker, Popup, Polyline, Polygon, CircleMarker, useMap } from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import type { PhysicalFeatureTopic } from "@/data/physical-features-topics"

// Fix Leaflet icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
})

// Create colored icon
const createColoredIcon = (color: string, size: number = 24) => {
  return L.divIcon({
    className: "custom-marker",
    html: `
      <div style="
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background-color: ${color};
        border: 3px solid white;
        box-shadow: 0 2px 12px rgba(0,0,0,0.6);
        display: flex;
        align-items: center;
        justify-content: center;
        animation: pulse 2s infinite;
      ">
        <div style="
          width: ${size * 0.4}px;
          height: ${size * 0.4}px;
          border-radius: 50%;
          background-color: white;
        "></div>
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  })
}

function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap()
  
  useEffect(() => {
    map.setView(center, zoom, { animate: true, duration: 1.5 })
  }, [center, zoom, map])
  
  return null
}

function AnimatedMarker({ 
  position, 
  text, 
  color, 
  popup,
  delay = 0 
}: { 
  position: [number, number]
  text: string
  color?: string
  popup?: string
  delay?: number
}) {
  const [show, setShow] = useState(false)
  
  useEffect(() => {
    const timer = setTimeout(() => setShow(true), delay)
    return () => clearTimeout(timer)
  }, [delay])
  
  if (!show) return null
  
  const icon = color ? createColoredIcon(color) : undefined
  
  return (
    <Marker position={position} icon={icon}>
      <Popup className="custom-popup">
        <div className="text-sm">
          <strong>{text}</strong>
          {popup && <p className="mt-1 text-xs text-gray-600">{popup}</p>}
        </div>
      </Popup>
    </Marker>
  )
}

export default function PhysicalFeaturesMap({ 
  topic, 
  isNarrating 
}: { 
  topic: PhysicalFeatureTopic
  isNarrating: boolean
}) {
  const { mapConfig } = topic

  return (
    <div className="w-full h-full relative">
      <MapContainer
        center={mapConfig.center}
        zoom={mapConfig.zoom}
        className="w-full h-full"
        zoomControl={true}
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        <MapController center={mapConfig.center} zoom={mapConfig.zoom} />

        {/* Render Regions (Polygons) */}
        {mapConfig.regions?.map((region, index) => (
          <Polygon
            key={index}
            positions={region.boundaries}
            pathOptions={{
              color: region.color,
              weight: 2,
              fillOpacity: region.fillOpacity,
              opacity: 0.8,
            }}
            className="hover:opacity-100 transition-opacity"
          >
            <Popup className="custom-popup">
              <div className="text-sm">
                <strong className="text-gray-800">{region.name}</strong>
                <p className="text-xs text-gray-600 mt-1">{region.description}</p>
              </div>
            </Popup>
          </Polygon>
        ))}

        {/* Render Markers */}
        {mapConfig.markers?.map((marker, index) => (
          <AnimatedMarker
            key={index}
            position={marker.position}
            text={marker.text}
            color={marker.color}
            popup={marker.popup}
            delay={index * 300}
          />
        ))}

        {/* Render Lines */}
        {mapConfig.lines?.map((line, index) => (
          <Polyline
            key={index}
            positions={line.coordinates}
            pathOptions={{
              color: line.color,
              weight: line.weight,
              opacity: 0.8,
              dashArray: line.dashArray,
            }}
          >
            <Popup className="custom-popup">
              <div className="text-sm font-semibold text-gray-800">{line.label}</div>
              {line.popup && <p className="text-xs text-gray-600 mt-1">{line.popup}</p>}
            </Popup>
          </Polyline>
        ))}

        {/* Render Mountains (as special markers) */}
        {mapConfig.mountains?.map((mountain, index) => (
          <CircleMarker
            key={index}
            center={mountain.position}
            radius={12}
            pathOptions={{
              color: mountain.country === "India" ? "#3b82f6" : "#ef4444",
              fillColor: mountain.country === "India" ? "#3b82f6" : "#ef4444",
              fillOpacity: 0.7,
              weight: 3,
            }}
            className="animate-pulse-slow"
          >
            <Popup className="custom-popup">
              <div className="text-sm">
                <strong className="text-gray-800">{mountain.name}</strong>
                <p className="text-xs text-gray-600 mt-1">Height: {mountain.height} meters</p>
                <p className="text-xs text-gray-600">Country: {mountain.country}</p>
              </div>
            </Popup>
          </CircleMarker>
        ))}
      </MapContainer>

      {/* Type Badge */}
      <div className="absolute top-2 right-2 z-[1000] bg-green-600/90 text-white px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm">
        {mapConfig.type.replace(/-/g, " ").toUpperCase()}
      </div>
    </div>
  )
}

