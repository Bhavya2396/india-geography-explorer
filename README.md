# India Geography Explorer

Interactive learning experience for **"India: Size and Location"** (Chapter 1)

## 🌟 Features

- **Interactive Maps**: Visualize India's location, boundaries, neighbors, and geographic features
- **8 Detailed Topics**: 
  1. India's Location in the World
  2. The Tropic of Cancer
  3. India's Size and Area
  4. Island Groups (Andaman & Nicobar, Lakshadweep)
  5. Standard Meridian & Time Zones
  6. Land Boundaries & Neighbors
  7. Maritime Neighbors (Sri Lanka, Maldives)
  8. India's Strategic Position

- **Animated Visualizations**: Smooth transitions between topics with map animations
- **Category Filtering**: Browse topics by Position, Dimensions, Geography, Borders, Time, Strategic
- **Auto-Play Mode**: Automatic slideshow through all topics
- **Dark Theme**: Eye-friendly dark interface optimized for learning
- **Responsive Design**: Works on desktop and mobile devices

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or pnpm package manager

### Installation

1. **Install dependencies:**
```bash
npm install
# or
pnpm install
```

2. **Run the development server:**
```bash
npm run dev
# or
pnpm dev
```

3. **Open your browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

## 📚 Educational Content

Based on NCERT Geography Chapter 1: "India - Size and Location"

### Key Learning Objectives:
- ✅ Understanding India's geographical location and extent
- ✅ Learning about latitudes and longitudes
- ✅ Exploring India's neighbors and boundaries
- ✅ Understanding time zones and Standard Meridian
- ✅ Discovering India's island territories
- ✅ Appreciating India's strategic importance

## 🗺️ Map Features

- **Leaflet Integration**: Interactive pan, zoom, and click on map features
- **Custom Markers**: Color-coded locations with detailed popups
- **Animated Lines**: Borders, extents, and routes with smooth animations
- **Polygon Overlays**: State boundaries and highlighted regions
- **Circle Markers**: Island groups and key points of interest
- **Dark Theme Maps**: CartoDB dark basemap for better visibility

## 🎨 Technology Stack

- **Framework**: Next.js 15 (React 19)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Maps**: Leaflet + React Leaflet
- **Animations**: Framer Motion
- **UI Components**: Radix UI primitives
- **Icons**: Lucide React

## 📁 Project Structure

```
geography template/
├── app/
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/
│   ├── india-geography-explorer.tsx  # Main component
│   ├── interactive-india-map.tsx     # Map component
│   └── ui/                           # UI components
├── data/
│   └── india-geography-topics.ts     # All geographic data
├── lib/
│   └── utils.ts          # Utility functions
└── public/               # Static assets (add images here)
```

## 🎯 Usage Guide

### Navigation
- **Arrow Buttons**: Move between topics
- **Play/Pause**: Toggle auto-play mode (8 seconds per topic)
- **Category Tabs**: Filter topics by category
- **Topic Buttons**: Jump directly to any topic

### Map Interaction
- **Zoom**: Scroll wheel or zoom controls
- **Pan**: Click and drag
- **Details**: Click markers/lines for more information
- **Legend**: View in bottom-right corner (when applicable)

## 🎓 Quiz Questions

Interactive quizzes included for:
- Tropic of Cancer states
- Time zone differences
- Border information

## 📝 Customization

### Adding New Topics

Edit `data/india-geography-topics.ts`:

```typescript
{
  id: 9,
  title: "Your New Topic",
  category: "Custom",
  description: "Topic description...",
  mapConfig: {
    center: [lat, lng],
    zoom: 5,
    // ... map configuration
  },
  keyFacts: ["Fact 1", "Fact 2"],
}
```

### Changing Map Style

In `interactive-india-map.tsx`, replace TileLayer URL:

```tsx
<TileLayer url="your-preferred-map-style-url" />
```

## 🤝 Educational Value

Perfect for:
- **Students**: NCERT Class 9 Geography
- **Teachers**: Interactive classroom demonstrations
- **Self-Learners**: Visual and engaging learning experience
- **Exam Preparation**: Quick revision with key facts

## 📄 License

Educational project - feel free to use and modify for learning purposes.

## 🙏 Acknowledgments

- Based on NCERT Geography curriculum
- Map data from OpenStreetMap contributors
- Built with modern web technologies for optimal learning experience

---

**Happy Learning! 🇮🇳**

