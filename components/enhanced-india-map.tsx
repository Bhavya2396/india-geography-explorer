"use client"

import React, { useEffect, useState, useRef } from "react"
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

// Create custom colored icons with better visibility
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

// Map Controller Component
function MapController({ 
  center, 
  zoom, 
  animationTrigger 
}: { 
  center: [number, number]
  zoom: number
  animationTrigger?: string
}) {
  const map = useMap()
  
  useEffect(() => {
    map.setView(center, zoom, {
      animate: true,
      duration: 1.5,
    })
  }, [center, zoom, map])
  
  return null
}

// Animated Marker Component with better timing
function AnimatedMarker({ 
  position, 
  text, 
  color, 
  popup,
  delay = 0,
  size = 24,
  animationTrigger
}: { 
  position: [number, number]
  text: string
  color?: string
  popup?: string
  delay?: number
  size?: number
  animationTrigger?: string
}) {
  const [show, setShow] = useState(false)
  const [isHighlighted, setIsHighlighted] = useState(false)
  
  useEffect(() => {
    const timer = setTimeout(() => setShow(true), delay)
    return () => clearTimeout(timer)
  }, [delay])
  
  useEffect(() => {
    if (animationTrigger === "show-boundaries" || animationTrigger === "highlight-latitudes" || animationTrigger === "highlight-longitudes") {
      const timer = setTimeout(() => setIsHighlighted(true), 1000)
      return () => clearTimeout(timer)
    }
  }, [animationTrigger])
  
  if (!show) return null
  
  const icon = color ? createColoredIcon(color, isHighlighted ? size * 1.5 : size) : undefined
  
  return (
    <Marker position={position} icon={icon}>
      <Popup className="custom-popup">
        <div className="text-sm font-semibold text-gray-800">
          {text}
        </div>
        {popup && <p className="mt-1 text-xs text-gray-600">{popup}</p>}
      </Popup>
    </Marker>
  )
}

// Enhanced Animated Polyline Component
function AnimatedPolyline({
  coordinates,
  color,
  weight,
  label,
  dashArray,
  animationTrigger,
  delay = 0
}: {
  coordinates: [number, number][]
  color: string
  weight: number
  label?: string
  dashArray?: string
  animationTrigger?: string
  delay?: number
}) {
  const [show, setShow] = useState(false)
  const [isAnimated, setIsAnimated] = useState(false)
  
  useEffect(() => {
    const timer = setTimeout(() => setShow(true), delay)
    return () => clearTimeout(timer)
  }, [delay])
  
  useEffect(() => {
    if (animationTrigger === "show-tropic-line") {
      const timer = setTimeout(() => setIsAnimated(true), 2000)
      return () => clearTimeout(timer)
    }
  }, [animationTrigger])
  
  if (!show) return null
  
  return (
    <Polyline
      positions={coordinates}
      pathOptions={{
        color: color,
        weight: isAnimated ? weight + 2 : weight,
        opacity: isAnimated ? 1 : 0.6,
        dashArray: dashArray,
      }}
      className={isAnimated ? "animate-pulse-slow" : ""}
    >
      {label && (
        <Popup className="custom-popup">
          <div className="text-sm font-semibold text-gray-800">{label}</div>
        </Popup>
      )}
    </Polyline>
  )
}

// Enhanced Polygon Component
function AnimatedPolygon({
  coordinates,
  name,
  color,
  animationTrigger,
  delay = 0
}: {
  coordinates: [number, number][]
  name: string
  color?: string
  animationTrigger?: string
  delay?: number
}) {
  const [show, setShow] = useState(false)
  const [isHighlighted, setIsHighlighted] = useState(false)
  
  useEffect(() => {
    const timer = setTimeout(() => setShow(true), delay)
    return () => clearTimeout(timer)
  }, [delay])
  
  useEffect(() => {
    if (animationTrigger === "highlight-latitudes" || animationTrigger === "highlight-longitudes") {
      const timer = setTimeout(() => setIsHighlighted(true), 1500)
      return () => clearTimeout(timer)
    }
  }, [animationTrigger])
  
  if (!show) return null
  
  return (
    <Polygon
      positions={coordinates}
      pathOptions={{
        color: color || "#fbbf24",
        weight: isHighlighted ? 3 : 2,
        fillOpacity: isHighlighted ? 0.2 : 0.1,
        opacity: isHighlighted ? 0.8 : 0.6,
      }}
      className={isHighlighted ? "animate-border-pulse" : ""}
    >
      <Popup className="custom-popup">
        <div className="text-sm font-semibold text-gray-800">{name}</div>
      </Popup>
    </Polygon>
  )
}

