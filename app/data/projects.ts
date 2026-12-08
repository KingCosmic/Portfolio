export const projects = [
  {
    "id": "bardsballad",
    "title": "BardsBallad",
    "category": "Applications",
    "status": "Flagship project · In development",
    "mark": "BB",
    "image": "/assets/projects/bardsballad.png",
    "summary": "A cross-platform character manager designed for any tabletop role-playing system.",
    "details": [
      "A configurable system and character-sheet editor rather than a fixed set of character rules.",
      "Offline-first character data with IndexedDB/Dexie and a browser/native architecture.",
      "A modular approach to rules, custom expressions and reusable character interfaces."
    ],
    "tech": [
      "TypeScript",
      "React",
      "Vite",
      "Tauri",
      "Dexie"
    ],
    "links": [
      [
        "Website",
        "https://bardsballad.com"
      ],
      [
        "Open app",
        "https://app.bardsballad.com"
      ],
      [
        "Source",
        "https://github.com/KingCosmic/BardsBallad"
      ]
    ]
  },
  {
    "id": "phaser-react",
    "title": "phaser3-react",
    "category": "Developer tools",
    "status": "Public library",
    "mark": "P + R",
    "summary": "A Phaser plugin for integrating React interfaces directly into game scenes.",
    "details": [
      "Mount React components through a Phaser scene API.",
      "Update component props from game state, communicate through an event emitter, and manage component destruction.",
      "Documented installation and usage through npm and GitHub."
    ],
    "tech": [
      "TypeScript",
      "Phaser",
      "React",
      "npm"
    ],
    "links": [
      [
        "Source & documentation",
        "https://github.com/KingCosmic/phaser-react"
      ]
    ]
  },
  {
    "id": "uv",
    "title": "Phaser 3 UV Mapping",
    "category": "Developer tools",
    "status": "Public rendering library",
    "mark": "UV",
    "summary": "A custom WebGL sprite pipeline for configurable UV lookup textures.",
    "details": [
      "Integrates with Phaser's WebGL sprite effects pipeline.",
      "Supports a default lookup texture and per-sprite texture overrides.",
      "Documents runtime texture replacement and version requirements."
    ],
    "tech": [
      "TypeScript",
      "Phaser",
      "WebGL",
      "Shaders"
    ],
    "links": [
      [
        "Source & documentation",
        "https://github.com/KingCosmic/phaser3-uv-mapping"
      ]
    ]
  },
  {
    "id": "parser",
    "title": "Parselicious",
    "category": "Developer tools",
    "status": "Public library",
    "mark": "{ }",
    "summary": "An expression and template parser created for BardsBallad's modifier strings.",
    "details": [
      "Supports variable interpolation, mathematical expressions and conditionals.",
      "Avoids JavaScript eval and scopes accessible variables to supplied data.",
      "Published with installation and usage examples; documented limitations remain."
    ],
    "tech": [
      "JavaScript",
      "Parsing",
      "npm"
    ],
    "links": [
      [
        "Source & documentation",
        "https://github.com/KingCosmic/parselicious"
      ]
    ]
  },
  {
    "id": "imui",
    "title": "Defold IMUI",
    "category": "Developer tools",
    "status": "Public library",
    "mark": "UI",
    "summary": "An immediate-mode user interface library for the Defold game engine.",
    "details": [
      "Lua-based UI tooling for game interfaces.",
      "Repository includes an example project and library source."
    ],
    "tech": [
      "Lua",
      "Defold",
      "Immediate-mode UI"
    ],
    "links": [
      [
        "Source",
        "https://github.com/KingCosmic/defold-imui"
      ]
    ]
  },
  {
    "id": "phasertools",
    "title": "Phaser Tools",
    "category": "Developer tools",
    "status": "Public project",
    "mark": "PT",
    "summary": "A TypeScript web project for the Phaser Tools website.",
    "details": [
      "A developer-facing web tooling project in the Phaser ecosystem."
    ],
    "tech": [
      "TypeScript",
      "Phaser"
    ],
    "links": [
      [
        "Source",
        "https://github.com/KingCosmic/phasertools"
      ]
    ]
  },
  {
    "id": "vanguard",
    "title": "Vanguard",
    "category": "Game prototypes",
    "status": "Early UI prototype",
    "mark": "VG",
    "image": "/assets/projects/vanguard.png",
    "summary": "An early card-game deck-building and battle-interface prototype.",
    "details": [
      "Explores the interface for building and testing decks.",
      "Online battles were an intended direction, not a completed feature."
    ],
    "tech": [
      "JavaScript",
      "Web UI"
    ],
    "links": [
      [
        "Source",
        "https://github.com/KingCosmic/Vanguard"
      ]
    ]
  },
  {
    "id": "tinyquotes",
    "title": "TinyQuotes",
    "category": "Applications",
    "status": "Earlier project",
    "mark": "TQ",
    "image": "/assets/projects/tinyquotes.png",
    "summary": "A minimal quote-discovery website with favorites and social sharing.",
    "details": [
      "Cycles through random quotations and provides lightweight sharing interactions.",
      "An earlier example of front-end development."
    ],
    "tech": [
      "JavaScript",
      "CSS",
      "Webpack"
    ],
    "links": [
      [
        "Source",
        "https://github.com/KingCosmic/tinyquotes"
      ],
      [
        "Demo",
        "https://kingcosmic.github.io/tinyquotes"
      ]
    ]
  },
  {
    "id": "portfolio",
    "title": "Interactive Portfolio",
    "category": "Applications",
    "status": "Current website",
    "mark": "AS",
    "summary": "A responsive professional portfolio inspired by a handheld game console.",
    "details": [
      "Preserves the console on desktop and landscape, adapting the interface to portrait phones.",
      "Supports keyboard navigation, touch controls and static preview builds."
    ],
    "tech": [
      "Next.js",
      "React",
      "TypeScript",
      "CSS"
    ],
    "links": [
      [
        "Source",
        "https://github.com/KingCosmic/Portfolio"
      ]
    ]
  }
];
