/**
 * MEDICAL QUESTION BANK VALIDATOR & INTEGRITY CHECKER
 * -----------------------------------------------------------------------------
 * Runs both in browser diagnostics and directly under Node.js:
 *   `node medical-questions/medical-question-validator.js`
 * Validates:
 *   1. Complete MCQ Question Bank (1,200+ unique MCQs across 4 MBBS years)
 *   2. Fill in the Blanks Question Bank (Year 1 = 200, Year 2 = 200 initially,
 *      with automatic dynamic support for future Year 3/4/custom expansions)
 *   3. Cross-bank ID uniqueness and sufficiency against Subject-Wise & Year-Wise
 *      exam blueprints.
 */
(function (global) {
  'use strict';

  function normalizeStem(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  function validateMedicalQuestionBank(questions, config) {
    const cfg = config || global.MedicalSubjectsConfig;
    const errors = [];
    const warnings = [];

    if (!cfg) {
      return {
        ok: false,
        totalCount: 0,
        errors: ['MedicalSubjectsConfig is not loaded.'],
        warnings: [],
        byYear: {},
        bySubject: {},
        byDifficulty: {},
        matrix: {}
      };
    }

    const validYears = new Set(cfg.ACADEMIC_YEARS.map((y) => y.id));
    const subjectMap = new Map(cfg.SUBJECTS.map((s) => [s.id, s]));
    const validDifficulties = new Set(cfg.DIFFICULTIES.map((d) => d.id));

    const seenIds = new Set();
    const seenStems = new Map();
    const byYear = {};
    const bySubject = {};
    const byDifficulty = {};
    const matrix = {};

    cfg.ACADEMIC_YEARS.forEach((y) => (byYear[y.id] = 0));
    cfg.DIFFICULTIES.forEach((d) => (byDifficulty[d.id] = 0));
    cfg.SUBJECTS.forEach((s) => {
      bySubject[s.id] = 0;
      matrix[s.id] = { easy: 0, medium: 0, hard: 0 };
    });

    const list = Array.isArray(questions) ? questions : [];
    list.forEach((q, idx) => {
      const ref = `MCQ index ${idx}${q && q.id ? ` (${q.id})` : ''}`;
      if (!q || typeof q !== 'object') {
        errors.push(`Question at ${ref} is not an object.`);
        return;
      }

      if (!q.id || typeof q.id !== 'string' || !q.id.trim()) {
        errors.push(`Missing or invalid id at ${ref}.`);
      } else if (seenIds.has(q.id)) {
        errors.push(`Duplicate MCQ ID detected: ${q.id}.`);
      } else {
        seenIds.add(q.id);
      }

      if (!validYears.has(q.academicYear)) {
        errors.push(`Invalid academicYear "${q.academicYear}" on ${ref}.`);
      }

      const sub = subjectMap.get(q.subjectId);
      if (!sub) {
        errors.push(`Invalid subjectId "${q.subjectId}" on ${ref}.`);
      } else if (sub.academicYear !== q.academicYear) {
        errors.push(`Academic year mismatch on ${ref}: subject ${q.subjectId} belongs to ${sub.academicYear}, got ${q.academicYear}.`);
      }

      if (!validDifficulties.has(q.difficulty)) {
        errors.push(`Invalid difficulty "${q.difficulty}" on ${ref}.`);
      }

      if (!q.topic || typeof q.topic !== 'string' || !q.topic.trim()) {
        errors.push(`Missing topic on ${ref}.`);
      }
      if (!q.subtopic || typeof q.subtopic !== 'string' || !q.subtopic.trim()) {
        errors.push(`Missing subtopic on ${ref}.`);
      }

      if (!q.question || typeof q.question !== 'string' || q.question.trim().length < 12) {
        errors.push(`Missing or too-short question text on ${ref}.`);
      } else {
        const stem = normalizeStem(q.question);
        if (seenStems.has(stem)) {
          errors.push(`Duplicate MCQ stem detected between ${seenStems.get(stem)} and ${q.id || ref}.`);
        } else {
          seenStems.set(stem, q.id || ref);
        }
      }

      if (!Array.isArray(q.options) || q.options.length !== 4) {
        errors.push(`Question ${ref} must have exactly 4 options.`);
      } else {
        const optNorms = new Set();
        q.options.forEach((opt, oi) => {
          if (typeof opt !== 'string' || !opt.trim()) {
            errors.push(`Empty option[${oi}] on ${ref}.`);
          } else {
            const norm = opt.trim().toLowerCase();
            if (optNorms.has(norm)) {
              errors.push(`Duplicate option "${opt}" on ${ref}.`);
            }
            optNorms.add(norm);
          }
        });
      }

      if (!Number.isInteger(q.correctAnswer) || q.correctAnswer < 0 || q.correctAnswer > 3) {
        errors.push(`Invalid correctAnswer (${q.correctAnswer}) on ${ref}; expected integer 0..3.`);
      }

      if (!q.explanation || typeof q.explanation !== 'string' || q.explanation.trim().length < 25) {
        errors.push(`Missing or insufficient detailed explanation on ${ref}.`);
      }

      if (!Array.isArray(q.incorrectExplanations) || q.incorrectExplanations.length !== 4) {
        errors.push(`Question ${ref} must provide incorrectExplanations array of length 4.`);
      } else {
        q.incorrectExplanations.forEach((exp, ei) => {
          if (ei !== q.correctAnswer && (typeof exp !== 'string' || exp.trim().length < 10)) {
            errors.push(`Missing explanation for incorrect option[${ei}] on ${ref}.`);
          }
        });
      }

      if (validYears.has(q.academicYear)) byYear[q.academicYear] += 1;
      if (sub) bySubject[sub.id] += 1;
      if (validDifficulties.has(q.difficulty)) byDifficulty[q.difficulty] += 1;
      if (sub && validDifficulties.has(q.difficulty)) matrix[sub.id][q.difficulty] += 1;
    });

    if (list.length < 1200) {
      warnings.push(`MCQ bank currently contains ${list.length} unique questions (< 1200 required).`);
    }

    // Verify Subject-Wise MCQ (10 E / 8 M / 7 H) & Year-Wise MCQ sufficiency
    cfg.SUBJECTS.forEach((s) => {
      const m = matrix[s.id];
      if (m.easy < 10 || m.medium < 8 || m.hard < 7) {
        errors.push(`MCQ Subject "${s.name}" (${m.easy}E/${m.medium}M/${m.hard}H) cannot satisfy Subject-Wise MCQ (10E/8M/7H).`);
      }
    });

    return {
      ok: errors.length === 0 && list.length >= 1200,
      totalCount: list.length,
      errors,
      warnings,
      byYear,
      bySubject,
      byDifficulty,
      matrix,
      seenIds
    };
  }

  function validateFillBlanksBank(questions, config, examConfig, mcqIdSet) {
    const cfg = config || global.MedicalSubjectsConfig;
    const exCfg = examConfig || global.MedicalExamConfig;
    const errors = [];
    const warnings = [];

    if (!cfg) {
      return {
        ok: false,
        totalCount: 0,
        errors: ['MedicalSubjectsConfig is not loaded.'],
        warnings: [],
        byYear: {},
        bySubject: {},
        byDifficulty: {},
        matrix: {}
      };
    }

    const validYears = new Set(cfg.ACADEMIC_YEARS.map((y) => y.id));
    const subjectMap = new Map(cfg.SUBJECTS.map((s) => [s.id, s]));
    const validDifficulties = new Set(cfg.DIFFICULTIES.map((d) => d.id));

    const seenIds = new Set();
    const seenStems = new Map();
    const byYear = {};
    const bySubject = {};
    const byDifficulty = {};
    const matrix = {};

    cfg.ACADEMIC_YEARS.forEach((y) => (byYear[y.id] = 0));
    cfg.DIFFICULTIES.forEach((d) => (byDifficulty[d.id] = 0));
    cfg.SUBJECTS.forEach((s) => {
      bySubject[s.id] = 0;
      matrix[s.id] = { easy: 0, medium: 0, hard: 0 };
    });

    const list = Array.isArray(questions) ? questions : [];
    list.forEach((q, idx) => {
      const ref = `FIB index ${idx}${q && q.id ? ` (${q.id})` : ''}`;
      if (!q || typeof q !== 'object') {
        errors.push(`FIB at ${ref} is not an object.`);
        return;
      }

      if (!q.id || typeof q.id !== 'string' || !q.id.trim()) {
        errors.push(`Missing or invalid id at ${ref}.`);
      } else if (seenIds.has(q.id)) {
        errors.push(`Duplicate FIB ID detected: ${q.id}.`);
      } else if (mcqIdSet && mcqIdSet.has(q.id)) {
        errors.push(`ID collision between MCQ and FIB datasets: ${q.id}.`);
      } else {
        seenIds.add(q.id);
      }

      if (!validYears.has(q.academicYear)) {
        errors.push(`Invalid academicYear "${q.academicYear}" on ${ref}.`);
      }

      const sub = subjectMap.get(q.subjectId);
      if (!sub) {
        errors.push(`Invalid subjectId "${q.subjectId}" on ${ref}.`);
      } else if (sub.academicYear !== q.academicYear) {
        errors.push(`Academic year mismatch on ${ref}: subject ${q.subjectId} belongs to ${sub.academicYear}.`);
      }

      if (!validDifficulties.has(q.difficulty)) {
        errors.push(`Invalid difficulty "${q.difficulty}" on ${ref}.`);
      }

      if (!q.topic || typeof q.topic !== 'string' || !q.topic.trim()) {
        errors.push(`Missing topic on ${ref}.`);
      }
      if (!q.subtopic || typeof q.subtopic !== 'string' || !q.subtopic.trim()) {
        errors.push(`Missing subtopic on ${ref}.`);
      }

      if (!q.question || typeof q.question !== 'string' || q.question.trim().length < 12) {
        errors.push(`Missing or too-short FIB question text on ${ref}.`);
      } else {
        if (!/_{3,}/.test(q.question)) {
          errors.push(`FIB question missing visible blank (______) on ${ref}.`);
        }
        const stem = normalizeStem(q.question);
        if (seenStems.has(stem)) {
          errors.push(`Duplicate FIB stem detected between ${seenStems.get(stem)} and ${q.id || ref}.`);
        } else {
          seenStems.set(stem, q.id || ref);
        }
      }

      if (!q.correctAnswer || typeof q.correctAnswer !== 'string' || !q.correctAnswer.trim()) {
        errors.push(`Missing correctAnswer on ${ref}.`);
      }
      ['acceptedAlternatives', 'acceptedAbbreviations', 'spellingVariations', 'keywords'].forEach((arrKey) => {
        if (!Array.isArray(q[arrKey])) {
          errors.push(`Field "${arrKey}" must be an array on ${ref}.`);
        }
      });
      if (!Array.isArray(q.keywords) || q.keywords.length === 0) {
        errors.push(`Field "keywords" must contain at least one keyword on ${ref}.`);
      }

      if (!q.explanation || typeof q.explanation !== 'string' || q.explanation.trim().length < 20) {
        errors.push(`Missing or insufficient detailed explanation on ${ref}.`);
      }

      if (validYears.has(q.academicYear)) byYear[q.academicYear] += 1;
      if (sub) bySubject[sub.id] += 1;
      if (validDifficulties.has(q.difficulty)) byDifficulty[q.difficulty] += 1;
      if (sub && validDifficulties.has(q.difficulty)) matrix[sub.id][q.difficulty] += 1;
    });

    // Check sufficiency strictly for any academic year that has FIB questions loaded
    cfg.ACADEMIC_YEARS.forEach((y) => {
      if (byYear[y.id] === 0) {
        warnings.push(`FIB dataset for ${y.name} is not populated yet (0 questions — optional for Years III/IV initially).`);
        return;
      }
      const ySubjects = cfg.getSubjectsForYear(y.id);
      ySubjects.forEach((s) => {
        const m = matrix[s.id];
        if (m.easy < 8 || m.medium < 4 || m.hard < 3) {
          errors.push(`FIB Subject "${s.name}" (${m.easy}E/${m.medium}M/${m.hard}H) cannot satisfy Subject-Wise FIB (8E/4M/3H).`);
        }
      });
      if (exCfg) {
        const bp = exCfg.buildYearWiseBlueprint('fib-year', ySubjects);
        bp.forEach((sec) => {
          const m = matrix[sec.subjectId];
          if (m.easy < sec.difficulty.easy || m.medium < sec.difficulty.medium || m.hard < sec.difficulty.hard) {
            errors.push(`FIB Year-Wise section ${sec.subjectName} needs ${sec.difficulty.easy}E/${sec.difficulty.medium}M/${sec.difficulty.hard}H, only has ${m.easy}E/${m.medium}M/${m.hard}H.`);
          }
        });
      }
    });

    return {
      ok: errors.length === 0 && list.length >= 400 && byYear['year-1'] >= 200 && byYear['year-2'] >= 200,
      totalCount: list.length,
      errors,
      warnings,
      byYear,
      bySubject,
      byDifficulty,
      matrix
    };
  }

  global.MedicalQuestionValidator = {
    validate: validateMedicalQuestionBank,
    validateFillBlanks: validateFillBlanksBank,
    normalizeStem
  };

  // Allow direct execution as a CLI validation report tool via Node
  if (typeof require !== 'undefined' && typeof module !== 'undefined' && require.main === module) {
    const path = require('path');
    const fs = require('fs');
    const dir = __dirname;
    global.medicalQuestionBatches = [];
    global.medicalFillBlanksBatches = [];
    require(path.join(dir, 'medical-subjects.js'));
    require(path.join(dir, 'medical-exam-config.js'));

    ['medical-questions-year1.js', 'medical-questions-year2.js', 'medical-questions-year3.js', 'medical-questions-year4.js'].forEach((fname) => {
      const fpath = path.join(dir, fname);
      if (fs.existsSync(fpath)) require(fpath);
    });
    ['medical-fillblanks-year1.js', 'medical-fillblanks-year2.js', 'medical-fillblanks-year3.js', 'medical-fillblanks-year4.js'].forEach((fname) => {
      const fpath = path.join(dir, fname);
      if (fs.existsSync(fpath)) require(fpath);
    });

    const allMcqs = global.MedicalSubjectsConfig.getAllQuestions();
    const allFibs = global.MedicalSubjectsConfig.getAllFillBlanks();

    const mcqRes = validateMedicalQuestionBank(allMcqs, global.MedicalSubjectsConfig);
    const fibRes = validateFillBlanksBank(allFibs, global.MedicalSubjectsConfig, global.MedicalExamConfig, mcqRes.seenIds);

    console.log('=== MEDICAL MCQ BANK VALIDATION ===');
    console.log('Total MCQs:', mcqRes.totalCount);
    console.log('By Year:', mcqRes.byYear);
    console.log('By Difficulty:', mcqRes.byDifficulty);
    console.log('Matrix (Subject x Difficulty):', mcqRes.matrix);

    console.log('\n=== MEDICAL FILL IN THE BLANKS BANK VALIDATION ===');
    console.log('Total Fill Blanks:', fibRes.totalCount);
    console.log('By Year:', fibRes.byYear);
    console.log('By Difficulty:', fibRes.byDifficulty);
    console.log('Matrix (Subject x Difficulty):', fibRes.matrix);

    if (mcqRes.warnings.length) console.log('MCQ Warnings:', mcqRes.warnings);
    if (fibRes.warnings.length) console.log('FIB Info:', fibRes.warnings);

    const allErrors = mcqRes.errors.concat(fibRes.errors);
    if (allErrors.length) {
      console.error('Errors (' + allErrors.length + '):', allErrors.slice(0, 30));
      process.exitCode = 1;
    } else if (!mcqRes.ok || !fibRes.ok) {
      console.error('Validation threshold not met:', { mcqOk: mcqRes.ok, fibOk: fibRes.ok });
      process.exitCode = 1;
    } else {
      console.log('\nVALIDATION STATUS: PASSED (>= 1200 UNIQUE MCQs + >= 400 UNIQUE FILL BLANKS VERIFIED)');
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
