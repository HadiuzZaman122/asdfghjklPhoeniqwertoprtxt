/**
 * MUSEUM STATE, PROGRESS, RANDOMIZED VISIT PLAN & AUTO-SAVE MANAGER
 * -----------------------------------------------------------------------------
 * Handles:
 *   - Automatic persistence in localStorage
 *   - Per-visit quiz & answer-option randomization (saved & restored on resume;
 *     never repeated unnecessarily on consecutive new visits)
 *   - Dynamic exhibit-question resolution preserving exhibit-dependent questions
 *   - Always-accessible Museum Exit (exit is never locked by incomplete quizzes)
 *   - Hall completion stamps, qualitative journal snapshot & zone detection
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'museum_visit_state_v1';
  const LAST_SIG_KEY = 'museum_last_visit_sig_v1';
  const LAST_PUZZLE_SIG_KEY = 'museum_last_puzzle_sig_v1';

  function getLayout() {
    return global.museumLayout || {};
  }

  function getHalls() {
    return Array.isArray(global.museumHalls) ? global.museumHalls : [];
  }

  function getExhibits() {
    return Array.isArray(global.museumExhibits) ? global.museumExhibits : [];
  }

  function getQuestions() {
    return Array.isArray(global.museumQuestions) ? global.museumQuestions : [];
  }

  function getPuzzles() {
    return Array.isArray(global.museumPuzzles) ? global.museumPuzzles : [];
  }

  function getRegularPuzzles() {
    return Array.isArray(global.museumRegularPuzzles) ? global.museumRegularPuzzles : [];
  }

  function getPointsConfig() {
    if (global.MuseumPointsConfig) return global.MuseumPointsConfig;
    return {
      MCQ_RULES: { maxAttempts: 3, pointsByAttempt: { 1: 4, 2: 2, 3: 1 }, exhaustedPoints: 0 },
      JIGSAW_POINTS_BY_PIECES: { 9: 5, 16: 10, 25: 15 },
      getMcqPointsForAttempt: (n) => (n === 1 ? 4 : n === 2 ? 2 : n === 3 ? 1 : 0),
      getJigsawPointsForPieces: (c) => (c === 25 ? 15 : c === 16 ? 10 : c === 9 ? 5 : 0),
      getOtherActivityPoints: (_id, _type, override) =>
        typeof override === 'number' && Number.isFinite(override) ? Math.max(0, override) : 5,
      formatPointsEarned: (p) => (p === 0 ? '0 POINTS EARNED' : p === 1 ? '+1 POINT' : `+${p} POINTS`),
      pickCelebrationMessage: () => 'WELL DONE!'
    };
  }

  function computeTotalPointsFromRewards(awardedRewards) {
    if (!awardedRewards || typeof awardedRewards !== 'object') return 0;
    let total = 0;
    const seenBaseIds = new Set();
    Object.keys(awardedRewards).forEach((key) => {
      const r = awardedRewards[key];
      if (!r || typeof r !== 'object') return;
      const baseId = typeof r.activityId === 'string' && r.activityId ? r.activityId : key;
      if (seenBaseIds.has(baseId)) return;
      seenBaseIds.add(baseId);
      const pts = Number(r.points);
      if (Number.isFinite(pts) && pts > 0) total += pts;
    });
    return total;
  }

  function hasAwardForActivity(awardedRewards, rewardKey, baseActivityId) {
    if (!awardedRewards || typeof awardedRewards !== 'object') return false;
    if (rewardKey && Object.prototype.hasOwnProperty.call(awardedRewards, rewardKey)) return true;
    if (!baseActivityId) return false;
    return Object.keys(awardedRewards).some((k) => {
      const item = awardedRewards[k];
      return item && item.activityId === baseActivityId;
    });
  }

  function buildPuzzlePlan(prevPuzzleSig) {
    const L = global.MuseumJigsawLogic;
    const list = getPuzzles();
    if (!L || list.length === 0) {
      return { activePuzzleIndex: 0, highestUnlockedIndex: 0, items: {}, signature: '' };
    }
    return L.createVisitPuzzlePlan(list, prevPuzzleSig);
  }

  function reconcilePuzzlePlan(savedPlan, prevPuzzleSig) {
    const L = global.MuseumJigsawLogic;
    const list = getPuzzles();
    if (!L || list.length === 0) {
      return { activePuzzleIndex: 0, highestUnlockedIndex: 0, items: {}, signature: '' };
    }
    return L.reconcilePuzzlePlan(savedPlan, list, prevPuzzleSig);
  }

  function shuffleArray(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function buildSequentialIndices(len) {
    const res = [];
    for (let i = 0; i < len; i++) res.push(i);
    return res;
  }

  function computeVisitPlan(previousSignature) {
    const questions = getQuestions().filter((q) => q && q.id);
    const exhibits = getExhibits();

    let bestPlan = null;

    // Roll up to 8 times so a fresh visit does not repeat the immediately preceding arrangement
    for (let attempt = 0; attempt < 8; attempt++) {
      const exhibitQuestionMap = {};
      const claimedExhibits = new Set();

      // 1. Anchor all exhibit-dependent questions (`lockedToExhibit !== false`) to their exhibits
      const flexibleQuestions = [];
      questions.forEach((q) => {
        if (q.lockedToExhibit === false) {
          flexibleQuestions.push(q);
        } else if (q.exhibit) {
          exhibitQuestionMap[q.exhibit] = q.id;
          claimedExhibits.add(q.exhibit);
        }
      });

      // 2. Assign flexible questions randomly among compatible unclaimed exhibits in their hall
      const shuffledFlex = shuffleArray(flexibleQuestions);
      shuffledFlex.forEach((q) => {
        const sameHallFree = exhibits.filter(
          (ex) => ex.quizEnabled !== false && (!q.hall || ex.hallId === q.hall) && !claimedExhibits.has(ex.id)
        );
        if (sameHallFree.length > 0) {
          const picked = sameHallFree[Math.floor(Math.random() * sameHallFree.length)];
          exhibitQuestionMap[picked.id] = q.id;
          claimedExhibits.add(picked.id);
        } else if (q.exhibit && !claimedExhibits.has(q.exhibit)) {
          exhibitQuestionMap[q.exhibit] = q.id;
          claimedExhibits.add(q.exhibit);
        } else {
          // Fallback: attach to any still-unclaimed quiz-enabled exhibit across the museum
          const anyFree = exhibits.filter((ex) => ex.quizEnabled !== false && !claimedExhibits.has(ex.id));
          if (anyFree.length > 0) {
            const picked = anyFree[Math.floor(Math.random() * anyFree.length)];
            exhibitQuestionMap[picked.id] = q.id;
            claimedExhibits.add(picked.id);
          }
        }
      });

      // 3. Randomize encounter priority order across questions (always excluding final question)
      const challengeOrder = shuffleArray(questions.map((q) => q.id));

      // 4. Randomize answer-option order per question while preserving original indices
      const optionOrders = {};
      questions.forEach((q) => {
        const opts = Array.isArray(q.options) ? q.options : [];
        const base = buildSequentialIndices(opts.length);
        optionOrders[q.id] = q.keepOptionOrder ? base : shuffleArray(base);
      });

      const signature = JSON.stringify({
        m: exhibitQuestionMap,
        c: challengeOrder,
        o: optionOrders
      });

      bestPlan = {
        exhibitQuestionMap,
        challengeOrder,
        optionOrders,
        signature
      };

      if (!previousSignature || signature !== previousSignature) {
        break;
      }
    }

    return bestPlan;
  }

  function reconcileVisitPlan(savedPlan, previousSignature) {
    const questions = getQuestions().filter((q) => q && q.id);
    if (!savedPlan || typeof savedPlan !== 'object' || !savedPlan.exhibitQuestionMap) {
      return computeVisitPlan(previousSignature);
    }

    const validQuestionIds = new Set(questions.map((q) => q.id));
    const validExhibitIds = new Set(getExhibits().map((e) => e.id));

    const mapOut = {};
    const assignedQ = new Set();

    // Preserve existing saved exhibit->question bindings for Resume ("Continue Exploring")
    Object.keys(savedPlan.exhibitQuestionMap).forEach((exId) => {
      const qId = savedPlan.exhibitQuestionMap[exId];
      if (validExhibitIds.has(exId) && validQuestionIds.has(qId) && !assignedQ.has(qId)) {
        mapOut[exId] = qId;
        assignedQ.add(qId);
      }
    });

    // Attach any newly added questions without disturbing existing ones
    questions.forEach((q) => {
      if (assignedQ.has(q.id)) return;
      if (q.exhibit && validExhibitIds.has(q.exhibit) && !mapOut[q.exhibit]) {
        mapOut[q.exhibit] = q.id;
        assignedQ.add(q.id);
      } else {
        const free = getExhibits().find((ex) => ex.hallId === q.hall && !mapOut[ex.id]);
        if (free) {
          mapOut[free.id] = q.id;
          assignedQ.add(q.id);
        }
      }
    });

    const optionOrdersOut = {};
    const savedOpts = savedPlan.optionOrders && typeof savedPlan.optionOrders === 'object' ? savedPlan.optionOrders : {};
    questions.forEach((q) => {
      const n = Array.isArray(q.options) ? q.options.length : 0;
      const perm = savedOpts[q.id];
      const isValidPerm =
        Array.isArray(perm) &&
        perm.length === n &&
        new Set(perm).size === n &&
        perm.every((v) => Number.isInteger(v) && v >= 0 && v < n);
      if (isValidPerm) {
        optionOrdersOut[q.id] = perm.slice();
      } else {
        const base = buildSequentialIndices(n);
        optionOrdersOut[q.id] = q.keepOptionOrder ? base : shuffleArray(base);
      }
    });

    const savedOrder = Array.isArray(savedPlan.challengeOrder)
      ? savedPlan.challengeOrder.filter((id) => validQuestionIds.has(id))
      : [];
    const orderSet = new Set(savedOrder);
    questions.forEach((q) => {
      if (!orderSet.has(q.id)) {
        savedOrder.push(q.id);
        orderSet.add(q.id);
      }
    });

    const signature =
      typeof savedPlan.signature === 'string'
        ? savedPlan.signature
        : JSON.stringify({ m: mapOut, c: savedOrder, o: optionOrdersOut });

    return {
      exhibitQuestionMap: mapOut,
      challengeOrder: savedOrder,
      optionOrders: optionOrdersOut,
      signature
    };
  }

  function createDefaultState(previousSignature, prevPuzzleSignature) {
    const layout = getLayout();
    const spawn = (layout.exterior && layout.exterior.spawn) || { x: 0, z: 22.5, yaw: 0 };
    return {
      version: 3,
      hasStarted: false,
      enteredMuseum: false,
      receptionSeen: false,
      position: {
        x: spawn.x,
        y: 1.72,
        z: spawn.z,
        yaw: spawn.yaw || 0,
        pitch: 0
      },
      currentZone: 'exterior',
      visitedHalls: [],
      visitedExhibits: [],
      completedQuizIds: [],
      completedHallIds: [],
      collectedStamps: [],
      totalPoints: 0,
      quizRecords: {},
      jigsawRecords: {},
      customActivityRecords: {},
      awardedRewards: {},
      controlMode: 'joystick',
      soundMuted: false,
      soundVolume: 0.65,
      visitPlan: computeVisitPlan(previousSignature),
      puzzlePlan: buildPuzzlePlan(prevPuzzleSignature),
      endingState: {
        sanctuaryEntered: false,
        finalQuestionAnswered: false,
        letterRead: false,
        slideshowDone: false
      },
      updatedAt: 0
    };
  }

  function normalizeState(raw, previousSignature, prevPuzzleSignature) {
    if (!raw || typeof raw !== 'object') return createDefaultState(previousSignature, prevPuzzleSignature);

    const def = {
      position: ((getLayout().exterior && getLayout().exterior.spawn) || { x: 0, z: 22.5, yaw: 0 })
    };
    const validExhibitIds = new Set(getExhibits().map((e) => e.id));
    const validQuizIds = new Set(getQuestions().map((q) => q.id));
    const validHallIds = new Set(getHalls().map((h) => h.id));
    const validPuzzleIds = new Set(getPuzzles().map((p) => p.id));

    const completedQuizSet = new Set(
      Array.isArray(raw.completedQuizIds)
        ? raw.completedQuizIds.filter((id) => validQuizIds.has(id))
        : []
    );

    const quizRecords = {};
    const rawQRecs = raw.quizRecords && typeof raw.quizRecords === 'object' ? raw.quizRecords : {};
    Object.keys(rawQRecs).forEach((qId) => {
      if (!validQuizIds.has(qId)) return;
      const r = rawQRecs[qId];
      if (!r || typeof r !== 'object') return;
      const attemptsUsed = Math.max(0, Math.min(3, Number.isInteger(r.attemptsUsed) ? r.attemptsUsed : 0));
      const completed = Boolean(r.completed || completedQuizSet.has(qId));
      const correct = Boolean(r.correct && completed);
      const pts = Number.isFinite(Number(r.pointsEarned)) ? Math.max(0, Number(r.pointsEarned)) : 0;
      const selectedIndices = Array.isArray(r.selectedIndices)
        ? Array.from(new Set(r.selectedIndices.filter((i) => Number.isInteger(i) && i >= 0)))
        : [];
      quizRecords[qId] = {
        questionId: qId,
        attemptsUsed: completed && attemptsUsed === 0 ? 1 : attemptsUsed,
        completed,
        correct,
        pointsEarned: pts,
        selectedIndices,
        completedAt: typeof r.completedAt === 'number' ? r.completedAt : 0
      };
      if (completed) completedQuizSet.add(qId);
    });

    completedQuizSet.forEach((qId) => {
      if (!quizRecords[qId]) {
        quizRecords[qId] = {
          questionId: qId,
          attemptsUsed: 1,
          completed: true,
          correct: true,
          pointsEarned: 0,
          selectedIndices: [],
          completedAt: 0
        };
      }
    });

    const jigsawRecords = {};
    const rawJRecs = raw.jigsawRecords && typeof raw.jigsawRecords === 'object' ? raw.jigsawRecords : {};
    Object.keys(rawJRecs).forEach((pId) => {
      if (!validPuzzleIds.has(pId)) return;
      const r = rawJRecs[pId];
      if (!r || typeof r !== 'object') return;
      jigsawRecords[pId] = {
        puzzleId: pId,
        completed: Boolean(r.completed),
        pieceCount: [9, 16, 25].includes(r.pieceCount) ? r.pieceCount : 9,
        pointsEarned: Number.isFinite(Number(r.pointsEarned)) ? Math.max(0, Number(r.pointsEarned)) : 0,
        completedAt: typeof r.completedAt === 'number' ? r.completedAt : 0
      };
    });

    const customActivityRecords = {};
    const rawCustom =
      raw.customActivityRecords && typeof raw.customActivityRecords === 'object'
        ? raw.customActivityRecords
        : {};
    Object.keys(rawCustom).forEach((id) => {
      const r = rawCustom[id];
      if (!r || typeof r !== 'object') return;
      customActivityRecords[id] = {
        activityId: id,
        title: typeof r.title === 'string' ? r.title : id,
        category: typeof r.category === 'string' ? r.category : 'regular-puzzle',
        hallId: typeof r.hallId === 'string' ? r.hallId : null,
        completed: Boolean(r.completed),
        pointsEarned: Number.isFinite(Number(r.pointsEarned)) ? Math.max(0, Number(r.pointsEarned)) : 0,
        completedAt: typeof r.completedAt === 'number' ? r.completedAt : 0
      };
    });

    const awardedRewards = {};
    const rawRewards = raw.awardedRewards && typeof raw.awardedRewards === 'object' ? raw.awardedRewards : {};
    const seenBaseActivityIds = new Set();
    Object.keys(rawRewards).forEach((key) => {
      const r = rawRewards[key];
      if (!r || typeof r !== 'object') return;
      const baseId = typeof r.activityId === 'string' && r.activityId ? r.activityId : key;
      if (seenBaseActivityIds.has(baseId)) return;
      seenBaseActivityIds.add(baseId);
      awardedRewards[key] = {
        rewardKey: key,
        activityId: baseId,
        category: typeof r.category === 'string' ? r.category : 'other',
        subCategory: typeof r.subCategory === 'string' ? r.subCategory : '',
        hallId: typeof r.hallId === 'string' ? r.hallId : null,
        points: Number.isFinite(Number(r.points)) ? Math.max(0, Number(r.points)) : 0,
        attemptsUsed: Number.isInteger(r.attemptsUsed) ? r.attemptsUsed : undefined,
        pieceCount: Number.isInteger(r.pieceCount) ? r.pieceCount : undefined,
        correct: typeof r.correct === 'boolean' ? r.correct : undefined,
        awardedAt: typeof r.awardedAt === 'number' ? r.awardedAt : 0
      };
    });

    const pos = raw.position && typeof raw.position === 'object' ? raw.position : {};
    return {
      version: 3,
      hasStarted: Boolean(raw.hasStarted),
      enteredMuseum: Boolean(raw.enteredMuseum),
      receptionSeen: Boolean(raw.receptionSeen),
      position: {
        x: typeof pos.x === 'number' && Number.isFinite(pos.x) ? pos.x : def.position.x,
        y: typeof pos.y === 'number' && Number.isFinite(pos.y) ? pos.y : 1.72,
        z: typeof pos.z === 'number' && Number.isFinite(pos.z) ? pos.z : def.position.z,
        yaw: typeof pos.yaw === 'number' && Number.isFinite(pos.yaw) ? pos.yaw : def.position.yaw || 0,
        pitch:
          typeof pos.pitch === 'number' && Number.isFinite(pos.pitch)
            ? Math.max(-1.0, Math.min(1.0, pos.pitch))
            : 0
      },
      currentZone: typeof raw.currentZone === 'string' ? raw.currentZone : 'exterior',
      visitedHalls: Array.isArray(raw.visitedHalls)
        ? raw.visitedHalls.filter((id) => validHallIds.has(id))
        : [],
      visitedExhibits: Array.isArray(raw.visitedExhibits)
        ? raw.visitedExhibits.filter((id) => validExhibitIds.has(id))
        : [],
      completedQuizIds: Array.from(completedQuizSet),
      completedHallIds: Array.isArray(raw.completedHallIds)
        ? raw.completedHallIds.filter((id) => validHallIds.has(id))
        : [],
      collectedStamps: Array.isArray(raw.collectedStamps)
        ? raw.collectedStamps.filter((id) => validHallIds.has(id))
        : [],
      totalPoints: computeTotalPointsFromRewards(awardedRewards),
      quizRecords,
      jigsawRecords,
      customActivityRecords,
      awardedRewards,
      controlMode: raw.controlMode === 'tap' ? 'tap' : 'joystick',
      soundMuted: Boolean(raw.soundMuted),
      soundVolume:
        typeof raw.soundVolume === 'number' && Number.isFinite(raw.soundVolume)
          ? Math.max(0, Math.min(1, raw.soundVolume))
          : 0.65,
      visitPlan: reconcileVisitPlan(raw.visitPlan, previousSignature),
      puzzlePlan: reconcilePuzzlePlan(raw.puzzlePlan, prevPuzzleSignature),
      endingState: {
        sanctuaryEntered: Boolean(raw.endingState && raw.endingState.sanctuaryEntered),
        finalQuestionAnswered: Boolean(raw.endingState && raw.endingState.finalQuestionAnswered),
        letterRead: Boolean(raw.endingState && raw.endingState.letterRead),
        slideshowDone: Boolean(raw.endingState && raw.endingState.slideshowDone)
      },
      updatedAt: typeof raw.updatedAt === 'number' ? raw.updatedAt : 0
    };
  }

  class MuseumStateManager {
    constructor(storage) {
      this.storage = storage || this._resolveStorage();
      this._listeners = new Set();
      this.state = null;
      this.load();
    }

    _resolveStorage() {
      try {
        if (typeof global.localStorage !== 'undefined') {
          return global.localStorage;
        }
      } catch (err) {
        return null;
      }
      return null;
    }

    _getLastSignature() {
      if (!this.storage) return null;
      try {
        return this.storage.getItem(LAST_SIG_KEY);
      } catch (err) {
        return null;
      }
    }

    _saveLastSignature(sig) {
      if (!this.storage || !sig) return;
      try {
        this.storage.setItem(LAST_SIG_KEY, sig);
      } catch (err) { }
    }

    _getLastPuzzleSignature() {
      if (!this.storage) return null;
      try {
        return this.storage.getItem(LAST_PUZZLE_SIG_KEY);
      } catch (err) {
        return null;
      }
    }

    _saveLastPuzzleSignature(sig) {
      if (!this.storage || !sig) return;
      try {
        this.storage.setItem(LAST_PUZZLE_SIG_KEY, sig);
      } catch (err) { }
    }

    subscribe(fn) {
      if (typeof fn === 'function') this._listeners.add(fn);
      return () => this._listeners.delete(fn);
    }

    _emit(eventType, detail) {
      this._listeners.forEach((fn) => {
        try {
          fn(eventType, detail, this.state);
        } catch (err) { }
      });
    }

    hasSavedVisit() {
      if (!this.storage) return false;
      try {
        const raw = this.storage.getItem(STORAGE_KEY);
        if (!raw) return false;
        const parsed = JSON.parse(raw);
        return Boolean(parsed && parsed.hasStarted);
      } catch (err) {
        return false;
      }
    }

    load() {
      const prevSig = this._getLastSignature();
      const prevPuzzleSig = this._getLastPuzzleSignature();
      if (!this.storage) {
        this.state = createDefaultState(prevSig, prevPuzzleSig);
        return this.state;
      }
      try {
        const raw = this.storage.getItem(STORAGE_KEY);
        if (!raw) {
          this.state = createDefaultState(prevSig, prevPuzzleSig);
          return this.state;
        }
        this.state = normalizeState(JSON.parse(raw), prevSig, prevPuzzleSig);
        this.evaluateHallCompletions(true);
        return this.state;
      } catch (err) {
        this.state = createDefaultState(prevSig, prevPuzzleSig);
        return this.state;
      }
    }

    save() {
      this.state.updatedAt = Date.now();
      if (this.state.visitPlan && this.state.visitPlan.signature) {
        this._saveLastSignature(this.state.visitPlan.signature);
      }
      if (this.state.puzzlePlan && this.state.puzzlePlan.signature) {
        this._saveLastPuzzleSignature(this.state.puzzlePlan.signature);
      }
      if (!this.storage) return;
      try {
        this.storage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      } catch (err) { }
    }

    resetVisit(preserveAudioAndControl = true) {
      const prevMode = this.state ? this.state.controlMode : 'joystick';
      const prevMuted = this.state ? this.state.soundMuted : false;
      const prevVol = this.state ? this.state.soundVolume : 0.65;
      const currentSig =
        (this.state && this.state.visitPlan && this.state.visitPlan.signature) ||
        this._getLastSignature();
      const currentPuzzleSig =
        (this.state && this.state.puzzlePlan && this.state.puzzlePlan.signature) ||
        this._getLastPuzzleSignature();

      if (currentSig) this._saveLastSignature(currentSig);
      if (currentPuzzleSig) this._saveLastPuzzleSignature(currentPuzzleSig);

      this.state = createDefaultState(currentSig, currentPuzzleSig);
      if (preserveAudioAndControl) {
        this.state.controlMode = prevMode;
        this.state.soundMuted = prevMuted;
        this.state.soundVolume = prevVol;
      }
      if (this.state.visitPlan && this.state.visitPlan.signature) {
        this._saveLastSignature(this.state.visitPlan.signature);
      }
      if (this.state.puzzlePlan && this.state.puzzlePlan.signature) {
        this._saveLastPuzzleSignature(this.state.puzzlePlan.signature);
      }
      if (this.storage) {
        try {
          this.storage.removeItem(STORAGE_KEY);
        } catch (err) { }
      }
      this._emit('reset', null);
      return this.state;
    }

    // -------------------------------------------------------------------------
    // OPTIONAL PUZZLE STATE (Independent from Quiz, Badges, Stamps & Exit)
    // -------------------------------------------------------------------------
    getPuzzlePlan() {
      if (!this.state.puzzlePlan) {
        this.state.puzzlePlan = buildPuzzlePlan(this._getLastPuzzleSignature());
      }
      return this.state.puzzlePlan;
    }

    setActivePuzzleIndex(idx) {
      const plan = this.getPuzzlePlan();
      const list = getPuzzles();
      if (list.length === 0) return;
      const capped = Math.max(0, Math.min(plan.highestUnlockedIndex, idx));
      if (plan.activePuzzleIndex !== capped) {
        plan.activePuzzleIndex = capped;
        this.state.hasStarted = true;
        this.save();
      }
    }

    setPuzzleDifficulty(puzzleId, pieceCount) {
      const plan = this.getPuzzlePlan();
      const list = getPuzzles();
      const idx = list.findIndex((p) => p.id === puzzleId);
      if (idx < 0 || !global.MuseumJigsawLogic) return null;

      const fresh = global.MuseumJigsawLogic.buildFreshPuzzleItem(list[idx], idx, pieceCount);
      fresh.hasChosenDifficulty = true;
      plan.items[puzzleId] = fresh;
      plan.activePuzzleIndex = idx;
      plan.signature = list
        .map((p) => `${p.id}:${plan.items[p.id].pieceCount}:${plan.items[p.id].trayOrder.join(',')}`)
        .join('|');
      this.state.hasStarted = true;
      this.save();
      return fresh;
    }

    updatePuzzleProgress(puzzleId, snappedIds, solved) {
      const plan = this.getPuzzlePlan();
      const list = getPuzzles();
      const entry = plan.items && plan.items[puzzleId];
      if (!entry) {
        return {
          unlockedNextIndex: null,
          completedNow: false,
          alreadyRewarded: false,
          pointsEarned: 0,
          totalPoints: this.getTotalPoints(),
          pieceCount: 9
        };
      }

      const prevSolved = Boolean(entry.solved);
      this.state.hasStarted = true;
      entry.hasChosenDifficulty = true;
      entry.snappedIds = Array.isArray(snappedIds) ? snappedIds.slice() : [];
      entry.solved = Boolean(solved || entry.snappedIds.length >= entry.pieceCount);
      plan.highestUnlockedIndex = Math.max(0, list.length - 1);

      let rewardOutcome = {
        completedNow: false,
        alreadyRewarded: Boolean(
          hasAwardForActivity(this.state.awardedRewards, 'jigsaw:' + puzzleId, puzzleId)
        ),
        pointsEarned: 0,
        savedPoints:
          (this.state.jigsawRecords &&
            this.state.jigsawRecords[puzzleId] &&
            this.state.jigsawRecords[puzzleId].pointsEarned) ||
          0,
        totalPoints: this.getTotalPoints(),
        pieceCount: entry.pieceCount
      };

      if (entry.solved) {
        rewardOutcome = this._recordJigsawReward(puzzleId, entry.pieceCount, !prevSolved);
      } else {
        this.save();
      }

      return Object.assign({ unlockedNextIndex: null }, rewardOutcome);
    }

    _recordJigsawReward(puzzleId, pieceCount, emitCompletionEvent) {
      const cfg = getPointsConfig();
      const validPieceCount = [9, 16, 25].includes(pieceCount) ? pieceCount : 9;
      if (!this.state.jigsawRecords) this.state.jigsawRecords = {};
      if (!this.state.awardedRewards) this.state.awardedRewards = {};

      const rewardKey = 'jigsaw:' + puzzleId;
      const alreadyRewarded = hasAwardForActivity(this.state.awardedRewards, rewardKey, puzzleId);
      let pointsEarned = 0;

      if (!alreadyRewarded) {
        pointsEarned = cfg.getJigsawPointsForPieces(validPieceCount);
        this.state.awardedRewards[rewardKey] = {
          rewardKey,
          activityId: puzzleId,
          category: 'jigsaw',
          subCategory: 'jigsaw',
          hallId: 'hall-7',
          points: pointsEarned,
          pieceCount: validPieceCount,
          awardedAt: Date.now()
        };
        this.state.jigsawRecords[puzzleId] = {
          puzzleId,
          completed: true,
          pieceCount: validPieceCount,
          pointsEarned,
          completedAt: Date.now()
        };
        this.state.totalPoints = computeTotalPointsFromRewards(this.state.awardedRewards);
        this.save();
        this._emit('jigsawCompleted', {
          puzzleId,
          pieceCount: validPieceCount,
          pointsEarned,
          totalPoints: this.state.totalPoints
        });
        if (pointsEarned > 0) {
          this._emit('pointsChanged', {
            delta: pointsEarned,
            totalPoints: this.state.totalPoints,
            source: rewardKey
          });
        }
      } else {
        const existingRec = this.state.jigsawRecords[puzzleId];
        if (!existingRec) {
          const existingReward = this.state.awardedRewards[rewardKey];
          this.state.jigsawRecords[puzzleId] = {
            puzzleId,
            completed: true,
            pieceCount: (existingReward && existingReward.pieceCount) || validPieceCount,
            pointsEarned: (existingReward && existingReward.points) || 0,
            completedAt: (existingReward && existingReward.awardedAt) || Date.now()
          };
        }
        this.save();
        if (emitCompletionEvent) {
          this._emit('jigsawCompleted', {
            puzzleId,
            pieceCount: validPieceCount,
            pointsEarned: 0,
            totalPoints: this.state.totalPoints
          });
        }
      }

      const savedRec = this.state.jigsawRecords[puzzleId];
      return {
        completedNow: !alreadyRewarded,
        alreadyRewarded,
        pointsEarned,
        savedPoints: savedRec ? savedRec.pointsEarned : 0,
        pieceCount: (savedRec && savedRec.pieceCount) || validPieceCount,
        totalPoints: this.state.totalPoints
      };
    }

    completeJigsawPuzzle(puzzleId, pieceCount) {
      const plan = this.getPuzzlePlan();
      const entry = plan.items && plan.items[puzzleId];
      if (!entry) return this._recordJigsawReward(puzzleId, pieceCount || 9, true);
      if (pieceCount && [9, 16, 25].includes(pieceCount) && entry.pieceCount !== pieceCount) {
        entry.pieceCount = pieceCount;
      }
      const allIds = [];
      for (let i = 0; i < entry.pieceCount; i++) allIds.push(i);
      return this.updatePuzzleProgress(puzzleId, allIds, true);
    }

    getTotalPoints() {
      this.state.totalPoints = computeTotalPointsFromRewards(this.state.awardedRewards);
      return this.state.totalPoints;
    }

    getQuizRecord(questionId) {
      const existing = this.state.quizRecords && this.state.quizRecords[questionId];
      if (existing) {
        return {
          questionId: existing.questionId,
          attemptsUsed: existing.attemptsUsed || 0,
          completed: Boolean(existing.completed),
          correct: Boolean(existing.correct),
          pointsEarned: existing.pointsEarned || 0,
          selectedIndices: Array.isArray(existing.selectedIndices) ? existing.selectedIndices.slice() : [],
          completedAt: existing.completedAt || 0
        };
      }
      const fallbackSolved = this.state.completedQuizIds.includes(questionId);
      return {
        questionId,
        attemptsUsed: fallbackSolved ? 1 : 0,
        completed: fallbackSolved,
        correct: fallbackSolved,
        pointsEarned: 0,
        selectedIndices: [],
        completedAt: 0
      };
    }

    /**
     * Submits a single answer attempt for any hall MCQ (text, image, relationship, knowledge).
     * Attempt 1 correct -> 4 pts, Attempt 2 -> 2 pts, Attempt 3 -> 1 pt, 3 fails -> 0 pts.
     * Prevents duplicate points and blocks extra attempts after completion or 3 fails.
     */
    submitQuizAnswer(questionId, origIndex) {
      const q = getQuestions().find((item) => item.id === questionId);
      if (!q) {
        return {
          ignored: true,
          alreadyCompleted: false,
          completed: false,
          correct: false,
          pointsEarned: 0,
          savedPoints: 0,
          totalPoints: this.getTotalPoints(),
          newlyCompletedHalls: [],
          allChallengesJustFinished: false
        };
      }

      if (!this.state.quizRecords) this.state.quizRecords = {};
      if (!this.state.awardedRewards) this.state.awardedRewards = {};

      if (!this.state.quizRecords[questionId]) {
        const legacyDone = this.state.completedQuizIds.includes(questionId);
        this.state.quizRecords[questionId] = {
          questionId,
          attemptsUsed: legacyDone ? 1 : 0,
          completed: legacyDone,
          correct: legacyDone,
          pointsEarned: 0,
          selectedIndices: [],
          completedAt: 0
        };
      }

      const rec = this.state.quizRecords[questionId];
      const cfg = getPointsConfig();
      const maxAttempts = cfg.MCQ_RULES.maxAttempts || 3;

      if (rec.completed || rec.attemptsUsed >= maxAttempts) {
        return {
          ignored: true,
          alreadyCompleted: true,
          questionId,
          attemptNumber: rec.attemptsUsed,
          attemptsUsed: rec.attemptsUsed,
          attemptsRemaining: 0,
          correct: Boolean(rec.correct),
          completed: true,
          exhausted: !rec.correct,
          pointsEarned: 0,
          savedPoints: rec.pointsEarned || 0,
          totalPoints: this.getTotalPoints(),
          newlyCompletedHalls: [],
          allChallengesJustFinished: false
        };
      }

      this.state.hasStarted = true;
      const isCorrect = Number(origIndex) === Number(q.correctAnswer);
      rec.attemptsUsed = Math.min(maxAttempts, (rec.attemptsUsed || 0) + 1);
      if (Number.isInteger(origIndex) && origIndex >= 0 && !rec.selectedIndices.includes(origIndex)) {
        rec.selectedIndices.push(origIndex);
      }

      const targetExhibitId = this.getExhibitIdForQuestion(questionId) || q.exhibit;
      const ex = targetExhibitId ? this.getExhibitById(targetExhibitId) : null;
      const resolvedHall = (ex && ex.hallId) || q.hall;
      const rewardKey = 'mcq:' + questionId;

      if (isCorrect) {
        rec.completed = true;
        rec.correct = true;
        rec.completedAt = Date.now();

        let awardedNow = 0;
        if (!hasAwardForActivity(this.state.awardedRewards, rewardKey, questionId)) {
          awardedNow = cfg.getMcqPointsForAttempt(rec.attemptsUsed);
          this.state.awardedRewards[rewardKey] = {
            rewardKey,
            activityId: questionId,
            category: 'mcq',
            subCategory: q.category || q.type || 'text',
            hallId: resolvedHall || null,
            points: awardedNow,
            attemptsUsed: rec.attemptsUsed,
            correct: true,
            awardedAt: Date.now()
          };
          rec.pointsEarned = awardedNow;
        }

        const compRes = this._finalizeQuizCompletion(q);
        this.state.totalPoints = computeTotalPointsFromRewards(this.state.awardedRewards);
        this.save();
        this._emit('quizAttempt', { questionId, attemptsUsed: rec.attemptsUsed, correct: true, pointsEarned: awardedNow });
        if (awardedNow > 0) {
          this._emit('pointsChanged', {
            delta: awardedNow,
            totalPoints: this.state.totalPoints,
            source: rewardKey
          });
        }

        return {
          ignored: false,
          alreadyCompleted: false,
          exhausted: false,
          questionId,
          attemptNumber: rec.attemptsUsed,
          attemptsUsed: rec.attemptsUsed,
          attemptsRemaining: 0,
          correct: true,
          completed: true,
          pointsEarned: awardedNow,
          savedPoints: rec.pointsEarned,
          totalPoints: this.state.totalPoints,
          newlyCompletedHalls: compRes.newlyCompletedHalls,
          allChallengesJustFinished: compRes.allChallengesJustFinished
        };
      }

      if (rec.attemptsUsed >= maxAttempts) {
        rec.attemptsUsed = maxAttempts;
        rec.completed = true;
        rec.correct = false;
        rec.pointsEarned = cfg.MCQ_RULES.exhaustedPoints || 0;
        rec.completedAt = Date.now();

        if (!hasAwardForActivity(this.state.awardedRewards, rewardKey, questionId)) {
          this.state.awardedRewards[rewardKey] = {
            rewardKey,
            activityId: questionId,
            category: 'mcq',
            subCategory: q.category || q.type || 'text',
            hallId: resolvedHall || null,
            points: 0,
            attemptsUsed: maxAttempts,
            correct: false,
            awardedAt: Date.now()
          };
        }

        const compRes = this._finalizeQuizCompletion(q);
        this.state.totalPoints = computeTotalPointsFromRewards(this.state.awardedRewards);
        this.save();
        this._emit('quizAttempt', { questionId, attemptsUsed: maxAttempts, correct: false, pointsEarned: 0 });

        return {
          ignored: false,
          alreadyCompleted: false,
          exhausted: true,
          questionId,
          attemptNumber: maxAttempts,
          attemptsUsed: maxAttempts,
          attemptsRemaining: 0,
          correct: false,
          completed: true,
          pointsEarned: 0,
          savedPoints: 0,
          totalPoints: this.state.totalPoints,
          newlyCompletedHalls: compRes.newlyCompletedHalls,
          allChallengesJustFinished: compRes.allChallengesJustFinished
        };
      }

      // Attempt 1 or 2 wrong — attempts still remain
      rec.completed = false;
      rec.correct = false;
      this.save();
      this._emit('quizAttempt', { questionId, attemptsUsed: rec.attemptsUsed, correct: false, pointsEarned: 0 });

      return {
        ignored: false,
        alreadyCompleted: false,
        exhausted: false,
        questionId,
        attemptNumber: rec.attemptsUsed,
        attemptsUsed: rec.attemptsUsed,
        attemptsRemaining: maxAttempts - rec.attemptsUsed,
        correct: false,
        completed: false,
        pointsEarned: 0,
        savedPoints: 0,
        totalPoints: this.getTotalPoints(),
        newlyCompletedHalls: [],
        allChallengesJustFinished: false
      };
    }

    /**
     * Completes a configurable non-MCQ activity or regular puzzle, guaranteeing
     * single reward per activity ID (never double-awarded with MCQ or replays).
     */
    completeCustomActivity(activityId, { title, category = 'regular-puzzle', hallId = null, points } = {}) {
      if (!activityId) return { completedNow: false, alreadyRewarded: true, pointsEarned: 0, totalPoints: this.getTotalPoints() };
      if (!this.state.customActivityRecords) this.state.customActivityRecords = {};
      if (!this.state.awardedRewards) this.state.awardedRewards = {};

      const rewardKey = 'other:' + activityId;
      const alreadyRewarded = hasAwardForActivity(this.state.awardedRewards, rewardKey, activityId);
      if (alreadyRewarded) {
        const prev = this.state.customActivityRecords[activityId];
        return {
          completedNow: false,
          alreadyRewarded: true,
          pointsEarned: 0,
          savedPoints: prev ? prev.pointsEarned : 0,
          totalPoints: this.getTotalPoints()
        };
      }

      const cfg = getPointsConfig();
      const awarded = cfg.getOtherActivityPoints(activityId, category, points);
      this.state.hasStarted = true;
      this.state.awardedRewards[rewardKey] = {
        rewardKey,
        activityId,
        category: category === 'regular-puzzle' ? 'regular-puzzle' : 'other',
        subCategory: category,
        hallId,
        points: awarded,
        awardedAt: Date.now()
      };
      this.state.customActivityRecords[activityId] = {
        activityId,
        title: title || activityId,
        category: category === 'regular-puzzle' ? 'regular-puzzle' : 'other',
        hallId,
        completed: true,
        pointsEarned: awarded,
        completedAt: Date.now()
      };
      this.state.totalPoints = computeTotalPointsFromRewards(this.state.awardedRewards);
      this.save();
      this._emit('activityCompleted', this.state.customActivityRecords[activityId]);
      if (awarded > 0) {
        this._emit('pointsChanged', {
          delta: awarded,
          totalPoints: this.state.totalPoints,
          source: rewardKey
        });
      }

      return {
        completedNow: true,
        alreadyRewarded: false,
        pointsEarned: awarded,
        savedPoints: awarded,
        totalPoints: this.state.totalPoints
      };
    }

    markStarted() {
      if (!this.state.hasStarted) {
        this.state.hasStarted = true;
        this.save();
      }
    }

    setControlMode(mode) {
      const next = mode === 'tap' ? 'tap' : 'joystick';
      if (this.state.controlMode !== next) {
        this.state.controlMode = next;
        this.save();
        this._emit('controlMode', next);
      }
    }

    setAudioSettings({ muted, volume }) {
      if (typeof muted === 'boolean') this.state.soundMuted = muted;
      if (typeof volume === 'number' && Number.isFinite(volume)) {
        this.state.soundVolume = Math.max(0, Math.min(1, volume));
      }
      this.save();
      this._emit('audio', {
        muted: this.state.soundMuted,
        volume: this.state.soundVolume
      });
    }

    updatePosition(x, y, z, yaw, pitch, skipSave) {
      this.state.position.x = x;
      this.state.position.y = y;
      this.state.position.z = z;
      this.state.position.yaw = yaw;
      this.state.position.pitch = pitch;

      const prevZone = this.state.currentZone;
      const nextZone = MuseumStateManager.detectZone(x, z);
      this.state.currentZone = nextZone;

      let zoneChanged = false;
      if (nextZone !== prevZone) {
        zoneChanged = true;
        if (nextZone.startsWith('hall-') && !this.state.visitedHalls.includes(nextZone)) {
          this.state.visitedHalls.push(nextZone);
        }
        if (nextZone !== 'exterior' && !this.state.enteredMuseum) {
          this.state.enteredMuseum = true;
          this.state.hasStarted = true;
        }
        if (nextZone === 'sanctuary') {
          this.state.endingState.sanctuaryEntered = true;
        }
        this._emit('zoneChange', { from: prevZone, to: nextZone });
      }

      if (!skipSave) {
        this.save();
      }
      return zoneChanged;
    }

    markReceptionSeen() {
      if (!this.state.receptionSeen || !this.state.enteredMuseum) {
        this.state.receptionSeen = true;
        this.state.enteredMuseum = true;
        this.state.hasStarted = true;
        this.save();
      }
    }

    getExhibitById(exhibitId) {
      return getExhibits().find((ex) => ex.id === exhibitId) || null;
    }

    getExhibitIdForQuestion(questionId) {
      const map = this.state.visitPlan && this.state.visitPlan.exhibitQuestionMap;
      if (map) {
        const entry = Object.keys(map).find((exId) => map[exId] === questionId);
        if (entry) return entry;
      }
      const q = getQuestions().find((item) => item.id === questionId);
      return q ? q.exhibit : null;
    }

    getQuestionForExhibit(exhibit) {
      if (!exhibit) return null;
      const questions = getQuestions();
      const map = this.state.visitPlan && this.state.visitPlan.exhibitQuestionMap;
      if (map && Object.prototype.hasOwnProperty.call(map, exhibit.id)) {
        const mappedQId = map[exhibit.id];
        return questions.find((q) => q.id === mappedQId) || null;
      }
      if (!exhibit.quizEnabled) return null;
      return (
        questions.find(
          (q) =>
            (exhibit.questionId && q.id === exhibit.questionId) ||
            q.exhibit === exhibit.id
        ) || null
      );
    }

    getShuffledOptions(question) {
      if (!question || !Array.isArray(question.options)) return [];
      const orderMap = this.state.visitPlan && this.state.visitPlan.optionOrders;
      const perm = orderMap && orderMap[question.id];
      if (Array.isArray(perm) && perm.length === question.options.length) {
        return perm.map((origIdx) => ({
          text: question.options[origIdx],
          origIndex: origIdx
        }));
      }
      return question.options.map((text, idx) => ({ text, origIndex: idx }));
    }

    isAnswerCorrect(question, displayedIndex) {
      if (!question || !Array.isArray(question.options)) return false;
      const shuffled = this.getShuffledOptions(question);
      const chosen = shuffled[displayedIndex];
      if (!chosen) return false;
      return chosen.origIndex === question.correctAnswer;
    }

    getQuestionsForHall(hallId) {
      const exhibitsInHall = getExhibits().filter((ex) => ex.hallId === hallId);
      const result = [];
      const seen = new Set();
      exhibitsInHall.forEach((ex) => {
        const q = this.getQuestionForExhibit(ex);
        if (q && !seen.has(q.id)) {
          seen.add(q.id);
          result.push(q);
        }
      });
      getQuestions().forEach((q) => {
        if (q.hall === hallId && !seen.has(q.id)) {
          seen.add(q.id);
          result.push(q);
        }
      });
      return result;
    }

    markExhibitVisited(exhibitId) {
      const exhibit = this.getExhibitById(exhibitId);
      if (!exhibit) return { newlyVisited: false, newlyCompletedHalls: [] };
      this.state.hasStarted = true;

      let newlyVisited = false;
      if (!this.state.visitedExhibits.includes(exhibitId)) {
        this.state.visitedExhibits.push(exhibitId);
        newlyVisited = true;
        this._emit('exhibitVisited', exhibit);
      }

      if (!this.state.visitedHalls.includes(exhibit.hallId)) {
        this.state.visitedHalls.push(exhibit.hallId);
      }

      const newlyCompletedHalls = this.evaluateHallCompletions(false);
      this.save();
      return { newlyVisited, newlyCompletedHalls };
    }

    _finalizeQuizCompletion(q) {
      const questionId = q.id;
      const wasAllComplete = this.areAllRequiredChallengesComplete();

      let newlyCompleted = false;
      if (!this.state.completedQuizIds.includes(questionId)) {
        this.state.completedQuizIds.push(questionId);
        newlyCompleted = true;

        const targetExhibitId = this.getExhibitIdForQuestion(questionId) || q.exhibit;
        if (targetExhibitId && !this.state.visitedExhibits.includes(targetExhibitId)) {
          this.state.visitedExhibits.push(targetExhibitId);
        }
        const ex = targetExhibitId ? this.getExhibitById(targetExhibitId) : null;
        const resolvedHall = (ex && ex.hallId) || q.hall;
        if (resolvedHall && !this.state.visitedHalls.includes(resolvedHall)) {
          this.state.visitedHalls.push(resolvedHall);
        }
        this._emit('quizCompleted', q);
      }

      const newlyCompletedHalls = this.evaluateHallCompletions(false);
      const isAllComplete = this.areAllRequiredChallengesComplete();
      const allChallengesJustFinished = !wasAllComplete && isAllComplete;
      return { newlyCompleted, newlyCompletedHalls, allChallengesJustFinished };
    }

    markQuizCompleted(questionId) {
      const q = getQuestions().find((item) => item.id === questionId);
      if (!q) return { newlyCompleted: false, newlyCompletedHalls: [], allChallengesJustFinished: false };

      if (!this.state.quizRecords) this.state.quizRecords = {};
      if (!this.state.quizRecords[questionId] || !this.state.quizRecords[questionId].completed) {
        const res = this.submitQuizAnswer(questionId, q.correctAnswer);
        return {
          newlyCompleted: !res.alreadyCompleted,
          newlyCompletedHalls: res.newlyCompletedHalls || [],
          allChallengesJustFinished: Boolean(res.allChallengesJustFinished)
        };
      }

      this.state.hasStarted = true;
      const res = this._finalizeQuizCompletion(q);
      this.save();
      return res;
    }

    isHallCompleted(hallId) {
      const hall = getHalls().find((h) => h.id === hallId);
      if (hall && (hall.isJigsawHall || hall.isMedicalHall)) return false; // Special activity halls are optional and never tied to Hall 1-6 completion badges/stamps

      const exhibits = getExhibits().filter((ex) => ex.hallId === hallId);
      const questions = this.getQuestionsForHall(hallId);

      const allExhibitsVisited =
        exhibits.length === 0 ||
        exhibits.every((ex) => this.state.visitedExhibits.includes(ex.id));
      const allQuizzesDone =
        questions.length === 0 ||
        questions.every((q) => this.state.completedQuizIds.includes(q.id));

      return allExhibitsVisited && allQuizzesDone;
    }

    evaluateHallCompletions(silent) {
      const newlyCompleted = [];
      getHalls().forEach((hall) => {
        if (this.isHallCompleted(hall.id)) {
          if (!this.state.completedHallIds.includes(hall.id)) {
            this.state.completedHallIds.push(hall.id);
            newlyCompleted.push(hall);
          }
          if (!this.state.collectedStamps.includes(hall.id)) {
            this.state.collectedStamps.push(hall.id);
          }
        }
      });
      if (!silent && newlyCompleted.length > 0) {
        this._emit('hallCompleted', newlyCompleted);
      }
      return newlyCompleted;
    }

    /**
     * Museum exit is always open so visitors may leave at any time regardless
     * of completed or incomplete challenges.
     */
    isExitUnlocked() {
      return true;
    }

    areAllRequiredChallengesComplete() {
      const required = getQuestions().filter((q) => q && q.id);
      if (required.length === 0) return true;
      return required.every((q) => this.state.completedQuizIds.includes(q.id));
    }

    /**
     * Returns journal snapshot with full hall notes, stamps, progress bar fraction,
     * and unified points ledger across questions, jigsaws, and configurable regular activities.
     */
    getJournalSnapshot() {
      const halls = getHalls();
      const exhibits = getExhibits();
      const questions = getQuestions().filter((q) => q && q.id);
      const puzzles = getPuzzles();
      const regularPuzzlesList = getRegularPuzzles();
      const jigsawLogic = global.MuseumJigsawLogic;

      const hallEntries = halls.map((hall) => {
        const hallEx = exhibits.filter((ex) => ex.hallId === hall.id);
        const hallQ = this.getQuestionsForHall(hall.id);
        const visited = this.state.visitedHalls.includes(hall.id);
        const completed = this.state.completedHallIds.includes(hall.id);
        const unlockedFacts = hallEx
          .filter((ex) => this.state.visitedExhibits.includes(ex.id))
          .map((ex) => ({
            exhibitId: ex.id,
            name: ex.name,
            plaqueText: ex.plaqueText,
            description: ex.description,
            facts: ex.facts || []
          }));
        const completedChallenges = hallQ.filter((q) =>
          this.state.completedQuizIds.includes(q.id)
        ).length;

        return {
          hall,
          visited,
          completed,
          stampEarned: this.state.collectedStamps.includes(hall.id),
          exhibits: hallEx,
          visitedExhibitsCount: unlockedFacts.length,
          unlockedFacts,
          allChallengesComplete: hallQ.length === 0 || completedChallenges >= hallQ.length
        };
      });

      const questionRecords = [];
      let questionsCompleted = 0;
      let questionsCorrect = 0;
      let questionPointsTotal = 0;

      halls
        .filter((h) => !h.isJigsawHall && !h.isMedicalHall)
        .forEach((hall) => {
          const hallQs = this.getQuestionsForHall(hall.id);
          hallQs.forEach((q, idx) => {
            const rec = this.getQuizRecord(q.id);
            const exId = this.getExhibitIdForQuestion(q.id) || q.exhibit;
            const ex = exId ? this.getExhibitById(exId) : null;
            if (rec.completed) {
              questionsCompleted += 1;
              if (rec.correct) questionsCorrect += 1;
            }
            questionPointsTotal += rec.pointsEarned || 0;
            questionRecords.push({
              id: q.id,
              code: `Hall ${hall.order} · Q${idx + 1}`,
              hallId: hall.id,
              hallName: hall.shortName || hall.name,
              exhibitName: (ex && ex.name) || 'Gallery Exhibit',
              type: q.type || 'text',
              category: q.category || 'mcq',
              attempted: rec.attemptsUsed > 0,
              completed: rec.completed,
              correct: rec.correct,
              attemptsUsed: rec.attemptsUsed,
              pointsEarned: rec.pointsEarned || 0
            });
          });
        });

      const puzzlePlan = this.getPuzzlePlan();
      let jigsawsCompleted = 0;
      let jigsawPointsTotal = 0;
      const jigsawRecords = puzzles.map((puz, idx) => {
        const planEntry = (puzzlePlan.items && puzzlePlan.items[puz.id]) || {};
        const jRec = (this.state.jigsawRecords && this.state.jigsawRecords[puz.id]) || null;
        const reward =
          this.state.awardedRewards &&
          (this.state.awardedRewards['jigsaw:' + puz.id] ||
            Object.values(this.state.awardedRewards).find((r) => r && r.activityId === puz.id));

        const solved = Boolean((jRec && jRec.completed) || planEntry.solved || reward);
        const solvedPieceCount =
          (jRec && jRec.pieceCount) ||
          (reward && reward.pieceCount) ||
          planEntry.pieceCount ||
          9;
        const pts = (jRec && jRec.pointsEarned) || (reward && reward.points) || 0;
        if (solved) jigsawsCompleted += 1;
        jigsawPointsTotal += pts;

        return {
          id: puz.id,
          shortCode: puz.shortCode || `JIG${idx + 1}`,
          title: puz.title,
          solved,
          inProgress: !solved && Boolean(planEntry.snappedIds && planEntry.snappedIds.length > 0),
          pieceCount: solved ? solvedPieceCount : planEntry.pieceCount || 9,
          difficultyLabel: jigsawLogic
            ? jigsawLogic.getDifficultyLabel(solved ? solvedPieceCount : planEntry.pieceCount || 9)
            : `${solvedPieceCount} Pieces`,
          pointsEarned: pts
        };
      });

      const customMap = this.state.customActivityRecords || {};
      const seenCustomIds = new Set();
      const regularPuzzleRecords = [];
      let regularPuzzlesCompleted = 0;
      let regularPuzzlePointsTotal = 0;

      regularPuzzlesList.forEach((rp) => {
        if (!rp || !rp.id) return;
        seenCustomIds.add(rp.id);
        const rec = customMap[rp.id];
        const done = Boolean(rec && rec.completed);
        const pts = (rec && rec.pointsEarned) || 0;
        if (done) regularPuzzlesCompleted += 1;
        regularPuzzlePointsTotal += pts;
        regularPuzzleRecords.push({
          id: rp.id,
          title: rp.title || rp.id,
          category: rp.category || 'regular-puzzle',
          completed: done,
          pointsEarned: pts
        });
      });

      Object.keys(customMap).forEach((id) => {
        if (seenCustomIds.has(id)) return;
        const rec = customMap[id];
        if (!rec) return;
        if (rec.completed) regularPuzzlesCompleted += 1;
        regularPuzzlePointsTotal += rec.pointsEarned || 0;
        regularPuzzleRecords.push({
          id: rec.activityId || id,
          title: rec.title || id,
          category: rec.category || 'regular-puzzle',
          completed: Boolean(rec.completed),
          pointsEarned: rec.pointsEarned || 0
        });
      });

      const totalPoints = this.getTotalPoints();
      const totalSteps = Math.max(1, exhibits.length + questions.length);
      const doneSteps =
        this.state.visitedExhibits.length + this.state.completedQuizIds.length;
      const fillFraction = Math.max(0, Math.min(1, doneSteps / totalSteps));

      const categoryTotals = [
        {
          key: 'mcq',
          label: 'Quiz & Exhibit Questions',
          points: questionPointsTotal,
          completedCount: questionsCompleted,
          totalCount: questions.length
        },
        {
          key: 'jigsaw',
          label: 'Jigsaw Atelier Puzzles',
          points: jigsawPointsTotal,
          completedCount: jigsawsCompleted,
          totalCount: puzzles.length
        },
        {
          key: 'regular',
          label: 'Regular Puzzles & Activities',
          points: regularPuzzlePointsTotal,
          completedCount: regularPuzzlesCompleted,
          totalCount: Math.max(regularPuzzlesList.length, regularPuzzleRecords.length)
        }
      ];

      return {
        hallEntries,
        collectedStamps: halls.filter((h) => this.state.collectedStamps.includes(h.id)),
        allChallengesComplete: this.areAllRequiredChallengesComplete(),
        visualProgressFraction: fillFraction,
        qualitativeStage: this.areAllRequiredChallengesComplete()
          ? 'All Gallery Challenges Completed'
          : fillFraction > 0.65
          ? 'Most Galleries Explored'
          : fillFraction > 0.25
          ? 'Journeying Through the Halls'
          : 'Exploring at Your Own Pace',
        pointsSummary: {
          totalPoints,
          questionsCompleted,
          questionsTotal: questions.length,
          questionsCorrect,
          questionPointsTotal,
          questionRecords,
          jigsawsCompleted,
          jigsawsTotal: puzzles.length,
          jigsawPointsTotal,
          jigsawRecords,
          regularPuzzlesCompleted,
          regularPuzzlesTotal: Math.max(regularPuzzlesList.length, regularPuzzleRecords.length),
          regularPuzzlePointsTotal,
          regularPuzzleRecords,
          categoryTotals
        }
      };
    }

    markEndingStep(step) {
      if (step && Object.prototype.hasOwnProperty.call(this.state.endingState, step)) {
        this.state.endingState[step] = true;
        this.save();
      }
    }

    static getFloorElevation(x, z) {
      const layout = getLayout();
      const elev = typeof layout.floorElevation === 'number' ? layout.floorElevation : 0.45;
      const ext = layout.exterior || {};
      const stairs = ext.stairRange || { minX: -5.4, maxX: 5.4, topZ: 11.2, bottomZ: 14.4 };

      if (z <= 11.2) return elev;
      if (z <= stairs.bottomZ && x >= stairs.minX - 0.8 && x <= stairs.maxX + 0.8) {
        const t = (stairs.bottomZ - z) / (stairs.bottomZ - stairs.topZ);
        return elev * Math.max(0, Math.min(1, t));
      }
      return 0;
    }

    static detectZone(x, z) {
      const layout = getLayout();
      const halls = getHalls();

      if (z > 9.0) return 'exterior';
      if (z > -2.0 && z <= 9.0) return 'reception';
      if (z <= -56.0) return 'sanctuary';

      for (let i = 0; i < halls.length; i++) {
        const b = halls[i].bounds;
        if (x >= b.minX && x <= b.maxX && z >= b.minZ && z <= b.maxZ) {
          return halls[i].id;
        }
      }
      if (layout.concourse) {
        const cb = layout.concourse.bounds;
        if (x >= cb.minX - 0.6 && x <= cb.maxX + 0.6 && z >= cb.minZ && z <= cb.maxZ) {
          return 'concourse';
        }
      }
      return 'concourse';
    }
  }

  global.MuseumStateManager = MuseumStateManager;
})(typeof window !== 'undefined' ? window : globalThis);
