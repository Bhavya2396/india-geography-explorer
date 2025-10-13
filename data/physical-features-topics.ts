// India Geography Topics Data - Chapter 2: Physical Features of India

export interface PhysicalFeatureTopic {
  id: number
  title: string
  category: string
  description: string
  mapConfig: MapConfig
  keyFacts: string[]
  imageUrl?: string
  quiz?: Quiz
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
  regions?: Region[]
  mountains?: Mountain[]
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

export interface Region {
  name: string
  boundaries: [number, number][]
  color: string
  fillOpacity: number
  description: string
}

export interface Mountain {
  name: string
  position: [number, number]
  height: number
  country: string
}

export interface Quiz {
  question: string
  options: string[]
  answer: string
}

export interface NarrationScript {
  text: string
  duration: number
  animationTrigger?: string
}

export const physicalFeaturesTopics: PhysicalFeatureTopic[] = [
  {
    id: 1,
    title: "Introduction to India's Physical Features",
    category: "Overview",
    description:
      "India is a vast country with varied land forms. Our country has practically all major physical features of the earth: mountains, plains, deserts, plateaus and islands. The land of India displays great physical variation from the ancient Peninsular Plateau to the young Himalayan Mountains.",
    mapConfig: {
      center: [23.5, 78.5],
      zoom: 4.5,
      type: "overview",
      regions: [
        {
          name: "Himalayan Mountains",
          boundaries: [[35, 73], [35, 96], [26, 88], [28, 73]],
          color: "#8b4513",
          fillOpacity: 0.3,
          description: "Young fold mountains"
        },
        {
          name: "Northern Plains",
          boundaries: [[30, 73], [30, 89], [24, 89], [24, 73]],
          color: "#90ee90",
          fillOpacity: 0.3,
          description: "Alluvial plains"
        },
        {
          name: "Peninsular Plateau",
          boundaries: [[25, 73], [25, 87], [8, 77], [15, 73]],
          color: "#daa520",
          fillOpacity: 0.3,
          description: "Ancient landmass"
        },
        {
          name: "Indian Desert",
          boundaries: [[28, 69], [28, 75], [24, 72], [24, 69]],
          color: "#f4a460",
          fillOpacity: 0.3,
          description: "Thar Desert"
        },
        {
          name: "Coastal Plains",
          boundaries: [[20, 72.5], [20, 73.5], [8, 76], [8, 74.5]],
          color: "#87ceeb",
          fillOpacity: 0.3,
          description: "Western & Eastern coasts"
        }
      ],
      markers: [
        { position: [28, 85], text: "Himalayas", color: "#8b4513", popup: "Young fold mountains" },
        { position: [27, 78], text: "Northern Plains", color: "#90ee90", popup: "Alluvial deposits" },
        { position: [18, 78], text: "Peninsular Plateau", color: "#daa520", popup: "Ancient landmass" },
        { position: [26, 71], text: "Indian Desert", color: "#f4a460", popup: "Thar Desert" },
      ]
    },
    keyFacts: [
      "India has all major physical features: mountains, plains, deserts, plateaus, islands",
      "Peninsular Plateau: one of the most ancient landmasses on earth",
      "Himalayas and Northern Plains: most recent landforms",
      "Himalayas: unstable zone with youthful topography",
      "Northern Plains: formed of alluvial deposits",
      "Peninsular Plateau: composed of igneous and metamorphic rocks"
    ],
    imageUrl: "/diagrams/physical-features-overview.jpg",
    chapterText: `You have already learnt earlier that India is a vast country with varied land forms. What kind of terrain do you live in? If you live in the plains, you are familiar with the vast stretches of plain land. In contrast, if you live in hilly region, the rugged terrain with mountains and valleys are common features. In fact, our country has practically all major physical features of the earth, i.e., mountains, plains, deserts, plateaus and islands.

The land of India displays great physical variation. Geologically, the Peninsular Plateau constitutes one of the ancient landmasses on the earth's surface. It was supposed to be one of the most stable land blocks. The Himalayas and the Northern Plains are the most recent landforms.`,
    narration: [
      {
        text: "India is a vast country with varied land forms. Our country has practically all major physical features of the earth.",
        duration: 5000,
        animationTrigger: "show-overview"
      },
      {
        text: "These include mountains, plains, deserts, plateaus and islands. Each region has unique characteristics.",
        duration: 5000,
        animationTrigger: "highlight-regions"
      },
      {
        text: "The Peninsular Plateau is one of the most ancient landmasses on earth, while the Himalayas are the most recent landforms.",
        duration: 5000,
        animationTrigger: "contrast-age"
      },
      {
        text: "The Himalayas form an unstable zone with youthful topography, while the Northern Plains are formed of alluvial deposits.",
        duration: 5000,
        animationTrigger: "show-formation"
      }
    ]
  },

  {
    id: 2,
    title: "The Himalayan Mountains",
    category: "Mountains",
    description:
      "The Himalayas are geologically young and structurally fold mountains stretching over the northern borders of India. These mountain ranges run in a west-east direction from the Indus to the Brahmaputra, covering about 2,400 km with varying width from 400 km in Kashmir to 150 km in Arunachal Pradesh.",
    mapConfig: {
      center: [30, 82],
      zoom: 5,
      type: "himalayas",
      lines: [
        {
          coordinates: [[35, 74], [35, 95]],
          color: "#8b4513",
          weight: 5,
          label: "Himalayan Arc (2,400 km)",
          popup: "West-East: Indus to Brahmaputra"
        }
      ],
      mountains: [
        { name: "Mt. Everest", position: [27.9881, 86.9250], height: 8848, country: "Nepal" },
        { name: "Kanchenjunga", position: [27.7025, 88.1475], height: 8598, country: "India" },
        { name: "Nanga Parbat", position: [35.2375, 74.5897], height: 8126, country: "India" },
        { name: "Nanda Devi", position: [30.3761, 79.9661], height: 7817, country: "India" },
      ],
      regions: [
        {
          name: "Himadri (Greater Himalayas)",
          boundaries: [[35, 74], [35, 96], [33, 96], [33, 74]],
          color: "#654321",
          fillOpacity: 0.3,
          description: "6,000m+ peaks, perennially snow-bound"
        },
        {
          name: "Himachal (Lesser Himalayas)",
          boundaries: [[33, 74], [33, 96], [31, 96], [31, 74]],
          color: "#8b7355",
          fillOpacity: 0.3,
          description: "3,700-4,500m, hill stations"
        },
        {
          name: "Shiwaliks (Outer Himalayas)",
          boundaries: [[31, 74], [31, 96], [29, 96], [29, 74]],
          color: "#a0826d",
          fillOpacity: 0.3,
          description: "900-1,100m, unconsolidated sediments"
        }
      ],
      markers: [
        { position: [34, 77], text: "Kashmir Himalaya", color: "#8b4513" },
        { position: [31, 79], text: "Kumaon Himalaya", color: "#8b4513" },
        { position: [28, 85], text: "Nepal Himalaya", color: "#8b4513" },
        { position: [27, 93], text: "Assam Himalaya", color: "#8b4513" },
        { position: [30.3, 78.0], text: "Dehra Dun", color: "#10b981", popup: "Famous Dun valley" },
      ]
    },
    keyFacts: [
      "Geologically young fold mountains",
      "Stretch 2,400 km from Indus to Brahmaputra",
      "Width: 400 km (Kashmir) to 150 km (Arunachal Pradesh)",
      "Three parallel ranges: Himadri, Himachal, Shiwaliks",
      "Himadri: 6,000m average, perennially snow-bound",
      "Himachal: 3,700-4,500m, famous hill stations",
      "Shiwaliks: 900-1,100m, youngest range"
    ],
    imageUrl: "/diagrams/himalayas-ranges.jpg",
    chapterText: `The Himalayas, geologically young and structurally fold mountains stretch over the northern borders of India. These mountain ranges run in a west-east direction from the Indus to the Brahmaputra. The Himalayas represent the loftiest and one of the most rugged mountain barriers of the world. They form an arc, which covers a distance of about 2,400 Km. Their width varies from 400 Km in Kashmir to 150 Km in Arunachal Pradesh.

The Himalaya consists of three parallel ranges in its longitudinal extent. The northern-most range is known as the Great or Inner Himalayas or the Himadri. The range lying to the south forms the Himachal or lesser Himalaya. The outer-most range is called the Shiwaliks.`,
    narration: [
      {
        text: "The Himalayas are geologically young and structurally fold mountains stretching over India's northern borders.",
        duration: 5000,
        animationTrigger: "show-himalayan-arc"
      },
      {
        text: "These mountain ranges run west to east from the Indus to the Brahmaputra, covering about 2,400 kilometers.",
        duration: 5000,
        animationTrigger: "trace-length"
      },
      {
        text: "The Himalayas consist of three parallel ranges. The northernmost is the Himadri or Great Himalayas, with peaks averaging 6,000 meters.",
        duration: 6000,
        animationTrigger: "show-himadri"
      },
      {
        text: "The middle range is the Himachal or Lesser Himalayas, with altitudes between 3,700 and 4,500 meters. This region is famous for its hill stations.",
        duration: 6000,
        animationTrigger: "show-himachal"
      },
      {
        text: "The outermost range is the Shiwaliks, with altitudes between 900 and 1,100 meters. These are composed of unconsolidated sediments.",
        duration: 6000,
        animationTrigger: "show-shiwaliks"
      }
    ],
    quiz: {
      question: "Which is the northernmost range of the Himalayas?",
      options: ["Shiwaliks", "Himachal", "Himadri (Great Himalayas)", "Purvachal"],
      answer: "Himadri (Great Himalayas)"
    }
  },

  {
    id: 3,
    title: "Major Himalayan Peaks",
    category: "Mountains",
    description:
      "The Great Himalayas contain all prominent Himalayan peaks. Mt. Everest at 8,848m is the world's highest peak. India has several peaks above 7,500m including Kanchenjunga (8,598m), Nanga Parbat (8,126m), and Nanda Devi (7,817m).",
    mapConfig: {
      center: [29, 84],
      zoom: 6,
      type: "peaks",
      mountains: [
        { name: "Mt. Everest", position: [27.9881, 86.9250], height: 8848, country: "Nepal" },
        { name: "Kanchenjunga", position: [27.7025, 88.1475], height: 8598, country: "India" },
        { name: "Makalu", position: [27.8894, 87.0889], height: 8481, country: "Nepal" },
        { name: "Dhaulagiri", position: [28.6975, 83.4933], height: 8172, country: "Nepal" },
        { name: "Nanga Parbat", position: [35.2375, 74.5897], height: 8126, country: "India" },
        { name: "Annapurna", position: [28.5967, 83.8203], height: 8078, country: "Nepal" },
        { name: "Nanda Devi", position: [30.3761, 79.9661], height: 7817, country: "India" },
        { name: "Kamet", position: [30.9314, 79.5950], height: 7756, country: "India" },
      ],
      markers: [
        { position: [27.9881, 86.9250], text: "Mt. Everest\n8,848m", color: "#ef4444", popup: "World's highest peak - Nepal" },
        { position: [27.7025, 88.1475], text: "Kanchenjunga\n8,598m", color: "#3b82f6", popup: "India's highest peak" },
        { position: [35.2375, 74.5897], text: "Nanga Parbat\n8,126m", color: "#3b82f6", popup: "Kashmir Himalayas" },
        { position: [30.3761, 79.9661], text: "Nanda Devi\n7,817m", color: "#3b82f6", popup: "Kumaon Himalayas" },
      ]
    },
    keyFacts: [
      "Mt. Everest: 8,848m (Nepal) - World's highest",
      "Kanchenjunga: 8,598m (India) - India's highest",
      "Nanga Parbat: 8,126m (India)",
      "Nanda Devi: 7,817m (India)",
      "Kamet: 7,756m (India)",
      "All peaks above 6,000m in the Himadri range",
      "Perennially snow-bound with glaciers"
    ],
    imageUrl: "/diagrams/himalayan-peaks.jpg",
    chapterText: `The northern-most range is known as the Great or Inner Himalayas or the Himadri. It is the most continuous range consisting of the loftiest peaks with an average height of 6,000 metres. It contains all prominent Himalayan peaks.

The core of this part of Himalayas is composed of granite. It is perennially snow bound, and a number of glaciers descend from this range.`,
    narration: [
      {
        text: "The Great Himalayas, or Himadri, contain all prominent Himalayan peaks with an average height of 6,000 meters.",
        duration: 5000,
        animationTrigger: "show-great-himalayas"
      },
      {
        text: "Mount Everest, at 8,848 meters, is the world's highest peak, located in Nepal.",
        duration: 4000,
        animationTrigger: "highlight-everest"
      },
      {
        text: "Kanchenjunga, at 8,598 meters, is India's highest peak, located on the India-Nepal border.",
        duration: 5000,
        animationTrigger: "highlight-kanchenjunga"
      },
      {
        text: "Other major Indian peaks include Nanga Parbat at 8,126 meters and Nanda Devi at 7,817 meters.",
        duration: 5000,
        animationTrigger: "show-other-peaks"
      },
      {
        text: "These peaks are perennially snow-bound, and numerous glaciers descend from this range.",
        duration: 4000,
        animationTrigger: "show-glaciers"
      }
    ],
    quiz: {
      question: "What is the height of Kanchenjunga, India's highest peak?",
      options: ["8,848 meters", "8,598 meters", "8,126 meters", "7,817 meters"],
      answer: "8,598 meters"
    }
  },

  {
    id: 4,
    title: "Regional Divisions of Himalayas",
    category: "Mountains",
    description:
      "The Himalayas have been divided regionally from west to east based on river valleys. The divisions include Punjab Himalaya (Kashmir & Himachal), Kumaon Himalayas, Nepal Himalayas, and Assam Himalayas. The Purvachal or Eastern hills extend along India's northeastern boundary.",
    mapConfig: {
      center: [30, 82],
      zoom: 5.5,
      type: "regional-divisions",
      regions: [
        {
          name: "Punjab/Kashmir Himalaya",
          boundaries: [[36, 73], [36, 77], [32, 77], [32, 73]],
          color: "#dc2626",
          fillOpacity: 0.3,
          description: "Indus to Satluj"
        },
        {
          name: "Kumaon Himalaya",
          boundaries: [[32, 77], [32, 81], [29, 81], [29, 77]],
          color: "#f59e0b",
          fillOpacity: 0.3,
          description: "Satluj to Kali"
        },
        {
          name: "Nepal Himalaya",
          boundaries: [[30, 81], [30, 88], [27, 88], [27, 81]],
          color: "#10b981",
          fillOpacity: 0.3,
          description: "Kali to Teesta"
        },
        {
          name: "Assam Himalaya",
          boundaries: [[29, 88], [29, 95], [26, 95], [26, 88]],
          color: "#3b82f6",
          fillOpacity: 0.3,
          description: "Teesta to Dihang"
        },
        {
          name: "Purvachal (Eastern Hills)",
          boundaries: [[27, 94], [27, 97], [22, 94], [22, 92]],
          color: "#8b5cf6",
          fillOpacity: 0.3,
          description: "Patkai, Naga, Manipur, Mizo hills"
        }
      ],
      markers: [
        { position: [34, 75], text: "Kashmir & Himachal", color: "#dc2626", popup: "Punjab Himalaya region" },
        { position: [30, 79], text: "Kumaon", color: "#f59e0b", popup: "Satluj to Kali rivers" },
        { position: [28, 85], text: "Nepal", color: "#10b981", popup: "Kali to Teesta rivers" },
        { position: [27.5, 92], text: "Assam", color: "#3b82f6", popup: "Teesta to Dihang rivers" },
        { position: [25, 94], text: "Purvachal", color: "#8b5cf6", popup: "Eastern hills" },
      ]
    },
    keyFacts: [
      "Punjab Himalaya: Between Indus and Satluj (Kashmir & Himachal)",
      "Kumaon Himalayas: Between Satluj and Kali rivers",
      "Nepal Himalayas: Between Kali and Teesta rivers",
      "Assam Himalayas: Between Teesta and Dihang rivers",
      "Purvachal (Eastern hills): Beyond Dihang gorge, along northeastern states",
      "Brahmaputra marks the easternmost boundary"
    ],
    imageUrl: "/diagrams/himalayan-regions.jpg",
    chapterText: `Besides the longitudinal divisions, the Himalayas have been divided on the basis of regions from west to east. These divisions have been demarcated by river valleys. The part of Himalayas lying between Indus and Satluj has been traditionally known as Punjab Himalaya. The part lying between Satluj and Kali rivers is known as Kumaon Himalayas. The Kali and Teesta rivers demarcate the Nepal Himalayas and the part lying between Teesta and Dihang rivers is known as Assam Himalayas.

The Brahmaputra marks the eastern-most boundary of the Himalayas. Beyond the Dihang gorge, the Himalayas bend sharply to the south and spread along the eastern boundary of India. They are known as the Purvachal or the Eastern hills and mountains.`,
    narration: [
      {
        text: "The Himalayas are divided into regions from west to east, demarcated by major river valleys.",
        duration: 5000,
        animationTrigger: "show-divisions"
      },
      {
        text: "The Punjab Himalaya lies between the Indus and Satluj rivers, including Kashmir and Himachal regions.",
        duration: 5000,
        animationTrigger: "highlight-punjab"
      },
      {
        text: "The Kumaon Himalayas lie between Satluj and Kali rivers, while Nepal Himalayas extend from Kali to Teesta.",
        duration: 6000,
        animationTrigger: "highlight-central"
      },
      {
        text: "The Assam Himalayas lie between Teesta and Dihang rivers, marking the eastern extent.",
        duration: 5000,
        animationTrigger: "highlight-assam"
      },
      {
        text: "Beyond the Brahmaputra, the Himalayas bend south as the Purvachal or Eastern hills, running through northeastern states.",
        duration: 6000,
        animationTrigger: "highlight-purvachal"
      }
    ],
    quiz: {
      question: "Which river marks the eastern-most boundary of the Himalayas?",
      options: ["Indus", "Ganga", "Teesta", "Brahmaputra"],
      answer: "Brahmaputra"
    }
  },

  {
    id: 5,
    title: "The Northern Plains",
    category: "Plains",
    description:
      "The Northern Plain has been formed by the interplay of three major river systems: the Indus, the Ganga and the Brahmaputra along with their tributaries. This plain is formed of alluvial soil spread over 7 lakh sq km, making it one of the most fertile and densely populated regions.",
    mapConfig: {
      center: [27, 80],
      zoom: 5.5,
      type: "plains",
      regions: [
        {
          name: "Punjab Plains",
          boundaries: [[32, 71], [32, 77], [28, 77], [28, 71]],
          color: "#fbbf24",
          fillOpacity: 0.3,
          description: "Indus and tributaries - Doabs"
        },
        {
          name: "Ganga Plains",
          boundaries: [[30, 77], [30, 88], [24, 88], [24, 77]],
          color: "#10b981",
          fillOpacity: 0.3,
          description: "Ghaggar to Teesta"
        },
        {
          name: "Brahmaputra Plains",
          boundaries: [[28, 88], [28, 96], [24, 96], [24, 88]],
          color: "#3b82f6",
          fillOpacity: 0.3,
          description: "Assam valley"
        }
      ],
      markers: [
        { position: [30.5, 74], text: "Punjab Plains", color: "#fbbf24", popup: "Land of 5 rivers - Doabs" },
        { position: [26.5, 82], text: "Ganga Plains", color: "#10b981", popup: "Most fertile region" },
        { position: [26, 92], text: "Brahmaputra Plains", color: "#3b82f6", popup: "Assam valley" },
        { position: [27, 95], text: "Majuli Island", color: "#06b6d4", popup: "World's largest riverine island" },
      ]
    },
    keyFacts: [
      "Formed by Indus, Ganga, and Brahmaputra river systems",
      "Total area: 7 lakh square kilometers",
      "Composed of alluvial soil deposits",
      "2,400 km long, 240-320 km broad",
      "Densely populated and agriculturally productive",
      "Majuli: World's largest inhabited riverine island",
      "Doabs: Land between two rivers (Punjab region)"
    ],
    imageUrl: "/diagrams/northern-plains.jpg",
    chapterText: `The northern plain has been formed by the interplay of the three major river systems, namely — the Indus, the Ganga and the Brahmaputra along with their tributaries. This plain is formed of alluvial soil. The deposition of alluvium in a vast basin lying at the foothills of the Himalaya over millions of years, formed this fertile plain. It spreads over an area of 7 lakh sq. km.

The plain being about 2400 km long and 240 to 320 km broad, is a densely populated physiographic division. With a rich soil cover combined with adequate water supply and favourable climate it is agriculturally a productive part of India.`,
    narration: [
      {
        text: "The Northern Plain has been formed by three major river systems: the Indus, the Ganga, and the Brahmaputra.",
        duration: 5000,
        animationTrigger: "show-rivers"
      },
      {
        text: "This plain is formed of alluvial soil, deposited over millions of years at the foothills of the Himalayas.",
        duration: 5000,
        animationTrigger: "show-alluvium"
      },
      {
        text: "Spreading over 7 lakh square kilometers, it is about 2,400 kilometers long and 240 to 320 kilometers broad.",
        duration: 5000,
        animationTrigger: "show-extent"
      },
      {
        text: "With rich soil, adequate water, and favorable climate, this is the most agriculturally productive and densely populated region of India.",
        duration: 6000,
        animationTrigger: "highlight-fertility"
      }
    ],
    quiz: {
      question: "Which three river systems formed the Northern Plains?",
      options: [
        "Ganga, Yamuna, Brahmaputra",
        "Indus, Ganga, Brahmaputra",
        "Indus, Narmada, Krishna",
        "Ganga, Krishna, Godavari"
      ],
      answer: "Indus, Ganga, Brahmaputra"
    }
  },

  {
    id: 6,
    title: "Regions of Northern Plains",
    category: "Plains",
    description:
      "The Northern Plains can be divided into four regions based on relief features: Bhabar (pebble belt), Terai (wet marshy region), Bhangar (older alluvium terraces), and Khadar (newer floodplain deposits). Each region has distinct characteristics and agricultural significance.",
    mapConfig: {
      center: [28, 80],
      zoom: 6,
      type: "plain-regions",
      lines: [
        {
          coordinates: [[30, 74], [30, 88]],
          color: "#dc2626",
          weight: 3,
          label: "Bhabar Belt (8-16 km wide)",
          dashArray: "10, 5",
          popup: "Pebble deposits parallel to Shiwaliks"
        },
        {
          coordinates: [[29.5, 74], [29.5, 88]],
          color: "#10b981",
          weight: 3,
          label: "Terai Belt",
          dashArray: "10, 5",
          popup: "Wet, swampy, marshy region"
        }
      ],
      markers: [
        { position: [30, 78], text: "Bhabar", color: "#dc2626", popup: "Pebble belt, streams disappear" },
        { position: [29.5, 78], text: "Terai", color: "#10b981", popup: "Marshy, forested region" },
        { position: [27, 80], text: "Bhangar", color: "#f59e0b", popup: "Older alluvium, terrace-like" },
        { position: [26, 82], text: "Khadar", color: "#3b82f6", popup: "Newer deposits, most fertile" },
      ]
    },
    keyFacts: [
      "Bhabar: 8-16 km pebble belt parallel to Shiwaliks, streams disappear",
      "Terai: Wet, swampy, marshy region south of Bhabar",
      "Bhangar: Older alluvium, terrace-like features with kankar deposits",
      "Khadar: Newer floodplain deposits, renewed annually, most fertile",
      "Terai was thickly forested, now cleared for agriculture",
      "Each region has distinct agricultural potential"
    ],
    imageUrl: "/diagrams/plains-regions.jpg",
    chapterText: `According to the variations in relief features, the Northern plains can be divided into four regions. The rivers, after descending from the mountains deposit pebbles in a narrow belt of about 8 to 16 km in width lying parallel to the slopes of the Shiwaliks. It is known as bhabar. All the streams disappear in this bhabar belt.

South of this belt, the streams and rivers re-emerge and create a wet, swampy and marshy region known as terai. The largest part of the northern plain is formed of older alluvium called bhangar. The newer, younger deposits of the floodplains are called khadar. They are renewed almost every year and so are fertile, thus, ideal for intensive agriculture.`,
    narration: [
      {
        text: "The Northern Plains have four distinct regions based on relief features and soil deposits.",
        duration: 5000,
        animationTrigger: "show-all-regions"
      },
      {
        text: "The Bhabar is a narrow pebble belt, 8 to 16 kilometers wide, where mountain streams deposit debris and disappear underground.",
        duration: 6000,
        animationTrigger: "highlight-bhabar"
      },
      {
        text: "South of Bhabar, the Terai is a wet, swampy region where streams re-emerge. This was once thickly forested.",
        duration: 5000,
        animationTrigger: "highlight-terai"
      },
      {
        text: "The Bhangar consists of older alluvium forming terrace-like features, while Khadar is newer alluvium in floodplains.",
        duration: 6000,
        animationTrigger: "highlight-alluvium"
      },
      {
        text: "Khadar deposits are renewed almost every year, making them ideal for intensive agriculture.",
        duration: 4000,
        animationTrigger: "show-fertility"
      }
    ],
    quiz: {
      question: "Which region of the Northern Plains is most fertile due to annual renewal?",
      options: ["Bhabar", "Terai", "Bhangar", "Khadar"],
      answer: "Khadar"
    }
  },

  {
    id: 7,
    title: "The Peninsular Plateau",
    category: "Plateau",
    description:
      "The Peninsular Plateau is a tableland composed of old crystalline, igneous and metamorphic rocks. Formed by the breaking and drifting of Gondwana land, it's part of the oldest landmass. It consists of two divisions: the Central Highlands and the Deccan Plateau.",
    mapConfig: {
      center: [20, 78],
      zoom: 5,
      type: "plateau",
      regions: [
        {
          name: "Central Highlands",
          boundaries: [[26, 74], [26, 82], [22, 82], [22, 74]],
          color: "#d97706",
          fillOpacity: 0.3,
          description: "North of Narmada - Malwa, Bundelkhand"
        },
        {
          name: "Deccan Plateau",
          boundaries: [[22, 73], [22, 87], [8, 77], [12, 73]],
          color: "#ea580c",
          fillOpacity: 0.3,
          description: "Triangular landmass south of Narmada"
        }
      ],
      lines: [
        {
          coordinates: [[22.5, 73], [22.5, 82]],
          color: "#3b82f6",
          weight: 3,
          label: "Narmada River",
          popup: "Divides Central Highlands and Deccan"
        },
        {
          coordinates: [[14, 73.5], [20, 73.5]],
          color: "#10b981",
          weight: 4,
          label: "Western Ghats",
          popup: "1,600m elevation, continuous"
        },
        {
          coordinates: [[20, 84], [13, 80]],
          color: "#f59e0b",
          weight: 3,
          label: "Eastern Ghats",
          popup: "600m elevation, discontinuous"
        }
      ],
      markers: [
        { position: [23.5, 76], text: "Malwa Plateau", color: "#d97706", popup: "Central Highlands" },
        { position: [25, 80], text: "Bundelkhand", color: "#d97706" },
        { position: [23.5, 86], text: "Chotanagpur Plateau", color: "#d97706", popup: "Mineral rich" },
        { position: [18, 77], text: "Deccan Plateau", color: "#ea580c", popup: "Triangular landmass" },
        { position: [10, 77], text: "Anai Mudi\n2,695m", color: "#10b981", popup: "Highest in Western Ghats" },
      ]
    },
    keyFacts: [
      "Ancient landmass from Gondwana land breakup",
      "Composed of crystalline, igneous, metamorphic rocks",
      "Two divisions: Central Highlands and Deccan Plateau",
      "Central Highlands: North of Narmada (Malwa, Bundelkhand, Chotanagpur)",
      "Deccan Plateau: Triangular, south of Narmada",
      "Western Ghats: 900-1,600m, continuous",
      "Eastern Ghats: 600m average, discontinuous and irregular"
    ],
    imageUrl: "/diagrams/peninsular-plateau.jpg",
    chapterText: `The Peninsular plateau is a tableland composed of the old crystalline, igneous and metamorphic rocks. It was formed due to the breaking and drifting of the Gondwana land and thus, making it a part of the oldest landmass.

This plateau consists of two broad divisions, namely, the Central Highlands and the Deccan Plateau. The part of the Peninsular plateau lying to the north of the Narmada river, covering a major area of the Malwa plateau, is known as the Central Highlands. The Deccan Plateau is a triangular landmass that lies to the south of the river Narmada.`,
    narration: [
      {
        text: "The Peninsular Plateau is a tableland composed of old crystalline, igneous and metamorphic rocks, making it one of the oldest landmasses.",
        duration: 6000,
        animationTrigger: "show-plateau"
      },
      {
        text: "It was formed by the breaking and drifting of the ancient Gondwana land millions of years ago.",
        duration: 5000,
        animationTrigger: "show-gondwana"
      },
      {
        text: "The plateau has two broad divisions: the Central Highlands north of the Narmada river, and the Deccan Plateau to the south.",
        duration: 6000,
        animationTrigger: "divide-regions"
      },
      {
        text: "The Central Highlands include the Malwa plateau, Bundelkhand, and the mineral-rich Chotanagpur plateau.",
        duration: 5000,
        animationTrigger: "highlight-central"
      },
      {
        text: "The Deccan Plateau is a triangular landmass flanked by the Western Ghats and Eastern Ghats mountain ranges.",
        duration: 5000,
        animationTrigger: "show-deccan"
      }
    ],
    quiz: {
      question: "Which river separates the Central Highlands from the Deccan Plateau?",
      options: ["Ganga", "Narmada", "Godavari", "Krishna"],
      answer: "Narmada"
    }
  },

  {
    id: 8,
    title: "The Indian Desert",
    category: "Desert",
    description:
      "The Indian Desert lies towards the western margins of the Aravali Hills. It is an undulating sandy plain covered with sand dunes, receiving very low rainfall below 150 mm per year. Luni is the only large river in this arid region.",
    mapConfig: {
      center: [26.5, 71],
      zoom: 6.5,
      type: "desert",
      regions: [
        {
          name: "Thar Desert",
          boundaries: [[29, 69], [29, 75], [24, 72], [24, 69]],
          color: "#f4a460",
          fillOpacity: 0.4,
          description: "Sandy desert with dunes"
        }
      ],
      markers: [
        { position: [26.5, 71], text: "Thar Desert", color: "#f59e0b", popup: "Receives <150mm rainfall" },
        { position: [25.85, 72.6], text: "Luni River", color: "#3b82f6", popup: "Only large river" },
        { position: [27, 72], text: "Barchans", color: "#fbbf24", popup: "Crescent-shaped dunes" },
      ],
      lines: [
        {
          coordinates: [[28, 70], [26, 70], [24, 71]],
          color: "#dc2626",
          weight: 2,
          label: "Aravali Hills",
          popup: "Western margin of desert"
        }
      ]
    },
    keyFacts: [
      "Located west of Aravali Hills",
      "Undulating sandy plain with sand dunes",
      "Receives very low rainfall (<150 mm/year)",
      "Arid climate with low vegetation",
      "Luni: Only large river in the region",
      "Barchans: Crescent-shaped sand dunes",
      "Longitudinal dunes near Indo-Pakistan boundary"
    ],
    imageUrl: "/diagrams/indian-desert.jpg",
    chapterText: `The Indian desert lies towards the western margins of the Aravali Hills. It is an undulating sandy plain covered with sand dunes. This region receives very low rainfall below 150 mm per year. It has arid climate with low vegetation cover.

Streams appear during the rainy season. Soon after they disappear into the sand as they do not have enough water to reach the sea. Luni is the only large river in this region.`,
    narration: [
      {
        text: "The Indian Desert, also known as the Thar Desert, lies towards the western margins of the Aravali Hills.",
        duration: 5000,
        animationTrigger: "show-desert"
      },
      {
        text: "It is an undulating sandy plain covered with sand dunes, creating a unique landscape.",
        duration: 4000,
        animationTrigger: "show-dunes"
      },
      {
        text: "This region receives very low rainfall, below 150 millimeters per year, creating an arid climate with sparse vegetation.",
        duration: 6000,
        animationTrigger: "show-rainfall"
      },
      {
        text: "Streams appear during the rainy season but soon disappear into the sand. Luni is the only large river in this region.",
        duration: 5000,
        animationTrigger: "show-luni"
      }
    ],
    quiz: {
      question: "What is the annual rainfall in the Indian Desert?",
      options: ["Below 50 mm", "Below 150 mm", "Below 250 mm", "Below 350 mm"],
      answer: "Below 150 mm"
    }
  },

  {
    id: 9,
    title: "The Coastal Plains",
    category: "Coast",
    description:
      "The Peninsular plateau is flanked by narrow coastal strips along the Arabian Sea (west) and Bay of Bengal (east). The western coast has three sections: Konkan, Kannad, and Malabar. The eastern coast includes Northern Circar and Coromandel Coast with extensive river deltas.",
    mapConfig: {
      center: [15, 78],
      zoom: 5.5,
      type: "coasts",
      regions: [
        {
          name: "Konkan Coast",
          boundaries: [[18.5, 72.8], [18.5, 73.5], [15, 74], [15, 73]],
          color: "#06b6d4",
          fillOpacity: 0.4,
          description: "Mumbai to Goa"
        },
        {
          name: "Kannad Plain",
          boundaries: [[15, 74], [15, 74.7], [13, 74.7], [13, 74]],
          color: "#0ea5e9",
          fillOpacity: 0.4,
          description: "Central western coast"
        },
        {
          name: "Malabar Coast",
          boundaries: [[13, 74.8], [13, 75.5], [8, 77], [8, 76]],
          color: "#0284c7",
          fillOpacity: 0.4,
          description: "Kerala coast"
        },
        {
          name: "Northern Circar",
          boundaries: [[19, 84.5], [19, 85.5], [14, 81], [14, 80]],
          color: "#10b981",
          fillOpacity: 0.4,
          description: "Northern eastern coast"
        },
        {
          name: "Coromandel Coast",
          boundaries: [[14, 80], [14, 81], [10, 80], [10, 79]],
          color: "#059669",
          fillOpacity: 0.4,
          description: "Southern eastern coast"
        }
      ],
      markers: [
        { position: [18.9, 72.8], text: "Mumbai", color: "#06b6d4", popup: "Konkan Coast" },
        { position: [15.3, 73.8], text: "Goa", color: "#06b6d4" },
        { position: [11.2, 75.8], text: "Malabar", color: "#0284c7", popup: "Kerala coast" },
        { position: [19.8, 85.8], text: "Chilika Lake", color: "#fbbf24", popup: "Largest saltwater lake in India" },
        { position: [16.5, 81.8], text: "Godavari Delta", color: "#10b981" },
        { position: [13, 80.3], text: "Coromandel Coast", color: "#059669" },
      ]
    },
    keyFacts: [
      "Western Coast: Konkan (Mumbai-Goa), Kannad, Malabar (Kerala)",
      "Eastern Coast: Northern Circar, Coromandel Coast",
      "Western coast is narrow, sandwiched between Ghats and Arabian Sea",
      "Eastern coast is wide and level with extensive deltas",
      "Major rivers: Mahanadi, Godavari, Krishna, Kaveri form deltas",
      "Chilika Lake: Largest saltwater lake in India (Odisha)"
    ],
    imageUrl: "/diagrams/coastal-plains.jpg",
    chapterText: `The Peninsular plateau is flanked by stretch of narrow coastal strips, running along the Arabian Sea on the west and the Bay of Bengal on the east. The western coast, sandwiched between the Western Ghats and the Arabian Sea, is a narrow plain. It consists of three sections. The northern part of the coast is called the Konkan (Mumbai – Goa), the central stretch is called the Kannad Plain, while the southern stretch is referred to as the Malabar coast.

The plains along the Bay of Bengal are wide and level. In the northern part, it is referred to as the Northern Circar, while the southern part is known as the Coromandel Coast. Large rivers, such as the Mahanadi, the Godavari, the Krishna and the Kaveri have formed extensive delta on this coast.`,
    narration: [
      {
        text: "The Peninsular Plateau is flanked by narrow coastal strips along the Arabian Sea in the west and the Bay of Bengal in the east.",
        duration: 6000,
        animationTrigger: "show-coasts"
      },
      {
        text: "The western coast has three sections: Konkan from Mumbai to Goa, Kannad Plain in the center, and Malabar coast in Kerala.",
        duration: 6000,
        animationTrigger: "highlight-western"
      },
      {
        text: "The eastern coast is wider and more level. The northern part is called Northern Circar, and the southern part is the Coromandel Coast.",
        duration: 6000,
        animationTrigger: "highlight-eastern"
      },
      {
        text: "Large rivers like the Mahanadi, Godavari, Krishna and Kaveri have formed extensive deltas on the eastern coast.",
        duration: 5000,
        animationTrigger: "show-deltas"
      }
    ],
    quiz: {
      question: "Which is the largest saltwater lake in India?",
      options: ["Wular Lake", "Dal Lake", "Chilika Lake", "Pulicat Lake"],
      answer: "Chilika Lake"
    }
  },

  {
    id: 10,
    title: "The Islands of India",
    category: "Islands",
    description:
      "India has two groups of islands. The Lakshadweep Islands are small coral islands covering 32 sq km in the Arabian Sea. The Andaman and Nicobar Islands are larger, more numerous islands in the Bay of Bengal, believed to be elevated submarine mountains. India's only active volcano is on Barren Island.",
    mapConfig: {
      center: [10, 85],
      zoom: 5,
      type: "islands-detailed",
      regions: [
        {
          name: "Lakshadweep",
          boundaries: [[12, 71], [12, 74], [8, 74], [8, 71]],
          color: "#06b6d4",
          fillOpacity: 0.4,
          description: "Coral islands, 32 sq km"
        },
        {
          name: "Andaman & Nicobar",
          boundaries: [[14, 92], [14, 94], [6, 94], [6, 92]],
          color: "#3b82f6",
          fillOpacity: 0.4,
          description: "Volcanic origin, strategic importance"
        }
      ],
      markers: [
        { position: [10.57, 72.64], text: "Kavaratti", color: "#06b6d4", popup: "Lakshadweep HQ, coral islands" },
        { position: [10.1, 72.4], text: "Pitti Island", color: "#10b981", popup: "Bird sanctuary" },
        { position: [11.62, 92.73], text: "Port Blair", color: "#3b82f6", popup: "Andaman & Nicobar HQ" },
        { position: [12.28, 93.85], text: "Barren Island", color: "#ef4444", popup: "India's only active volcano" },
      ]
    },
    keyFacts: [
      "Lakshadweep: Small coral islands, 32 sq km total area",
      "Kavaratti: Administrative headquarters of Lakshadweep",
      "Pitti Island: Uninhabited bird sanctuary",
      "Andaman & Nicobar: Larger, more numerous islands",
      "Believed to be elevated submarine mountains",
      "Barren Island: India's only active volcano",
      "Great strategic importance and biodiversity"
    ],
    imageUrl: "/diagrams/indian-islands-detailed.jpg",
    chapterText: `India has two groups of islands. Locate the Lakshadweep Islands group lying close to the Malabar coast of Kerala. This group of islands is composed of small coral islands. Earlier they were known as Laccadive, Minicoy and Amindive. In 1973, these were named as Lakshadweep. It covers small area of 32 sq km. Kavaratti island is the administrative headquarters of Lakshadweep.

Now you see the elongated chain of islands located in the Bay of Bengal extending from north to south. These are Andaman and Nicobar islands. It is believed that these islands are an elevated portion of submarine mountains. India's only active volcano is found on Barren island in Andaman and Nicobar group of Islands.`,
    narration: [
      {
        text: "India has two major groups of islands with distinct characteristics.",
        duration: 4000,
        animationTrigger: "show-both-groups"
      },
      {
        text: "The Lakshadweep Islands lie close to the Malabar coast of Kerala. These are small coral islands covering just 32 square kilometers.",
        duration: 6000,
        animationTrigger: "highlight-lakshadweep"
      },
      {
        text: "Kavaratti is the administrative headquarters. The Pitti Island is an uninhabited bird sanctuary.",
        duration: 5000,
        animationTrigger: "show-lakshadweep-details"
      },
      {
        text: "The Andaman and Nicobar Islands form an elongated chain in the Bay of Bengal. These are believed to be elevated submarine mountains.",
        duration: 6000,
        animationTrigger: "highlight-andaman"
      },
      {
        text: "India's only active volcano is found on Barren Island in the Andaman and Nicobar group.",
        duration: 5000,
        animationTrigger: "highlight-volcano"
      }
    ],
    quiz: {
      question: "Where is India's only active volcano located?",
      options: ["Lakshadweep", "Barren Island (Andaman)", "Great Nicobar", "Kavaratti"],
      answer: "Barren Island (Andaman)"
    }
  }
]

