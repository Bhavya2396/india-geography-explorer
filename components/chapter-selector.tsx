"use client"

import { Button } from "@/components/ui/button"
import { Book, MapPin } from "lucide-react"

export interface Chapter {
  id: number
  title: string
  description: string
  icon: React.ReactNode
}

export const chapters: Chapter[] = [
  {
    id: 1,
    title: "Chapter 1: Size and Location",
    description: "Explore India's geographical position, boundaries, and neighbors",
    icon: <MapPin className="w-5 h-5" />,
  },
  {
    id: 2,
    title: "Chapter 2: Physical Features",
    description: "Discover India's diverse physical features and landforms",
    icon: <Book className="w-5 h-5" />,
  },
]

interface ChapterSelectorProps {
  currentChapter: number
  onChapterChange: (chapter: number) => void
}

export function ChapterSelector({ currentChapter, onChapterChange }: ChapterSelectorProps) {
  return (
    <div className="flex gap-2">
      {chapters.map((chapter) => (
        <Button
          key={chapter.id}
          variant={currentChapter === chapter.id ? "default" : "outline"}
          size="sm"
          onClick={() => onChapterChange(chapter.id)}
          className="flex items-center gap-2"
        >
          {chapter.icon}
          <span className="hidden md:inline">Chapter {chapter.id}</span>
        </Button>
      ))}
    </div>
  )
}

