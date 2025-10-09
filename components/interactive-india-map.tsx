"use client"

import React, { useEffect, useState } from "react"
import { MapContainer, TileLayer, Marker, Popup, Polyline, Polygon, CircleMarker, useMap } from "react-leaflet"
import { motion } from "framer-motion"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import type { GeographyTopic } from "@/data/india-geography-topics"

// Fix Leaflet default icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
})

// Create custom colored icons
const createColoredIcon = (color: string) => {
  return L.divIcon({
    className: "custom-marker",
    html: `
      <div style="
        width: 24px;
        height: 24px;
        border-radius: 50%;
        background-color: ${color};
        border: 3px solid white;
        box-shadow: 0 2px 8px rgba(0,0,0,0.4);
        display: flex;
        align-items: center;
        justify-content: center;
      ">
        <div style="
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background-color: white;
        "></div>
      </div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  })
}

// Map Controller Component
function MapController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap()
  
  useEffect(() => {
    map.setView(center, zoom, {
      animate: true,
      duration: 1,
    })
  }, [center, zoom, map])
  
  return null
}

// Animated Marker Component
function AnimatedMarker({ 
  position, 
  text, 
  color, 
  popup,
  delay = 0 
}: { 
  position: [number, number]; 
  text: string; 
  color?: string; 
  popup?: string;
  delay?: number;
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
      <Popup>
        <div className="text-sm">
          <strong>{text}</strong>
          {popup && <p className="mt-1 text-xs text-gray-600">{popup}</p>}
        </div>
      </Popup>
    </Marker>
  )
}

// Animated Polyline Component
function AnimatedPolyline({
  coordinates,
  color,
  weight,
  label,
  dashArray,
}: {
  coordinates: [number, number][]
  color: string
  weight: number
  label?: string
  dashArray?: string
}) {
  return (
    <>
      <Polyline
        positions={coordinates}
        pathOptions={{
          color: color,
          weight: weight,
          opacity: 0.8,
          dashArray: dashArray,
        }}
      >
        {label && (
          <Popup>
            <div className="text-sm font-semibold">{label}</div>
          </Popup>
        )}
      </Polyline>
    </>
  )
}

// Main Interactive India Map Component
export default function InteractiveIndiaMap({ topic }: { topic: GeographyTopic }) {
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
        {/* Base Map Layer - Dark Theme */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {/* Map Controller for animations */}
        <MapController center={mapConfig.center} zoom={mapConfig.zoom} />

        {/* Render Markers */}
        {mapConfig.markers?.map((marker, index) => (
          <AnimatedMarker
            key={index}
            position={marker.position}
            text={marker.text}
            color={marker.color}
            popup={marker.popup}
            delay={index * 200}
          />
        ))}

        {/* Render Lines */}
        {mapConfig.lines?.map((line, index) => (
          <AnimatedPolyline
            key={index}
            coordinates={line.coordinates}
            color={line.color}
            weight={line.weight}
            label={line.label}
            dashArray={line.dashArray}
          />
        ))}

        {/* Render Highlighted States/Polygons */}
        {mapConfig.highlightStates?.map((state, index) => (
          <Polygon
            key={index}
            positions={state.coordinates}
            pathOptions={{
              color: state.color || "#fbbf24",
              weight: 2,
              fillOpacity: 0.1,
              opacity: 0.6,
            }}
          >
            <Popup>
              <div className="text-sm font-semibold">{state.name}</div>
            </Popup>
          </Polygon>
        ))}

        {/* Render Borders */}
        {mapConfig.borders?.map((border, index) => (
          <React.Fragment key={index}>
            <Polyline
              positions={border.coordinates}
              pathOptions={{
                color: border.color,
                weight: 4,
                opacity: 0.8,
              }}
            >
              <Popup>
                <div className="text-sm">
                  <strong>{border.country}</strong>
                  <p className="text-xs mt-1">Length: {border.length}</p>
                  <p className="text-xs">States: {border.states.join(", ")}</p>
                  {border.note && <p className="text-xs italic mt-1">{border.note}</p>}
                </div>
              </Popup>
            </Polyline>
            
            {/* Add a pulsing marker at the start of each border */}
            <CircleMarker
              center={border.coordinates[0]}
              radius={8}
              pathOptions={{
                color: border.color,
                fillColor: border.color,
                fillOpacity: 0.6,
                weight: 2,
              }}
              className="animate-pulse-slow"
            >
              <Popup>
                <div className="text-xs font-semibold">{border.country} Border</div>
              </Popup>
            </CircleMarker>
          </React.Fragment>
        ))}

        {/* Render Island Groups */}
        {mapConfig.islandGroups?.map((group, index) => (
          <React.Fragment key={index}>
            {group.coordinates.map((island, idx) => (
              <CircleMarker
                key={idx}
                center={island.position}
                radius={island.isCapital ? 10 : 6}
                pathOptions={{
                  color: group.color,
                  fillColor: group.color,
                  fillOpacity: island.isCapital ? 0.8 : 0.5,
                  weight: 2,
                }}
              >
                <Popup>
                  <div className="text-sm">
                    <strong>{island.name}</strong>
                    {island.isCapital && <p className="text-xs text-blue-600">Capital</p>}
                    {island.special && <p className="text-xs italic mt-1">{island.special}</p>}
                    <p className="text-xs mt-1">Part of: {group.name}</p>
                    <p className="text-xs">Sea: {group.sea}</p>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
            
            {/* Add group label */}
            <Marker position={group.center}>
              <Popup>
                <div className="text-sm">
                  <strong>{group.name}</strong>
                  <p className="text-xs mt-1">{group.sea}</p>
                  <ul className="text-xs mt-2 list-disc list-inside">
                    {group.facts.map((fact, i) => (
                      <li key={i}>{fact}</li>
                    ))}
                  </ul>
                </div>
              </Popup>
            </Marker>
          </React.Fragment>
        ))}

        {/* Bounding Box visualization */}
        {mapConfig.boundingBox && (
          <>
            {/* North-South extent line */}
            <Polyline
              positions={[
                [mapConfig.boundingBox.north.lat, mapConfig.center[1]],
                [mapConfig.boundingBox.south.lat, mapConfig.center[1]],
              ]}
              pathOptions={{
                color: "#ef4444",
                weight: 2,
                dashArray: "5, 10",
                opacity: 0.6,
              }}
            />
            
            {/* East-West extent line */}
            <Polyline
              positions={[
                [mapConfig.center[0], mapConfig.boundingBox.west.lng],
                [mapConfig.center[0], mapConfig.boundingBox.east.lng],
              ]}
              pathOptions={{
                color: "#3b82f6",
                weight: 2,
                dashArray: "5, 10",
                opacity: 0.6,
              }}
            />

            {/* Corner markers */}
            <CircleMarker
              center={[mapConfig.boundingBox.north.lat, mapConfig.center[1]]}
              radius={6}
              pathOptions={{ color: "#ef4444", fillColor: "#ef4444", fillOpacity: 0.8 }}
            >
              <Popup><div className="text-xs">{mapConfig.boundingBox.north.label}</div></Popup>
            </CircleMarker>
            
            <CircleMarker
              center={[mapConfig.boundingBox.south.lat, mapConfig.center[1]]}
              radius={6}
              pathOptions={{ color: "#ef4444", fillColor: "#ef4444", fillOpacity: 0.8 }}
            >
              <Popup><div className="text-xs">{mapConfig.boundingBox.south.label}</div></Popup>
            </CircleMarker>
            
            <CircleMarker
              center={[mapConfig.center[0], mapConfig.boundingBox.west.lng]}
              radius={6}
              pathOptions={{ color: "#3b82f6", fillColor: "#3b82f6", fillOpacity: 0.8 }}
            >
              <Popup><div className="text-xs">{mapConfig.boundingBox.west.label}</div></Popup>
            </CircleMarker>
            
            <CircleMarker
              center={[mapConfig.center[0], mapConfig.boundingBox.east.lng]}
              radius={6}
              pathOptions={{ color: "#3b82f6", fillColor: "#3b82f6", fillOpacity: 0.8 }}
            >
              <Popup><div className="text-xs">{mapConfig.boundingBox.east.label}</div></Popup>
            </CircleMarker>
          </>
        )}
      </MapContainer>

      {/* Topic Type Badge */}
      <div className="absolute top-2 right-2 z-[1000] bg-blue-600/90 text-white px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm">
        {mapConfig.type.replace(/-/g, " ").toUpperCase()}
      </div>
    </div>
  )
}

