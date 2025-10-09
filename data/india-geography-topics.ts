// India Geography Topics Data - Chapter 1: Size and Location

export interface GeographyTopic {
  id: number
  title: string
  category: string
  description: string
  mapConfig: MapConfig
  keyFacts: string[]
  imageUrl?: string
  quiz?: Quiz
  interactiveElements?: InteractiveElement[]
  narration?: NarrationScript[]
  chapterText?: string
}

export interface MapConfig {
  center: [number, number]
  zoom: number
  type: string
  markers?: Marker[]
  lines?: Line[]
  polygons?: Polygon[]
  boundingBox?: BoundingBox
  highlightStates?: HighlightState[]
  neighbors?: NeighborConfig
  islandGroups?: IslandGroup[]
  borders?: BorderInfo[]
}

export interface Marker {
  position: [number, number]
  text: string
  icon?: string
  popup?: string
  color?: string
}

export interface Line {
  coordinates: [number, number][]
  color: string
  weight: number
  dashArray?: string
  label: string
  animated?: boolean
  popup?: string
}

export interface Polygon {
  name: string
  coordinates: [number, number][]
  color?: string
  fillOpacity?: number
}

export interface BoundingBox {
  north: { lat: number; label: string }
  south: { lat: number; label: string }
  east: { lng: number; label: string }
  west: { lng: number; label: string }
}

export interface HighlightState {
  name: string
  coordinates: [number, number][]
  color?: string
}

export interface NeighborConfig {
  highlight: boolean
  countries: string[]
}

export interface IslandGroup {
  name: string
  center: [number, number]
  coordinates: { name: string; position: [number, number]; isCapital?: boolean; special?: string }[]
  color: string
  sea: string
  facts: string[]
}

export interface BorderInfo {
  country: string
  direction: string
  coordinates: [number, number][]
  length: string
  color: string
  states: string[]
  note?: string
}

export interface Quiz {
  question: string
  options: string[]
  answer: string
}

export interface InteractiveElement {
  type: string
  description: string
}

export interface NarrationScript {
  text: string
  duration: number
  animationTrigger?: string
}

