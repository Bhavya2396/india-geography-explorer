"use client"

import { useState } from "react"
import { ChapterSelector } from "@/components/chapter-selector"
import { EnhancedIndiaExplorer } from "@/components/enhanced-india-explorer"
import { PhysicalFeaturesExplorer } from "@/components/physical-features-explorer"

export default function Home() {
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null)

  const handleBackToChapters = () => {
    setSelectedChapter(null)
  }

  if (selectedChapter === null) {
    return <ChapterSelector onSelectChapter={setSelectedChapter} />
  }

  if (selectedChapter === 1) {
    return <EnhancedIndiaExplorer onBackToChapters={handleBackToChapters} />
  }

  if (selectedChapter === 2) {
    return <PhysicalFeaturesExplorer onBackToChapters={handleBackToChapters} />
  }

  return null
}

