/**
 * MEDICAL KNOWLEDGE HALL — FILL IN THE BLANKS ANSWER EVALUATOR
 * -----------------------------------------------------------------------------
 * Accurate, deterministic normalization & acceptance checker for typed medical
 * answers. Accepts predefined canonical answers, medical alternatives,
 * abbreviations, and spelling variations without using aggressive fuzzy
 * matching that could accept clinically distinct wrong terms.
 */
(function (global) {
  'use strict';

  function sanitizeRaw(str) {
    return String(str == null ? '' : str)
      .trim()
      .replace(/\s+/g, ' ');
  }

  function normalizeForComparison(str, opts = {}) {
    let s = sanitizeRaw(str).toLowerCase();
    // Normalize unicode dashes, quotes/apostrophes, and Greek symbols
    s = s
      .replace(/[\u2010-\u2015\u2212]/g, '-')
      .replace(/[\u2018\u2019\u201C\u201D'`"]/g, '')
      .replace(/α/g, 'alpha')
      .replace(/β/g, 'beta')
      .replace(/γ/g, 'gamma')
      .replace(/δ/g, 'delta')
      .replace(/μ/g, 'micro');

    // Trim surrounding sentence punctuation & spaces around hyphens/slashes
    s = s
      .replace(/\s*-\s*/g, ' ')
      .replace(/\s*\/\s*/g, '/')
      .replace(/^[\(\[\s.,;:!?]+|[\)\]\s.,;:!?]+$/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (opts.stripLeadingArticle) {
      s = s.replace(/^(?:the|a|an)\s+/i, '').trim();
    }
    return s;
  }

  function collectAcceptedVariants(question) {
    if (!question || typeof question !== 'object') return [];
    const list = [];
    const pushVal = (v) => {
      if (typeof v === 'string' && v.trim()) list.push(v.trim());
    };
    const pushArr = (arr) => {
      if (Array.isArray(arr)) arr.forEach(pushVal);
    };

    pushVal(question.correctAnswer);
    pushArr(question.acceptedAlternatives);
    pushArr(question.acceptedAbbreviations);
    pushArr(question.spellingVariations);
    return list;
  }

  function matchesKeywordRule(normalizedInput, question) {
    if (!question || question.keywordMatch !== true) return false;
    if (!Array.isArray(question.keywords) || question.keywords.length === 0) return false;
    // Reject obvious clinical negations
    if (/\b(not|no|never|except|without|neither|nor)\b/i.test(normalizedInput)) {
      return false;
    }
    // Every required keyword (trimmed & normalized) must match as a token/word
    return question.keywords.every((kw) => {
      const kNorm = normalizeForComparison(kw, { stripLeadingArticle: false });
      if (!kNorm) return false;
      const escaped = kNorm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`(?:^|\\s|/)${escaped}(?:$|\\s|/|s\\b)`, 'i').test(normalizedInput);
    });
  }

  function evaluateFillBlank(question, studentInput) {
    const raw = sanitizeRaw(studentInput);
    if (!raw) {
      return {
        status: 'unanswered',
        isCorrect: false,
        studentAnswer: '',
        normalizedInput: '',
        matchedVariant: null
      };
    }

    const normStrict = normalizeForComparison(raw, { stripLeadingArticle: false });
    const normArticleFree = normalizeForComparison(raw, { stripLeadingArticle: true });
    const variants = collectAcceptedVariants(question);

    for (let i = 0; i < variants.length; i++) {
      const vRaw = variants[i];
      const vStrict = normalizeForComparison(vRaw, { stripLeadingArticle: false });
      const vArticleFree = normalizeForComparison(vRaw, { stripLeadingArticle: true });
      if (
        normStrict === vStrict ||
        (normArticleFree && vArticleFree && normArticleFree === vArticleFree)
      ) {
        return {
          status: 'correct',
          isCorrect: true,
          studentAnswer: raw,
          normalizedInput: normStrict,
          matchedVariant: vRaw
        };
      }
    }

    if (matchesKeywordRule(normStrict, question)) {
      return {
        status: 'correct',
        isCorrect: true,
        studentAnswer: raw,
        normalizedInput: normStrict,
        matchedVariant: 'keyword-match'
      };
    }

    return {
      status: 'incorrect',
      isCorrect: false,
      studentAnswer: raw,
      normalizedInput: normStrict,
      matchedVariant: null
    };
  }

  global.MedicalAnswerEvaluator = {
    sanitizeRaw,
    normalizeForComparison,
    collectAcceptedVariants,
    evaluateFillBlank
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.MedicalAnswerEvaluator;
  }
})(typeof window !== 'undefined' ? window : globalThis);
