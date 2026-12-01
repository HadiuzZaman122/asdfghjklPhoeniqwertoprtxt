/**
 * MUSEUM EXHIBITS & ARCHITECTURAL BLUEPRINT
 * -----------------------------------------------------------------------------
 * Edit this file to customize museum halls, color palettes, image paths,
 * descriptions, curator notes, plaques, display arrangements, or add/remove
 * exhibits. Every exhibit uses clean relative asset paths (`assets/museum/...`)
 * compatible with static GitHub Pages hosting and local file viewing.
 *
 * Coordinate System (meters, 1 unit = 1m):
 *   North = -Z, South = +Z, East = +X, West = -X, Up = +Y
 *   Exterior courtyard sits at +Z; museum progression leads toward -Z.
 */
(function (global) {
  'use strict';

  const museumLayout = {
    floorElevation: 0.45,
    ceilingHeight: 5.8,
    wallThickness: 0.6,
    exterior: {
      id: 'exterior',
      name: 'Grand Museum Forecourt',
      bounds: { minX: -16, maxX: 16, minZ: 9.0, maxZ: 27.5 },
      spawn: { x: 0, z: 22.5, yaw: 0 },
      stairRange: { minX: -5.4, maxX: 5.4, topZ: 11.2, bottomZ: 14.4 },
      doorway: { x: 0, z: 9.0, halfWidth: 2.0 }
    },
    reception: {
      id: 'reception',
      name: 'Reception Foyer',
      bounds: { minX: -8.5, maxX: 8.5, minZ: -2.0, maxZ: 9.0 },
      desk: { x: -3.6, z: 4.5, width: 2.8, depth: 1.15 },
      receptionist: { x: -4.4, z: 4.5, triggerRadius: 2.8 },
      northArch: { x: 0, z: -2.0, halfWidth: 3.2 }
    },
    concourse: {
      id: 'concourse',
      name: 'Grand Central Concourse',
      bounds: { minX: -5.2, maxX: 5.2, minZ: -56.0, maxZ: -2.0 }
    },
    exitDoor: {
      x: 0,
      z: -56.0,
      halfWidth: 2.2,
      noticeZ: -52.4
    },
    puzzleStation: {
      id: 'hall7-jigsaw',
      hallId: 'hall-7',
      name: 'The Jigsaw Craft Table',
      x: -15.6,
      z: -53.4,
      triggerRadius: 2.8
    },
    medicalStation: {
      id: 'hall8-medical',
      hallId: 'hall-8',
      name: 'MBBS Examination Lectern',
      x: 16.8,
      z: -53.2,
      triggerRadius: 2.9
    },
    sanctuary: {
      id: 'sanctuary',
      name: 'The Secret Sanctuary',
      corridorBounds: { minX: -2.5, maxX: 2.5, minZ: -61.5, maxZ: -56.0 },
      bounds: { minX: -11.0, maxX: 11.0, minZ: -79.0, maxZ: -61.5 },
      spawn: { x: 0, z: -65.5, yaw: 0 }
    }
  };

  /**
   * Seven interconnected museum halls flanking the Grand Central Concourse.
   * Visitors may explore Halls 1-6 (exhibits & questions) and Hall 7 (dedicated
   * optional Jigsaw Atelier) in any order via Reception navigation or on foot.
   */
  const museumHalls = [
    {
      id: 'hall-1',
      order: 1,
      wing: 'west',
      name: 'Hall I — The Hall of Firsts',
      shortName: 'Hall of Firsts',
      subtitle: 'Beginnings, Initial Sparks & Early Footsteps',
      description: 'Discover early artifacts, first conversations, and introductory visual & text reflections.',
      badgeTitle: 'Seal of Dawn',
      badgeSymbol: '☀',
      badgeDesc: 'Awarded for completing the Hall of Firsts',
      arrivalPoint: { x: -8.5, z: -11.3, yaw: Math.PI / 2 },
      theme: {
        wallColor: '#f4ebda',
        trimColor: '#c8a252',
        floorPrimary: '#ebe0cc',
        floorSecondary: '#d6c4a4',
        ceilingColor: '#faf4e6',
        accentHex: '#b88b3a',
        lightHex: '#ffe8bf',
        fogHex: '#231c15'
      },
      bounds: { minX: -25.8, maxX: -5.5, minZ: -18.2, maxZ: -4.4 },
      concourseDoor: { x: -5.2, z: -11.3, halfSpan: 1.9 },
      northDoor: { x: -15.6, z: -18.5, halfSpan: 1.8 }
    },
    {
      id: 'hall-2',
      order: 2,
      wing: 'east',
      name: 'Hall II — The Gallery of Moments',
      shortName: 'Gallery of Moments',
      subtitle: 'Framed Stillness & Shared Hours',
      description: 'Stroll beneath crimson picture-gallery lights among painted scenes and gallery questions.',
      badgeTitle: 'Crest of Hours',
      badgeSymbol: '❦',
      badgeDesc: 'Awarded for completing the Gallery of Moments',
      arrivalPoint: { x: 8.5, z: -11.3, yaw: -Math.PI / 2 },
      theme: {
        wallColor: '#5c1e2a',
        trimColor: '#d4af63',
        floorPrimary: '#4a2e2b',
        floorSecondary: '#361f1d',
        ceilingColor: '#3a151c',
        accentHex: '#d4af63',
        lightHex: '#ffd7a1',
        fogHex: '#200f14'
      },
      bounds: { minX: 5.5, maxX: 25.8, minZ: -18.2, maxZ: -4.4 },
      concourseDoor: { x: 5.2, z: -11.3, halfSpan: 1.9 },
      northDoor: { x: 15.6, z: -18.5, halfSpan: 1.8 }
    },
    {
      id: 'hall-3',
      order: 3,
      wing: 'west',
      name: 'Hall III — The Hall of Little Things',
      shortName: 'Hall of Little Things',
      subtitle: 'Intimate Cabinets, Keepsakes & Quiet Treasures',
      description: 'Inspect glass vitrines holding pocket watches, botanical specimens, and keepsake questions.',
      badgeTitle: 'Signet of Keepsakes',
      badgeSymbol: '❖',
      badgeDesc: 'Awarded for completing the Hall of Little Things',
      arrivalPoint: { x: -7.8, z: -25.8, yaw: Math.PI / 2 },
      theme: {
        wallColor: '#3b261b',
        trimColor: '#c9a15a',
        floorPrimary: '#4b3324',
        floorSecondary: '#2d1d14',
        ceilingColor: '#261810',
        accentHex: '#d4af63',
        lightHex: '#ffcf91',
        fogHex: '#18100b'
      },
      bounds: { minX: -25.8, maxX: -5.5, minZ: -32.8, maxZ: -18.8 },
      concourseDoor: { x: -5.2, z: -25.8, halfSpan: 1.9 },
      southDoor: { x: -15.6, z: -18.5, halfSpan: 1.8 },
      northDoor: { x: -15.6, z: -33.1, halfSpan: 1.8 }
    },
    {
      id: 'hall-4',
      order: 4,
      wing: 'east',
      name: 'Hall IV — The Timeline Gallery',
      shortName: 'Timeline Gallery',
      subtitle: 'Chronicles, Cartography & Turning Seasons',
      description: 'Explore chronological scrolls, star charts, maps, and milestone questions.',
      badgeTitle: 'Compass of Seasons',
      badgeSymbol: '✦',
      badgeDesc: 'Awarded for completing the Timeline Gallery',
      arrivalPoint: { x: 8.5, z: -25.8, yaw: -Math.PI / 2 },
      theme: {
        wallColor: '#f1e7d2',
        trimColor: '#8e6d43',
        floorPrimary: '#dfd2b8',
        floorSecondary: '#c4b18e',
        ceilingColor: '#f6eedb',
        accentHex: '#947041',
        lightHex: '#ffebcb',
        fogHex: '#211b13'
      },
      bounds: { minX: 5.5, maxX: 25.8, minZ: -32.8, maxZ: -18.8 },
      concourseDoor: { x: 5.2, z: -25.8, halfSpan: 1.9 },
      southDoor: { x: 15.6, z: -18.5, halfSpan: 1.8 },
      northDoor: { x: 15.6, z: -33.1, halfSpan: 1.8 }
    },
    {
      id: 'hall-5',
      order: 5,
      wing: 'west',
      name: 'Hall V — The Hall of Secrets',
      shortName: 'Hall of Secrets',
      subtitle: 'Whispered Relics, Lanterns & Unspoken Notes',
      description: 'Step under emerald vault spotlights to examine lockets, lanterns, and secret clues.',
      badgeTitle: 'Key of Whispers',
      badgeSymbol: '✧',
      badgeDesc: 'Awarded for completing the Hall of Secrets',
      arrivalPoint: { x: -8.2, z: -40.4, yaw: Math.PI / 2 },
      theme: {
        wallColor: '#173327',
        trimColor: '#c9a65b',
        floorPrimary: '#1b2b24',
        floorSecondary: '#111c17',
        ceilingColor: '#10241b',
        accentHex: '#d4b36a',
        lightHex: '#f6dca0',
        fogHex: '#0a1611'
      },
      bounds: { minX: -25.8, maxX: -5.5, minZ: -47.4, maxZ: -33.4 },
      concourseDoor: { x: -5.2, z: -40.4, halfSpan: 1.9 },
      southDoor: { x: -15.6, z: -33.1, halfSpan: 1.8 }
    },
    {
      id: 'hall-6',
      order: 6,
      wing: 'east',
      name: 'Hall VI — The Final Exhibition',
      shortName: 'Final Exhibition',
      subtitle: 'Champagne Gold, Radiance & Promise Ahead',
      description: 'View the champagne-lit centerpiece works and answer the concluding exhibition questions.',
      badgeTitle: 'Crown of Devotion',
      badgeSymbol: '♛',
      badgeDesc: 'Awarded for completing the Final Exhibition',
      arrivalPoint: { x: 8.5, z: -40.4, yaw: -Math.PI / 2 },
      theme: {
        wallColor: '#fbf5e7',
        trimColor: '#d4b878',
        floorPrimary: '#f2e8d4',
        floorSecondary: '#decfb1',
        ceilingColor: '#fffbf0',
        accentHex: '#b89448',
        lightHex: '#fff0cc',
        fogHex: '#252017'
      },
      bounds: { minX: 5.5, maxX: 25.8, minZ: -47.4, maxZ: -33.4 },
      concourseDoor: { x: 5.2, z: -40.4, halfSpan: 1.9 },
      southDoor: { x: 15.6, z: -33.1, halfSpan: 1.8 }
    },
    {
      id: 'hall-7',
      order: 7,
      wing: 'west',
      isJigsawHall: true,
      name: 'Hall VII — The Jigsaw Atelier',
      shortName: 'Jigsaw Hall',
      subtitle: 'Tactile Picture Puzzles & Craft Tables',
      description: 'Assemble optional picture jigsaw puzzles at Easy (9), Medium (16), or Hard (25) pieces.',
      badgeTitle: 'Artisan of Pieces',
      badgeSymbol: '🧩',
      badgeDesc: 'Dedicated Atelier for optional picture puzzles',
      arrivalPoint: { x: -10.5, z: -52.8, yaw: Math.PI / 2 },
      theme: {
        wallColor: '#2c221b',
        trimColor: '#d8b66c',
        floorPrimary: '#3c2e24',
        floorSecondary: '#271e17',
        ceilingColor: '#1f1712',
        accentHex: '#d8b66c',
        lightHex: '#ffdfaa',
        fogHex: '#18120e'
      },
      bounds: { minX: -25.8, maxX: -5.5, minZ: -58.8, maxZ: -48.0 },
      concourseDoor: { x: -5.2, z: -52.8, halfSpan: 1.9 }
    },
    {
      id: 'hall-8',
      order: 8,
      wing: 'east',
      isMedicalHall: true,
      name: 'Hall VIII — The Medical Knowledge Hall',
      shortName: 'Medical Knowledge Hall',
      subtitle: 'Four-Year Indian MBBS Clinical Practice & Exam Studio',
      description: 'Explore classical anatomical & clinical plates, or enter the 4-Year MBBS Examination Desk covering 14 subjects and 1,340+ CBME MCQs.',
      badgeTitle: 'Caduceus of Learning',
      badgeSymbol: '⚕',
      badgeDesc: 'Dedicated Wing for Four-Year MBBS Clinical Examination Practice',
      arrivalPoint: { x: 10.5, z: -52.8, yaw: -Math.PI / 2 },
      theme: {
        wallColor: '#f5f4ef',
        trimColor: '#2c5a86',
        floorPrimary: '#ebeae4',
        floorSecondary: '#d8e0e8',
        ceilingColor: '#fafaf7',
        accentHex: '#254e77',
        lightHex: '#eef5ff',
        fogHex: '#18212b'
      },
      bounds: { minX: 5.5, maxX: 25.8, minZ: -58.8, maxZ: -48.0 },
      concourseDoor: { x: 5.2, z: -52.8, halfSpan: 1.9 }
    }
  ];

  /**
   * Varied exhibits per hall (Hall counts: 4, 5, 3, 4, 3, 5 = 24 total).
   * arrangement.type options:
   *   - 'frame'           (wall-mounted gilded painting/plate)
   *   - 'glass-case'      (freestanding glass vitrine with 3D sculpture/relic)
   *   - 'pedestal'        (classical stone plinth with 3D sculptural emblem)
   *   - 'artifact-table'  (curated mahogany/oak gallery table with Folio & objects)
   *   - 'timeline-panel'  (freestanding archival chronological display monolith)
   *   - 'map-panel'       (large wall-mounted cartographic frame)
   */
  const museumExhibits = [
    // =========================================================================
    // HALL 1 — THE HALL OF FIRSTS (4 Exhibits, Warm Ivory & Antique Gold)
    // =========================================================================
    {
      id: 'ex-1-1',
      name: 'Study of First Light',
      hallId: 'hall-1',
      category: 'Oil Study on Linen',
      image: 'assets/museum/hall1-first-spark.svg',
      attribution: 'Original Museum Collection Plate (CC0)',
      plaqueText: 'Catalog No. 101 — Acquired at Dawn, Era I',
      description:
        'A warm atmospheric study capturing the stillness just before the first words are spoken — when two unfamiliar paths quietly intersect beneath morning amber light.',
      facts: [
        'Painted in layered gold ochre glazes over pale linen.',
        'Curators note that the horizon line sits intentionally low to emphasize openness.',
        'Placeholder Historical Note: Customize this memory note with any first-meeting story.'
      ],
      arrangement: {
        type: 'frame',
        x: -25.4,
        y: 2.35,
        z: -8.2,
        rotY: Math.PI / 2,
        width: 2.4,
        height: 1.8,
        triggerOffset: { x: 2.2, z: 0 },
        triggerRadius: 2.5
      },
      quizEnabled: true,
      questionId: 'q-1-1'
    },
    {
      id: 'ex-1-2',
      name: 'The Brass Pocket Compass',
      hallId: 'hall-1',
      category: 'Historical Navigation Instrument',
      image: 'assets/museum/hall1-compass.svg',
      attribution: 'Museum Archive SVG Reconstruction (CC0)',
      plaqueText: 'Catalog No. 102 — Engraved Pocket Directionals',
      description:
        'Preserved inside crystal beveling, this hand-brushed brass compass marks the instinct to always turn back toward a familiar voice across a crowded room.',
      facts: [
        'The rose dial features hand-engraved cardinal bearings in antique ink.',
        'Instruments of this design symbolize certainty even on unmapped journeys.'
      ],
      arrangement: {
        type: 'glass-case',
        x: -15.6,
        y: 0,
        z: -11.3,
        rotY: 0,
        artifactKind: 'compass',
        triggerRadius: 2.5
      },
      quizEnabled: false,
      questionId: null
    },
    {
      id: 'ex-1-3',
      name: 'Two Porcelain Cups at Dusk',
      hallId: 'hall-1',
      category: 'Curated Ceramic Installation',
      image: 'assets/museum/hall1-tea-table.svg',
      attribution: 'Museum Decorative Arts Folio (CC0)',
      plaqueText: 'Catalog No. 103 — Fine Bone China & Oak',
      description:
        'Set across a polished oak table, two matched porcelain cups preserve the quiet rhythm of an unhurried first conversation that ran far past sundown.',
      facts: [
        'Both saucers carry hairline gilding fired in the same kiln batch.',
        'Conversations over shared warm drinks frequently anchor lasting memories.'
      ],
      arrangement: {
        type: 'artifact-table',
        x: -10.5,
        y: 0,
        z: -6.8,
        rotY: 0,
        artifactKind: 'teacups',
        triggerRadius: 2.5
      },
      quizEnabled: true,
      questionId: 'q-1-2'
    },
    {
      id: 'ex-1-4',
      name: 'The Unsent Opening Page',
      hallId: 'hall-1',
      category: 'Archival Manuscript',
      image: 'assets/museum/hall1-first-letter.svg',
      attribution: 'Museum Archival Parchment Study (CC0)',
      plaqueText: 'Catalog No. 104 — Crimson Wax Seal & Rag Paper',
      description:
        'An early drafted page sealed in burgundy wax, recording the first careful thoughts written long before anyone knew the story would become a whole museum.',
      facts: [
        'Sealed with a classic heart signet pressed while the wax was still warm.',
        'Cotton rag paper keeps ink crisp across decades.'
      ],
      arrangement: {
        type: 'frame',
        x: -20.5,
        y: 2.35,
        z: -4.75,
        rotY: Math.PI,
        width: 2.2,
        height: 1.65,
        triggerOffset: { x: 0, z: -2.0 },
        triggerRadius: 2.4
      },
      quizEnabled: false,
      questionId: null
    },

    // =========================================================================
    // HALL 2 — THE GALLERY OF MOMENTS (5 Exhibits, Burgundy & Warm Gallery Glow)
    // =========================================================================
    {
      id: 'ex-2-1',
      name: 'Evening on the Promenade',
      hallId: 'hall-2',
      category: 'Narrative Gallery Oil',
      image: 'assets/museum/hall2-rain-walk.svg',
      attribution: 'Original Museum Gallery Plate (CC0)',
      plaqueText: 'Catalog No. 201 — Streetlight & Crimson Umbrella',
      description:
        'A warm portrait of rain-kissed flagstones and amber streetlamps, celebrating how sudden weather only turns an ordinary stroll into an unforgettable scene.',
      facts: [
        'Notice the warm pools of reflected lamp gold across the wet pavement.',
        'This canvas hangs beneath a dedicated warm picture spotlight.'
      ],
      arrangement: {
        type: 'frame',
        x: 10.6,
        y: 2.35,
        z: -4.75,
        rotY: Math.PI,
        width: 2.6,
        height: 1.85,
        triggerOffset: { x: 0, z: -2.1 },
        triggerRadius: 2.5
      },
      quizEnabled: true,
      questionId: 'q-2-1'
    },
    {
      id: 'ex-2-2',
      name: 'Window Light at Dusk',
      hallId: 'hall-2',
      category: 'Architectural Nocturne',
      image: 'assets/museum/hall2-window-seat.svg',
      attribution: 'Original Museum Gallery Plate (CC0)',
      plaqueText: 'Catalog No. 202 — Moonlight & Quiet Reflection',
      description:
        'Framed between timber mullions, a silver moon rises quietly while warm candlelight spills across the floor — a tribute to peaceful evenings shared indoors.',
      facts: [
        'Deep indigo outer tones contrast directly with the chamber burgundy walls.',
        'Placeholder Fact: Replace with any special quiet evening memory you cherish.'
      ],
      arrangement: {
        type: 'frame',
        x: 25.4,
        y: 2.35,
        z: -8.6,
        rotY: -Math.PI / 2,
        width: 2.4,
        height: 1.8,
        triggerOffset: { x: -2.1, z: 0 },
        triggerRadius: 2.5
      },
      quizEnabled: false,
      questionId: null
    },
    {
      id: 'ex-2-3',
      name: 'Harbor at Golden Hour',
      hallId: 'hall-2',
      category: 'Coastal Impression',
      image: 'assets/museum/hall2-harbor-bench.svg',
      attribution: 'Original Museum Gallery Plate (CC0)',
      plaqueText: 'Catalog No. 203 — Solitary Quay Bench & Sail',
      description:
        'Warm sun dips toward calm water beside an empty wooden bench, recalling lingering afternoon talks where neither person checked the clock.',
      facts: [
        'Warm cadmium apricot tones echo late-afternoon coastal horizons.',
        'Curated as part of the central picture-gallery triptych.'
      ],
      arrangement: {
        type: 'frame',
        x: 25.4,
        y: 2.35,
        z: -14.2,
        rotY: -Math.PI / 2,
        width: 2.4,
        height: 1.8,
        triggerOffset: { x: -2.1, z: 0 },
        triggerRadius: 2.5
      },
      quizEnabled: false,
      questionId: null
    },
    {
      id: 'ex-2-4',
      name: 'Colonnade of Autumn Maples',
      hallId: 'hall-2',
      category: 'Landscape Salon Study',
      image: 'assets/museum/hall2-autumn-avenue.svg',
      attribution: 'Original Museum Gallery Plate (CC0)',
      plaqueText: 'Catalog No. 204 — Leaf-Strewn Avenue',
      description:
        'Amber and russet canopies frame a quiet sandstone path, honoring seasonal walks crisp enough for shared scarves and unhurried footsteps.',
      facts: [
        'Painted with symmetrical perspective drawing the viewer directly down the avenue.',
        'Seasonal motifs reappear in both the Timeline Gallery and Final Exhibition.'
      ],
      arrangement: {
        type: 'frame',
        x: 20.8,
        y: 2.35,
        z: -17.85,
        rotY: 0,
        width: 2.4,
        height: 1.8,
        triggerOffset: { x: 0, z: 2.1 },
        triggerRadius: 2.5
      },
      quizEnabled: true,
      questionId: 'q-2-2'
    },
    {
      id: 'ex-2-5',
      name: 'Sculpted Emblem: Shared Melody',
      hallId: 'hall-2',
      category: 'Gilded Gallery Plinth',
      image: 'assets/museum/hall2-shared-melody.svg',
      attribution: 'Original Museum Gallery Plate (CC0)',
      plaqueText: 'Catalog No. 205 — Bronze Harmonic Plaque',
      description:
        'Resting upon a central velvet-trimmed plinth, this bronze harmonic relief honors the songs that immediately bring back a particular smile.',
      facts: [
        'Concentric rings represent melodies heard twice: once in sound, and once in memory.'
      ],
      arrangement: {
        type: 'pedestal',
        x: 15.6,
        y: 0,
        z: -11.3,
        rotY: -Math.PI / 4,
        artifactKind: 'melody-disc',
        triggerRadius: 2.5
      },
      quizEnabled: false,
      questionId: null
    },

    // =========================================================================
    // HALL 3 — THE HALL OF LITTLE THINGS (3 Exhibits, Dark Walnut & Cabinets)
    // =========================================================================
    {
      id: 'ex-3-1',
      name: 'Engraved Pocket Timepiece',
      hallId: 'hall-3',
      category: 'Horological Keepsake',
      image: 'assets/museum/hall3-pocket-watch.svg',
      attribution: 'Museum Craft Illustration (CC0)',
      plaqueText: 'Catalog No. 301 — Brushed Gold & Enamel Dial',
      description:
        'A pocket watch whose hands paused gently at a favored evening hour, remembering how waiting for someone worthwhile always passes faster together.',
      facts: [
        'Displays Roman-style minute divisions set under bevelled museum glass.',
        'Mounted inside an intimate walnut-and-brass vitrine.'
      ],
      arrangement: {
        type: 'glass-case',
        x: -10.4,
        y: 0,
        z: -25.8,
        rotY: Math.PI / 2,
        artifactKind: 'watch',
        triggerRadius: 2.5
      },
      quizEnabled: true,
      questionId: 'q-3-1'
    },
    {
      id: 'ex-3-2',
      name: 'Pressed Crimson Botanical Folio',
      hallId: 'hall-3',
      category: 'Herbarium Specimen',
      image: 'assets/museum/hall3-pressed-rose.svg',
      attribution: 'Museum Herbarium Archive (CC0)',
      plaqueText: 'Catalog No. 302 — Specimen No. 14',
      description:
        'A carefully pressed garden rose preserved on archival cream paper — proof that tiny gestures tucked inside notebooks stay vivid for years.',
      facts: [
        'Deep crimson pigments stay rich away from harsh ultraviolet light.',
        'Represents everyday affection kept quietly between book pages.'
      ],
      arrangement: {
        type: 'glass-case',
        x: -19.2,
        y: 0,
        z: -22.2,
        rotY: 0,
        artifactKind: 'rose',
        triggerRadius: 2.5
      },
      quizEnabled: false,
      questionId: null
    },
    {
      id: 'ex-3-3',
      name: 'The Ornate Conservatory Key',
      hallId: 'hall-3',
      category: 'Brass Locksmithery',
      image: 'assets/museum/hall3-brass-key.svg',
      attribution: 'Museum Craft Illustration (CC0)',
      plaqueText: 'Catalog No. 303 — Cast Brass Filigree',
      description:
        'Resting upon dark velvet, this miniature brass key belongs to small private jokes, inside nicknames, and effortless trust.',
      facts: [
        'Each notched tooth was filed symmetrically as a decorative keepsake.',
        'Echoes the locked secret threshold at the end of the museum.'
      ],
      arrangement: {
        type: 'pedestal',
        x: -19.2,
        y: 0,
        z: -29.4,
        rotY: Math.PI / 4,
        artifactKind: 'key',
        triggerRadius: 2.5
      },
      quizEnabled: false,
      questionId: null
    },

    // =========================================================================
    // HALL 4 — THE TIMELINE GALLERY (4 Exhibits, Cream, Bronze & Chronology)
    // =========================================================================
    {
      id: 'ex-4-1',
      name: 'Celestial Alignment Chart',
      hallId: 'hall-4',
      category: 'Astronomical Archival Plate',
      image: 'assets/museum/hall4-star-chart.svg',
      attribution: 'Museum Observatory Chart (CC0)',
      plaqueText: 'Catalog No. 401 — Meridian Alignment',
      description:
        'A chronological sky diagram plotting constellations above meaningful evenings, tracing how ordinary nights turn into fixed landmarks in time.',
      facts: [
        'Drafted in Prussian blue wash with burnished bronze ecliptic lines.',
        'Placeholder Trivia: Replace coordinates/details with any night sky you both loved.'
      ],
      arrangement: {
        type: 'timeline-panel',
        x: 11.4,
        y: 0,
        z: -22.0,
        rotY: -0.35,
        triggerRadius: 2.6
      },
      quizEnabled: true,
      questionId: 'q-4-1'
    },
    {
      id: 'ex-4-2',
      name: 'Early Excursion Voucher',
      hallId: 'hall-4',
      category: 'Printed Ephemera Under Glass',
      image: 'assets/museum/hall4-rail-ticket.svg',
      attribution: 'Museum Archival Paperwork (CC0)',
      plaqueText: 'Catalog No. 402 — First Class Admit II',
      description:
        'A vintage excursion pass stamped "Admit Two," celebrating shared getaways, window seats, and spontaneous turns onto unfamiliar roads.',
      facts: [
        'Displayed horizontally on a bronze-framed reading table for close inspection.'
      ],
      arrangement: {
        type: 'artifact-table',
        x: 19.8,
        y: 0,
        z: -22.2,
        rotY: 0,
        artifactKind: 'tickets',
        triggerRadius: 2.5
      },
      quizEnabled: false,
      questionId: null
    },
    {
      id: 'ex-4-3',
      name: 'Chronicle of Four Seasons',
      hallId: 'hall-4',
      category: 'Historical Timeline Display',
      image: 'assets/museum/hall4-chronicle-scroll.svg',
      attribution: 'Museum Archival Scroll (CC0)',
      plaqueText: 'Catalog No. 403 — Chapters I through IV',
      description:
        'Four gilded milestones joined by a continuous bronze ribbon, charting how trust deepens effortlessly as seasons turn.',
      facts: [
        'Each medallion represents a distinct turning point in a growing story.',
        'Stands along the Timeline Gallery chronological spine.'
      ],
      arrangement: {
        type: 'timeline-panel',
        x: 11.4,
        y: 0,
        z: -29.5,
        rotY: 0.35,
        triggerRadius: 2.6
      },
      quizEnabled: true,
      questionId: 'q-4-2'
    },
    {
      id: 'ex-4-4',
      name: 'Cartographic Map of Shared Roads',
      hallId: 'hall-4',
      category: 'Large Historical Map Panel',
      image: 'assets/museum/hall4-cartography.svg',
      attribution: 'Museum Cartography Department (CC0)',
      plaqueText: 'Catalog No. 404 — Illuminated Route Folio',
      description:
        'A grand wall map weaving winding crimson roads across rivers and harbors — charting the distance covered whenever two people choose the same direction.',
      facts: [
        'Hand-dashed route lines indicate every meaningful stop along the way.'
      ],
      arrangement: {
        type: 'map-panel',
        x: 25.4,
        y: 2.4,
        z: -25.8,
        rotY: -Math.PI / 2,
        width: 3.4,
        height: 2.1,
        triggerOffset: { x: -2.2, z: 0 },
        triggerRadius: 2.6
      },
      quizEnabled: false,
      questionId: null
    },

    // =========================================================================
    // HALL 5 — THE HALL OF SECRETS (3 Exhibits, Deep Forest Green & Spotlights)
    // =========================================================================
    {
      id: 'ex-5-1',
      name: 'Silver Filigree Locket',
      hallId: 'hall-5',
      category: 'Protected Vault Relic',
      image: 'assets/museum/hall5-velvet-locket.svg',
      attribution: 'Museum Vault Study (CC0)',
      plaqueText: 'Catalog No. 501 — Twin-Chamber Sterling Locket',
      description:
        'Illuminated by a single amber beam inside deep emerald velvet, this silver locket safeguards the small truths kept closest to the heart.',
      facts: [
        'Hand-chased border engraving protects an interior miniature compartment.',
        'Spotlight intensity adjusts softly within the Hall of Secrets.'
      ],
      arrangement: {
        type: 'glass-case',
        x: -11.4,
        y: 0,
        z: -40.4,
        rotY: Math.PI / 2,
        artifactKind: 'locket',
        triggerRadius: 2.5
      },
      quizEnabled: false,
      questionId: null
    },
    {
      id: 'ex-5-2',
      name: 'Stained Emerald Night Lantern',
      hallId: 'hall-5',
      category: 'Illuminated Artifact',
      image: 'assets/museum/hall5-lantern-glass.svg',
      attribution: 'Museum Vault Study (CC0)',
      plaqueText: 'Catalog No. 502 — Warm Glass & Patinated Brass',
      description:
        'A quiet sanctuary lantern throwing steady warm light against forest-green walls, symbolizing reassurance during late-night talks.',
      facts: [
        'Cast bronze cap vents warmth toward the high vaulted ceiling.',
        'Often paired by curators with the Whisper Seal puzzle.'
      ],
      arrangement: {
        type: 'pedestal',
        x: -19.2,
        y: 0,
        z: -37.0,
        rotY: 0,
        artifactKind: 'lantern',
        triggerRadius: 2.5
      },
      quizEnabled: true,
      questionId: 'q-5-1'
    },
    {
      id: 'ex-5-3',
      name: 'Cipher Dial of Private Promises',
      hallId: 'hall-5',
      category: 'Esoteric Museum Plate',
      image: 'assets/museum/hall5-coded-cipher.svg',
      attribution: 'Museum Vault Study (CC0)',
      plaqueText: 'Catalog No. 503 — Concentric Brass & Emerald Enamel',
      description:
        'Concentric rings engraved with quiet promises — readable only to the two people who already share the same key.',
      facts: [
        'Eight radial spokes align cleanly when the center disk is turned home.'
      ],
      arrangement: {
        type: 'frame',
        x: -25.4,
        y: 2.35,
        z: -40.4,
        rotY: Math.PI / 2,
        width: 2.3,
        height: 1.75,
        triggerOffset: { x: 2.2, z: 0 },
        triggerRadius: 2.5
      },
      quizEnabled: false,
      questionId: null
    },

    // =========================================================================
    // HALL 6 — THE FINAL EXHIBITION (5 Exhibits, Champagne Ivory & Radiance)
    // =========================================================================
    {
      id: 'ex-6-1',
      name: 'Solstice in Champagne Gold',
      hallId: 'hall-6',
      category: 'Luminous Sanctuary Canvas',
      image: 'assets/museum/hall6-golden-hour.svg',
      attribution: 'Original Exhibition Masterwork (CC0)',
      plaqueText: 'Catalog No. 601 — Horizon of Warm Radiance',
      description:
        'Glowing with pale champagne light, this final landscape anticipates every tomorrow still waiting past the museum doors.',
      facts: [
        'Champagne leaf highlights catch the ambient gallery chandeliers.'
      ],
      arrangement: {
        type: 'frame',
        x: 11.2,
        y: 2.35,
        z: -33.75,
        rotY: Math.PI,
        width: 2.4,
        height: 1.8,
        triggerOffset: { x: 0, z: -2.0 },
        triggerRadius: 2.5
      },
      quizEnabled: false,
      questionId: null
    },
    {
      id: 'ex-6-2',
      name: 'Twin Candelabra Study',
      hallId: 'hall-6',
      category: 'Gilded Gallery Object',
      image: 'assets/museum/hall6-twin-flames.svg',
      attribution: 'Original Exhibition Study (CC0)',
      plaqueText: 'Catalog No. 602 — Paired Wax & Gilded Base',
      description:
        'Two warm flames side by side upon an antique gold base, neither dimming the other, sharing one bright circle of light.',
      facts: [
        'A recurring motif throughout the Final Exhibition and Secret Sanctuary.'
      ],
      arrangement: {
        type: 'pedestal',
        x: 10.8,
        y: 0,
        z: -43.5,
        rotY: Math.PI / 5,
        artifactKind: 'candelabra',
        triggerRadius: 2.5
      },
      quizEnabled: true,
      questionId: 'q-6-1'
    },
    {
      id: 'ex-6-3',
      name: 'The Crest of Devotion',
      hallId: 'hall-6',
      category: 'Commemorative Medallion',
      image: 'assets/museum/hall6-laurel-crest.svg',
      attribution: 'Original Exhibition Plate (CC0)',
      plaqueText: 'Catalog No. 603 — Crimson Enamel & Gold Laurel',
      description:
        'Framed by hand-painted gold laurel leaves, this crimson centerpiece honors patience, kindness, and steady devotion.',
      facts: [
        'Mounted along the grand eastern showcase wall in champagne gilt molding.'
      ],
      arrangement: {
        type: 'frame',
        x: 25.4,
        y: 2.35,
        z: -40.4,
        rotY: -Math.PI / 2,
        width: 2.4,
        height: 1.8,
        triggerOffset: { x: -2.2, z: 0 },
        triggerRadius: 2.5
      },
      quizEnabled: false,
      questionId: null
    },
    {
      id: 'ex-6-4',
      name: 'Threshold of Home',
      hallId: 'hall-6',
      category: 'Architectural Relief Study',
      image: 'assets/museum/hall6-archway-keys.svg',
      attribution: 'Original Exhibition Plate (CC0)',
      plaqueText: 'Catalog No. 604 — Golden Portal',
      description:
        'A miniature study of an open sunlit archway, reminding visitors that home is less a latitude and more the person waiting within.',
      facts: [
        'Placed along the far southern showcase of the Final Exhibition.'
      ],
      arrangement: {
        type: 'frame',
        x: 20.5,
        y: 2.35,
        z: -47.05,
        rotY: 0,
        width: 2.3,
        height: 1.75,
        triggerOffset: { x: 0, z: 2.1 },
        triggerRadius: 2.5
      },
      quizEnabled: false,
      questionId: null
    },
    {
      id: 'ex-6-5',
      name: 'The Endless Interlace Sculpture',
      hallId: 'hall-6',
      category: 'Master Centerpiece Sculpture',
      image: 'assets/museum/hall6-eternal-knot.svg',
      attribution: 'Museum Signature Centerpiece (CC0)',
      plaqueText: 'Catalog No. 605 — Ribbon of Continuity',
      description:
        'At the heart of the Final Exhibition stands a continuous golden ribbon sculpture — having neither sharp corner nor abrupt end.',
      facts: [
        'Carved in unbroken figure-eight symmetry under the skylight.',
        'Final challenge guardian before the North Sanctum doors.'
      ],
      arrangement: {
        type: 'glass-case',
        x: 18.2,
        y: 0,
        z: -40.4,
        rotY: -Math.PI / 4,
        artifactKind: 'infinity-knot',
        triggerRadius: 2.6
      },
      quizEnabled: true,
      questionId: 'q-6-2'
    },
    // =========================================================================
    // HALL 8 — THE MEDICAL KNOWLEDGE HALL (4 Curated Inspection Plates, No Quiz)
    // =========================================================================
    {
      id: 'ex-8-1',
      name: 'Plate I — Thoracic & Coronary Anatomy',
      hallId: 'hall-8',
      category: 'NMC CBME Anatomy Folio',
      image: 'assets/museum/med-anatomy-plate.svg',
      attribution: 'Medical Knowledge Hall Archival Collection',
      plaqueText: 'Folio M-101 — Mediastinum & Coronary Circulation',
      description:
        'An ivory academic study mapping the thoracic rib cage, tracheobronchial bifurcation, and anterior interventricular (LAD) coronary anatomy.',
      facts: [
        'Right coronary artery supplies inferior myocardium (II, III, aVF) in ~80% of individuals.',
        'Foundational surface landmarks anchor emergency pericardiocentesis and needle decompression.'
      ],
      arrangement: {
        type: 'frame',
        x: 11.4,
        y: 2.35,
        z: -58.4,
        rotY: 0,
        width: 2.4,
        height: 1.75,
        triggerOffset: { x: 0, z: 2.0 },
        triggerRadius: 2.5
      },
      quizEnabled: false,
      questionId: null
    },
    {
      id: 'ex-8-2',
      name: 'Plate II — Wiggers Cardiac Cycle & ECG',
      hallId: 'hall-8',
      category: 'Physiology Archival Chart',
      image: 'assets/museum/med-physiology-diagram.svg',
      attribution: 'Medical Knowledge Hall Archival Collection',
      plaqueText: 'Folio M-102 — Pressure-Volume Hemodynamics',
      description:
        'Synchronized aortic, left ventricular, jugular venous a-c-v curves, and Lead II electrocardiogram illustrating electrical-mechanical coupling.',
      facts: [
        'S1 aligns cleanly with mitral/tricuspid closure right after the QRS peak.',
        'The dicrotic notch marks sudden aortic valve closure as systole transitions into isovolumic relaxation.'
      ],
      arrangement: {
        type: 'frame',
        x: 20.6,
        y: 2.35,
        z: -58.4,
        rotY: 0,
        width: 2.4,
        height: 1.75,
        triggerOffset: { x: 0, z: 2.0 },
        triggerRadius: 2.5
      },
      quizEnabled: false,
      questionId: null
    },
    {
      id: 'ex-8-3',
      name: 'Plate III — Lineage of Healing',
      hallId: 'hall-8',
      category: 'History of Indian & Global Medicine',
      image: 'assets/museum/med-history-physicians.svg',
      attribution: 'Medical Knowledge Hall Archival Collection',
      plaqueText: 'Folio M-103 — From Sushruta & Charaka to Evidence-Based Care',
      description:
        'Honoring ancient surgical reconstructive wisdom, bedside clinical observation, immunization science, and modern clinical competency.',
      facts: [
        'Sushruta Samhita detailed reconstructive forehead-flap rhinoplasty millennia ago in ancient India.',
        'William Osler anchored bedside ward teaching as the heart of modern medical training.'
      ],
      arrangement: {
        type: 'frame',
        x: 25.4,
        y: 2.35,
        z: -53.2,
        rotY: -Math.PI / 2,
        width: 2.5,
        height: 1.8,
        triggerOffset: { x: -2.2, z: 0 },
        triggerRadius: 2.5
      },
      quizEnabled: false,
      questionId: null
    },
    {
      id: 'ex-8-4',
      name: 'Cabinet of Clinical & Pathology Optics',
      hallId: 'hall-8',
      category: 'Diagnostic Instruments Showcase',
      image: 'assets/museum/med-instruments-study.svg',
      attribution: 'Medical Knowledge Hall Archival Collection',
      plaqueText: 'Folio M-104 — Auscultation, Microscopy & Examination',
      description:
        'Glass academic cabinet preserving the classical stethoscope, brass monocular microscope, percussion hammer, and sphygmomanometer.',
      facts: [
        'Laennec acoustic stethoscopes transformed noninvasive cardiopulmonary localization in 1816.',
        'Proceed directly to the nearby Examination Lectern anytime to launch subject-wise or mixed MBBS mock exams.'
      ],
      arrangement: {
        type: 'glass-case',
        x: 21.8,
        y: 0,
        z: -50.2,
        rotY: Math.PI,
        artifactKind: 'medical-scope',
        triggerOffset: { x: 0, z: -2.1 },
        triggerRadius: 2.5
      },
      quizEnabled: false,
      questionId: null
    }
  ];

  /**
   * Connected architectural waypoint graph for collision-free autonomous walking
   * between Entrance, Reception, Concourse, all 7 Halls, Exhibits, & Exit.
   */
  const GRAPH_NODES = {
    EXT_OUT: { x: 0, z: 14.5 },
    ENT: { x: 0, z: 6.2, yaw: 0 },
    N0: { x: 0, z: -2.0 },
    C1: { x: 0, z: -11.3 },
    C2: { x: 0, z: -25.8 },
    C3: { x: 0, z: -40.4 },
    C4: { x: 0, z: -52.8 },
    SANCTUM_DOOR: { x: 0, z: -56.2 },
    SANCTUM: { x: 0, z: -64.8, yaw: 0 },
    'hall-1': { x: -8.5, z: -11.3, yaw: Math.PI / 2 },
    'hall-2': { x: 8.5, z: -11.3, yaw: -Math.PI / 2 },
    'hall-3': { x: -7.8, z: -25.8, yaw: Math.PI / 2 },
    'hall-4': { x: 8.5, z: -25.8, yaw: -Math.PI / 2 },
    'hall-5': { x: -8.2, z: -40.4, yaw: Math.PI / 2 },
    'hall-6': { x: 8.5, z: -40.4, yaw: -Math.PI / 2 },
    'hall-7': { x: -10.5, z: -52.8, yaw: Math.PI / 2 },
    'hall-8': { x: 10.5, z: -52.8, yaw: -Math.PI / 2 }
  };

  const HALL_SPINE_ANCHOR = {
    reception: 'ENT',
    exterior: 'EXT_OUT',
    concourse: 'C1',
    sanctuary: 'C4',
    'hall-1': 'C1',
    'hall-2': 'C1',
    'hall-3': 'C2',
    'hall-4': 'C2',
    'hall-5': 'C3',
    'hall-6': 'C3',
    'hall-7': 'C4',
    'hall-8': 'C4'
  };

  const SPINE_SEQUENCE = ['ENT', 'N0', 'C1', 'C2', 'C3', 'C4'];

  const EXHIBIT_ROUTES = {
    'ex-1-1': { hall: 'hall-1', via: [{ x: -13.2, z: -8.2 }], stand: { x: -22.6, z: -8.2 } },
    'ex-1-2': { hall: 'hall-1', via: [], stand: { x: -13.8, z: -11.3 } },
    'ex-1-3': { hall: 'hall-1', via: [], stand: { x: -10.5, z: -8.6 } },
    'ex-1-4': { hall: 'hall-1', via: [{ x: -13.2, z: -8.2 }], stand: { x: -20.5, z: -6.75 } },

    'ex-2-1': { hall: 'hall-2', via: [], stand: { x: 10.6, z: -6.85 } },
    'ex-2-2': { hall: 'hall-2', via: [{ x: 12.5, z: -8.6 }], stand: { x: 23.3, z: -8.6 } },
    'ex-2-3': { hall: 'hall-2', via: [{ x: 12.5, z: -14.2 }], stand: { x: 23.3, z: -14.2 } },
    'ex-2-4': { hall: 'hall-2', via: [{ x: 12.5, z: -15.2 }], stand: { x: 20.8, z: -15.75 } },
    'ex-2-5': { hall: 'hall-2', via: [], stand: { x: 13.8, z: -11.3 } },

    'ex-3-1': { hall: 'hall-3', via: [], stand: { x: -8.6, z: -25.8 } },
    'ex-3-2': { hall: 'hall-3', via: [{ x: -7.8, z: -22.2 }], stand: { x: -17.3, z: -22.2 } },
    'ex-3-3': { hall: 'hall-3', via: [{ x: -7.8, z: -29.4 }], stand: { x: -17.3, z: -29.4 } },

    'ex-4-1': { hall: 'hall-4', via: [], stand: { x: 11.4, z: -24.0 } },
    'ex-4-2': { hall: 'hall-4', via: [{ x: 14.8, z: -25.8 }, { x: 14.8, z: -22.2 }], stand: { x: 17.8, z: -22.2 } },
    'ex-4-3': { hall: 'hall-4', via: [], stand: { x: 11.4, z: -27.5 } },
    'ex-4-4': { hall: 'hall-4', via: [{ x: 15.5, z: -25.8 }], stand: { x: 23.2, z: -25.8 } },

    'ex-5-1': { hall: 'hall-5', via: [], stand: { x: -9.5, z: -40.4 } },
    'ex-5-2': { hall: 'hall-5', via: [{ x: -8.2, z: -37.0 }], stand: { x: -17.3, z: -37.0 } },
    'ex-5-3': { hall: 'hall-5', via: [{ x: -8.2, z: -43.6 }, { x: -23.2, z: -43.6 }], stand: { x: -23.2, z: -40.4 } },

    'ex-6-1': { hall: 'hall-6', via: [], stand: { x: 11.2, z: -35.75 } },
    'ex-6-2': { hall: 'hall-6', via: [], stand: { x: 10.8, z: -41.7 } },
    'ex-6-3': { hall: 'hall-6', via: [{ x: 14.2, z: -37.2 }, { x: 22.5, z: -37.2 }], stand: { x: 23.2, z: -40.4 } },
    'ex-6-4': { hall: 'hall-6', via: [{ x: 14.2, z: -40.4 }, { x: 14.2, z: -44.8 }], stand: { x: 20.5, z: -44.95 } },
    'ex-6-5': { hall: 'hall-6', via: [{ x: 13.8, z: -40.4 }], stand: { x: 16.3, z: -40.4 } },

    'ex-8-1': { hall: 'hall-8', via: [{ x: 11.4, z: -55.4 }], stand: { x: 11.4, z: -56.4 } },
    'ex-8-2': { hall: 'hall-8', via: [{ x: 11.4, z: -55.8 }, { x: 20.6, z: -55.8 }], stand: { x: 20.6, z: -56.4 } },
    'ex-8-3': { hall: 'hall-8', via: [{ x: 12.2, z: -55.6 }, { x: 23.0, z: -55.6 }], stand: { x: 23.2, z: -53.2 } },
    'ex-8-4': { hall: 'hall-8', via: [{ x: 12.2, z: -50.4 }], stand: { x: 21.8, z: -52.3 } }
  };

  function getSpineAnchorForZ(z) {
    if (z > 2.5) return 'ENT';
    if (z > -6.5) return 'N0';
    if (z > -18.5) return 'C1';
    if (z > -33.0) return 'C2';
    if (z > -47.0) return 'C3';
    return 'C4';
  }

  function findClosestExhibitRoute(x, z, hallId) {
    let best = null;
    let bestDist = Infinity;
    Object.keys(EXHIBIT_ROUTES).forEach((exId) => {
      const r = EXHIBIT_ROUTES[exId];
      if (r.hall !== hallId) return;
      const d = Math.hypot(x - r.stand.x, z - r.stand.z);
      if (d < bestDist) {
        bestDist = d;
        best = r;
      }
    });
    return best;
  }

  function pushSpinePath(points, fromNodeId, toNodeId) {
    const i0 = SPINE_SEQUENCE.indexOf(fromNodeId);
    const i1 = SPINE_SEQUENCE.indexOf(toNodeId);
    if (i0 < 0 || i1 < 0) return;
    const step = i0 <= i1 ? 1 : -1;
    for (let i = i0; step > 0 ? i <= i1 : i >= i1; i += step) {
      const n = GRAPH_NODES[SPINE_SEQUENCE[i]];
      points.push({ x: n.x, z: n.z });
    }
  }

  function appendSafeExitToHallHub(points, fromPos, zone) {
    if (!zone.startsWith('hall-')) return;
    const hub = GRAPH_NODES[zone];
    if (!hub) return;

    // If standing near a known showcase station, backtrack its obstacle-free via lane (even when via is empty)
    const nearRoute = findClosestExhibitRoute(fromPos.x, fromPos.z, zone);
    if (nearRoute && Math.hypot(fromPos.x - nearRoute.stand.x, fromPos.z - nearRoute.stand.z) < 3.6) {
      for (let i = nearRoute.via.length - 1; i >= 0; i--) {
        points.push({ x: nearRoute.via[i].x, z: nearRoute.via[i].z });
      }
    } else if (Math.hypot(fromPos.x - hub.x, fromPos.z - hub.z) > 2.2) {
      // Skirt along upper/lower open aisle (away from central pedestals) before returning to hub
      const h = museumHalls.find((item) => item.id === zone);
      if (h) {
        const midZ = (h.bounds.minZ + h.bounds.maxZ) * 0.5;
        const safeZ = fromPos.z >= midZ ? midZ + 3.2 : midZ - 3.2;
        if (Math.abs(fromPos.z - midZ) < 1.8 && Math.abs(fromPos.x) > Math.abs(hub.x) + 1.5) {
          points.push({ x: fromPos.x, z: safeZ });
          points.push({ x: hub.x, z: safeZ });
        }
      }
    }
    points.push({ x: hub.x, z: hub.z });
  }

  function compactWaypoints(points, startPos) {
    const out = [];
    let prevX = startPos.x;
    let prevZ = startPos.z;
    points.forEach((pt) => {
      if (Math.hypot(pt.x - prevX, pt.z - prevZ) > 0.25) {
        out.push({ x: pt.x, z: pt.z });
        prevX = pt.x;
        prevZ = pt.z;
      }
    });
    return out;
  }

  const MuseumNavigation = {
    getHallArrival(hallId) {
      const h = museumHalls.find((item) => item.id === hallId);
      return (h && h.arrivalPoint) || GRAPH_NODES[hallId] || GRAPH_NODES.ENT;
    },

    getPathToEntry(fromPos, currentZone) {
      const pts = [];
      if (currentZone === 'exterior') {
        pts.push({ x: 0, z: 12.5 });
        pts.push({ x: GRAPH_NODES.ENT.x, z: GRAPH_NODES.ENT.z });
      } else if (currentZone === 'sanctuary') {
        pts.push({ x: 0, z: -56.2 });
        pushSpinePath(pts, 'C4', 'ENT');
      } else if (currentZone.startsWith('hall-')) {
        appendSafeExitToHallHub(pts, fromPos, currentZone);
        pushSpinePath(pts, HALL_SPINE_ANCHOR[currentZone], 'ENT');
      } else if (currentZone === 'concourse') {
        pushSpinePath(pts, getSpineAnchorForZ(fromPos.z), 'ENT');
      } else {
        pts.push({ x: GRAPH_NODES.ENT.x, z: GRAPH_NODES.ENT.z });
      }
      return {
        waypoints: compactWaypoints(pts, fromPos),
        lookYaw: 0
      };
    },

    getPathToHall(fromPos, currentZone, targetHallId) {
      const targetHub = GRAPH_NODES[targetHallId];
      if (!targetHub) return { waypoints: [], lookYaw: 0 };
      const targetAnchor = HALL_SPINE_ANCHOR[targetHallId];
      const pts = [];

      if (currentZone === targetHallId) {
        appendSafeExitToHallHub(pts, fromPos, targetHallId);
      } else {
        let fromAnchor = 'ENT';
        if (currentZone === 'exterior') {
          pts.push({ x: 0, z: 12.5 });
          pts.push({ x: 0, z: 6.2 });
          fromAnchor = 'ENT';
        } else if (currentZone === 'sanctuary') {
          pts.push({ x: 0, z: -56.2 });
          fromAnchor = 'C4';
        } else if (currentZone.startsWith('hall-')) {
          appendSafeExitToHallHub(pts, fromPos, currentZone);
          fromAnchor = HALL_SPINE_ANCHOR[currentZone];
        } else if (currentZone === 'concourse') {
          fromAnchor = getSpineAnchorForZ(fromPos.z);
        }
        pushSpinePath(pts, fromAnchor, targetAnchor);
        pts.push({ x: targetHub.x, z: targetHub.z });
      }

      return {
        waypoints: compactWaypoints(pts, fromPos),
        lookYaw: targetHub.yaw || 0
      };
    },

    getPathToExhibit(fromPos, currentZone, exhibitId) {
      const ex = museumExhibits.find((item) => item.id === exhibitId);
      const route = EXHIBIT_ROUTES[exhibitId];
      if (!ex || !route) return { waypoints: [], lookYaw: 0 };

      const base = this.getPathToHall(fromPos, currentZone, route.hall);
      const pts = base.waypoints.slice();

      // If starting already inside the same hall near its hub, route cleanly from hub -> via -> stand
      route.via.forEach((v) => pts.push({ x: v.x, z: v.z }));
      pts.push({ x: route.stand.x, z: route.stand.z });

      const dx = ex.arrangement.x - route.stand.x;
      const dz = ex.arrangement.z - route.stand.z;
      const lookYaw = Math.atan2(-dx, -dz);

      return {
        waypoints: compactWaypoints(pts, fromPos),
        lookYaw
      };
    },

    getPathToExit(fromPos, currentZone) {
      const pts = [];
      let fromAnchor = 'ENT';
      if (currentZone === 'exterior') {
        pts.push({ x: 0, z: 12.5 });
        pts.push({ x: 0, z: 6.2 });
        fromAnchor = 'ENT';
      } else if (currentZone === 'sanctuary') {
        pts.push({ x: GRAPH_NODES.SANCTUM.x, z: GRAPH_NODES.SANCTUM.z });
        return { waypoints: compactWaypoints(pts, fromPos), lookYaw: 0 };
      } else if (currentZone.startsWith('hall-')) {
        appendSafeExitToHallHub(pts, fromPos, currentZone);
        fromAnchor = HALL_SPINE_ANCHOR[currentZone];
      } else if (currentZone === 'concourse') {
        fromAnchor = getSpineAnchorForZ(fromPos.z);
      }
      pushSpinePath(pts, fromAnchor, 'C4');
      pts.push({ x: GRAPH_NODES.SANCTUM_DOOR.x, z: GRAPH_NODES.SANCTUM_DOOR.z });
      pts.push({ x: GRAPH_NODES.SANCTUM.x, z: GRAPH_NODES.SANCTUM.z });

      return {
        waypoints: compactWaypoints(pts, fromPos),
        lookYaw: 0
      };
    }
  };

  global.museumLayout = museumLayout;
  global.museumHalls = museumHalls;
  global.museumExhibits = museumExhibits;
  global.MuseumNavigation = MuseumNavigation;
})(typeof window !== 'undefined' ? window : globalThis);
