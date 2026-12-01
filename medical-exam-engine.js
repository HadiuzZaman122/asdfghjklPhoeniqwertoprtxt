/**
 * MEDICAL KNOWLEDGE HALL — UNIFIED THREE-TYPE EXAMINATION ENGINE
 * -----------------------------------------------------------------------------
 * Supports ALL FIVE MBBS Examination Sub-Options dynamically via one engine:
 *   1. MCQ Examination:
 *      - mcq-subject     (25 MCQs: 10 Easy, 8 Medium, 7 Hard, 40 min, /50, pass 25)
 *      - mcq-year        (60 MCQs sectioned by Year subjects, 90 min, /120, pass 60)
 *   2. Fill in the Blanks Examination:
 *      - fib-subject     (15 FIBs: 8 Easy, 4 Medium, 3 Hard, 30 min, /30, pass 15)
 *      - fib-year        (45 FIBs sectioned by Year subs: 23E/13M/9H, 90 min, /90, pass 45)
 *   3. MCQ + Fill in the Blanks Examination:
 *      - combined-subject (10 MCQs + 5 FIBs interleaved, mixed diff, 25 min, /30, pass 15)
 *
 * Guarantees:
 *   - Five completely independent 15-examination FIFO repetition histories
 *   - Timestamp-driven countdown persisting across reload/close
 *   - Early submit strictly requires all questions answered (auto-submit bypasses)
 *   - Strict dataset sufficiency checking (never silently shortens/duplicates)
 *   - Permanent post-submit locking + full subject/difficulty/format review hydration
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'museum_medical_exam_state_v1';

  function getSubjectsConfig() {
    if (global.MedicalSubjectsConfig) return global.MedicalSubjectsConfig;
    if (typeof require === 'function') return require('./medical-questions/medical-subjects.js');
    throw new Error('MedicalSubjectsConfig must be loaded before MedicalExamEngine.');
  }

  function getExamConfig() {
    if (global.MedicalExamConfig) return global.MedicalExamConfig;
    if (typeof require === 'function') return require('./medical-questions/medical-exam-config.js');
    throw new Error('MedicalExamConfig must be loaded before MedicalExamEngine.');
  }

  function getEvaluator() {
    if (global.MedicalAnswerEvaluator) return global.MedicalAnswerEvaluator;
    if (typeof require === 'function') return require('./medical-answer-evaluator.js');
    throw new Error('MedicalAnswerEvaluator must be loaded before MedicalExamEngine.');
  }

  function clone(val) {
    return JSON.parse(JSON.stringify(val));
  }

  function shuffleArray(items, rng) {
    const arr = items.slice();
    const randomFn = typeof rng === 'function' ? rng : Math.random;
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(randomFn() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function createMemoryStorage() {
    const map = {};
    return {
      getItem(k) { return Object.prototype.hasOwnProperty.call(map, k) ? map[k] : null; },
      setItem(k, v) { map[k] = String(v); },
      removeItem(k) { delete map[k]; }
    };
  }

  function resolveDefaultStorage() {
    try {
      if (global && global.localStorage) {
        const probe = '__med_probe_v2__';
        global.localStorage.setItem(probe, '1');
        global.localStorage.removeItem(probe);
        return global.localStorage;
      }
    } catch (e) {
      // Safe fallback when storage is unavailable
    }
    return createMemoryStorage();
  }

  class MedicalExamEngine {
    constructor(options = {}) {
      this.config = options.config || getSubjectsConfig();
      this.examConfig = options.examConfig || getExamConfig();
      this.evaluator = options.evaluator || getEvaluator();
      this.storageKey = options.storageKey || STORAGE_KEY;
      this.storage = options.storage || resolveDefaultStorage();
      this.now = typeof options.now === 'function' ? options.now : () => Date.now();
      this.rng = typeof options.rng === 'function' ? options.rng : Math.random;
      this.state = this._loadState();
      this._enforceExpiryOnLoad();
    }

    _defaultState() {
      return {
        version: 2,
        bankVersion: 'cbme-mbbs-v2',
        activeExam: null,
        repetitionQueues: {},
        history: []
      };
    }

    _normalizeLegacyHistoryEntry(h) {
      if (!h || typeof h !== 'object') return h;
      const copy = clone(h);
      if (!copy.examType) {
        copy.examType = copy.mode === 'mixed' ? 'mcq' : 'mcq';
      }
      if (!copy.subOption) {
        copy.subOption = copy.mode === 'mixed' ? 'mcq-year' : 'mcq-subject';
      }
      if (!copy.subOptionLabel) {
        const cfg = this.examConfig.getSubOption(copy.subOption);
        copy.subOptionLabel = cfg ? cfg.label : 'Subject-Wise MCQ';
      }
      if (!copy.examTypeLabel) {
        const cfg = this.examConfig.getSubOption(copy.subOption);
        copy.examTypeLabel = cfg ? cfg.examTypeLabel : 'MCQ Examination';
      }
      if (!copy.scope) {
        copy.scope = copy.subOption.endsWith('year') ? 'year' : 'subject';
      }
      if (Array.isArray(copy.items)) {
        copy.items = copy.items.map((it) => ({
          ...it,
          format: it.format || 'mcq',
          difficulty: it.difficulty || 'easy'
        }));
      }
      return copy;
    }

    _loadState() {
      try {
        const raw = this.storage.getItem(this.storageKey);
        if (!raw) return this._defaultState();
        const parsed = JSON.parse(raw);
        const base = this._defaultState();
        const active =
          parsed.activeExam &&
          parsed.activeExam.subOption &&
          Array.isArray(parsed.activeExam.questions)
            ? parsed.activeExam
            : null;
        return {
          version: 2,
          bankVersion: base.bankVersion,
          activeExam: active,
          repetitionQueues:
            parsed.repetitionQueues && typeof parsed.repetitionQueues === 'object'
              ? parsed.repetitionQueues
              : {},
          history: Array.isArray(parsed.history)
            ? parsed.history.map((h) => this._normalizeLegacyHistoryEntry(h))
            : []
        };
      } catch (e) {
        return this._defaultState();
      }
    }

    _saveState() {
      try {
        this.storage.setItem(this.storageKey, JSON.stringify(this.state));
        return true;
      } catch (e) {
        try {
          if (this.state.history.length > 80) {
            this.state.history = this.state.history.slice(0, 80);
            this.storage.setItem(this.storageKey, JSON.stringify(this.state));
            return true;
          }
        } catch (err2) {
          // Ignore quota issues gracefully
        }
        return false;
      }
    }

    _enforceExpiryOnLoad() {
      if (this.state.activeExam && this.state.activeExam.status === 'in_progress') {
        if (this.now() >= this.state.activeExam.expiresAt) {
          this.submitExam({ autoExpired: true });
        }
      }
    }

    /**
     * Five strictly independent 15-examination repetition namespaces:
     *   - mcq-subject:<subjectId>
     *   - mcq-year:<academicYearId>
     *   - fib-subject:<subjectId>
     *   - fib-year:<academicYearId>
     *   - combined-subject:<subjectId>
     */
    getBucketKey(subOption, academicYearId, subjectId) {
      const cfg = this.examConfig.getSubOption(subOption);
      if (!cfg) throw new Error(`Unknown examination sub-option: ${subOption}`);
      if (cfg.scope === 'year') {
        return `${subOption}:${academicYearId}`;
      }
      return `${subOption}:${subjectId}`;
    }

    _getRecentRankMap(bucketKey, windowSize) {
      const sets = Array.isArray(this.state.repetitionQueues[bucketKey])
        ? this.state.repetitionQueues[bucketKey].slice(-windowSize)
        : [];
      const rank = new Map();
      sets.forEach((arr, idx) => {
        if (!Array.isArray(arr)) return;
        arr.forEach((id) => rank.set(id, idx + 1));
      });
      return { rank, windowCount: sets.length };
    }

    /**
     * Draw exact `needed` unique items from `pool` avoiding already-selected
     * IDs in this exam and prioritizing items unseen in the 15-exam FIFO
     * window first, followed cleanly by oldest-used items only when unseen < needed.
     */
    _drawFromPool(pool, needed, recentRank, usedIdsInExam) {
      if (needed <= 0) return [];
      const candidates = pool.filter((q) => !usedIdsInExam.has(q.id));
      if (candidates.length < needed) {
        return null; // Caller reports exact shortage
      }

      const unseen = shuffleArray(
        candidates.filter((q) => !recentRank.has(q.id)),
        this.rng
      );
      const picked = unseen.slice(0, needed);

      if (picked.length < needed) {
        const usedBefore = candidates.filter((q) => recentRank.has(q.id));
        const byTier = new Map();
        usedBefore.forEach((q) => {
          const tier = recentRank.get(q.id);
          if (!byTier.has(tier)) byTier.set(tier, []);
          byTier.get(tier).push(q);
        });
        const sortedTiers = Array.from(byTier.keys()).sort((a, b) => a - b);
        for (let ti = 0; ti < sortedTiers.length && picked.length < needed; ti++) {
          const tierGroup = shuffleArray(byTier.get(sortedTiers[ti]), this.rng);
          for (let j = 0; j < tierGroup.length && picked.length < needed; j++) {
            picked.push(tierGroup[j]);
          }
        }
      }

      picked.forEach((q) => usedIdsInExam.add(q.id));
      return picked;
    }

    /**
     * Randomize E/M/H partition summing to `total` while guaranteeing
     * mixed representation across difficulties bounded by each difficulty pool size.
     */
    _allocateRandomMixedCounts(total, poolsByDiff) {
      const diffs = ['easy', 'medium', 'hard'];
      const avail = {
        easy: (poolsByDiff.easy || []).length,
        medium: (poolsByDiff.medium || []).length,
        hard: (poolsByDiff.hard || []).length
      };
      const totalAvail = avail.easy + avail.medium + avail.hard;
      if (totalAvail < total) return null;

      // Guarantee baseline representation per difficulty when pool supports it
      const counts = { easy: 0, medium: 0, hard: 0 };
      const minBaseline = total >= 10 ? 2 : 1;
      diffs.forEach((d) => {
        const take = Math.min(avail[d], minBaseline);
        counts[d] = take;
      });

      let rem = total - (counts.easy + counts.medium + counts.hard);
      // If baseline overshot total (impossible here since 2*3=6<=10 and 1*3=3<=5), trim safely
      while (rem < 0) {
        const d = diffs.find((k) => counts[k] > 0);
        counts[d]--;
        rem++;
      }

      // Distribute remaining slots randomly weighted across difficulties with spare capacity
      let guard = 0;
      while (rem > 0 && guard < 200) {
        guard++;
        const eligibleDiffs = diffs.filter((d) => counts[d] < avail[d]);
        if (eligibleDiffs.length === 0) return null;
        const pick = eligibleDiffs[Math.floor(this.rng() * eligibleDiffs.length)];
        counts[pick]++;
        rem--;
      }
      return counts;
    }

    _formatExamQuestion(rawQ, sectionInfo = null) {
      if (rawQ.options && Array.isArray(rawQ.options)) {
        const optionOrder = shuffleArray([0, 1, 2, 3], this.rng);
        return {
          id: rawQ.id,
          format: 'mcq',
          academicYear: rawQ.academicYear,
          subjectId: rawQ.subjectId,
          subject: rawQ.subject,
          difficulty: rawQ.difficulty,
          topic: rawQ.topic,
          subtopic: rawQ.subtopic,
          sectionIndex: sectionInfo ? sectionInfo.sectionIndex : 0,
          sectionCode: sectionInfo ? sectionInfo.sectionCode : null,
          sectionTitle: sectionInfo ? sectionInfo.sectionTitle : null,
          question: rawQ.question,
          optionOrder,
          options: optionOrder.map((oi) => rawQ.options[oi]),
          correctAnswer: optionOrder.indexOf(rawQ.correctAnswer),
          explanation: rawQ.explanation,
          incorrectExplanations: optionOrder.map((oi) => rawQ.incorrectExplanations[oi])
        };
      }

      return {
        id: rawQ.id,
        format: 'fill-blanks',
        academicYear: rawQ.academicYear,
        subjectId: rawQ.subjectId,
        subject: rawQ.subject,
        difficulty: rawQ.difficulty,
        topic: rawQ.topic,
        subtopic: rawQ.subtopic,
        sectionIndex: sectionInfo ? sectionInfo.sectionIndex : 0,
        sectionCode: sectionInfo ? sectionInfo.sectionCode : null,
        sectionTitle: sectionInfo ? sectionInfo.sectionTitle : null,
        question: rawQ.question,
        correctAnswer: rawQ.correctAnswer,
        acceptedAlternatives: Array.isArray(rawQ.acceptedAlternatives) ? rawQ.acceptedAlternatives.slice() : [],
        acceptedAbbreviations: Array.isArray(rawQ.acceptedAbbreviations) ? rawQ.acceptedAbbreviations.slice() : [],
        spellingVariations: Array.isArray(rawQ.spellingVariations) ? rawQ.spellingVariations.slice() : [],
        keywords: Array.isArray(rawQ.keywords) ? rawQ.keywords.slice() : [],
        keywordMatch: Boolean(rawQ.keywordMatch),
        explanation: rawQ.explanation
      };
    }

    /**
     * Checks dataset availability & computes full blueprint or shortage report
     * BEFORE agreement/generation so Instructions screen and Start flow stay crystal clear.
     */
    inspectSelectionReadiness({ subOption, academicYearId, subjectId }) {
      const cfg = this.examConfig.getSubOption(subOption);
      if (!cfg) {
        return { ready: false, error: `Unknown examination type "${subOption}".`, shortages: [] };
      }

      const yearObj = this.config.getAcademicYearById(academicYearId);
      if (!yearObj || yearObj.id === 'all') {
        return { ready: false, error: 'Please select a valid MBBS academic year.', shortages: [] };
      }

      const allMcqs = cfg.requiresMcq ? this.config.getAllQuestions() : [];
      const allFibs = cfg.requiresFib ? this.config.getAllFillBlanks() : [];
      const shortages = [];

      const bySubDiff = (list, sId) => {
        const out = { easy: [], medium: [], hard: [] };
        list.forEach((q) => {
          if (q.subjectId === sId && out[q.difficulty]) {
            out[q.difficulty].push(q);
          }
        });
        return out;
      };

      if (cfg.scope === 'subject') {
        const subObj = this.config.getSubjectById(subjectId);
        if (!subObj || subObj.id === 'mixed' || subObj.academicYear !== yearObj.id) {
          return { ready: false, error: 'Selected subject does not belong to the chosen academic year.', shortages: [] };
        }

        if (subOption === 'mcq-subject') {
          const pools = bySubDiff(allMcqs, subObj.id);
          const req = cfg.difficultyDistribution;
          ['easy', 'medium', 'hard'].forEach((d) => {
            if (pools[d].length < req[d]) {
              shortages.push(`${subObj.name} (${d}): needs ${req[d]} MCQs, has ${pools[d].length}`);
            }
          });
          return {
            ready: shortages.length === 0,
            shortages,
            error: shortages.length ? `Insufficient MCQ dataset for ${subObj.name}: ${shortages.join('; ')}` : null,
            cfg,
            yearObj,
            subjects: [subObj],
            blueprint: null
          };
        }

        if (subOption === 'fib-subject') {
          const pools = bySubDiff(allFibs, subObj.id);
          const req = cfg.difficultyDistribution;
          ['easy', 'medium', 'hard'].forEach((d) => {
            if (pools[d].length < req[d]) {
              shortages.push(`${subObj.name} (${d}): needs ${req[d]} Fill in the Blanks questions, has ${pools[d].length}`);
            }
          });
          return {
            ready: shortages.length === 0,
            shortages,
            error: shortages.length
              ? `Insufficient Fill in the Blanks dataset for ${subObj.name} (${yearObj.name}): ${shortages.join('; ')}`
              : null,
            cfg,
            yearObj,
            subjects: [subObj],
            blueprint: null
          };
        }

        if (subOption === 'combined-subject') {
          const mPools = bySubDiff(allMcqs, subObj.id);
          const fPools = bySubDiff(allFibs, subObj.id);
          const mTotal = mPools.easy.length + mPools.medium.length + mPools.hard.length;
          const fTotal = fPools.easy.length + fPools.medium.length + fPools.hard.length;
          if (mTotal < cfg.mcqCount) {
            shortages.push(`${subObj.name} MCQs: needs ${cfg.mcqCount}, has ${mTotal}`);
          }
          if (fTotal < cfg.fibCount) {
            shortages.push(`${subObj.name} Fill in the Blanks: needs ${cfg.fibCount}, has ${fTotal}`);
          }
          return {
            ready: shortages.length === 0,
            shortages,
            error: shortages.length
              ? `Insufficient combined dataset for ${subObj.name} (${yearObj.name}): ${shortages.join('; ')}`
              : null,
            cfg,
            yearObj,
            subjects: [subObj],
            blueprint: null
          };
        }
      }

      // Year-Wise Modes (mcq-year or fib-year)
      const subjects = this.config.getSubjectsForYear(yearObj.id);
      if (subjects.length === 0) {
        return { ready: false, error: `No subjects configured for ${yearObj.name}.`, shortages: [] };
      }

      const blueprint = this.examConfig.buildYearWiseBlueprint(subOption, subjects);
      const sourcePool = subOption === 'mcq-year' ? allMcqs : allFibs;
      const formatLabel = subOption === 'mcq-year' ? 'MCQs' : 'Fill in the Blanks questions';

      blueprint.forEach((sec) => {
        const pools = bySubDiff(sourcePool, sec.subjectId);
        ['easy', 'medium', 'hard'].forEach((d) => {
          if (pools[d].length < sec.difficulty[d]) {
            shortages.push(
              `${sec.subjectName} (${d}): needs ${sec.difficulty[d]} ${formatLabel}, has ${pools[d].length}`
            );
          }
        });
      });

      return {
        ready: shortages.length === 0,
        shortages,
        error: shortages.length
          ? `Insufficient ${formatLabel} for ${yearObj.name}: ${shortages.join('; ')}`
          : null,
        cfg,
        yearObj,
        subjects,
        blueprint
      };
    }

    startExam({ subOption, academicYearId, subjectId = null }) {
      this._enforceExpiryOnLoad();

      const readiness = this.inspectSelectionReadiness({ subOption, academicYearId, subjectId });
      if (!readiness.ready) {
        const err = new Error(readiness.error || 'Insufficient dataset to build this examination.');
        err.code = 'INSUFFICIENT_QUESTIONS';
        err.shortages = readiness.shortages;
        throw err;
      }

      const { cfg, yearObj, subjects, blueprint } = readiness;
      const bucketKey = this.getBucketKey(subOption, yearObj.id, subjectId);
      const { rank: recentRank } = this._getRecentRankMap(bucketKey, cfg.repetitionWindow);
      const usedIds = new Set();

      const allMcqs = cfg.requiresMcq ? this.config.getAllQuestions() : [];
      const allFibs = cfg.requiresFib ? this.config.getAllFillBlanks() : [];

      const bySubDiff = (list, sId) => {
        const out = { easy: [], medium: [], hard: [] };
        list.forEach((q) => {
          if (q.subjectId === sId && out[q.difficulty]) out[q.difficulty].push(q);
        });
        return out;
      };

      let formattedQuestions = [];
      let sections = [];
      let resolvedSubjectId = 'year-all';
      let subjectName = `${yearObj.name} — All Subjects`;

      if (subOption === 'mcq-subject') {
        const subObj = subjects[0];
        resolvedSubjectId = subObj.id;
        subjectName = subObj.name;
        const pools = bySubDiff(allMcqs, subObj.id);
        const req = cfg.difficultyDistribution;
        const picked = [
          ...this._drawFromPool(pools.easy, req.easy, recentRank, usedIds),
          ...this._drawFromPool(pools.medium, req.medium, recentRank, usedIds),
          ...this._drawFromPool(pools.hard, req.hard, recentRank, usedIds)
        ];
        // Randomize order across all 25 questions so difficulty levels are thoroughly mixed
        formattedQuestions = shuffleArray(picked, this.rng).map((q) => this._formatExamQuestion(q));
      } else if (subOption === 'fib-subject') {
        const subObj = subjects[0];
        resolvedSubjectId = subObj.id;
        subjectName = subObj.name;
        const pools = bySubDiff(allFibs, subObj.id);
        const req = cfg.difficultyDistribution;
        const picked = [
          ...this._drawFromPool(pools.easy, req.easy, recentRank, usedIds),
          ...this._drawFromPool(pools.medium, req.medium, recentRank, usedIds),
          ...this._drawFromPool(pools.hard, req.hard, recentRank, usedIds)
        ];
        formattedQuestions = shuffleArray(picked, this.rng).map((q) => this._formatExamQuestion(q));
      } else if (subOption === 'mcq-year' || subOption === 'fib-year') {
        const poolSrc = subOption === 'mcq-year' ? allMcqs : allFibs;
        let cursor = 0;
        blueprint.forEach((sec) => {
          const pools = bySubDiff(poolSrc, sec.subjectId);
          const secRaw = [
            ...this._drawFromPool(pools.easy, sec.difficulty.easy, recentRank, usedIds),
            ...this._drawFromPool(pools.medium, sec.difficulty.medium, recentRank, usedIds),
            ...this._drawFromPool(pools.hard, sec.difficulty.hard, recentRank, usedIds)
          ];
          // Shuffle within each subject section to mix Easy/Medium/Hard cleanly inside the section
          const secFormatted = shuffleArray(secRaw, this.rng).map((q) =>
            this._formatExamQuestion(q, sec)
          );
          sections.push({
            sectionIndex: sec.sectionIndex,
            sectionCode: sec.sectionCode,
            sectionTitle: sec.sectionTitle,
            subjectId: sec.subjectId,
            subjectName: sec.subjectName,
            shortCode: sec.shortCode,
            startIndex: cursor,
            count: secFormatted.length,
            difficulty: clone(sec.difficulty)
          });
          cursor += secFormatted.length;
          formattedQuestions = formattedQuestions.concat(secFormatted);
        });
      } else if (subOption === 'combined-subject') {
        const subObj = subjects[0];
        resolvedSubjectId = subObj.id;
        subjectName = subObj.name;
        const mPools = bySubDiff(allMcqs, subObj.id);
        const fPools = bySubDiff(allFibs, subObj.id);

        const mCounts = this._allocateRandomMixedCounts(cfg.mcqCount, mPools);
        const fCounts = this._allocateRandomMixedCounts(cfg.fibCount, fPools);
        const pickedMcqs = [
          ...this._drawFromPool(mPools.easy, mCounts.easy, recentRank, usedIds),
          ...this._drawFromPool(mPools.medium, mCounts.medium, recentRank, usedIds),
          ...this._drawFromPool(mPools.hard, mCounts.hard, recentRank, usedIds)
        ];
        const pickedFibs = [
          ...this._drawFromPool(fPools.easy, fCounts.easy, recentRank, usedIds),
          ...this._drawFromPool(fPools.medium, fCounts.medium, recentRank, usedIds),
          ...this._drawFromPool(fPools.hard, fCounts.hard, recentRank, usedIds)
        ];

        // Interleave MCQs and Fill-in-the-Blanks cleanly so they never sit unmixed
        const combinedPool = [...pickedMcqs, ...pickedFibs];
        let mixed = shuffleArray(combinedPool, this.rng);
        let guard = 0;
        const isUnmixed = (arr) =>
          arr.slice(0, cfg.mcqCount).every((x) => !x.questionType) ||
          arr.slice(0, cfg.fibCount).every((x) => x.questionType === 'fill-blanks');
        while (isUnmixed(mixed) && guard < 10) {
          mixed = shuffleArray(combinedPool, this.rng);
          guard++;
        }
        formattedQuestions = mixed.map((q) => this._formatExamQuestion(q));
      }

      if (formattedQuestions.length !== cfg.totalQuestions) {
        throw new Error(
          `Expected ${cfg.totalQuestions} questions for ${cfg.label}, generated ${formattedQuestions.length}.`
        );
      }

      const startedAt = this.now();
      const durationMs = cfg.durationSeconds * 1000;
      const examId = `med_${startedAt}_${Math.floor(this.rng() * 1e6).toString(36)}`;

      const initialAnswers = formattedQuestions.map((q) => (q.format === 'fill-blanks' ? '' : null));

      this.state.activeExam = {
        examId,
        examType: cfg.examType,
        examTypeLabel: cfg.examTypeLabel,
        subOption: cfg.id,
        subOptionLabel: cfg.label,
        scope: cfg.scope,
        academicYearId: yearObj.id,
        academicYearLabel: yearObj.name,
        subjectId: resolvedSubjectId,
        subjectName,
        includedSubjects: subjects.map((s) => ({ id: s.id, name: s.name, shortCode: s.shortCode })),
        hasSections: Boolean(cfg.hasSections),
        sections,
        bucketKey,
        startedAt,
        durationSeconds: cfg.durationSeconds,
        durationMs,
        expiresAt: startedAt + durationMs,
        status: 'in_progress',
        currentIndex: 0,
        answers: initialAnswers,
        questions: formattedQuestions
      };

      this._saveState();
      return clone(this.state.activeExam);
    }

    hasActiveExam() {
      this._enforceExpiryOnLoad();
      return Boolean(this.state.activeExam && this.state.activeExam.status === 'in_progress');
    }

    getActiveExam() {
      this._enforceExpiryOnLoad();
      return this.state.activeExam ? clone(this.state.activeExam) : null;
    }

    getRemainingSeconds() {
      if (!this.state.activeExam || this.state.activeExam.status !== 'in_progress') {
        return 0;
      }
      const diffMs = this.state.activeExam.expiresAt - this.now();
      return Math.max(0, Math.ceil(diffMs / 1000));
    }

    abandonActiveExam() {
      this.state.activeExam = null;
      this._saveState();
    }

    isAnswerAttempted(qItem, answerVal) {
      if (!qItem) return false;
      if (qItem.format === 'fill-blanks') {
        return typeof answerVal === 'string' && answerVal.trim().length > 0;
      }
      return Number.isInteger(answerVal) && answerVal >= 0 && answerVal <= 3;
    }

    getUnansweredIndices() {
      const active = this.state.activeExam;
      if (!active || !Array.isArray(active.questions)) return [];
      const out = [];
      for (let i = 0; i < active.questions.length; i++) {
        if (!this.isAnswerAttempted(active.questions[i], active.answers[i])) {
          out.push(i);
        }
      }
      return out;
    }

    setCurrentIndex(index) {
      if (!this.state.activeExam || this.state.activeExam.status !== 'in_progress') return null;
      if (this.now() >= this.state.activeExam.expiresAt) {
        return { expired: true, result: this.submitExam({ autoExpired: true }) };
      }
      const maxIdx = this.state.activeExam.questions.length - 1;
      const safeIdx = Math.max(0, Math.min(maxIdx, Number(index) || 0));
      this.state.activeExam.currentIndex = safeIdx;
      this._saveState();
      return { expired: false, currentIndex: safeIdx };
    }

    selectAnswer(questionIndex, optionIndex) {
      if (!this.state.activeExam || this.state.activeExam.status !== 'in_progress') {
        return { locked: true, expired: false, activeExam: null };
      }
      if (this.now() >= this.state.activeExam.expiresAt) {
        return { locked: true, expired: true, result: this.submitExam({ autoExpired: true }) };
      }
      const active = this.state.activeExam;
      if (questionIndex < 0 || questionIndex >= active.questions.length) {
        return { locked: false, expired: false };
      }
      if (active.questions[questionIndex].format !== 'mcq') {
        return { locked: false, expired: false };
      }
      if (optionIndex !== null && (!Number.isInteger(optionIndex) || optionIndex < 0 || optionIndex > 3)) {
        return { locked: false, expired: false };
      }
      active.answers[questionIndex] = optionIndex;
      this._saveState();
      return {
        locked: false,
        expired: false,
        unansweredCount: this.getUnansweredIndices().length
      };
    }

    setFillBlankAnswer(questionIndex, textValue) {
      if (!this.state.activeExam || this.state.activeExam.status !== 'in_progress') {
        return { locked: true, expired: false, activeExam: null };
      }
      if (this.now() >= this.state.activeExam.expiresAt) {
        return { locked: true, expired: true, result: this.submitExam({ autoExpired: true }) };
      }
      const active = this.state.activeExam;
      if (questionIndex < 0 || questionIndex >= active.questions.length) {
        return { locked: false, expired: false };
      }
      if (active.questions[questionIndex].format !== 'fill-blanks') {
        return { locked: false, expired: false };
      }
      active.answers[questionIndex] = textValue == null ? '' : String(textValue);
      this._saveState();
      return {
        locked: false,
        expired: false,
        unansweredCount: this.getUnansweredIndices().length
      };
    }

    checkTimerExpiry() {
      if (!this.state.activeExam || this.state.activeExam.status !== 'in_progress') {
        return { hasActive: false, expired: false, remainingSeconds: 0 };
      }
      const remainingSeconds = this.getRemainingSeconds();
      if (remainingSeconds <= 0) {
        const result = this.submitExam({ autoExpired: true });
        return { hasActive: false, expired: true, remainingSeconds: 0, result };
      }
      return { hasActive: true, expired: false, remainingSeconds };
    }

    submitExam({ autoExpired = false } = {}) {
      const active = this.state.activeExam;
      if (!active) return null;

      // Guarantee idempotency if already finalized
      const existing = this.state.history.find((h) => h.examId === active.examId);
      if (existing) {
        this.state.activeExam = null;
        this._saveState();
        return this.getAttemptById(existing.examId);
      }

      const subCfg = this.examConfig.getSubOption(active.subOption);
      const isTimerExpired = Boolean(autoExpired || this.now() >= active.expiresAt);
      const unansweredCountBefore = this.getUnansweredIndices().length;

      // Early manual submission forbidden while any unanswered question exists!
      if (!isTimerExpired && unansweredCountBefore > 0) {
        return {
          blocked: true,
          reason: 'unanswered_remaining',
          unansweredCount: unansweredCountBefore
        };
      }

      const submittedAt = Math.min(this.now(), active.expiresAt);
      const timeTakenSeconds = Math.min(
        active.durationSeconds,
        Math.max(0, Math.round((submittedAt - active.startedAt) / 1000))
      );

      let correctCount = 0;
      let incorrectCount = 0;
      let unansweredCount = 0;

      const difficultyBreakdown = {
        easy: { total: 0, correct: 0, incorrect: 0, unanswered: 0, marks: 0, maxMarks: 0 },
        medium: { total: 0, correct: 0, incorrect: 0, unanswered: 0, marks: 0, maxMarks: 0 },
        hard: { total: 0, correct: 0, incorrect: 0, unanswered: 0, marks: 0, maxMarks: 0 }
      };

      const subjectBreakdown = {};
      const formatBreakdown = {
        mcq: { total: 0, correct: 0, incorrect: 0, unanswered: 0, marks: 0, maxMarks: 0 },
        'fill-blanks': { total: 0, correct: 0, incorrect: 0, unanswered: 0, marks: 0, maxMarks: 0 }
      };

      const marksPerRight = subCfg ? subCfg.marksPerCorrect : 2;

      const items = active.questions.map((q, idx) => {
        const rawAns = active.answers[idx];
        let status = 'unanswered';
        let selectedAnswer = null;
        let typedAnswer = '';
        let matchedVariant = null;

        if (q.format === 'fill-blanks') {
          const evalRes = this.evaluator.evaluateFillBlank(q, rawAns);
          status = evalRes.status;
          typedAnswer = evalRes.studentAnswer;
          matchedVariant = evalRes.matchedVariant;
        } else {
          selectedAnswer = Number.isInteger(rawAns) ? rawAns : null;
          if (selectedAnswer === null) {
            status = 'unanswered';
          } else if (selectedAnswer === q.correctAnswer) {
            status = 'correct';
          } else {
            status = 'incorrect';
          }
        }

        if (status === 'correct') correctCount += 1;
        else if (status === 'incorrect') incorrectCount += 1;
        else unansweredCount += 1;

        const earned = status === 'correct' ? marksPerRight : 0;

        // Track difficulty stats
        const dStat = difficultyBreakdown[q.difficulty];
        if (dStat) {
          dStat.total += 1;
          dStat[status] += 1;
          dStat.marks += earned;
          dStat.maxMarks += marksPerRight;
        }

        // Track subject stats
        if (!subjectBreakdown[q.subjectId]) {
          subjectBreakdown[q.subjectId] = {
            subjectId: q.subjectId,
            subjectName: q.subject,
            sectionCode: q.sectionCode || null,
            sectionTitle: q.sectionTitle || null,
            total: 0,
            correct: 0,
            incorrect: 0,
            unanswered: 0,
            marks: 0,
            maxMarks: 0,
            percentage: 0
          };
        }
        const sStat = subjectBreakdown[q.subjectId];
        sStat.total += 1;
        sStat[status] += 1;
        sStat.marks += earned;
        sStat.maxMarks += marksPerRight;

        // Track format stats
        const fStat = formatBreakdown[q.format];
        if (fStat) {
          fStat.total += 1;
          fStat[status] += 1;
          fStat.marks += earned;
          fStat.maxMarks += marksPerRight;
        }

        return {
          id: q.id,
          format: q.format,
          academicYear: q.academicYear,
          subjectId: q.subjectId,
          difficulty: q.difficulty,
          sectionIndex: q.sectionIndex || 0,
          sectionCode: q.sectionCode || null,
          sectionTitle: q.sectionTitle || null,
          optionOrder: q.format === 'mcq' ? q.optionOrder.slice() : null,
          selectedAnswer,
          typedAnswer: q.format === 'fill-blanks' ? typedAnswer : null,
          correctAnswer: q.format === 'mcq' ? q.correctAnswer : q.correctAnswer,
          matchedVariant,
          status,
          marksAwarded: earned
        };
      });

      Object.keys(subjectBreakdown).forEach((sId) => {
        const sb = subjectBreakdown[sId];
        sb.percentage = sb.maxMarks > 0 ? Math.round((sb.marks / sb.maxMarks) * 100) : 0;
      });

      const marksObtained = correctCount * marksPerRight;
      const maxMarks = active.questions.length * marksPerRight;
      const passingMarks = Math.ceil(maxMarks * 0.5); // Exact 50% passing threshold for EVERY exam type!
      const passed = marksObtained >= passingMarks;
      const percentage = maxMarks > 0 ? Math.round((marksObtained / maxMarks) * 100) : 0;

      const compactRecord = {
        examId: active.examId,
        examType: active.examType,
        examTypeLabel: active.examTypeLabel,
        subOption: active.subOption,
        subOptionLabel: active.subOptionLabel,
        scope: active.scope,
        academicYearId: active.academicYearId,
        academicYearLabel: active.academicYearLabel,
        subjectId: active.subjectId,
        subjectName: active.subjectName,
        includedSubjects: active.includedSubjects || [],
        hasSections: Boolean(active.hasSections),
        sections: active.sections || [],
        bucketKey: active.bucketKey,
        startedAt: active.startedAt,
        submittedAt,
        timeTakenSeconds,
        durationSeconds: active.durationSeconds,
        autoSubmitted: isTimerExpired,
        locked: true,
        totalQuestions: active.questions.length,
        correctCount,
        incorrectCount,
        unansweredCount,
        marksObtained,
        maxMarks,
        passingMarks,
        passingPercentage: 50,
        passed,
        percentage,
        difficultyBreakdown,
        subjectBreakdown,
        formatBreakdown,
        items
      };

      // Update FIFO 15-examination repetition history independently per category/bucket
      const winSize = subCfg ? subCfg.repetitionWindow : 15;
      const queue = Array.isArray(this.state.repetitionQueues[active.bucketKey])
        ? this.state.repetitionQueues[active.bucketKey].slice()
        : [];
      queue.push(active.questions.map((q) => q.id));
      while (queue.length > winSize) {
        queue.shift();
      }
      this.state.repetitionQueues[active.bucketKey] = queue;

      this.state.history.unshift(compactRecord);
      this.state.activeExam = null;
      this._saveState();

      return this.getAttemptById(compactRecord.examId);
    }

    _hydrateReviewItems(record) {
      if (!record || !Array.isArray(record.items)) return [];
      return record.items.map((item, idx) => {
        const format = item.format || 'mcq';
        if (format === 'fill-blanks') {
          const baseF = this.config.getFillBlankById(item.id);
          if (!baseF) {
            return {
              index: idx,
              format: 'fill-blanks',
              id: item.id,
              academicYear: item.academicYear,
              subjectId: item.subjectId,
              subject: item.subjectId,
              difficulty: item.difficulty || 'easy',
              topic: '',
              subtopic: '',
              sectionIndex: item.sectionIndex || 0,
              sectionCode: item.sectionCode || null,
              sectionTitle: item.sectionTitle || null,
              question: '[Fill-in-the-blank question unavailable in loaded dataset]',
              correctAnswer: item.correctAnswer || '',
              acceptedAlternatives: [],
              acceptedAbbreviations: [],
              spellingVariations: [],
              typedAnswer: item.typedAnswer || '',
              status: item.status,
              marksAwarded: item.marksAwarded || 0,
              explanation: ''
            };
          }
          return {
            index: idx,
            format: 'fill-blanks',
            id: baseF.id,
            academicYear: baseF.academicYear,
            subjectId: baseF.subjectId,
            subject: baseF.subject,
            difficulty: baseF.difficulty,
            topic: baseF.topic,
            subtopic: baseF.subtopic,
            sectionIndex: item.sectionIndex || 0,
            sectionCode: item.sectionCode || null,
            sectionTitle: item.sectionTitle || null,
            question: baseF.question,
            correctAnswer: baseF.correctAnswer,
            acceptedAlternatives: baseF.acceptedAlternatives || [],
            acceptedAbbreviations: baseF.acceptedAbbreviations || [],
            spellingVariations: baseF.spellingVariations || [],
            typedAnswer: item.typedAnswer || '',
            matchedVariant: item.matchedVariant || null,
            status: item.status,
            marksAwarded: item.marksAwarded || 0,
            explanation: baseF.explanation
          };
        }

        // Hydrate MCQ
        const baseQ = this.config.getQuestionById(item.id);
        if (!baseQ) {
          return {
            index: idx,
            format: 'mcq',
            id: item.id,
            academicYear: item.academicYear,
            subjectId: item.subjectId,
            subject: item.subjectId,
            difficulty: item.difficulty || 'easy',
            topic: '',
            subtopic: '',
            sectionIndex: item.sectionIndex || 0,
            sectionCode: item.sectionCode || null,
            sectionTitle: item.sectionTitle || null,
            question: '[MCQ unavailable in loaded dataset]',
            options: ['—', '—', '—', '—'],
            correctAnswer: item.correctAnswer,
            selectedAnswer: item.selectedAnswer,
            status: item.status,
            marksAwarded: item.marksAwarded || 0,
            explanation: '',
            incorrectExplanations: ['', '', '', '']
          };
        }

        const order =
          Array.isArray(item.optionOrder) && item.optionOrder.length === 4
            ? item.optionOrder
            : [0, 1, 2, 3];
        return {
          index: idx,
          format: 'mcq',
          id: baseQ.id,
          academicYear: baseQ.academicYear,
          subjectId: baseQ.subjectId,
          subject: baseQ.subject,
          difficulty: baseQ.difficulty,
          topic: baseQ.topic,
          subtopic: baseQ.subtopic,
          sectionIndex: item.sectionIndex || 0,
          sectionCode: item.sectionCode || null,
          sectionTitle: item.sectionTitle || null,
          question: baseQ.question,
          options: order.map((origIdx) => baseQ.options[origIdx]),
          correctAnswer: order.indexOf(baseQ.correctAnswer),
          selectedAnswer: item.selectedAnswer,
          status: item.status,
          marksAwarded: item.marksAwarded || 0,
          explanation: baseQ.explanation,
          incorrectExplanations: order.map((origIdx) => baseQ.incorrectExplanations[origIdx])
        };
      });
    }

    getAttemptById(examId) {
      const record = this.state.history.find((h) => h.examId === examId);
      if (!record) return null;
      const copy = clone(record);
      copy.reviewItems = this._hydrateReviewItems(record);
      return copy;
    }

    getHistory(filters = {}) {
      const {
        examType = 'all',
        scope = 'all',
        subOption = 'all',
        academicYearId = 'all',
        subjectId = 'all',
        outcome = 'all'
      } = filters || {};

      return this.state.history
        .filter((h) => {
          if (examType !== 'all' && h.examType !== examType) return false;
          if (scope !== 'all' && h.scope !== scope) return false;
          if (subOption !== 'all' && h.subOption !== subOption) return false;
          if (academicYearId !== 'all' && h.academicYearId !== academicYearId) return false;
          if (subjectId !== 'all') {
            const directMatch = h.subjectId === subjectId;
            const breakdownMatch = h.subjectBreakdown && Boolean(h.subjectBreakdown[subjectId]);
            if (!directMatch && !breakdownMatch) return false;
          }
          if (outcome === 'pass' && !h.passed) return false;
          if (outcome === 'fail' && h.passed) return false;
          return true;
        })
        .map((h) => {
          const summary = clone(h);
          delete summary.items;
          return summary;
        });
    }

    getSummaryStats() {
      const hist = this.state.history;
      const stats = {
        totalExams: hist.length,
        passedCount: 0,
        failedCount: 0,
        passRatePercent: 0,
        bestPercentage: 0,
        bestAttemptLabel: '—',
        averagePercentage: 0,
        mostRecentAttempt: null,
        byExamType: {
          mcq: { total: 0, passed: 0, label: 'MCQ Examination' },
          'fill-blanks': { total: 0, passed: 0, label: 'Fill in the Blanks' },
          combined: { total: 0, passed: 0, label: 'MCQ + Fill in the Blanks' }
        },
        bySubOption: {},
        byYear: {},
        bySubject: {},
        byDifficulty: {
          easy: { total: 0, correct: 0, incorrect: 0, unanswered: 0, accuracyPercent: 0 },
          medium: { total: 0, correct: 0, incorrect: 0, unanswered: 0, accuracyPercent: 0 },
          hard: { total: 0, correct: 0, incorrect: 0, unanswered: 0, accuracyPercent: 0 }
        }
      };

      Object.keys(this.examConfig.SUB_OPTIONS).forEach((k) => {
        stats.bySubOption[k] = {
          total: 0,
          passed: 0,
          label: this.examConfig.SUB_OPTIONS[k].label
        };
      });

      this.config.getAcademicYears().forEach((y) => {
        stats.byYear[y.id] = { total: 0, passed: 0, bestPercent: 0, label: y.name };
      });

      this.config.getSubjects().forEach((s) => {
        stats.bySubject[s.id] = {
          totalQuestions: 0,
          correctQuestions: 0,
          examAppearances: 0,
          accuracyPercent: 0,
          label: s.name
        };
      });

      if (hist.length === 0) return stats;

      let pctSum = 0;
      hist.forEach((h, idx) => {
        if (idx === 0) {
          const rec = clone(h);
          delete rec.items;
          stats.mostRecentAttempt = rec;
        }
        if (h.passed) stats.passedCount += 1;
        else stats.failedCount += 1;

        const pct = Number(h.percentage) || 0;
        pctSum += pct;
        if (pct >= stats.bestPercentage) {
          stats.bestPercentage = pct;
          stats.bestAttemptLabel = `${h.marksObtained}/${h.maxMarks} (${pct}%)`;
        }

        if (stats.byExamType[h.examType]) {
          stats.byExamType[h.examType].total += 1;
          if (h.passed) stats.byExamType[h.examType].passed += 1;
        }
        if (stats.bySubOption[h.subOption]) {
          stats.bySubOption[h.subOption].total += 1;
          if (h.passed) stats.bySubOption[h.subOption].passed += 1;
        }
        if (stats.byYear[h.academicYearId]) {
          stats.byYear[h.academicYearId].total += 1;
          if (h.passed) stats.byYear[h.academicYearId].passed += 1;
          if (pct > stats.byYear[h.academicYearId].bestPercent) {
            stats.byYear[h.academicYearId].bestPercent = pct;
          }
        }

        if (h.difficultyBreakdown) {
          ['easy', 'medium', 'hard'].forEach((d) => {
            const hd = h.difficultyBreakdown[d];
            if (!hd) return;
            stats.byDifficulty[d].total += hd.total || 0;
            stats.byDifficulty[d].correct += hd.correct || 0;
            stats.byDifficulty[d].incorrect += hd.incorrect || 0;
            stats.byDifficulty[d].unanswered += hd.unanswered || 0;
          });
        }

        if (h.subjectBreakdown) {
          Object.keys(h.subjectBreakdown).forEach((sId) => {
            const sb = h.subjectBreakdown[sId];
            if (!stats.bySubject[sId]) return;
            stats.bySubject[sId].examAppearances += 1;
            stats.bySubject[sId].totalQuestions += sb.total || 0;
            stats.bySubject[sId].correctQuestions += sb.correct || 0;
          });
        }
      });

      ['easy', 'medium', 'hard'].forEach((d) => {
        const bd = stats.byDifficulty[d];
        bd.accuracyPercent = bd.total > 0 ? Math.round((bd.correct / bd.total) * 100) : 0;
      });
      Object.keys(stats.bySubject).forEach((sId) => {
        const bs = stats.bySubject[sId];
        bs.accuracyPercent = bs.totalQuestions > 0 ? Math.round((bs.correctQuestions / bs.totalQuestions) * 100) : 0;
      });

      stats.averagePercentage = Math.round(pctSum / hist.length);
      stats.passRatePercent = Math.round((stats.passedCount / hist.length) * 100);
      return stats;
    }

    getRepetitionStatus(subOption, academicYearId, subjectId) {
      const cfg = this.examConfig.getSubOption(subOption);
      const bucketKey = this.getBucketKey(subOption, academicYearId, subjectId);
      const sets = Array.isArray(this.state.repetitionQueues[bucketKey])
        ? this.state.repetitionQueues[bucketKey]
        : [];
      const recentIds = new Set();
      sets.forEach((arr) => arr.forEach((id) => recentIds.add(id)));
      return {
        bucketKey,
        recentExamCount: sets.length,
        maxWindowSets: cfg ? cfg.repetitionWindow : 15,
        recentlyUsedUniqueCount: recentIds.size
      };
    }

    clearHistoryAndQueues() {
      this.state.repetitionQueues = {};
      this.state.history = [];
      this._saveState();
    }
  }

  global.MedicalExamEngine = MedicalExamEngine;

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { MedicalExamEngine, STORAGE_KEY };
  }
})(typeof window !== 'undefined' ? window : globalThis);
