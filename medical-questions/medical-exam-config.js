/**
 * MEDICAL KNOWLEDGE HALL — THREE-TYPE EXAMINATION CONFIGURATION
 * -----------------------------------------------------------------------------
 * Declarative specification for:
 *   1. MCQ Examination           (Subject-Wise MCQ, Year-Wise MCQ)
 *   2. Fill in the Blanks Exam   (Subject-Wise FIB, Year-Wise FIB)
 *   3. MCQ + Fill in the Blanks  (Subject-Wise Combined ONLY)
 *
 * Includes difficulty color metadata, agreement statement, dynamic Year-Wise
 * blueprint computation, and strict dataset sufficiency checks.
 */
(function (global) {
  'use strict';

  const AGREEMENT_STATEMENT =
    'I HAVE READ THE INSTRUCTIONS AND I AGREE TO FOLLOW THE EXAMINATION RULES.';
  const AGREEMENT_BUTTON_LABEL = 'I AGREE AND UNDERSTAND';

  const DIFFICULTY_META = Object.freeze({
    easy: Object.freeze({
      id: 'easy',
      label: 'Easy',
      colorName: 'Green',
      className: 'diff-easy'
    }),
    medium: Object.freeze({
      id: 'medium',
      label: 'Medium',
      colorName: 'Yellow',
      className: 'diff-medium'
    }),
    hard: Object.freeze({
      id: 'hard',
      label: 'Hard',
      colorName: 'Red',
      className: 'diff-hard'
    })
  });

  const EXAM_TYPES = Object.freeze([
    {
      id: 'mcq',
      title: 'MCQ EXAMINATION',
      shortTitle: 'MCQ Exam',
      badge: 'Type I · Multiple Choice',
      description:
        'Standardized single-best-answer Indian CBME MBBS multiple-choice examinations drawn from the 1,341+ verified MCQ dataset.',
      subOptions: ['mcq-subject', 'mcq-year']
    },
    {
      id: 'fill-blanks',
      title: 'FILL IN THE BLANKS EXAMINATION',
      shortTitle: 'Fill in the Blanks',
      badge: 'Type II · Active Recall',
      description:
        'Typed active-recall clinical and basic-science fill-in-the-blank assessments evaluating exact medical terminology, abbreviations, and synonyms.',
      subOptions: ['fib-subject', 'fib-year']
    },
    {
      id: 'combined',
      title: 'MCQ + FILL IN THE BLANKS EXAMINATION',
      shortTitle: 'Combined Assessment',
      badge: 'Type III · Dual Format',
      description:
        'Integrated Subject-Wise assessment mixing 10 Multiple Choice Questions and 5 Fill in the Blanks seamlessly from both datasets.',
      subOptions: ['combined-subject']
    }
  ]);

  const SUB_OPTIONS = Object.freeze({
    'mcq-subject': {
      id: 'mcq-subject',
      examType: 'mcq',
      examTypeLabel: 'MCQ Examination',
      scope: 'subject',
      label: 'Subject-Wise MCQ',
      shortLabel: 'Subject MCQ',
      selectionHint: 'Select Academic Year and Subject (mixed difficulty automatically applied).',
      totalQuestions: 25,
      mcqCount: 25,
      fibCount: 0,
      durationSeconds: 40 * 60,
      marksPerCorrect: 2,
      marksPerIncorrect: 0,
      marksPerUnanswered: 0,
      maxMarks: 50,
      passingMarks: 25,
      passingPercentage: 50,
      difficultyDistribution: { easy: 10, medium: 8, hard: 7 },
      hasSections: false,
      repetitionWindow: 15,
      requiresFib: false,
      requiresMcq: true
    },
    'mcq-year': {
      id: 'mcq-year',
      examType: 'mcq',
      examTypeLabel: 'MCQ Examination',
      scope: 'year',
      label: 'Year-Wise MCQ',
      shortLabel: 'Year MCQ',
      selectionHint: 'Select Academic Year only — covers all configured subjects divided into sections.',
      totalQuestions: 60,
      mcqCount: 60,
      fibCount: 0,
      durationSeconds: 90 * 60,
      marksPerCorrect: 2,
      marksPerIncorrect: 0,
      marksPerUnanswered: 0,
      maxMarks: 120,
      passingMarks: 60,
      passingPercentage: 50,
      hasSections: true,
      repetitionWindow: 15,
      requiresFib: false,
      requiresMcq: true
    },
    'fib-subject': {
      id: 'fib-subject',
      examType: 'fill-blanks',
      examTypeLabel: 'Fill in the Blanks Examination',
      scope: 'subject',
      label: 'Subject-Wise Fill in the Blanks',
      shortLabel: 'Subject Fill in the Blanks',
      selectionHint: 'Select Academic Year and Subject (mixed difficulty automatically applied).',
      totalQuestions: 15,
      mcqCount: 0,
      fibCount: 15,
      durationSeconds: 30 * 60,
      marksPerCorrect: 2,
      marksPerIncorrect: 0,
      marksPerUnanswered: 0,
      maxMarks: 30,
      passingMarks: 15,
      passingPercentage: 50,
      difficultyDistribution: { easy: 8, medium: 4, hard: 3 },
      hasSections: false,
      repetitionWindow: 15,
      requiresFib: true,
      requiresMcq: false
    },
    'fib-year': {
      id: 'fib-year',
      examType: 'fill-blanks',
      examTypeLabel: 'Fill in the Blanks Examination',
      scope: 'year',
      label: 'Year-Wise Fill in the Blanks',
      shortLabel: 'Year Fill in the Blanks',
      selectionHint: 'Select Academic Year only — distributes 45 questions across all year subjects (50% E / 30% M / 20% H).',
      totalQuestions: 45,
      mcqCount: 0,
      fibCount: 45,
      durationSeconds: 90 * 60,
      marksPerCorrect: 2,
      marksPerIncorrect: 0,
      marksPerUnanswered: 0,
      maxMarks: 90,
      passingMarks: 45,
      passingPercentage: 50,
      hasSections: true,
      totalDifficultyDistribution: { easy: 23, medium: 13, hard: 9 },
      repetitionWindow: 15,
      requiresFib: true,
      requiresMcq: false
    },
    'combined-subject': {
      id: 'combined-subject',
      examType: 'combined',
      examTypeLabel: 'MCQ + Fill in the Blanks Examination',
      scope: 'subject',
      label: 'Subject-Wise Combined Examination',
      shortLabel: 'Combined Subject Exam',
      selectionHint: 'Select Academic Year and Subject ONLY — mixes 10 MCQs + 5 Fill in the Blanks cleanly.',
      totalQuestions: 15,
      mcqCount: 10,
      fibCount: 5,
      durationSeconds: 25 * 60,
      marksPerCorrect: 2,
      marksPerIncorrect: 0,
      marksPerUnanswered: 0,
      maxMarks: 30,
      passingMarks: 15,
      passingPercentage: 50,
      hasSections: false,
      repetitionWindow: 15,
      requiresFib: true,
      requiresMcq: true
    }
  });

  function sectionLetter(index) {
    if (index < 26) return String.fromCharCode(65 + index);
    return `S${index + 1}`;
  }

  /**
   * Computes exact section-by-subject question counts & per-section difficulty
   * counts dynamically for Year-Wise MCQ (60) and Year-Wise Fill in the Blanks (45).
   */
  function buildYearWiseBlueprint(subOptionId, subjects) {
    const cfg = SUB_OPTIONS[subOptionId];
    if (!cfg || !cfg.hasSections || !Array.isArray(subjects) || subjects.length === 0) {
      return [];
    }
    const n = subjects.length;
    const total = cfg.totalQuestions;
    const base = Math.floor(total / n);
    const rem = total % n;

    if (subOptionId === 'mcq-year') {
      return subjects.map((sub, i) => {
        const count = base + (i < rem ? 1 : 0);
        const third = Math.floor(count / 3);
        const r = count % 3;
        const easy = third + (r >= 1 ? 1 : 0);
        const medium = third + (r >= 2 ? 1 : 0);
        const hard = third;
        return {
          sectionIndex: i,
          sectionCode: `Section ${sectionLetter(i)}`,
          sectionTitle: `Section ${sectionLetter(i)} — ${sub.name}`,
          subjectId: sub.id,
          subjectName: sub.name,
          shortCode: sub.shortCode,
          total: count,
          difficulty: { easy, medium, hard }
        };
      });
    }

    if (subOptionId === 'fib-year') {
      // Exact section sizes summing to 45 (e.g. [15,15,15] or [12,11,11,11])
      const sizes = subjects.map((_, i) => base + (i < rem ? 1 : 0));
      const targets = cfg.totalDifficultyDistribution; // { easy: 23, medium: 13, hard: 9 }

      // Proportional ideal per section + Hamilton largest-remainder rounding
      // keeping exact section row sums and exact difficulty column sums
      const diffs = ['easy', 'medium', 'hard'];
      const matrix = sizes.map(() => ({ easy: 0, medium: 0, hard: 0 }));

      // First allocate Hard evenly across sections, then Medium, then Easy fills remainder
      let remHard = targets.hard;
      const baseH = Math.floor(remHard / n);
      for (let i = 0; i < n; i++) {
        matrix[i].hard = Math.min(sizes[i], baseH);
        remHard -= matrix[i].hard;
      }
      for (let i = 0; i < n && remHard > 0; i++) {
        if (matrix[i].hard < sizes[i]) {
          matrix[i].hard += 1;
          remHard -= 1;
        }
      }

      // Medium balanced across sections, favoring sections that didn't get extra Hard/size mismatch
      let remMed = targets.medium;
      const baseM = Math.floor(remMed / n);
      for (let i = 0; i < n; i++) {
        matrix[i].medium = Math.min(sizes[i] - matrix[i].hard, baseM);
        remMed -= matrix[i].medium;
      }
      // Give remaining medium preferentially from the end so extra Easy lands on earlier slightly larger sections cleanly
      for (let i = n - 1; i >= 0 && remMed > 0; i--) {
        if (matrix[i].hard + matrix[i].medium < sizes[i]) {
          matrix[i].medium += 1;
          remMed -= 1;
        }
      }

      // Easy completes each exact section count cleanly (guaranteed sum === targets.easy)
      for (let i = 0; i < n; i++) {
        matrix[i].easy = sizes[i] - matrix[i].hard - matrix[i].medium;
      }

      // Sanity safeguard if sizes were unusually skewed for tiny N
      const easySum = matrix.reduce((acc, m) => acc + m.easy, 0);
      if (easySum !== targets.easy) {
        const baseE = Math.floor(targets.easy / n);
        let rE = targets.easy - baseE * n;
        matrix.forEach((m) => {
          m.easy = baseE + (rE-- > 0 ? 1 : 0);
        });
      }

      return subjects.map((sub, i) => ({
        sectionIndex: i,
        sectionCode: `Section ${sectionLetter(i)}`,
        sectionTitle: `Section ${sectionLetter(i)} — ${sub.name}`,
        subjectId: sub.id,
        subjectName: sub.name,
        shortCode: sub.shortCode,
        total: sizes[i],
        difficulty: diffs.reduce((o, d) => {
          o[d] = matrix[i][d];
          return o;
        }, {})
      }));
    }

    return [];
  }

  function getDifficultyMeta(diffId) {
    return DIFFICULTY_META[diffId] || DIFFICULTY_META.easy;
  }

  function getExamTypes() {
    return EXAM_TYPES.slice();
  }

  function getSubOption(id) {
    return SUB_OPTIONS[id] || null;
  }

  global.MedicalExamConfig = {
    AGREEMENT_STATEMENT,
    AGREEMENT_BUTTON_LABEL,
    DIFFICULTY_META,
    EXAM_TYPES,
    SUB_OPTIONS,
    getDifficultyMeta,
    getExamTypes,
    getSubOption,
    buildYearWiseBlueprint
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.MedicalExamConfig;
  }
})(typeof window !== 'undefined' ? window : globalThis);
