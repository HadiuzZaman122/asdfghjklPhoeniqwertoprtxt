/**
 * MUSEUM POINTS, REWARDS & CONGRATULATORY MESSAGES CONFIGURATION
 * -----------------------------------------------------------------------------
 * Central configuration file for all museum points across the seven halls.
 * Adjust point values, difficulty rewards, custom non-MCQ activity points, and
 * celebratory message pools here.
 */
(function (global) {
  'use strict';

  const MCQ_RULES = Object.freeze({
    maxAttempts: 3,
    pointsByAttempt: Object.freeze({
      1: 4,
      2: 2,
      3: 1
    }),
    exhaustedPoints: 0
  });

  const JIGSAW_POINTS_BY_PIECES = Object.freeze({
    9: 5,   // Easy (3x3)
    16: 10, // Medium (4x4)
    25: 15  // Hard (5x5)
  });

  /**
   * Configurable point values for other non-MCQ puzzles or activities.
   * Add activity IDs under `byId` (e.g. { 'puzzle-custom-1': 8 }) or category
   * defaults under `byType`.
   */
  const OTHER_ACTIVITY_POINTS = {
    defaultPoints: 5,
    byType: {
      'regular-puzzle': 5,
      'non-mcq-activity': 5
    },
    byId: {}
  };

  const CELEBRATION_MESSAGES = Object.freeze({
    mcqAttempt1: [
      'BRILLIANT! You got it right on your first try!',
      'PERFECT! Absolutely nailed it!',
      'SPLENDID! Spot-on on your very first try!',
      'OUTSTANDING! Right away on the first attempt!'
    ],
    mcqAttempt2: [
      'WELL DONE! You figured it out!',
      'GREAT JOB! Persistence pays off!',
      'NICE RECOVERY! You found the right answer!',
      'BRAVO! Thoughtful persistence won the day!'
    ],
    mcqAttempt3: [
      'YOU DID IT! The answer is correct!',
      'FINALLY! Victory is yours!',
      'WELL FOUGHT! You got it on your third try!',
      'HURRAH! Completed right on the third attempt!'
    ],
    mcqExhausted: [
      'GOOD TRY! Better luck next time!',
      'CLOSE EFFORT! Take a look at the full explanation below.',
      'ALL THREE ATTEMPTS USED! Here is the answer for your journal.'
    ],
    jigsaw: [
      'PUZZLE COMPLETED!',
      'AMAZING! You brought every piece together!',
      'YOU DID IT! Another puzzle conquered!',
      'MAGNIFICENT! Every keepsake piece is in place!'
    ],
    other: [
      'WONDERFUL! Challenge completed!',
      'ANOTHER VICTORY!',
      'SPLENDID! Activity completed!'
    ]
  });

  function pickFrom(list) {
    if (!Array.isArray(list) || list.length === 0) return 'WELL DONE!';
    return list[Math.floor(Math.random() * list.length)];
  }

  const MuseumPointsConfig = {
    MCQ_RULES,
    JIGSAW_POINTS_BY_PIECES,
    OTHER_ACTIVITY_POINTS,
    CELEBRATION_MESSAGES,

    getMcqPointsForAttempt(attemptNumber) {
      const n = Number(attemptNumber);
      if (n === 1) return MCQ_RULES.pointsByAttempt[1];
      if (n === 2) return MCQ_RULES.pointsByAttempt[2];
      if (n === 3) return MCQ_RULES.pointsByAttempt[3];
      return MCQ_RULES.exhaustedPoints;
    },

    getJigsawPointsForPieces(pieceCount) {
      const count = Number(pieceCount);
      return Object.prototype.hasOwnProperty.call(JIGSAW_POINTS_BY_PIECES, count)
        ? JIGSAW_POINTS_BY_PIECES[count]
        : 0;
    },

    getOtherActivityPoints(activityId, activityType, overridePoints) {
      if (
        activityId &&
        OTHER_ACTIVITY_POINTS.byId &&
        Object.prototype.hasOwnProperty.call(OTHER_ACTIVITY_POINTS.byId, activityId)
      ) {
        return Math.max(0, Number(OTHER_ACTIVITY_POINTS.byId[activityId]) || 0);
      }
      if (
        activityType &&
        OTHER_ACTIVITY_POINTS.byType &&
        Object.prototype.hasOwnProperty.call(OTHER_ACTIVITY_POINTS.byType, activityType)
      ) {
        return Math.max(0, Number(OTHER_ACTIVITY_POINTS.byType[activityType]) || 0);
      }
      if (typeof overridePoints === 'number' && Number.isFinite(overridePoints)) {
        return Math.max(0, overridePoints);
      }
      return Math.max(0, Number(OTHER_ACTIVITY_POINTS.defaultPoints) || 0);
    },

    formatPointsEarned(points) {
      const n = Math.max(0, Number(points) || 0);
      if (n === 0) return '0 POINTS EARNED';
      if (n === 1) return '+1 POINT';
      return `+${n} POINTS`;
    },

    pickCelebrationMessage(kind, attemptNumber) {
      if (kind === 'mcq') {
        const n = Number(attemptNumber);
        if (n === 1) return pickFrom(CELEBRATION_MESSAGES.mcqAttempt1);
        if (n === 2) return pickFrom(CELEBRATION_MESSAGES.mcqAttempt2);
        if (n === 3) return pickFrom(CELEBRATION_MESSAGES.mcqAttempt3);
        return pickFrom(CELEBRATION_MESSAGES.mcqExhausted);
      }
      if (kind === 'mcq-exhausted') {
        return pickFrom(CELEBRATION_MESSAGES.mcqExhausted);
      }
      if (kind === 'jigsaw') {
        return pickFrom(CELEBRATION_MESSAGES.jigsaw);
      }
      return pickFrom(CELEBRATION_MESSAGES.other);
    }
  };

  global.MuseumPointsConfig = MuseumPointsConfig;
})(typeof window !== 'undefined' ? window : globalThis);
