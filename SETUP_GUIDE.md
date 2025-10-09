# 🚀 Setup Guide - India Geography Explorer

## Step-by-Step Installation

### 1. Install Dependencies

Open your terminal in the project directory and run:

```bash
pnpm install
```

Or if you prefer npm:

```bash
npm install
```

This will install all required packages (~70 packages including):
- Next.js 15.2.4
- React 19
- Leaflet (maps)
- Framer Motion (animations)
- Tailwind CSS (styling)
- TypeScript (type safety)

**Installation time**: ~2-3 minutes

---

### 2. Run the Development Server

```bash
pnpm dev
```

Or:

```bash
npm run dev
```

You should see:

```
▲ Next.js 15.2.4
- Local:        http://localhost:3000
- Ready in 2.5s
```

---

### 3. Open in Browser

Navigate to: **http://localhost:3000**

You should see:
- ✅ **Header**: "India: Size and Location"
- ✅ **Left Panel**: Interactive map
- ✅ **Right Panel**: Topic information
- ✅ **Bottom Controls**: Navigation buttons and topic selector

---

## 📂 Adding Custom Images/Diagrams

### Directory Structure

Create this folder structure:

```
public/
└── diagrams/
    ├── india-globe-location.jpg
    ├── tropic-of-cancer-india.jpg
    ├── india-size-world-map.jpg
    ├── indian-island-groups.jpg
    ├── ist-time-zone.jpg
    ├── india-neighbors-map.jpg
    ├── maritime-neighbors.jpg
    └── india-world-trade.jpg
```

### Creating/Adding Diagrams

1. **Option 1: Use Online Tools**
   - Create diagrams using Canva, Figma, or PowerPoint
   - Export as JPG/PNG
   - Place in `public/diagrams/` folder

2. **Option 2: Find Educational Images**
   - Download from educational resources
   - Ensure proper attribution/licensing
   - Resize to ~800x600px for optimal performance

3. **Option 3: Use Placeholders**
   - App works without images
   - Will show alt text and continue functioning

---

## 🎨 Customization Options

### Change Color Theme

Edit `app/globals.css`:

```css
:root {
  --primary: 217 91% 60%;  /* Blue theme */
  /* Change to: */
  --primary: 142 71% 45%;  /* Green theme */
}
```

### Modify Topics

Edit `data/india-geography-topics.ts`:
- Add new topics
- Modify descriptions
- Update map coordinates
- Add quiz questions

### Change Map Style

In `components/interactive-india-map.tsx`, change the TileLayer URL:

```tsx
// Current: Dark theme
url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"

// Alternatives:
// Light theme
url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"

// Satellite
url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"

// OpenStreetMap standard
url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
```

---

## 🐛 Troubleshooting

### Issue: "Module not found" errors

**Solution**: Ensure all dependencies are installed
```bash
rm -rf node_modules
pnpm install
```

### Issue: Map not loading

**Solution**: 
1. Check internet connection (map tiles load from external servers)
2. Wait a few seconds - dynamic import takes time
3. Check browser console for errors (F12)

### Issue: TypeScript errors

**Solution**: The config has `ignoreBuildErrors: true` but you can run:
```bash
pnpm tsc --noEmit
```
to check for issues.

### Issue: Slow performance

**Solution**:
1. Reduce number of map markers/polygons
2. Increase auto-play interval (currently 8 seconds)
3. Optimize images (compress JPGs)

---

## 📖 How to Use the App

### Basic Navigation

1. **Use Arrow Buttons**: Navigate left/right through topics
2. **Click Play Button**: Start automatic slideshow
3. **Category Tabs**: Filter by topic type (Position, Borders, etc.)
4. **Topic Buttons**: Jump directly to any topic
5. **Map Interaction**: 
   - Zoom: Mouse wheel or +/- buttons
   - Pan: Click and drag
   - Info: Click markers/lines for details

### Educational Flow

**Recommended Order**:
1. Start with "India's Location in the World" (overview)
2. Learn about "The Tropic of Cancer" (dividing line)
3. Understand "India's Size and Area" (dimensions)
4. Explore "Standard Meridian" (time zones)
5. Study "Land Boundaries" (neighbors)
6. Discover "Island Groups" (territories)
7. Learn about "Maritime Neighbors" (sea boundaries)
8. Appreciate "India and the World" (strategic position)

---

## 🔧 Advanced Features

### Adding Voice Narration

To add text-to-speech like the history app:

1. Create `hooks/use-speech-synthesis.ts`
2. Add voice controls to the explorer component
3. Enable narration for each topic description

### Adding Quiz Mode

Expand the quiz functionality:
- Add more questions per topic
- Create score tracking
- Add certificate generation

### Adding More Chapters

Create new data files for other chapters:
- `data/physical-features.ts` (Chapter 2)
- `data/drainage-system.ts` (Chapter 3)
- etc.

---

## 📦 Build for Production

```bash
pnpm build
pnpm start
```

Optimized build includes:
- ✅ Minified JavaScript
- ✅ Optimized CSS
- ✅ Image optimization
- ✅ Route prefetching

---

## 🎯 Learning Outcomes

After completing this interactive experience, students will be able to:

1. ✅ Locate India on a world map with precise coordinates
2. ✅ Identify all neighboring countries and their directions
3. ✅ Explain the significance of the Tropic of Cancer
4. ✅ Understand why India has one time zone despite 30° longitudinal extent
5. ✅ Name and locate India's island groups
6. ✅ Appreciate India's strategic location in global context
7. ✅ Answer map-based questions confidently

---

## 💡 Tips for Best Experience

- **Use fullscreen mode** for better immersion (F11)
- **Click on all map elements** to discover hidden information
- **Enable auto-play** for a guided tour
- **Read quiz questions** to test understanding
- **Try different category filters** to explore thematically

---

## 📞 Support

For issues or questions:
1. Check this guide first
2. Review the README.md
3. Check browser console for errors
4. Ensure all dependencies are correctly installed

---

**Enjoy exploring India's geography! 🇮🇳 🗺️**