// Main Enhanced Interactive India Map Component
export default function EnhancedIndiaMap({ 
  topic, 
  isNarrating 
}: { 
  topic: GeographyTopic
  isNarrating: boolean
}) {
  const { mapConfig } = topic
  const [currentAnimationStep, setCurrentAnimationStep] = useState(0)
  const [narrationText, setNarrationText] = useState("")
  
  // Animation sequence based on narration
  useEffect(() => {
    if (!topic.narration || !isNarrating) return
    
    let step = 0
    const runAnimationSequence = () => {
      if (step < topic.narration!.length) {
        const narrationStep = topic.narration![step]
        setNarrationText(narrationStep.text)
        setCurrentAnimationStep(step)
        
        setTimeout(() => {
          step++
          runAnimationSequence()
        }, narrationStep.duration)
      }
    }
    
    runAnimationSequence()
  }, [topic.narration, isNarrating])

  return (
    <div className="w-full h-full relative">
      <MapContainer
        center={mapConfig.center}
        zoom={mapConfig.zoom}
        className="w-full h-full"
        zoomControl={true}
        scrollWheelZoom={true}
      >
        {/* Enhanced Base Map Layer */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {/* Map Controller with animation triggers */}
        <MapController 
          center={mapConfig.center} 
          zoom={mapConfig.zoom}
          animationTrigger={topic.narration?.[currentAnimationStep]?.animationTrigger}
        />

        {/* Render Markers with staggered timing */}
        {mapConfig.markers?.map((marker, index) => (
          <AnimatedMarker
            key={index}
            position={marker.position}
            text={marker.text}
            color={marker.color}
            popup={marker.popup}
            delay={index * 300}
            animationTrigger={topic.narration?.[currentAnimationStep]?.animationTrigger}
          />
        ))}

        {/* Render Lines with animation triggers */}
        {mapConfig.lines?.map((line, index) => (
          <AnimatedPolyline
            key={index}
            coordinates={line.coordinates}
            color={line.color}
            weight={line.weight}
            label={line.label}
            dashArray={line.dashArray}
            animationTrigger={topic.narration?.[currentAnimationStep]?.animationTrigger}
            delay={index * 500}
          />
        ))}

        {/* Render Highlighted States with better animations */}
        {mapConfig.highlightStates?.map((state, index) => (
          <AnimatedPolygon
            key={index}
            coordinates={state.coordinates}
            name={state.name}
            color={state.color}
            animationTrigger={topic.narration?.[currentAnimationStep]?.animationTrigger}
            delay={index * 400}
          />
        ))}

        {/* Enhanced Borders with better visibility */}
        {mapConfig.borders?.map((border, index) => (
          <React.Fragment key={index}>
            <Polyline
              positions={border.coordinates}
              pathOptions={{
                color: border.color,
                weight: 5,
                opacity: 0.9,
              }}
            >
              <Popup className="custom-popup">
                <div className="text-sm">
                  <strong className="text-gray-800">{border.country}</strong>
                  <p className="text-xs mt-1 text-gray-600">Length: {border.length}</p>
                  <p className="text-xs text-gray-600">States: {border.states.join(", ")}</p>
                  {border.note && <p className="text-xs italic mt-1 text-gray-500">{border.note}</p>}
                </div>
              </Popup>
            </Polyline>
            
            <CircleMarker
              center={border.coordinates[0]}
              radius={10}
              pathOptions={{
                color: border.color,
                fillColor: border.color,
                fillOpacity: 0.7,
                weight: 3,
              }}
              className="animate-pulse-slow"
            >
              <Popup className="custom-popup">
                <div className="text-xs font-semibold text-gray-800">{border.country} Border</div>
              </Popup>
            </CircleMarker>
          </React.Fragment>
        ))}

        {/* Enhanced Island Groups */}
        {mapConfig.islandGroups?.map((group, index) => (
          <React.Fragment key={index}>
            {group.coordinates.map((island, idx) => (
              <CircleMarker
                key={idx}
                center={island.position}
                radius={island.isCapital ? 12 : 8}
                pathOptions={{
                  color: group.color,
                  fillColor: group.color,
                  fillOpacity: island.isCapital ? 0.9 : 0.6,
                  weight: 3,
                }}
                className="animate-pulse-slow"
              >
                <Popup className="custom-popup">
                  <div className="text-sm">
                    <strong className="text-gray-800">{island.name}</strong>
                    {island.isCapital && <p className="text-xs text-blue-600 font-semibold">Capital</p>}
                    {island.special && <p className="text-xs italic mt-1 text-gray-600">{island.special}</p>}
                    <p className="text-xs mt-1 text-gray-600">Part of: {group.name}</p>
                    <p className="text-xs text-gray-600">Sea: {group.sea}</p>
                  </div>
                </Popup>
              </CircleMarker>
            ))}
            
            <Marker position={group.center}>
              <Popup className="custom-popup">
                <div className="text-sm">
                  <strong className="text-gray-800">{group.name}</strong>
                  <p className="text-xs mt-1 text-gray-600">{group.sea}</p>
                  <ul className="text-xs mt-2 list-disc list-inside text-gray-600">
                    {group.facts.map((fact, i) => (
                      <li key={i}>{fact}</li>
                    ))}
                  </ul>
                </div>
              </Popup>
            </Marker>
          </React.Fragment>
        ))}

        {/* Enhanced Bounding Box visualization */}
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
                weight: 3,
                dashArray: "10, 10",
                opacity: 0.8,
              }}
              className={currentAnimationStep >= 1 ? "animate-pulse-slow" : ""}
            />
            
            {/* East-West extent line */}
            <Polyline
              positions={[
                [mapConfig.center[0], mapConfig.boundingBox.west.lng],
                [mapConfig.center[0], mapConfig.boundingBox.east.lng],
              ]}
              pathOptions={{
                color: "#3b82f6",
                weight: 3,
                dashArray: "10, 10",
                opacity: 0.8,
              }}
              className={currentAnimationStep >= 2 ? "animate-pulse-slow" : ""}
            />

            {/* Corner markers */}
            <CircleMarker
              center={[mapConfig.boundingBox.north.lat, mapConfig.center[1]]}
              radius={8}
              pathOptions={{ color: "#ef4444", fillColor: "#ef4444", fillOpacity: 0.9 }}
            >
              <Popup className="custom-popup">
                <div className="text-xs text-gray-800">{mapConfig.boundingBox.north.label}</div>
              </Popup>
            </CircleMarker>
            
            <CircleMarker
              center={[mapConfig.boundingBox.south.lat, mapConfig.center[1]]}
              radius={8}
              pathOptions={{ color: "#ef4444", fillColor: "#ef4444", fillOpacity: 0.9 }}
            >
              <Popup className="custom-popup">
                <div className="text-xs text-gray-800">{mapConfig.boundingBox.south.label}</div>
              </Popup>
            </CircleMarker>
            
            <CircleMarker
              center={[mapConfig.center[0], mapConfig.boundingBox.west.lng]}
              radius={8}
              pathOptions={{ color: "#3b82f6", fillColor: "#3b82f6", fillOpacity: 0.9 }}
            >
              <Popup className="custom-popup">
                <div className="text-xs text-gray-800">{mapConfig.boundingBox.west.label}</div>
              </Popup>
            </CircleMarker>
            
            <CircleMarker
              center={[mapConfig.center[0], mapConfig.boundingBox.east.lng]}
              radius={8}
              pathOptions={{ color: "#3b82f6", fillColor: "#3b82f6", fillOpacity: 0.9 }}
            >
              <Popup className="custom-popup">
                <div className="text-xs text-gray-800">{mapConfig.boundingBox.east.label}</div>
              </Popup>
            </CircleMarker>
          </>
        )}
      </MapContainer>

      {/* Narration Overlay */}
      {isNarrating && narrationText && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 left-4 right-4 bg-black/90 backdrop-blur-sm rounded-lg p-4 border border-gray-700 z-[1000]"
        >
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <p className="text-white text-sm leading-relaxed">{narrationText}</p>
          </div>
        </motion.div>
      )}

      {/* Topic Type Badge */}
      <div className="absolute top-2 right-2 z-[1000] bg-blue-600/90 text-white px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm">
        {mapConfig.type.replace(/-/g, " ").toUpperCase()}
      </div>
    </div>
  )
}
