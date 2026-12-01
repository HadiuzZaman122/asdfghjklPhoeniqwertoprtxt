/**
 * MUSEUM QUIZ CHALLENGES & SECRET SANCTUARY ENDING CONFIGURATION
 * -----------------------------------------------------------------------------
 * Edit this file to customize museum challenges, add or remove text/image
 * questions, adjust answer options (any number >= 2), or update the Secret
 * Sanctuary final question, handwritten letter, and slideshow images.
 *
 * Supported Question Fields:
 *   id                    Unique question ID
 *   type                  'text' (default, no image) or 'image' (renders `image`)
 *   image                 Relative asset path when type === 'image' (optional for 'text')
 *   hall                  Hall ID ('hall-1'..'hall-6')
 *   exhibit               Target exhibit ID (when lockedToExhibit !== false, stays on this exhibit;
 *                         when lockedToExhibit === false, may bind to compatible exhibits in that hall
 *                         during new-visit randomization without breaking exhibit context)
 *   lockedToExhibit       Boolean (default true when referencing specific exhibit details)
 *   question              Prompt text shown in Quiz modal
 *   options               Array of answer choices (flexible option count)
 *   correctAnswer         Zero-based index of the correct option inside `options`
 *   explanation           Shown on wrong selection (with retry) or completion
 *
 * All placeholder trivia and letter paragraphs below are fictional templates —
 * replace them anytime with your own personal questions, letter, and photos.
 */
