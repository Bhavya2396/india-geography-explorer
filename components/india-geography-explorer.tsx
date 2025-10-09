"use client"

import { useState, useEffect, useMemo } from "react"
import dynamic from "next/dynamic"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { indiaGeographyTopics } from "@/data/india-geography-topics"
import { ChevronLeft, ChevronRight, Play, Pause, MapPin, Info } from "lucide-react"

// Dynamically import map to avoid SSR issues
const InteractiveIndiaMap = dynamic(() => import("@/components/interactive-india-map"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center bg-gray-900 rounded-lg">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <p className="text-gray-400">Loading map...</p>
      </div>
    </div>
  ),
})

export function IndiaGeographyExplorer() {
  const [currentTopicIndex, setCurrentTopicIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("all")

  const currentTopic = useMemo(() => indiaGeographyTopics[currentTopicIndex], [currentTopicIndex])

  // Auto-play functionality
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isAutoPlay) {
      interval = setInterval(() => {
        setCurrentTopicIndex((prev) => (prev + 1) % indiaGeographyTopics.length)
      }, 8000) // 8 seconds per topic
    }
    return () => clearInterval(interval)
  }, [isAutoPlay])

  // Filter topics by category
  const filteredTopics = useMemo(() => {
    if (selectedCategory === "all") return indiaGeographyTopics
    return indiaGeographyTopics.filter((topic) => topic.category.toLowerCase() === selectedCategory.toLowerCase())
  }, [selectedCategory])

  // Get unique categories
  const categories = useMemo(() => {
    const cats = Array.from(new Set(indiaGeographyTopics.map((t) => t.category)))
    return ["all", ...cats]
  }, [])

  const handleNext = () => {
    setCurrentTopicIndex((prev) => (prev + 1) % indiaGeographyTopics.length)
  }

  const handlePrevious = () => {
    setCurrentTopicIndex((prev) => (prev - 1 + indiaGeographyTopics.length) % indiaGeographyTopics.length)
  }

  const handleTopicSelect = (index: number) => {
    setCurrentTopicIndex(index)
    setIsAutoPlay(false)
  }

  return (
    <div className="w-full h-screen flex flex-col p-4 gap-4">
      {/* Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center"
      >
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
          India: Size and Location
        </h1>
        <p className="text-gray-400 mt-2">Interactive Geography Explorer - Chapter 1</p>
      </motion.div>

      {/* Main Content Grid */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4 min-h-0">
        {/* Left Panel - Map */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative h-full min-h-[400px] bg-gray-900/50 rounded-xl border border-gray-800 overflow-hidden"
        >
          <InteractiveIndiaMap topic={currentTopic} />
          
          {/* Map Info Overlay */}
          <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-sm rounded-lg p-3 border border-gray-700 max-w-xs">
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-semibold text-blue-400">{currentTopic.mapConfig.type.toUpperCase()}</span>
            </div>
            <p className="text-xs text-gray-300">
              Center: {currentTopic.mapConfig.center[0].toFixed(2)}°N, {currentTopic.mapConfig.center[1].toFixed(2)}°E
            </p>
          </div>

          {/* Legend if applicable */}
          {currentTopic.mapConfig.borders && (
            <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-sm rounded-lg p-3 border border-gray-700">
              <div className="text-xs font-semibold text-gray-300 mb-2">Neighboring Countries</div>
              <div className="space-y-1">
                {currentTopic.mapConfig.borders.map((border) => (
                  <div key={border.country} className="flex items-center gap-2 text-xs">
                    <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: border.color }} />
                    <span className="text-gray-300">{border.country}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Right Panel - Information */}
        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col h-full min-h-[400px]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTopicIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="flex-1 flex flex-col"
            >
              <Card className="flex-1 flex flex-col bg-gray-900/50 border-gray-800 overflow-hidden">
                <CardHeader className="border-b border-gray-800">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline" className="border-blue-500/50 text-blue-400">
                      {currentTopic.category}
                    </Badge>
                    <span className="text-sm text-gray-500">
                      {currentTopicIndex + 1} / {indiaGeographyTopics.length}
                    </span>
                  </div>
                  <CardTitle className="text-2xl font-bold text-white">{currentTopic.title}</CardTitle>
                  <CardDescription className="text-gray-400 text-base">
                    {currentTopic.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
                  {/* Key Facts */}
                  <div>
                    <h3 className="text-lg font-semibold text-blue-400 mb-3 flex items-center gap-2">
                      <Info className="w-5 h-5" />
                      Key Facts
                    </h3>
                    <ul className="space-y-2">
                      {currentTopic.keyFacts.map((fact, index) => (
                        <motion.li
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-start gap-3 text-gray-300"
                        >
                          <span className="text-blue-400 mt-1">•</span>
                          <span className="text-sm">{fact}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Quiz Section */}
                  {currentTopic.quiz && (
                    <div className="bg-blue-900/20 border border-blue-800/30 rounded-lg p-4">
                      <h4 className="font-semibold text-blue-400 mb-2">Quick Quiz</h4>
                      <p className="text-sm text-gray-300 mb-3">{currentTopic.quiz.question}</p>
                      <div className="space-y-2">
                        {currentTopic.quiz.options.map((option, idx) => (
                          <div
                            key={idx}
                            className={`text-sm p-2 rounded border ${
                              option === currentTopic.quiz?.answer
                                ? "border-green-500 bg-green-900/20 text-green-400"
                                : "border-gray-700 text-gray-400"
                            }`}
                          >
                            {String.fromCharCode(65 + idx)}. {option}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Bottom Controls */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="flex flex-col gap-4"
      >
        {/* Topic Selector */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4">
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
            <TabsList className="grid grid-cols-5 w-full max-w-2xl mx-auto">
              {categories.map((cat) => (
                <TabsTrigger key={cat} value={cat} className="capitalize">
                  {cat}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-4">
            {filteredTopics.map((topic, idx) => {
              const actualIndex = indiaGeographyTopics.findIndex((t) => t.id === topic.id)
              return (
                <Button
                  key={topic.id}
                  variant={actualIndex === currentTopicIndex ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleTopicSelect(actualIndex)}
                  className="text-xs justify-start"
                >
                  <span className="truncate">{topic.title}</span>
                </Button>
              )
            })}
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-center gap-4">
          <Button
            onClick={handlePrevious}
            variant="outline"
            size="icon"
            className="rounded-full hover:bg-blue-600/20"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          <Button
            onClick={() => setIsAutoPlay(!isAutoPlay)}
            variant={isAutoPlay ? "default" : "outline"}
            size="icon"
            className="rounded-full w-14 h-14"
          >
            {isAutoPlay ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
          </Button>

          <Button
            onClick={handleNext}
            variant="outline"
            size="icon"
            className="rounded-full hover:bg-blue-600/20"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </motion.div>
    </div>
  )
}

