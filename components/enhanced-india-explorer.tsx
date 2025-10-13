"use client"

import { useState, useEffect, useMemo } from "react"
import dynamic from "next/dynamic"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { indiaGeographyTopics } from "@/data/india-geography-topics"
import { indiaPhysicalFeatures } from "@/data/india-physical-features"
import { ChevronLeft, ChevronRight, Play, Pause, Volume2, VolumeX, BookOpen, MapPin, Clock } from "lucide-react"
import { useSpeechSynthesis } from "@/hooks/use-speech-synthesis"
import { ChapterSelector } from "@/components/chapter-selector"

// Dynamically import map to avoid SSR issues
const InteractiveIndiaMap = dynamic(() => import("@/components/enhanced-india-map"), {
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

export function EnhancedIndiaExplorer() {
  const [currentChapter, setCurrentChapter] = useState(1)
  const [currentTopicIndex, setCurrentTopicIndex] = useState(0)
  const [isAutoPlay, setIsAutoPlay] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [isMuted, setIsMuted] = useState(false)
  const [showChapterText, setShowChapterText] = useState(false)

  // Get topics based on current chapter
  const allTopics = useMemo(() => {
    return currentChapter === 1 ? indiaGeographyTopics : indiaPhysicalFeatures
  }, [currentChapter])

  const currentTopic = useMemo(() => allTopics[currentTopicIndex], [allTopics, currentTopicIndex])
  const { speak, speakSequence, stop, isSpeaking, isSupported } = useSpeechSynthesis()

  // Reset topic index when chapter changes
  const handleChapterChange = (chapter: number) => {
    setCurrentChapter(chapter)
    setCurrentTopicIndex(0)
    setIsAutoPlay(false)
    stop()
  }

  // Auto-play functionality with narration
  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isAutoPlay) {
      // Start narration for current topic when auto-play begins
      if (currentTopic.narration && !isMuted && isSupported) {
        const narrationTexts = currentTopic.narration.map(n => n.text)
        speakSequence(narrationTexts, { rate: 0.95, delay: 500 })
      }
      
      interval = setInterval(() => {
        setCurrentTopicIndex((prev) => (prev + 1) % allTopics.length)
      }, 12000) // 12 seconds per topic for complete narration
    } else {
      // Stop any ongoing narration when auto-play stops
      stop()
    }
    return () => clearInterval(interval)
  }, [isAutoPlay, currentTopic.narration, isMuted, isSupported, speakSequence, stop, allTopics.length])

  // Start narration when topic changes (for manual navigation)
  useEffect(() => {
    if (!isAutoPlay && currentTopic.narration && !isMuted && isSupported) {
      const narrationTexts = currentTopic.narration.map(n => n.text)
      speakSequence(narrationTexts, { rate: 0.95, delay: 500 })
    }
  }, [currentTopicIndex, currentTopic.narration, isAutoPlay, isMuted, isSupported, speakSequence])

  // Reset category when chapter changes
  useEffect(() => {
    setSelectedCategory("all")
  }, [currentChapter])

  // Filter topics by category
  const filteredTopics = useMemo(() => {
    if (selectedCategory === "all") return allTopics
    return allTopics.filter((topic) => topic.category.toLowerCase() === selectedCategory.toLowerCase())
  }, [selectedCategory])

  // Get unique categories
  const categories = useMemo(() => {
    const cats = Array.from(new Set(allTopics.map((t) => t.category)))
    return ["all", ...cats]
  }, [allTopics])

  const handleNext = () => {
    setCurrentTopicIndex((prev) => (prev + 1) % allTopics.length)
  }

  const handlePrevious = () => {
    setCurrentTopicIndex((prev) => (prev - 1 + allTopics.length) % allTopics.length)
  }

  const handleTopicSelect = (index: number) => {
    setCurrentTopicIndex(index)
    setIsAutoPlay(false)
  }

  const handleNarration = () => {
    if (isSpeaking) {
      stop()
    } else if (currentTopic.narration && !isMuted && isSupported) {
      const narrationTexts = currentTopic.narration.map(n => n.text)
      speakSequence(narrationTexts, { rate: 0.95, delay: 500 })
    }
  }

  const handleMuteToggle = () => {
    setIsMuted(!isMuted)
    if (isSpeaking) {
      stop()
    }
  }

  return (
    <div className="w-full h-screen flex flex-col bg-gradient-to-br from-[#0a1929] via-[#001e3c] to-[#0a1929] text-white overflow-hidden">
      {/* Header - Fixed */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex-shrink-0 p-4 border-b border-gray-800/50 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                {currentChapter === 1 ? "India: Size and Location" : "Physical Features of India"}
              </h1>
              <p className="text-gray-400 mt-1">Interactive Geography Explorer - Chapter {currentChapter}</p>
              {!isSupported && (
                <p className="text-yellow-400 text-xs mt-1">⚠️ Speech synthesis not supported in this browser</p>
              )}
            </div>
            
            {/* Chapter Selector & Topic Progress */}
            <div className="flex items-center gap-4">
              <ChapterSelector currentChapter={currentChapter} onChapterChange={handleChapterChange} />
              <Badge variant="outline" className="border-blue-500/50 text-blue-400">
                Topic {currentTopicIndex + 1} of {allTopics.length}
              </Badge>
              <Button
                onClick={() => setShowChapterText(!showChapterText)}
                variant="ghost"
                size="sm"
                className="text-gray-400 hover:text-white"
              >
                <BookOpen className="w-4 h-4 mr-2" />
                {showChapterText ? "Hide" : "Show"} Text
              </Button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content - Flexible */}
      <div className="flex-1 min-h-0 flex">
        {/* Left Sidebar - Navigation */}
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="w-80 bg-gray-900/80 backdrop-blur-sm border-r border-gray-800/50 flex flex-col"
        >
          {/* Sidebar Header */}
          <div className="p-4 border-b border-gray-800/50">
            <h3 className="text-lg font-semibold text-white mb-2">Navigation</h3>
            <p className="text-sm text-gray-400">Select a topic to explore</p>
          </div>

          {/* Category Tabs */}
          <div className="p-4 border-b border-gray-800/50">
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
              <TabsList className="grid grid-cols-2 w-full mb-3">
                {categories.slice(0, 4).map((cat) => (
                  <TabsTrigger key={cat} value={cat} className="capitalize text-xs">
                    {cat}
                  </TabsTrigger>
                ))}
              </TabsList>
              <TabsList className="grid grid-cols-2 w-full">
                {categories.slice(4).map((cat) => (
                  <TabsTrigger key={cat} value={cat} className="capitalize text-xs">
                    {cat}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          {/* Topic List */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-2">
              {filteredTopics.map((topic, idx) => {
                const actualIndex = allTopics.findIndex((t) => t.id === topic.id)
                return (
                  <Button
                    key={topic.id}
                    variant={actualIndex === currentTopicIndex ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleTopicSelect(actualIndex)}
                    className="w-full justify-start text-left h-auto py-3 px-4"
                  >
                    <div className="flex flex-col items-start">
                      <span className="font-medium">{topic.title}</span>
                      <span className="text-xs opacity-70 mt-1">{topic.category}</span>
                    </div>
                  </Button>
                )
              })}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="p-4 border-t border-gray-800/50">
            <div className="flex items-center justify-center gap-3">
              <Button
                onClick={handlePrevious}
                variant="outline"
                size="icon"
                className="rounded-full hover:bg-blue-600/20"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>

              <Button
                onClick={() => setIsAutoPlay(!isAutoPlay)}
                variant={isAutoPlay ? "default" : "outline"}
                size="icon"
                className="rounded-full w-12 h-12"
              >
                {isAutoPlay ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              </Button>

              <Button
                onClick={handleNext}
                variant="outline"
                size="icon"
                className="rounded-full hover:bg-blue-600/20"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
            
            {/* Progress Indicator */}
            <div className="mt-4 text-center">
              <div className="text-sm text-gray-400 mb-2">
                Topic {currentTopicIndex + 1} of {allTopics.length}
              </div>
              <div className="w-full bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentTopicIndex + 1) / allTopics.length) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="flex-1 h-full flex flex-col">
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-6 p-4 h-full">
            
            {/* Left Panel - Map (50% width) */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="h-full min-h-[500px]"
            >
              <Card className="h-full bg-gray-900/50 border-gray-800/50 backdrop-blur-sm">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-blue-400" />
                      <CardTitle className="text-xl">{currentTopic.title}</CardTitle>
                    </div>
                    <Badge variant="outline" className="border-blue-500/50 text-blue-400">
                      {currentTopic.category}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="h-[calc(100%-80px)] p-0">
                  <InteractiveIndiaMap topic={currentTopic} isNarrating={isSpeaking} />
                </CardContent>
              </Card>
            </motion.div>

            {/* Right Panel - Information (50% width) */}
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="h-full flex flex-col"
            >
              <Card className="flex-1 bg-gray-900/50 border-gray-800/50 backdrop-blur-sm">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-green-400" />
                      <span className="text-sm text-gray-400">Learning Module</span>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        onClick={handleNarration}
                        variant="ghost"
                        size="sm"
                        className="text-gray-400 hover:text-white"
                        disabled={!isSupported || isMuted}
                      >
                        {isSpeaking ? (
                          <VolumeX className="w-4 h-4 mr-2 animate-pulse" />
                        ) : (
                          <Volume2 className="w-4 h-4 mr-2" />
                        )}
                        {!isSupported ? "Audio N/A" : isSpeaking ? "Stop" : "Listen"}
                      </Button>
                      <Button
                        onClick={handleMuteToggle}
                        variant="ghost"
                        size="sm"
                        className="text-gray-400 hover:text-white"
                      >
                        {isMuted ? (
                          <VolumeX className="w-4 h-4" />
                        ) : (
                          <Volume2 className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col min-h-0 overflow-y-auto">
                  <div className="space-y-6 pr-4">
                      
                      {/* Description */}
                      <div>
                        <h3 className="text-lg font-semibold text-blue-400 mb-3">Overview</h3>
                        <p className="text-gray-300 leading-relaxed text-sm">
                          {currentTopic.description}
                        </p>
                      </div>

                      {/* Chapter Text (Toggle) */}
                      {showChapterText && currentTopic.chapterText && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          className="bg-blue-900/20 border border-blue-800/30 rounded-lg p-4"
                        >
                          <h4 className="font-semibold text-blue-400 mb-3 flex items-center gap-2">
                            <BookOpen className="w-4 h-4" />
                            Chapter Text
                          </h4>
                          <pre className="text-xs text-gray-300 whitespace-pre-wrap font-sans leading-relaxed">
                            {currentTopic.chapterText}
                          </pre>
                        </motion.div>
                      )}

                      {/* Key Facts */}
                      <div>
                        <h3 className="text-lg font-semibold text-green-400 mb-3">Key Facts</h3>
                        <ul className="space-y-2">
                          {currentTopic.keyFacts.map((fact, index) => (
                            <motion.li
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="flex items-start gap-3 text-gray-300 text-sm"
                            >
                              <span className="text-green-400 mt-1 flex-shrink-0">•</span>
                              <span>{fact}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </div>

                      {/* Quiz Section */}
                      {currentTopic.quiz && (
                        <div className="bg-yellow-900/20 border border-yellow-800/30 rounded-lg p-4">
                          <h4 className="font-semibold text-yellow-400 mb-3">Quick Quiz</h4>
                          <p className="text-sm text-gray-300 mb-3">{currentTopic.quiz.question}</p>
                          <div className="space-y-2">
                            {currentTopic.quiz.options.map((option, idx) => (
                              <div
                                key={idx}
                                className={`text-sm p-3 rounded border ${
                                  option === currentTopic.quiz?.answer
                                    ? "border-green-500 bg-green-900/20 text-green-400"
                                    : "border-gray-700 bg-gray-800/50 text-gray-400"
                                }`}
                              >
                                <span className="font-semibold">{String.fromCharCode(65 + idx)}.</span> {option}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>

    </div>
  )
}

