"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { chapters } from "@/data/chapters"
import { MapPin, Mountain } from "lucide-react"

interface ChapterSelectorProps {
  onSelectChapter: (chapterId: number) => void
}

export function ChapterSelector({ onSelectChapter }: ChapterSelectorProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "map":
        return <MapPin className="w-8 h-8" />
      case "mountain":
        return <Mountain className="w-8 h-8" />
      default:
        return <MapPin className="w-8 h-8" />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a1929] via-[#001e3c] to-[#0a1929] text-white p-8 flex flex-col">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent mb-4">
          India Geography Explorer
        </h1>
        <p className="text-gray-400 text-lg">Interactive Learning Experience - NCERT Geography</p>
      </div>

      {/* Chapter Grid */}
      <div className="flex-1 max-w-6xl mx-auto w-full">
        <h2 className="text-2xl font-semibold mb-6 text-center">Select a Chapter</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {chapters.map((chapter) => (
            <Card
              key={chapter.id}
              className="bg-gray-900/50 border-gray-800/50 backdrop-blur-sm hover:border-gray-700 transition-all cursor-pointer group"
              onClick={() => onSelectChapter(chapter.id)}
            >
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <div 
                    className="p-4 rounded-lg group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: `${chapter.color}20`, color: chapter.color }}
                  >
                    {getIcon(chapter.icon)}
                  </div>
                  <Badge variant="outline" style={{ borderColor: chapter.color, color: chapter.color }}>
                    {chapter.topicsCount} Topics
                  </Badge>
                </div>
                <CardTitle className="text-2xl group-hover:text-blue-400 transition-colors">
                  Chapter {chapter.id}: {chapter.title}
                </CardTitle>
                <CardDescription className="text-gray-400 text-base">
                  {chapter.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full group-hover:bg-blue-600 transition-colors"
                  style={{ backgroundColor: chapter.color }}
                >
                  Start Learning →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-12 text-gray-500 text-sm">
        <p>Interactive geography learning with maps, animations, and narration</p>
      </div>
    </div>
  )
}