export const indiaGeographyTopics: GeographyTopic[] = [
  {
    id: 1,
    title: "India's Location in the World",
    category: "Position",
    description:
      "India is one of the ancient civilisations in the world. It has achieved multi-faceted socio-economic progress during the last five decades. It has moved forward displaying remarkable progress in the field of agriculture, industry, technology and overall economic development. India has also contributed significantly to the making of world history.",
    mapConfig: {
      center: [20.5937, 78.9629],
      zoom: 5,
      type: "overview",
      markers: [
        { position: [37.6, 77.5], text: "Northernmost Point", icon: "north", color: "#ef4444" },
        { position: [8.4, 77.5], text: "Kanyakumari (Southern Tip)", icon: "south", color: "#3b82f6" },
        { position: [20.5, 68.7], text: "Westernmost Point", icon: "west", color: "#f59e0b" },
        { position: [27.5, 97.25], text: "Easternmost Point", icon: "east", color: "#10b981" },
      ],
      boundingBox: {
        north: { lat: 37.6, label: "37°6'N - Northernmost" },
        south: { lat: 8.4, label: "8°4'N - Southernmost (Mainland)" },
        east: { lng: 97.25, label: "97°25'E - Easternmost" },
        west: { lng: 68.7, label: "68°7'E - Westernmost" },
      },
      neighbors: {
        highlight: true,
        countries: ["Pakistan", "Afghanistan", "China", "Nepal", "Bhutan", "Myanmar", "Bangladesh"],
      },
    },
    keyFacts: [
      "India is a vast country",
      "Lying entirely in the Northern hemisphere",
      "Main land extends between latitudes 8°4'N and 37°6'N",
      "Longitudes 68°7'E and 97°25'E",
      "Central location between East and West Asia",
    ],
    imageUrl: "/diagrams/india-globe-location.jpg",
    chapterText: `LOCATION
India is a vast country. Lying entirely in the Northern hemisphere the main land extends between latitudes 8°4'N and 37°6'N and longitudes 68°7'E and 97°25'E.

The Tropic of Cancer (23°30'N) divides the country into almost two equal parts. To the southeast and southwest of the mainland, lie the Andaman and Nicobar islands and the Lakshadweep islands in Bay of Bengal and Arabian Sea respectively.`,
    narration: [
      {
        text: "India is one of the ancient civilisations in the world. It has achieved remarkable progress in agriculture, industry, technology and overall economic development.",
        duration: 4000,
        animationTrigger: "show-boundaries"
      },
      {
        text: "India is a vast country, lying entirely in the Northern hemisphere. The main land extends between latitudes 8 degrees 4 minutes North and 37 degrees 6 minutes North.",
        duration: 5000,
        animationTrigger: "highlight-latitudes"
      },
      {
        text: "And between longitudes 68 degrees 7 minutes East and 97 degrees 25 minutes East.",
        duration: 4000,
        animationTrigger: "highlight-longitudes"
      },
      {
        text: "The Tropic of Cancer at 23 degrees 30 minutes North divides the country into almost two equal parts.",
        duration: 4000,
        animationTrigger: "show-tropic-line"
      }
    ]
  },

  {
    id: 2,
    title: "The Tropic of Cancer",
    category: "Position",
    description:
      "The Tropic of Cancer (23°30'N) divides the country into almost two equal parts. To the southeast and southwest of the mainland, lie the Andaman and Nicobar islands and the Lakshadweep islands in Bay of Bengal and Arabian Sea respectively.",
    mapConfig: {
      center: [23.5, 78.9629],
      zoom: 5,
      type: "tropic-division",
      lines: [
        {
          coordinates: [
            [23.5, 68],
            [23.5, 97.25],
          ],
          color: "#f59e0b",
          weight: 3,
          dashArray: "10, 5",
          label: "Tropic of Cancer (23°30'N)",
          animated: true,
          popup: "Divides India into Tropical and Subtropical zones",
        },
      ],
      highlightStates: [
        { name: "Gujarat", coordinates: [[22, 68], [24.5, 68], [24.5, 74], [22, 74]] },
        { name: "Rajasthan", coordinates: [[23, 69], [27, 69], [27, 78], [23, 78]] },
        { name: "Madhya Pradesh", coordinates: [[21.5, 74], [26, 74], [26, 82], [21.5, 82]] },
        { name: "Chhattisgarh", coordinates: [[17.5, 80.5], [24, 80.5], [24, 84.5], [17.5, 84.5]] },
        { name: "Jharkhand", coordinates: [[22, 83.5], [25.5, 83.5], [25.5, 88], [22, 88]] },
        { name: "West Bengal", coordinates: [[21.5, 85.5], [27.5, 85.5], [27.5, 89.5], [21.5, 89.5]] },
        { name: "Tripura", coordinates: [[22.8, 91.0], [24.5, 91.0], [24.5, 92.5], [22.8, 92.5]] },
        { name: "Mizoram", coordinates: [[21.8, 92.2], [24.5, 92.2], [24.5, 93.5], [21.8, 93.5]] },
      ],
    },
    keyFacts: [
      "Passes through 8 Indian states",
      "Divides India into tropical and subtropical zones",
      "States: Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura, Mizoram",
      "Affects climate and day-night duration across regions",
      "Northern zone experiences more variation in daylight hours",
    ],
    imageUrl: "/diagrams/tropic-of-cancer-india.jpg",
    chapterText: `The Tropic of Cancer (23°30'N) divides the country into almost two equal parts.`,
    narration: [
      {
        text: "The Tropic of Cancer at 23 degrees 30 minutes North is an imaginary line that passes through the middle of India.",
        duration: 4000,
        animationTrigger: "show-tropic-line"
      },
      {
        text: "This line divides the country into almost two equal parts, marking the northernmost position where the sun appears directly overhead at noon during the summer solstice.",
        duration: 5000,
        animationTrigger: "highlight-states"
      },
      {
        text: "The Tropic of Cancer passes through 8 Indian states: Gujarat, Rajasthan, Madhya Pradesh, Chhattisgarh, Jharkhand, West Bengal, Tripura, and Mizoram.",
        duration: 6000,
        animationTrigger: "highlight-all-states"
      }
    ],
    quiz: {
      question: "Which state does NOT have the Tropic of Cancer passing through it?",
      options: ["Rajasthan", "Odisha", "Chhattisgarh", "Tripura"],
      answer: "Odisha",
    },
  },

  {
    id: 3,
    title: "India's Size and Area",
    category: "Dimensions",
    description:
      "India has a land mass of 3.28 million square kilometers, accounting for about 2.4% of the world's total geographical area. It is the seventh largest country in the world, with a land boundary of 15,200 km and a coastline of 7,516.6 km.",
    mapConfig: {
      center: [20.5937, 78.9629],
      zoom: 4,
      type: "area",
      markers: [
        { position: [28, 77], text: "Total Area: 3.28 million km²", color: "#10b981", popup: "7th largest country" },
        { position: [15, 77], text: "Land Boundary: 15,200 km", color: "#3b82f6" },
        { position: [10, 75], text: "Coastline: 7,516.6 km", color: "#06b6d4" },
      ],
    },
    keyFacts: [
      "Total Area: 3.28 million square kilometers",
      "7th largest country in the world",
      "2.4% of world's total geographical area",
      "Land boundary: 15,200 km",
      "Coastline: 7,516.6 km (including islands)",
      "Larger countries: Russia, Canada, USA, China, Brazil, Australia",
    ],
    imageUrl: "/diagrams/india-size-world-map.jpg",
    chapterText: `SIZE
The land mass of India has an area of 3.28 million square km. India's total area accounts for about 2.4 per cent of the total geographical area of the world. India is the seventh largest country of the world.`,
    narration: [
      {
        text: "India has a land area of 3.28 million square kilometers.",
        duration: 3000,
        animationTrigger: "show-area"
      },
      {
        text: "This accounts for about 2.4 percent of the total geographical area of the world.",
        duration: 4000,
        animationTrigger: "show-percentage"
      },
      {
        text: "India is the seventh largest country in the world by area.",
        duration: 3000,
        animationTrigger: "show-ranking"
      },
      {
        text: "India has a land boundary of about 15,200 kilometers and a coastline of 7,516.6 kilometers.",
        duration: 4000,
        animationTrigger: "show-boundaries"
      }
    ],
  },

  {
    id: 4,
    title: "Island Groups of India",
    category: "Geography",
    description:
      "India has two major groups of islands: the Andaman and Nicobar Islands in the Bay of Bengal (245 islands) and the Lakshadweep Islands in the Arabian Sea (36 islands). The southernmost point of India, Indira Point in Great Nicobar, was submerged during the 2004 tsunami.",
    mapConfig: {
      center: [12, 82],
      zoom: 5,
      type: "islands",
      islandGroups: [
        {
          name: "Andaman and Nicobar Islands",
          center: [11.7401, 92.6586],
          coordinates: [
            { name: "Port Blair", position: [11.6234, 92.7265], isCapital: true },
            { name: "North Andaman", position: [13.0, 93.0] },
            { name: "Middle Andaman", position: [12.5, 92.9] },
            { name: "South Andaman", position: [11.5, 92.7] },
            { name: "Little Andaman", position: [10.8, 92.5] },
            { name: "Car Nicobar", position: [9.15, 92.82] },
            { name: "Indira Point", position: [6.7451, 93.8266], special: "Southernmost (submerged 2004)" },
          ],
          color: "#3b82f6",
          sea: "Bay of Bengal",
          facts: ["245 islands total", "Capital: Port Blair", "Indira Point submerged in 2004 tsunami"],
        },
        {
          name: "Lakshadweep Islands",
          center: [10.5667, 72.6417],
          coordinates: [
            { name: "Kavaratti", position: [10.5669, 72.6420], isCapital: true },
            { name: "Agatti", position: [10.8500, 72.1917] },
            { name: "Minicoy", position: [8.2833, 73.0500] },
          ],
          color: "#06b6d4",
          sea: "Arabian Sea",
          facts: ["36 islands total", "Capital: Kavaratti", "Smallest Union Territory"],
        },
      ],
    },
    keyFacts: [
      "Andaman & Nicobar: Bay of Bengal (245 islands)",
      "Lakshadweep: Arabian Sea (36 islands)",
      "Both are Union Territories of India",
      "Indira Point was submerged in 2004 tsunami",
      "Strategic importance for India's maritime security",
    ],
    imageUrl: "/diagrams/indian-island-groups.jpg",
    chapterText: `To the southeast and southwest of the mainland, lie the Andaman and Nicobar islands and the Lakshadweep islands in Bay of Bengal and Arabian Sea respectively.

The southernmost point of the Indian Union—'Indira Point' got submerged under the sea water in 2004 during the Tsunami.`,
    narration: [
      {
        text: "India has two major groups of islands.",
        duration: 3000,
        animationTrigger: "show-islands"
      },
      {
        text: "To the southeast, the Andaman and Nicobar Islands lie in the Bay of Bengal, comprising 245 islands.",
        duration: 5000,
        animationTrigger: "highlight-andaman"
      },
      {
        text: "To the southwest, the Lakshadweep Islands are situated in the Arabian Sea, with 36 islands.",
        duration: 5000,
        animationTrigger: "highlight-lakshadweep"
      },
      {
        text: "The southernmost point of India, Indira Point in Great Nicobar, was submerged during the 2004 tsunami.",
        duration: 5000,
        animationTrigger: "highlight-indira-point"
      }
    ],
  },

  {
    id: 5,
    title: "Standard Meridian of India",
    category: "Time",
    description:
      "The Standard Meridian of India (82°30'E) passes through Mirzapur in Uttar Pradesh. Despite India having a 30° longitudinal extent (about 2 hours of actual time difference), the entire country follows one standard time zone - Indian Standard Time (IST), which is UTC +5:30.",
    mapConfig: {
      center: [25.1463, 82.5],
      zoom: 5,
      type: "meridian",
      lines: [
        {
          coordinates: [
            [8, 82.5],
            [37, 82.5],
          ],
          color: "#dc2626",
          weight: 3,
          dashArray: "5, 10",
          label: "Standard Meridian 82°30'E",
          animated: true,
          popup: "IST - Indian Standard Time (UTC +5:30)",
        },
      ],
      markers: [
        { position: [25.1463, 82.5967], text: "Mirzapur, UP", color: "#dc2626", popup: "Reference point for IST" },
        { position: [23.0225, 72.5714], text: "Gujarat (West)", color: "#f59e0b", popup: "Sunrise later" },
        { position: [27.1004, 93.6167], text: "Arunachal Pradesh (East)", color: "#10b981", popup: "Sunrise 2 hrs earlier" },
      ],
    },
    keyFacts: [
      "Standard Meridian: 82°30'E longitude",
      "Passes through Mirzapur, Uttar Pradesh",
      "Entire India follows IST (UTC +5:30)",
      "2-hour actual time difference from west to east",
      "Chosen because it divides India's longitudinal extent equally",
      "Sun rises 2 hours earlier in Arunachal than Gujarat",
    ],
    imageUrl: "/diagrams/ist-time-zone.jpg",
    chapterText: `From Gujarat to Arunachal Pradesh, there is a time lag of two hours. Hence, time along the Standard Meridian of India (82°30'E) passing through Mirzapur (in Uttar Pradesh) is taken as the standard time for the whole country.

The latitudinal extent influences the duration of day and night, as one moves from south to north.`,
    narration: [
      {
        text: "From Gujarat to Arunachal Pradesh, there is a time difference of two hours due to India's vast longitudinal extent.",
        duration: 5000,
        animationTrigger: "show-extent"
      },
      {
        text: "The Standard Meridian of India is at 82 degrees 30 minutes East longitude, passing through Mirzapur in Uttar Pradesh.",
        duration: 5000,
        animationTrigger: "show-meridian"
      },
      {
        text: "This meridian is taken as the standard time for the whole country, known as Indian Standard Time or IST.",
        duration: 4000,
        animationTrigger: "highlight-ist"
      },
      {
        text: "Despite the actual time difference, one standard time helps maintain uniformity across the nation.",
        duration: 4000,
        animationTrigger: "show-unity"
      }
    ],
    quiz: {
      question: "Why does the sun rise two hours earlier in Arunachal Pradesh compared to Gujarat?",
      options: [
        "Different time zones",
        "30° longitudinal difference (Earth rotates 15° per hour)",
        "Mountain ranges block sunlight",
        "Different latitude positions",
      ],
      answer: "30° longitudinal difference (Earth rotates 15° per hour)",
    },
  },

  {
    id: 6,
    title: "India's Neighbors - Land Boundaries",
    category: "Borders",
    description:
      "India shares its land boundaries with seven countries: Pakistan and Afghanistan to the northwest, China, Nepal, and Bhutan to the north and northeast, and Myanmar and Bangladesh to the east. The total land boundary spans 15,200 km.",
    mapConfig: {
      center: [28, 78],
      zoom: 4.5,
      type: "borders",
      borders: [
        {
          country: "Pakistan",
          direction: "Northwest",
          coordinates: [
            [35.5, 74.5],
            [24, 68.5],
          ],
          length: "3,323 km",
          color: "#ef4444",
          states: ["Jammu & Kashmir", "Ladakh", "Punjab", "Rajasthan", "Gujarat"],
        },
        {
          country: "China",
          direction: "North",
          coordinates: [
            [35, 78],
            [35, 95],
          ],
          length: "3,488 km",
          color: "#fbbf24",
          states: ["Ladakh", "Himachal Pradesh", "Uttarakhand", "Sikkim", "Arunachal Pradesh"],
        },
        {
          country: "Nepal",
          direction: "North",
          coordinates: [
            [30.5, 80],
            [27, 88],
          ],
          length: "1,751 km",
          color: "#84cc16",
          states: ["Uttarakhand", "Uttar Pradesh", "Bihar", "West Bengal", "Sikkim"],
        },
        {
          country: "Bhutan",
          direction: "Northeast",
          coordinates: [
            [28, 89],
            [27, 92],
          ],
          length: "699 km",
          color: "#22c55e",
          states: ["Sikkim", "West Bengal", "Assam", "Arunachal Pradesh"],
        },
        {
          country: "Myanmar",
          direction: "East",
          coordinates: [
            [28, 96],
            [21, 93],
          ],
          length: "1,643 km",
          color: "#06b6d4",
          states: ["Arunachal Pradesh", "Nagaland", "Manipur", "Mizoram"],
        },
        {
          country: "Bangladesh",
          direction: "East",
          coordinates: [
            [26, 89],
            [21, 91],
          ],
          length: "4,096 km",
          color: "#8b5cf6",
          states: ["West Bengal", "Assam", "Meghalaya", "Tripura", "Mizoram"],
        },
      ],
    },
    keyFacts: [
      "7 land neighbors: Pakistan, Afghanistan, China, Nepal, Bhutan, Myanmar, Bangladesh",
      "Total land boundary: 15,200 km",
      "Longest border: Bangladesh (4,096 km)",
      "Natural barriers: Himalayas in north, Indian Ocean in south",
      "Nepal shares border with 5 Indian states",
    ],
    imageUrl: "/diagrams/india-neighbors-map.jpg",
    chapterText: `India shares its land boundaries with Pakistan and Afghanistan to the northwest, China, Nepal and Bhutan to the north, and Myanmar and Bangladesh to the east.

India has a land boundary of about 15,200 km.`,
    narration: [
      {
        text: "India shares its land boundaries with seven countries. Let's explore each border.",
        duration: 4000,
        animationTrigger: "show-all-borders"
      },
      {
        text: "To the northwest, India borders Pakistan and Afghanistan.",
        duration: 4000,
        animationTrigger: "highlight-pakistan-afghanistan"
      },
      {
        text: "To the north, India shares borders with China, Nepal, and Bhutan, separated by the mighty Himalayas.",
        duration: 5000,
        animationTrigger: "highlight-north-borders"
      },
      {
        text: "To the east, India borders Myanmar and Bangladesh.",
        duration: 4000,
        animationTrigger: "highlight-east-borders"
      },
      {
        text: "India's total land boundary is about 15,200 kilometers.",
        duration: 3000,
        animationTrigger: "show-total-boundary"
      }
    ],
  },

  {
    id: 7,
    title: "Maritime Neighbors",
    category: "Borders",
    description:
      "India's maritime neighbors across the sea include Sri Lanka and Maldives. Sri Lanka is separated from India by the Palk Strait and Gulf of Mannar. The Maldives islands lie to the south of Lakshadweep in the Indian Ocean.",
    mapConfig: {
      center: [8, 78],
      zoom: 5.5,
      type: "maritime",
      markers: [
        { position: [7.8731, 80.7718], text: "Sri Lanka", color: "#10b981", popup: "Separated by Palk Strait" },
        { position: [3.2028, 73.2207], text: "Maldives", color: "#06b6d4", popup: "South of Lakshadweep" },
        { position: [9.0252, 79.5208], text: "Palk Strait", color: "#f59e0b" },
        { position: [8.6, 79.0], text: "Gulf of Mannar", color: "#f59e0b" },
      ],
      lines: [
        {
          coordinates: [
            [8.0883, 77.5385],
            [7.8731, 80.7718],
          ],
          color: "#3b82f6",
          weight: 2,
          dashArray: "5, 5",
          label: "India-Sri Lanka Maritime Boundary",
        },
      ],
    },
    keyFacts: [
      "Sri Lanka: Separated by Palk Strait (narrow channel)",
      "Gulf of Mannar lies between India and Sri Lanka",
      "Maldives: Located south of Lakshadweep Islands",
      "Both are island nations in Indian Ocean",
      "Important for India's maritime security and trade",
    ],
    imageUrl: "/diagrams/maritime-neighbors.jpg",
    chapterText: `Our southern neighbours across the sea consist of the two island countries, namely Sri Lanka and Maldives. Sri Lanka is separated from India by a narrow channel of sea formed by the Palk Strait and the Gulf of Mannar, while Maldives Islands are situated to the south of the Lakshadweep Islands.`,
    narration: [
      {
        text: "India has two maritime neighbors across the sea: Sri Lanka and Maldives.",
        duration: 4000,
        animationTrigger: "show-maritime"
      },
      {
        text: "Sri Lanka is separated from India by a narrow channel formed by the Palk Strait and the Gulf of Mannar.",
        duration: 5000,
        animationTrigger: "highlight-sri-lanka"
      },
      {
        text: "The Maldives Islands are situated to the south of the Lakshadweep Islands in the Indian Ocean.",
        duration: 5000,
        animationTrigger: "highlight-maldives"
      },
      {
        text: "These island nations share important cultural and economic ties with India.",
        duration: 4000,
        animationTrigger: "show-connections"
      }
    ],
  },

  {
    id: 8,
    title: "India and the World",
    category: "Strategic",
    description:
      "India's central location between East and West Asia provides strategic advantages. The trans-Indian Ocean routes connect Europe with East Asia. Since the opening of the Suez Canal in 1869, India's distance from Europe has been reduced by 7,000 km.",
    mapConfig: {
      center: [20.5937, 78.9629],
      zoom: 3,
      type: "strategic",
      lines: [
        {
          coordinates: [
            [30, 30],
            [20, 60],
            [10, 75],
            [5, 100],
          ],
          color: "#3b82f6",
          weight: 3,
          label: "Ancient Maritime Trade Route",
          popup: "Connected Europe, Arabia, India, and Southeast Asia",
        },
        {
          coordinates: [
            [35, 74],
            [34, 70],
            [33, 62],
            [30, 48],
          ],
          color: "#10b981",
          weight: 3,
          label: "Ancient Land Route (Silk Route)",
        },
      ],
      markers: [
        { position: [30.0444, 31.2357], text: "Suez Canal", color: "#ef4444", popup: "Reduced distance by 7,000 km" },
        { position: [1.3521, 103.8198], text: "Southeast Asia", color: "#06b6d4" },
        { position: [25.0, 55.0], text: "West Asia", color: "#f59e0b" },
      ],
    },
    keyFacts: [
      "Central location between East and West Asia",
      "Deccan Peninsula protrudes into Indian Ocean",
      "Long coastline facilitates maritime trade",
      "Suez Canal (1869) reduced Europe distance by 7,000 km",
      "Ancient trade routes: Silk Route, Spice Route",
      "Indian Ocean named after India",
    ],
    imageUrl: "/diagrams/india-world-trade.jpg",
    chapterText: `The Indian landmass has a central location between the East and the West Asia. India is a southward extension of the Asian continent. The trans Indian Ocean routes, which connect the countries of Europe in the West and the countries of East Asia, provide a strategic central location to India.

Since the opening of the Suez Canal in 1869, India's distance from Europe has been reduced by 7,000 km.`,
    narration: [
      {
        text: "India occupies a strategic central location between East and West Asia.",
        duration: 4000,
        animationTrigger: "show-location"
      },
      {
        text: "The Deccan Peninsula protrudes into the Indian Ocean, helping India establish close contact with West Asia, Africa, Europe, and East Asia.",
        duration: 6000,
        animationTrigger: "highlight-peninsula"
      },
      {
        text: "The trans-Indian Ocean routes connect Europe with East Asia, giving India a strategic advantage.",
        duration: 5000,
        animationTrigger: "show-routes"
      },
      {
        text: "Since the opening of the Suez Canal in 1869, India's distance from Europe has been reduced by 7,000 kilometers.",
        duration: 5000,
        animationTrigger: "highlight-suez"
      },
      {
        text: "No other country has as long a coastline on the Indian Ocean as India, justifying the naming of the ocean after India.",
        duration: 5000,
        animationTrigger: "show-coastline"
      }
    ],
  },
]

