/**
 * MEDICAL KNOWLEDGE HALL — CONFIGURABLE ACADEMIC YEARS, SUBJECTS & EXAM RULES
 * -----------------------------------------------------------------------------
 * Future-ready configuration for the 8th exhibition hall (MBBS Examination
 * Practice System). Additional academic years, subjects, or revised rules can
 * be added here without rewriting the examination engine or UI.
 */
(function (global) {
  'use strict';

  const MEDICAL_DIFFICULTIES = Object.freeze([
    {
      id: 'easy',
      label: 'Easy',
      subtitle: 'Core definitions, basic terminology & foundational facts'
    },
    {
      id: 'medium',
      label: 'Medium',
      subtitle: 'Conceptual application, mechanisms, lab interpretation & correlations'
    },
    {
      id: 'hard',
      label: 'Hard',
      subtitle: 'Challenging MBBS clinical scenarios, integrated reasoning & interpretation'
    }
  ]);

  const MEDICAL_EXAM_RULES = Object.freeze({
    questionsPerExam: 25,
    marksPerCorrect: 2,
    marksPerIncorrect: 0,
    marksPerUnanswered: 0,
    maxMarks: 50,
    passingMarks: 18,
    durationSeconds: 40 * 60, // Exactly 40 minutes
    repetitionHistorySets: 15, // Track previous 15 completed exam sets per category+difficulty
    mixedCategoryKey: 'mixed',
    bankVersion: 'cbme-mbbs-v1'
  });

  /**
   * Configurable MBBS Academic Years (ordered cleanly; expandable in future).
   */
  const MEDICAL_ACADEMIC_YEARS = [
    {
      id: 'year-1',
      order: 1,
      shortLabel: 'First Year',
      name: 'First-Year MBBS',
      subtitle: 'Pre-Clinical Foundation (Phase I CBME)',
      badge: 'Year I'
    },
    {
      id: 'year-2',
      order: 2,
      shortLabel: 'Second Year',
      name: 'Second-Year MBBS',
      subtitle: 'Para-Clinical Sciences (Phase II CBME)',
      badge: 'Year II'
    },
    {
      id: 'year-3',
      order: 3,
      shortLabel: 'Third Year',
      name: 'Third-Year MBBS',
      subtitle: 'Phase III Part I Clinical & Community Practice',
      badge: 'Year III'
    },
    {
      id: 'year-4',
      order: 4,
      shortLabel: 'Final Year',
      name: 'Final-Year MBBS',
      subtitle: 'Phase III Part II Major Clinical Subjects',
      badge: 'Final Year'
    }
  ];

  /**
   * Configurable MBBS Subjects mapped cleanly to academicYear IDs.
   */
  const MEDICAL_SUBJECTS = [
    // FIRST-YEAR MBBS
    {
      id: 'anatomy',
      name: 'Anatomy',
      academicYear: 'year-1',
      shortCode: 'ANA',
      description: 'General anatomy, gross anatomy, histology, embryology, neuroanatomy & clinical correlations.'
    },
    {
      id: 'physiology',
      name: 'Physiology',
      academicYear: 'year-1',
      shortCode: 'PHY',
      description: 'General physiology, hematology, CVS, respiratory, GIT, renal, endocrine, CNS & reproductive physiology.'
    },
    {
      id: 'biochemistry',
      name: 'Biochemistry',
      academicYear: 'year-1',
      shortCode: 'BIO',
      description: 'Biomolecules, enzymology, metabolism, vitamins & minerals, molecular biology, genetics & clinical lab.'
    },

    // SECOND-YEAR MBBS
    {
      id: 'pathology',
      name: 'Pathology',
      academicYear: 'year-2',
      shortCode: 'PAT',
      description: 'Cell injury, inflammation, hemodynamics, immunopathology, neoplasia, hematology & systemic pathology.'
    },
    {
      id: 'pharmacology',
      name: 'Pharmacology',
      academicYear: 'year-2',
      shortCode: 'PHA',
      description: 'PK/PD, ANS, organ-system pharmacology, antimicrobials, chemotherapy, ADRs & rational prescribing.'
    },
    {
      id: 'microbiology',
      name: 'Microbiology',
      academicYear: 'year-2',
      shortCode: 'MIC',
      description: 'General microbiology, immunology, bacteriology, virology, mycology, parasitology & infection control.'
    },
    {
      id: 'fmt',
      name: 'Forensic Medicine and Toxicology',
      academicYear: 'year-2',
      shortCode: 'FMT',
      description: 'Medical jurisprudence, identification, postmortem, injuries, Indian medico-legal statutes & toxicology.'
    },

    // THIRD-YEAR MBBS
    {
      id: 'community-medicine',
      name: 'Community Medicine',
      academicYear: 'year-3',
      shortCode: 'PSM',
      description: 'Epidemiology, biostatistics, national health programmes, communicable/NCD prevention, MCH & nutrition.'
    },
    {
      id: 'ophthalmology',
      name: 'Ophthalmology',
      academicYear: 'year-3',
      shortCode: 'OPH',
      description: 'Ocular anatomy, cataract, glaucoma, refractive errors, cornea, retina & ophthalmic diagnostics.'
    },
    {
      id: 'ent',
      name: 'Otorhinolaryngology (ENT)',
      academicYear: 'year-3',
      shortCode: 'ENT',
      description: 'Ear, nose, paranasal sinuses, pharynx, larynx, hearing/balance tests & clinical ENT disorders.'
    },

    // FINAL-YEAR MBBS
    {
      id: 'general-medicine',
      name: 'General Medicine',
      academicYear: 'year-4',
      shortCode: 'MED',
      description: 'Cardiology, pulmonology, gastroenterology, neurology, nephrology, endocrinology, hematology & rheumatology.'
    },
    {
      id: 'general-surgery',
      name: 'General Surgery',
      academicYear: 'year-4',
      shortCode: 'SUR',
      description: 'Surgical principles, wound healing, trauma, GI/hepatobiliary, breast, thyroid, urology & vascular surgery.'
    },
    {
      id: 'obg',
      name: 'Obstetrics and Gynaecology',
      academicYear: 'year-4',
      shortCode: 'OBG',
      description: 'Normal & high-risk pregnancy, antenatal care, labour, obstetric emergencies, gynaecology & contraception.'
    },
    {
      id: 'pediatrics',
      name: 'Pediatrics',
      academicYear: 'year-4',
      shortCode: 'PED',
      description: 'Growth & development, neonatology, nutrition, UIP immunization, pediatric infections & emergencies.'
    }
  ];

  const MIXED_EXAM_META = Object.freeze({
    id: 'mixed',
    name: 'ALL SUBJECTS – MIXED EXAMINATION',
    academicYear: 'all',
    academicYearLabel: 'All Academic Years (Mixed)',
    description: 'Comprehensive 25-question examination sampling evenly across all configured MBBS subjects and academic years at your chosen difficulty.'
  });

  function getAcademicYears() {
    return MEDICAL_ACADEMIC_YEARS.slice().sort((a, b) => a.order - b.order);
  }

  function getAcademicYearById(yearId) {
    if (yearId === 'all' || yearId === 'mixed') {
      return {
        id: 'all',
        order: 99,
        shortLabel: 'All Years',
        name: 'All Academic Years (Mixed)',
        badge: 'Mixed'
      };
    }
    return MEDICAL_ACADEMIC_YEARS.find((y) => y.id === yearId) || null;
  }

  function getSubjectsForYear(yearId) {
    return MEDICAL_SUBJECTS.filter((s) => s.academicYear === yearId);
  }

  function getSubjects() {
    return MEDICAL_SUBJECTS.slice();
  }

  function getSubjectById(subjectId) {
    if (subjectId === 'mixed') return MIXED_EXAM_META;
    return MEDICAL_SUBJECTS.find((s) => s.id === subjectId) || null;
  }

  function getDifficultyById(diffId) {
    return MEDICAL_DIFFICULTIES.find((d) => d.id === diffId) || MEDICAL_DIFFICULTIES[0];
  }

  function getAllQuestions() {
    // Aggregates dynamically from global.medicalQuestionBatches (populated independently by year files)
    const batches = Array.isArray(global.medicalQuestionBatches) ? global.medicalQuestionBatches : [];
    if (batches.length > 0) {
      const merged = [];
      for (let i = 0; i < batches.length; i++) {
        if (Array.isArray(batches[i])) {
          for (let j = 0; j < batches[i].length; j++) {
            merged.push(batches[i][j]);
          }
        }
      }
      return merged;
    }
    return Array.isArray(global.medicalQuestions) ? global.medicalQuestions.slice() : [];
  }

  let _questionIndex = null;
  let _indexedCount = -1;

  function getQuestionById(questionId) {
    if (!questionId) return null;
    const all = getAllQuestions();
    if (!_questionIndex || _indexedCount !== all.length) {
      _questionIndex = new Map();
      for (let i = 0; i < all.length; i++) {
        _questionIndex.set(all[i].id, all[i]);
      }
      _indexedCount = all.length;
    }
    return _questionIndex.get(questionId) || null;
  }

  function getAllFillBlanks() {
    const batches = Array.isArray(global.medicalFillBlanksBatches) ? global.medicalFillBlanksBatches : [];
    const merged = [];
    for (let i = 0; i < batches.length; i++) {
      if (Array.isArray(batches[i])) {
        for (let j = 0; j < batches[i].length; j++) {
          merged.push(batches[i][j]);
        }
      }
    }
    return merged;
  }

  let _fibIndex = null;
  let _fibIndexedCount = -1;

  function getFillBlankById(questionId) {
    if (!questionId) return null;
    const all = getAllFillBlanks();
    if (!_fibIndex || _fibIndexedCount !== all.length) {
      _fibIndex = new Map();
      for (let i = 0; i < all.length; i++) {
        _fibIndex.set(all[i].id, all[i]);
      }
      _fibIndexedCount = all.length;
    }
    return _fibIndex.get(questionId) || null;
  }

  global.MedicalSubjectsConfig = {
    DIFFICULTIES: MEDICAL_DIFFICULTIES,
    EXAM_RULES: MEDICAL_EXAM_RULES,
    ACADEMIC_YEARS: MEDICAL_ACADEMIC_YEARS,
    SUBJECTS: MEDICAL_SUBJECTS,
    MIXED_EXAM_META,
    getAcademicYears,
    getAcademicYearById,
    getSubjectsForYear,
    getSubjects,
    getSubjectById,
    getDifficultyById,
    getAllQuestions,
    getQuestionById,
    getAllFillBlanks,
    getFillBlankById
  };
})(typeof window !== 'undefined' ? window : globalThis);
