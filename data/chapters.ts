// Multi-chapter configuration for India Geography

export interface Chapter {
  id: number
  title: string
  description: string
  topicsCount: number
  color: string
  icon: string
}

export const chapters: Chapter[] = [
  {
    id: 1,
    title: "Size and Location",
    description: "India's geographical position, extent, and neighbors",
    topicsCount: 8,
    color: "#3b82f6",
    icon: "map"
  },
  {
    id: 2,
    title: "Physical Features",
    description: "Mountains, plains, plateaus, deserts, coasts, and islands",
    topicsCount: 8,
    color: "#10b981",
    icon: "mountain"
  }
]

