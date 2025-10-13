// India Physical Features Data - Chapter 2: Physical Features of India

import type { GeographyTopic } from "./india-geography-topics"

export const indiaPhysicalFeatures: GeographyTopic[] = [
  {
    id: 1,
    title: "Introduction to Physical Features",
    category: "Overview",
    description:
      "India is a vast country with varied land forms. Our country has practically all major physical features of the earth - mountains, plains, deserts, plateaus and islands. The land of India displays great physical variation.",
    mapConfig: {
      center: [23.5, 78.9629],
      zoom: 4.5,
      type: "physical-overview",
      markers: [
        { position: [30, 80], text: "Himalayan Mountains", color: "#8b4513", popup: "Youngest fold mountains" },
        { position: [27, 78], text: "Northern Plains", color: "#90ee90", popup: "Alluvial deposits" },
        { position: [18, 77], text: "Peninsular Plateau", color: "#d2691e", popup: "Ancient landmass" },
        { position: [26, 72], text: "Indian Desert", color: "#f4a460", popup: "Arid region" },
        { position: [10, 76], text: "Coastal Plains", color: "#87ceeb", popup: "Narrow strips" },
        { position: [11, 92.6], text: "Andaman & Nicobar", color: "#006994", popup: "Island groups" },
      ],
    },
    keyFacts: [
      "India has all major physical features: mountains, plains, deserts, plateaus, islands",
      "Geologically diverse: ancient Peninsular Plateau and young Himalayas",
      "6 major physiographic divisions identified",
      "Each region complements others in natural resources",
      "Physical diversity creates varied climate and ecosystems",
    ],
    imageUrl: "/diagrams/physical-features-overview.jpg",
    chapterText: `You have already learnt earlier that India is a vast country with varied land forms. What kind of terrain do you live in? If you live in the plains, you are familiar with the vast stretches of plain land. In contrast, if you live in hilly region, the rugged terrain with mountains and valleys are common features. In fact, our country has practically all major physical features of the earth, i.e., mountains, plains, deserts, plateaus and islands.`,
    narration: [
      {
        text: "India is a vast country with varied land forms.",
        duration: 3000,
        animationTrigger: "show-overview"
      },
      {
        text: "Our country has practically all major physical features of the earth - mountains, plains, deserts, plateaus and islands.",
        duration: 5000,
        animationTrigger: "highlight-all-features"
      },
      {
        text: "Geologically, the Peninsular Plateau constitutes one of the ancient landmasses, while the Himalayas are the most recent landforms.",
        duration: 5000,
        animationTrigger: "show-geological-contrast"
      },
      {
        text: "The Himalayas represent a very youthful topography with high peaks and deep valleys, while the Northern Plains are formed of alluvial deposits.",
        duration: 5000,
        animationTrigger: "show-north-features"
      }
    ],
  },

  {
    id: 2,
    title: "The Himalayan Mountains",
    category: "Mountains",
    description:
      "The Himalayas are geologically young and structurally fold mountains stretching over the northern borders of India. These mountain ranges run in a west-east direction from the Indus to the Brahmaputra, covering about 2,400 km.",
    mapConfig: {
      center: [30, 82],
      zoom: 5,
      type: "himalayas",
      lines: [
        {
          coordinates: [[35, 74], [35, 82], [32, 88], [29, 95]],
          color: "#8b4513",
          weight: 5,
          label: "Himalayan Arc (~2,400 km)",
          popup: "West-East: Indus to Brahmaputra",
        },
      ],
      markers: [
        { position: [27.9881, 86.9250], text: "Mt. Everest (8,848m)", color: "#ffffff", popup: "Nepal - Highest peak" },
        { position: [27.7025, 88.1475], text: "Kanchenjunga (8,598m)", color: "#ffffff", popup: "India - 3rd highest" },
        { position: [35.2372, 74.6009], text: "Nanga Parbat (8,126m)", color: "#ffffff", popup: "India - Western anchor" },
        { position: [30.3753, 79.9737], text: "Nanda Devi (7,817m)", color: "#ffffff", popup: "India - Uttarakhand" },
        { position: [34.5, 77], text: "Himadri Range", color: "#b22222", popup: "Great/Inner Himalayas" },
        { position: [32.5, 77], text: "Himachal Range", color: "#cd853f", popup: "Lesser Himalayas" },
        { position: [30.5, 77], text: "Shiwalik Range", color: "#daa520", popup: "Outer Himalayas" },
      ],
    },
    keyFacts: [
      "Geologically young and structurally fold mountains",
      "Stretch 2,400 km from Indus to Brahmaputra",
      "Width varies: 400 km in Kashmir to 150 km in Arunachal Pradesh",
      "Three parallel ranges: Himadri, Himachal, Shiwaliks",
      "Himadri (Great Himalayas): Average height 6,000 metres",
      "Contains highest peaks including Mt. Everest (8,848m)",
    ],
    imageUrl: "/diagrams/himalayan-ranges.jpg",
    chapterText: `The Himalayas, geologically young and structurally fold mountains stretch over the northern borders of India. These mountain ranges run in a west-east direction from the Indus to the Brahmaputra. The Himalayas represent the loftiest and one of the most rugged mountain barriers of the world. They form an arc, which covers a distance of about 2,400 Km. Their width varies from 400 Km in Kashmir to 150 Km in Arunachal Pradesh.`,
    narration: [
      {
        text: "The Himalayas are geologically young and structurally fold mountains stretching over the northern borders of India.",
        duration: 5000,
        animationTrigger: "show-himalayan-extent"
      },
      {
        text: "These mountain ranges run in a west-east direction from the Indus to the Brahmaputra, forming an arc covering about 2,400 kilometers.",
        duration: 5000,
        animationTrigger: "trace-arc"
      },
      {
        text: "The Himalayas consist of three parallel ranges: The Himadri or Great Himalayas with peaks averaging 6,000 metres.",
        duration: 5000,
        animationTrigger: "highlight-himadri"
      },
      {
        text: "The Himachal or Lesser Himalayas with altitudes between 3,700 and 4,500 metres, containing famous valleys like Kashmir and Kangra.",
        duration: 5000,
        animationTrigger: "highlight-himachal"
      },
      {
        text: "And the Shiwaliks, the outermost range with altitude between 900 and 1,100 metres, composed of sediments brought by rivers.",
        duration: 5000,
        animationTrigger: "highlight-shiwaliks"
      }
    ],
  },

  {
    id: 3,
    title: "The Northern Plains",
    category: "Plains",
    description:
      "The Northern Plain has been formed by the interplay of three major river systems - the Indus, the Ganga and the Brahmaputra. Spread over 7 lakh square km, this plain is formed of alluvial soil making it agriculturally productive.",
    mapConfig: {
      center: [27, 80],
      zoom: 5,
      type: "northern-plains",
      polygons: [
        { name: "Punjab Plains", coordinates: [[31, 70], [31, 77], [28, 77], [28, 70]], color: "#90ee90" },
        { name: "Ganga Plains", coordinates: [[31, 77], [31, 88], [24, 88], [24, 77]], color: "#98fb98" },
        { name: "Brahmaputra Plains", coordinates: [[28, 88], [28, 96], [24, 96], [24, 88]], color: "#7cfc00" },
      ],
      markers: [
        { position: [30, 74], text: "Punjab Plains", color: "#32cd32", popup: "Indus & tributaries" },
        { position: [27, 82], text: "Ganga Plains", color: "#228b22", popup: "Between Ghaggar & Teesta" },
        { position: [26, 92], text: "Brahmaputra Plains", color: "#006400", popup: "Assam region" },
        { position: [26.9, 94.9], text: "Majuli Island", color: "#4169e1", popup: "Largest riverine island" },
      ],
    },
    keyFacts: [
      "Formed by Indus, Ganga, and Brahmaputra rivers",
      "Covers 7 lakh square km",
      "2,400 km long and 240-320 km broad",
      "Densely populated and agriculturally productive",
      "Four relief regions: Bhabar, Terai, Bhangar, Khadar",
      "Majuli is world's largest inhabited riverine island",
    ],
    imageUrl: "/diagrams/northern-plains.jpg",
    chapterText: `The northern plain has been formed by the interplay of the three major river systems, namely — the Indus, the Ganga and the Brahmaputra along with their tributaries. This plain is formed of alluvial soil. The deposition of alluvium in a vast basin lying at the foothills of the Himalaya over millions of years, formed this fertile plain. It spreads over an area of 7 lakh sq. km.`,
    narration: [
      {
        text: "The Northern Plain has been formed by three major river systems - the Indus, the Ganga and the Brahmaputra.",
        duration: 5000,
        animationTrigger: "show-rivers"
      },
      {
        text: "This plain is formed of alluvial soil deposited over millions of years at the foothills of the Himalayas.",
        duration: 5000,
        animationTrigger: "show-alluvial"
      },
      {
        text: "Spreading over 7 lakh square kilometers, it is about 2,400 kilometers long and 240 to 320 kilometers broad.",
        duration: 5000,
        animationTrigger: "show-extent"
      },
      {
        text: "The Northern Plains are divided into three sections: Punjab Plains formed by Indus, Ganga Plain, and Brahmaputra Plain in Assam.",
        duration: 6000,
        animationTrigger: "highlight-sections"
      }
    ],
  },

  {
    id: 4,
    title: "The Peninsular Plateau",
    category: "Plateau",
    description:
      "The Peninsular Plateau is a tableland composed of old crystalline, igneous and metamorphic rocks. Formed due to breaking and drifting of Gondwana land, it is part of the oldest landmass with broad valleys and rounded hills.",
    mapConfig: {
      center: [20, 78],
      zoom: 5,
      type: "peninsular-plateau",
      polygons: [
        { name: "Central Highlands", coordinates: [[26, 74], [26, 82], [22, 82], [22, 74]], color: "#cd853f" },
        { name: "Deccan Plateau", coordinates: [[22, 74], [22, 86], [12, 80], [12, 74]], color: "#d2691e" },
        { name: "Meghalaya Plateau", coordinates: [[26, 89], [26, 92.5], [25, 92.5], [25, 89]], color: "#8b7355" },
      ],
      lines: [
        { coordinates: [[22.5, 73], [22.5, 82]], color: "#ff6347", weight: 3, label: "Narmada River", popup: "Divides Central Highlands & Deccan" },
        { coordinates: [[23, 73], [23, 82]], color: "#dc143c", weight: 2, label: "Satpura Range", dashArray: "5,5" },
      ],
      markers: [
        { position: [24, 78], text: "Central Highlands", color: "#cd853f", popup: "North of Narmada" },
        { position: [17, 78], text: "Deccan Plateau", color: "#8b4513", popup: "Triangular landmass" },
        { position: [25.5, 91], text: "Meghalaya Plateau", color: "#a0522d", popup: "Northeast extension" },
        { position: [15, 74], text: "Western Ghats", color: "#2e8b57", popup: "Average 900-1600m" },
        { position: [16, 82], text: "Eastern Ghats", color: "#3cb371", popup: "Average 600m" },
      ],
    },
    keyFacts: [
      "Tableland of old crystalline, igneous and metamorphic rocks",
      "Part of ancient Gondwana land",
      "Two divisions: Central Highlands and Deccan Plateau",
      "Narmada river divides the two regions",
      "Western Ghats (900-1600m) higher than Eastern Ghats (600m)",
      "Black soil area (Deccan Trap) of volcanic origin",
    ],
    imageUrl: "/diagrams/peninsular-plateau.jpg",
    chapterText: `The Peninsular plateau is a tableland composed of the old crystalline, igneous and metamorphic rocks. It was formed due to the breaking and drifting of the Gondwana land and thus, making it a part of the oldest landmass. The plateau has broad and shallow valleys and rounded hills.`,
    narration: [
      {
        text: "The Peninsular Plateau is a tableland composed of old crystalline, igneous and metamorphic rocks.",
        duration: 5000,
        animationTrigger: "show-plateau"
      },
      {
        text: "It was formed due to the breaking and drifting of Gondwana land, making it part of the oldest landmass on Earth.",
        duration: 5000,
        animationTrigger: "show-gondwana"
      },
      {
        text: "The plateau consists of two broad divisions: The Central Highlands lying north of the Narmada river.",
        duration: 5000,
        animationTrigger: "highlight-central-highlands"
      },
      {
        text: "And the Deccan Plateau, a triangular landmass lying south of the Narmada, flanked by the Satpura range.",
        duration: 5000,
        animationTrigger: "highlight-deccan"
      },
      {
        text: "The Western Ghats and Eastern Ghats mark the western and eastern edges of the Deccan Plateau.",
        duration: 5000,
        animationTrigger: "show-ghats"
      }
    ],
  },

  {
    id: 5,
    title: "The Indian Desert",
    category: "Desert",
    description:
      "The Indian desert lies towards the western margins of the Aravali Hills. It is an undulating sandy plain covered with sand dunes. This region receives very low rainfall below 150 mm per year with arid climate.",
    mapConfig: {
      center: [27, 72],
      zoom: 6,
      type: "desert",
      polygons: [
        { name: "Thar Desert", coordinates: [[28, 69], [28, 73], [24, 73], [24, 69]], color: "#f4a460" },
      ],
      markers: [
        { position: [27, 71.5], text: "Thar Desert", color: "#daa520", popup: "Less than 150mm rainfall" },
        { position: [25.8, 71.8], text: "Luni River", color: "#4682b4", popup: "Only large river in region" },
        { position: [26, 70], text: "Sand Dunes", color: "#ffd700", popup: "Barchans & longitudinal dunes" },
      ],
      lines: [
        { coordinates: [[26.5, 69], [25, 73]], color: "#4682b4", weight: 2, label: "Luni River", dashArray: "3,3" },
      ],
    },
    keyFacts: [
      "Lies towards western margins of Aravali Hills",
      "Undulating sandy plain covered with sand dunes",
      "Receives very low rainfall: below 150 mm per year",
      "Arid climate with low vegetation cover",
      "Luni is the only large river in this region",
      "Barchans (crescent-shaped dunes) are prominent",
    ],
    imageUrl: "/diagrams/indian-desert.jpg",
    chapterText: `The Indian desert lies towards the western margins of the Aravali Hills. It is an undulating sandy plain covered with sand dunes. This region receives very low rainfall below 150 mm per year. It has arid climate with low vegetation cover. Streams appear during the rainy season. Soon after they disappear into the sand as they do not have enough water to reach the sea. Luni is the only large river in this region.`,
    narration: [
      {
        text: "The Indian desert lies towards the western margins of the Aravali Hills.",
        duration: 4000,
        animationTrigger: "show-desert-location"
      },
      {
        text: "It is an undulating sandy plain covered with sand dunes, receiving very low rainfall below 150 millimeters per year.",
        duration: 5000,
        animationTrigger: "show-dunes"
      },
      {
        text: "The region has an arid climate with low vegetation cover.",
        duration: 4000,
        animationTrigger: "show-climate"
      },
      {
        text: "Luni is the only large river in this region. Streams appear during rainy season but soon disappear into the sand.",
        duration: 5000,
        animationTrigger: "show-luni"
      }
    ],
  },

  {
    id: 6,
    title: "The Coastal Plains",
    category: "Coast",
    description:
      "The Peninsular plateau is flanked by narrow coastal strips running along the Arabian Sea on the west and Bay of Bengal on the east. The Western Coast consists of Konkan, Kannad Plain and Malabar coast. The Eastern Coast has Northern Circar and Coromandel Coast.",
    mapConfig: {
      center: [15, 78],
      zoom: 5,
      type: "coastal-plains",
      lines: [
        { coordinates: [[20, 73], [15, 74], [10, 76]], color: "#4169e1", weight: 4, label: "Western Coast", popup: "Narrow coastal strip" },
        { coordinates: [[20, 86], [15, 81], [11, 79.5]], color: "#1e90ff", weight: 4, label: "Eastern Coast", popup: "Wide and level" },
      ],
      markers: [
        { position: [18, 73], text: "Konkan Coast", color: "#4682b4", popup: "Mumbai to Goa" },
        { position: [14, 74.5], text: "Kannad Plain", color: "#5f9ea0", popup: "Central stretch" },
        { position: [10.5, 75.5], text: "Malabar Coast", color: "#20b2aa", popup: "Southern Kerala" },
        { position: [17, 83], text: "Northern Circar", color: "#00ced1", popup: "Northern Bay of Bengal" },
        { position: [13, 80], text: "Coromandel Coast", color: "#48d1cc", popup: "Southern Bay of Bengal" },
        { position: [19.7, 85.3], text: "Chilika Lake", color: "#ff6347", popup: "Largest saltwater lake" },
      ],
    },
    keyFacts: [
      "Western Coast: Narrow strip between Western Ghats and Arabian Sea",
      "Three sections: Konkan (Mumbai-Goa), Kannad Plain, Malabar coast",
      "Eastern Coast: Wide and level along Bay of Bengal",
      "Northern Circar in north, Coromandel Coast in south",
      "Large rivers form extensive deltas on eastern coast",
      "Chilika Lake (Odisha) - largest saltwater lake in India",
    ],
    imageUrl: "/diagrams/coastal-plains.jpg",
    chapterText: `The Peninsular plateau is flanked by stretch of narrow coastal strips, running along the Arabian Sea on the west and the Bay of Bengal on the east. The western coast, sandwiched between the Western Ghats and the Arabian Sea, is a narrow plain. The plains along the Bay of Bengal are wide and level.`,
    narration: [
      {
        text: "The Peninsular Plateau is flanked by narrow coastal strips running along the Arabian Sea on the west and Bay of Bengal on the east.",
        duration: 6000,
        animationTrigger: "show-coasts"
      },
      {
        text: "The Western Coast is sandwiched between the Western Ghats and Arabian Sea, consisting of the Konkan, Kannad Plain, and Malabar coast.",
        duration: 6000,
        animationTrigger: "highlight-western-coast"
      },
      {
        text: "The Eastern Coast along the Bay of Bengal is wide and level, divided into Northern Circar and Coromandel Coast.",
        duration: 5000,
        animationTrigger: "highlight-eastern-coast"
      },
      {
        text: "Large rivers like the Mahanadi, Godavari, Krishna and Kaveri have formed extensive deltas on the eastern coast.",
        duration: 5000,
        animationTrigger: "show-deltas"
      }
    ],
  },

  {
    id: 7,
    title: "The Islands",
    category: "Islands",
    description:
      "India has two groups of islands: Lakshadweep Islands in the Arabian Sea composed of small coral islands covering 32 sq km, and Andaman & Nicobar Islands in Bay of Bengal, believed to be elevated submarine mountains of great strategic importance.",
    mapConfig: {
      center: [10, 82],
      zoom: 5,
      type: "islands",
      islandGroups: [
        {
          name: "Lakshadweep Islands",
          center: [10.5667, 72.6417],
          coordinates: [
            { name: "Kavaratti", position: [10.5669, 72.6420], isCapital: true },
            { name: "Agatti", position: [10.8500, 72.1917] },
            { name: "Minicoy", position: [8.2833, 73.0500] },
            { name: "Pitti Island", position: [11.1, 72.6], special: "Bird sanctuary (uninhabited)" },
          ],
          color: "#00ced1",
          sea: "Arabian Sea",
          facts: ["Small coral islands", "32 sq km area", "Earlier: Laccadive, Minicoy, Amindive"],
        },
        {
          name: "Andaman and Nicobar Islands",
          center: [11.7401, 92.6586],
          coordinates: [
            { name: "Port Blair", position: [11.6234, 92.7265], isCapital: true },
            { name: "Barren Island", position: [12.2784, 93.8583], special: "India's only active volcano" },
            { name: "North Andaman", position: [13.0, 93.0] },
            { name: "South Andaman", position: [11.5, 92.7] },
            { name: "Great Nicobar", position: [7.5, 93.9] },
          ],
          color: "#4169e1",
          sea: "Bay of Bengal",
          facts: ["Bigger and more numerous", "Elevated submarine mountains", "Great strategic importance"],
        },
      ],
    },
    keyFacts: [
      "Lakshadweep: Small coral islands in Arabian Sea (32 sq km)",
      "Renamed from Laccadive, Minicoy, Amindive in 1973",
      "Kavaratti is administrative headquarters",
      "Andaman & Nicobar: Elevated submarine mountains",
      "Great diversity of flora and fauna",
      "Barren Island has India's only active volcano",
    ],
    imageUrl: "/diagrams/indian-islands-physical.jpg",
    chapterText: `India has two groups of islands. Lakshadweep Islands group lying close to the Malabar coast of Kerala. This group of islands is composed of small coral islands. Earlier they were known as Laccadive, Minicoy and Amindive. In 1973, these were named as Lakshadweep.

The elongated chain of islands located in the Bay of Bengal are Andaman and Nicobar islands. They are bigger in size and are more numerous and scattered. It is believed that these islands are an elevated portion of submarine mountains.`,
    narration: [
      {
        text: "India has two groups of islands with distinct characteristics.",
        duration: 3000,
        animationTrigger: "show-both-groups"
      },
      {
        text: "Lakshadweep Islands lie close to the Malabar coast of Kerala, composed of small coral islands covering just 32 square kilometers.",
        duration: 6000,
        animationTrigger: "highlight-lakshadweep"
      },
      {
        text: "Earlier known as Laccadive, Minicoy and Amindive, they were renamed Lakshadweep in 1973. Kavaratti is the administrative headquarters.",
        duration: 6000,
        animationTrigger: "show-kavaratti"
      },
      {
        text: "The Andaman and Nicobar Islands form an elongated chain in the Bay of Bengal. These islands are bigger, more numerous and scattered.",
        duration: 6000,
        animationTrigger: "highlight-andaman-nicobar"
      },
      {
        text: "These islands are believed to be elevated portions of submarine mountains and have great strategic importance for India.",
        duration: 5000,
        animationTrigger: "show-strategic"
      }
    ],
  },
]