(function (global) {
  'use strict';

  const museumQuestions = [
    // Hall 1 — 2 pinned text questions + 1 flexible image-based question
    {
      id: 'q-1-1',
      type: 'text',
      hall: 'hall-1',
      exhibit: 'ex-1-1',
      lockedToExhibit: true,
      question: 'When Was Our First Conversation Started?',
      options: [
        '5th March-26',
        '15th March-26',
        '24th March-26',
        '25th March-26'
      ],
      correctAnswer: 0,
      explanation: 'Think carefully!'
    },
    {
      id: 'q-1-2',
      type: 'text',
      hall: 'hall-1',
      exhibit: 'ex-1-1',
      lockedToExhibit: true,
      question: 'When Did We Talk Again?',
      options: [
        '23rd March-26',
        '25th March-26',
        '26th March-26',
        '28th March-26'
      ],
      correctAnswer: 1,
      explanation: 'Try to remember our next conversation.'
    },
    {
      id: 'q-1-3',
      type: 'text',
      hall: 'hall-1',
      exhibit: 'ex-1-1',
      lockedToExhibit: true,
      question: 'What Is Our Proposal Date?',
      options: [
        '2nd April-26',
        '3rd April-26',
        '4th April-26',
        '6th April-26'
      ],
      correctAnswer: 2,
      explanation: 'A special day worth remembering.'
    },

    // Hall 2 — 2 pinned text questions
    {
      id: 'q-2-1',
      type: 'text',
      hall: 'hall-2',
      exhibit: 'ex-2-1',
      lockedToExhibit: true,
      question: 'When Was Our First Video Call?',
      options: [
        '4th April-26',
        '6th April-26',
        '8th April-26',
        '10th April-26'
      ],
      correctAnswer: 1,
      explanation:
        'Some moments are easier to remember when you close your eyes.'
    },
    {
      id: 'q-2-2',
      type: 'text',
      hall: 'hall-2',
      exhibit: 'ex-2-1',
      lockedToExhibit: true,
      question: 'When Did We First Meet?',
      options: [
        '25th June-26',
        '26th June-26',
        '27th June-26',
        '29th June-26'
      ],
      correctAnswer: 2,
      explanation:
        'A day that turned our virtual connection into a real memory.'
    },

    // Hall 3 — 1 pinned text question + 1 flexible image-based question
    {
      id: 'q-3-1',
      type: 'text',
      hall: 'hall-3',
      exhibit: 'ex-3-1',
      lockedToExhibit: true,
      question:
        '[Placeholder Question 5] Why are small keepsakes like the Engraved Pocket Timepiece kept inside the Hall of Little Things?',
      options: [
        'Because everyday thoughtful moments hold the truest weight',
        'Because larger frames ran out of wall hooks',
        'Because watches are only decorative'
      ],
      correctAnswer: 0,
      explanation:
        'The Hall of Little Things celebrates how ordinary, thoughtful details quietly anchor affection.'
    },
    {
      id: 'q-img-2',
      type: 'image',
      image: 'D:/Her/assets/museum/h3-q1.jpeg',
      hall: 'hall-3',
      exhibit: 'ex-3-2',
      lockedToExhibit: false,
      question:
        'Looking At THIS Picture What do You Recall?',
      options: [
        'Even if we fail , It Does not Mean We Lose!',
        'I Was Sad',
        'I Was Happy as I Was Partying!'
      ],
      correctAnswer: 0,
      explanation:
        'Remember The Date 1st October-26?'
    },

    // Hall 4 — 2 pinned text questions
    {
      id: 'q-4-1',
      type: 'text',
      hall: 'hall-4',
      exhibit: 'ex-4-1',
      lockedToExhibit: true,
      question:
        '[Placeholder Question 6] On the Celestial Alignment Chart, what do the gilded star markers commemorate?',
      options: [
        'Ordinary evenings remembered as bright constellations',
        'Daily tide tables for cargo ships',
        'Ancient agricultural harvest seasons',
        'Clockwork factory shift rotations'
      ],
      correctAnswer: 0,
      explanation:
        'Under the Timeline Gallery canopy, shared nights turn into fixed constellations in memory.'
    },
    {
      id: 'q-4-2',
      type: 'text',
      hall: 'hall-4',
      exhibit: 'ex-4-3',
      lockedToExhibit: true,
      question:
        '[Placeholder Question 7] On the Chronicle of Four Seasons display, what connects Chapters I through IV?',
      options: [
        'One continuous bronze ribbon symbolizing steady trust across seasons',
        'Separate disconnected pages torn apart'
      ],
      correctAnswer: 0,
      explanation:
        'Each medallion rests along one continuous bronze ribbon showing growth through every season.'
    },

    // Hall 5 — 1 pinned text question + 1 flexible image-based question
    {
      id: 'q-5-1',
      type: 'text',
      hall: 'hall-5',
      exhibit: 'ex-5-2',
      lockedToExhibit: true,
      question:
        '[Placeholder Question 8] What does the Stained Emerald Night Lantern symbolize inside the quiet Hall of Secrets?',
      options: [
        'Reassurance that stays steady through late-night honesty',
        'A warning signal for museum closing hours',
        'Cold fluorescent laboratory lighting'
      ],
      correctAnswer: 0,
      explanation:
        'The lantern glows calmly inside the emerald vault as an emblem of steady trust and reassurance.'
    },
    {
      id: 'q-img-3',
      type: 'image',
      image: 'assets/museum/hall5-velvet-locket.svg',
      hall: 'hall-5',
      exhibit: 'ex-5-1',
      lockedToExhibit: false,
      question:
        '[Placeholder Image Question 3] Examine this vault relic closely. What shape frames the golden clasp at its center?',
      options: [
        'A twin-chamber silver heart silhouette',
        'A square brass astrolabe box',
        'A tall iron lighthouse spire'
      ],
      correctAnswer: 0,
      explanation:
        'Crafted with fine border filigree, the silver heart locket holds a warm golden jewel at its center.'
    },

    // Hall 6 — 2 pinned text questions
    {
      id: 'q-6-1',
      type: 'text',
      hall: 'hall-6',
      exhibit: 'ex-6-2',
      lockedToExhibit: true,
      question:
        '[Placeholder Question 9] Why do the Twin Candelabra Study flames stand beside one another on the same gilded pedestal?',
      options: [
        'Two lights sharing one brightness without dimming each other',
        'To compete for the taller wax candle',
        'To illuminate only separate corners',
        'To keep the pedestal heavier'
      ],
      correctAnswer: 0,
      explanation:
        'Side by side on the same golden base, neither flame dims the other — together they cast one warmer circle.'
    },
    {
      id: 'q-6-2',
      type: 'text',
      hall: 'hall-6',
      exhibit: 'ex-6-5',
      lockedToExhibit: true,
      question:
        '[Placeholder Question 10] At the center of the Final Exhibition stands the Endless Interlace Sculpture. What truth completes this exhibition?',
      options: [
        'Every road explored here leads gracefully toward tomorrow together',
        'History ends as soon as the doors swing shut',
        'Only old stories deserve preservation'
      ],
      correctAnswer: 0,
      explanation:
        'The unbroken ribbon reminds every visitor that the finest chapters are still unfolding ahead.'
    }
  ];

  /**
   * Configurable final relationship question inside the Secret Romantic Room.
   * Always remains at the end of the museum journey (never mixed into hall quizzes).
   * Supports optional `type: 'image'` & `image: '...'` too.
   */
  const museumFinalQuestion = {
    id: 'final-sanctuary-q',
    type: 'text',
    keepOptionOrder: true,
    title: 'Before Opening the Sealed Letter',
    question:
      '[Placeholder Final Question] Looking back through all six halls and every quiet chapter between them — how does this story continue from here?',
    options: [
      'Hand in hand, writing every next chapter together',
      'Always choosing patience, laughter, and each other',
      'Both — today, tomorrow, and every season after'
    ],
    acceptedAnswers: [0, 1, 2],
    closingNote:
      'Every answer from the heart opens the final keepsake waiting for you.'
  };

  /**
   * Secret Sanctuary Letter, Slideshow & Final Screen Configuration.
   * Replace letter lines and `slides` image paths freely.
   */
  const museumEndingConfig = {
    letterHeading: 'My Dearest,',
    letterPlaceholderNote:
      'Placeholder handwritten letter — replace the paragraphs below in museum-quiz.js with your own heartfelt words.',
    letterParagraphs: [
      'Every hall you walked through today holds just a small sketch of what it feels like to share life beside you.',
      'Even in quiet rooms filled with gold frames and stone arches, the brightest detail has always been the warmth you bring into ordinary days.',
      'Thank you for every patient smile, every shared silence, and every tomorrow I get to walk into with you.',
      'This little museum may end beyond the last archway, yet our favorite chapter has only just begun.'
    ],
    letterSignature: 'Forever yours',
    slides: [
      {
        src: 'assets/museum/slide-01-candlelight.svg',
        caption: 'Sanctuary of Warm Light',
        subcaption: '[Placeholder Plate I — Replace with a meaningful photograph path]'
      },
      {
        src: 'assets/museum/slide-02-starlit-balcony.svg',
        caption: 'Beneath One Night Sky',
        subcaption: '[Placeholder Plate II — Replace with a meaningful photograph path]'
      },
      {
        src: 'assets/museum/slide-03-blooming-conservatory.svg',
        caption: 'Roses of Quiet Mornings',
        subcaption: '[Placeholder Plate III — Replace with a meaningful photograph path]'
      },
      {
        src: 'assets/museum/slide-04-written-stars.svg',
        caption: 'Forever Begins Here',
        subcaption: '[Placeholder Plate IV — Replace with a meaningful photograph path]'
      }
    ],
    finalScreenTitle: 'I LOVE YOU',
    finalScreenSubtitle: 'Every hall led straight to this.'
  };

  global.museumQuestions = museumQuestions;
  global.museumFinalQuestion = museumFinalQuestion;
  global.museumEndingConfig = museumEndingConfig;
})(typeof window !== 'undefined' ? window : globalThis);
