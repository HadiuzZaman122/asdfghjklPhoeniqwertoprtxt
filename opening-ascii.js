/**
 * ==========================================================================
 * HIGH-DEFINITION 2x2 LIVING ASCII-ART OPENING ENGINE
 * - Reconstructs 4 separate 16:9 landscape photographs in a unified 2x2 grid:
 *     Top Left:     Photo 1 (IMG-20261116-WA0158.jpg.jpeg)
 *     Top Right:    Photo 2 (IMG-20261129-WA0045.jpg.jpeg)
 *     Bottom Left:  Photo 3 (IMG-20261116-WA0165~2.jpg.jpeg)
 *     Bottom Right: Photo 4 (IMG-20261129-WA0039~2.jpg.jpeg)
 * - Targets ~100,000-240,000+ tightly packed tiny character positions on
 *   laptop/desktop (adaptively scaled for mobile and device capability).
 * - Measures real glyph ink density in the device's monospace font for smooth,
 *   non-robotic facial shading, curves, hair texture, and accurate RGB colors.
 * - Uses Structure-of-Arrays TypedArrays + progressive landing buffer so
 *   both the 5-second formation and interactive Phase 3 run smoothly at 60fps.
 * ==========================================================================
 */
(function () {
  'use strict';

  const MONO_FONT_STACK = 'ui-monospace, "SFMono-Regular", Menlo, Consolas, "Courier New", monospace';

  // Exact 2x2 order: [Top-Left, Top-Right, Bottom-Left, Bottom-Right]
  const QUADRANT_SOURCES = [
    'assets/images/IMG-20261116-WA0158.jpg.jpeg',
    'assets/images/IMG-20261129-WA0045.jpg.jpeg',
    'assets/images/IMG-20261116-WA0165~2.jpg.jpeg',
    'assets/images/IMG-20261129-WA0039~2.jpg.jpeg'
  ];

  // Full ASCII character pool: 0-9, A-Z, a-z, punctuation and special symbols
  const CANDIDATE_CHARS =
    '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz@#$%&*+=/\\|~^?!:;-,._';

  const AMBIENT_POOL = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz@#$%&*+=/\\|~^?!:;';
  const MSG_CORE_CHARS = ['@', '#', '8', '0', '&', '%', 'B', 'M', 'W', 'a', 'e', 's', 'o', '9', '6'];
  const MSG_EDGE_CHARS = ['*', '+', '~', ':', '^', '7', '1', 'i', 'r', 'c', 'v', 'x', '/', '\\'];

  // Ordered 2x2 Bayer micro-dither for smooth facial tonal transitions without grain noise
  const BAYER_2X2 = [
    [-0.012, 0.012],
    [0.007, -0.007]
  ];

  let canvas = null;
  let ctx = null;
  let glowCanvas = null;
  let glowCtx = null;
  let landedCanvas = null;
  let landedCtx = null;
  let continueBtn = null;

  let vw = 0;
  let vh = 0;
  let dpr = 1;
  let compBox = { x: 0, y: 0, w: 0, h: 0, gap: 2 };
  let quadBoxes = [];
  let cellMetrics = { w: 3, h: 3.5 };

  const sourceImgs = [null, null, null, null];
  let loadedCount = 0;
  let fontReady = false;
  let imagesReady = false;
  let targetsBuilt = false;

  // Measured monotonic density ramp & lookup table built from actual device font
  let sortedRamp = [];
  let rampChars = '';
  let charToIdxMap = new Map();

  // Structure-of-Arrays TypedArrays for 100k-240k+ particles with minimal memory footprint
  let totalCount = 0;
  let pTx = new Float32Array(0);
  let pTy = new Float32Array(0);
  let pCharIdx = new Uint8Array(0);
  let pColorIdx = new Uint16Array(0);
  let pAlpha = new Float32Array(0);
  let pArriveSec = new Float32Array(0);
  let pIsMsg = new Uint8Array(0);
  let orderByArrive = new Uint32Array(0);
  let landedCursor = 0;

  // Color palette table (quantized CSS strings, prevents 200k string allocations)
  let paletteCss = [];
  let paletteLookup = new Map();

  // Hero flying swarm for Phase 2 (~10k-14k desktop, ~4.5k-6k mobile)
  let flyers = [];
  // Highlight shimmer indices for Phase 3
  let shimmerIndices = new Uint32Array(0);
  // Ambient scattered floating characters for Phase 1
  let ambientParticles = [];
  // Currently disturbed particles near cursor/touch: Map<particleIndex, {ox, oy, vx, vy}>
  const displacedMap = new Map();

  // Spatial grid storing Uint32 particle indices for O(1) cursor/touch lookup
  const GRID_CELL = 36;
  let spatialGrid = [];
  let spatialCols = 0;
  let spatialRows = 0;

  // Scaled 2x fonts for sub-4px browser-consistent rasterization
  let photoFont2x = '';
  let messageFont2x = '';
  let messageFontPx = 3.0;

  // Precomputed font-size buckets for smooth simultaneous shrink + movement in Stage 2
  const SHRINK_BUCKETS = 18;
  const MIN_FLYER_SCALE = 1.0;
  const MAX_FLYER_SCALE = 4.8;
  let shrinkPhotoFonts2x = [];
  let shrinkMsgFonts2x = [];
  const bucketLists = Array.from({ length: SHRINK_BUCKETS }, () => []);

  let rafId = null;
  let isActive = false;
  let isTabVisible = true;
  let isFormed = false;
  let startTimeMs = 0;
  let lastFrameMs = 0;
  let phase2StartElapsed = 1.25;
  let resizeTimer = null;
  let revealFallbackTimer = null;
  let lastBuiltWidth = 0;
  let lastBuiltHeight = 0;

  let reducedMotion = false;
  try {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotion = mq.matches;
    mq.addEventListener('change', (e) => {
      reducedMotion = e.matches;
    });
  } catch (e) { }

  const pointer = {
    x: -9999,
    y: -9999,
    lensX: -9999,
    lensY: -9999,
    lensStrength: 0,
    vx: 0,
    vy: 0,
    active: false,
    lastMoveMs: 0
  };

  function clamp(v, min, max) {
    return v < min ? min : (v > max ? max : v);
  }

  function hash2D(a, b) {
    let h = ((a * 73856093) ^ (b * 19349663)) >>> 0;
    h = ((h ^ (h >>> 13)) * 1274126177) >>> 0;
    return (h ^ (h >>> 16)) >>> 0;
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  // Measure real rendered ink coverage for every candidate character in the device's font
  function buildMeasuredDensityRamp() {
    if (sortedRamp.length > 0) return;
    const mCanvas = document.createElement('canvas');
    mCanvas.width = 24;
    mCanvas.height = 24;
    const mCtx = mCanvas.getContext('2d', { willReadFrequently: true });
    mCtx.font = `500 16px ${MONO_FONT_STACK}`;
    mCtx.textAlign = 'center';
    mCtx.textBaseline = 'middle';

    const measured = [];
    for (let i = 0; i < CANDIDATE_CHARS.length; i++) {
      const ch = CANDIDATE_CHARS[i];
      mCtx.clearRect(0, 0, 24, 24);
      mCtx.fillStyle = '#ffffff';
      mCtx.fillText(ch, 12, 12);
      const data = mCtx.getImageData(0, 0, 24, 24).data;
      let ink = 0;
      for (let p = 3; p < data.length; p += 4) {
        ink += data[p];
      }
      measured.push({ ch, ink });
    }

    measured.sort((a, b) => a.ink - b.ink);

    // Filter out near-duplicate ink weights slightly while preserving rich character variety (~56 steps)
    const maxInk = measured[measured.length - 1].ink || 1;
    sortedRamp = measured.map((m) => ({
      ch: m.ch,
      norm: m.ink / maxInk
    }));

    // Build flat lookup string from full ASCII character set, message & edge glyphs
    const allSet = new Set(sortedRamp.map((item) => item.ch));
    for (const c of MSG_CORE_CHARS) allSet.add(c);
    for (const c of MSG_EDGE_CHARS) allSet.add(c);
    ['|', '-', '/', '\\', '='].forEach((c) => allSet.add(c));

    rampChars = Array.from(allSet).join('');
    charToIdxMap.clear();
    for (let i = 0; i < rampChars.length; i++) {
      charToIdxMap.set(rampChars[i], i);
    }
  }

  function getCharIdx(ch) {
    const idx = charToIdxMap.get(ch);
    return idx !== undefined ? idx : 0;
  }

  function pickCharIdxForPixel(tone, gx, gy, edgeMag, col, row) {
    // Intelligent contour strokes on genuinely crisp boundaries (avoids boxy blocks on faces)
    if (edgeMag > 0.24 && tone > 0.16 && tone < 0.72) {
      const absGx = Math.abs(gx);
      const absGy = Math.abs(gy);
      if (absGx > absGy * 1.95) {
        return getCharIdx(tone > 0.45 ? 'I' : '|');
      }
      if (absGy > absGx * 1.95) {
        return getCharIdx(tone > 0.45 ? '=' : '-');
      }
      if (gx * gy > 0.018) return getCharIdx('/');
      if (gx * gy < -0.018) return getCharIdx('\\');
    }

    // Smooth monotonic mapping across full ASCII density ramp preserving facial contours & texture
    const effectiveTone = clamp(0.04 + tone * 0.96, 0.04, 0.999);
    const maxIdx = sortedRamp.length - 1;
    const baseIdx = Math.min(maxIdx, Math.floor(effectiveTone * sortedRamp.length));

    // Organic non-repetitive variation strictly within equal-brightness neighbors
    const mix = ((col * 7 + row * 13 + ((col ^ row) & 3)) % 3) - 1;
    const candIdx = clamp(baseIdx + mix, 0, maxIdx);
    const chosenIdx = Math.abs(sortedRamp[candIdx].norm - sortedRamp[baseIdx].norm) <= 0.038
      ? candIdx
      : baseIdx;

    return getCharIdx(sortedRamp[chosenIdx].ch);
  }

  function getOrCreateColorIdx(r, g, b, lum, tone) {
    // Warm, luminous RGB preservation with controlled gamma shadow lifting and soft highlight shoulder
    const isMobView = vw < 900;
    const avg = (r + g + b) / 3;
    const satBoost = isMobView ? 1.16 : 1.12;
    const sr = clamp(avg + (r - avg) * satBoost, 0, 255);
    const sg = clamp(avg + (g - avg) * satBoost, 0, 255);
    const sb = clamp(avg + (b - avg) * satBoost, 0, 255);

    const safeLum = Math.max(lum, isMobView ? 0.032 : 0.025);
    const gammaLum = Math.pow(safeLum, isMobView ? 0.50 : 0.60);
    const targetLum = clamp(gammaLum * (isMobView ? 1.24 : 1.16), isMobView ? 0.14 : 0.08, 1.0);
    const lumRatio = clamp(targetLum / safeLum, isMobView ? 1.10 : 1.04, isMobView ? 3.60 : 3.10);
    const shadowFloor = (isMobView ? 38 : 24) * (1 - clamp(lum * 2.0, 0, 1));

    // Soft highlight shoulder keeps brighter facial regions & white garments luminous without clipping
    const softCompress = (val, warmBias) => {
      const scaled = val * lumRatio + shadowFloor + warmBias;
      return scaled <= 215 ? scaled : 215 + (scaled - 215) * 0.42;
    };

    const fr = Math.min(255, Math.round(clamp(softCompress(sr, 4), 0, 255)) & 0xF8);
    const fg = Math.min(255, Math.round(clamp(softCompress(sg, 2), 0, 255)) & 0xF8);
    const fb = Math.min(255, Math.round(clamp(softCompress(sb, 0), 0, 255)) & 0xF8);

    const key = (fr << 16) | (fg << 8) | fb;
    let cIdx = paletteLookup.get(key);
    if (cIdx === undefined) {
      cIdx = paletteCss.length;
      paletteCss.push(`rgb(${fr},${fg},${fb})`);
      paletteLookup.set(key, cIdx);
    }

    // Lifted visibility floor keeps eyes, hair & shadows clearly distinguishable against #000000
    const alpha = isMobView
      ? clamp(0.76 + Math.pow(tone, 0.50) * 0.24, 0.76, 1.0)
      : clamp(0.58 + Math.pow(tone, 0.60) * 0.42, 0.58, 1.0);
    return { cIdx, alpha };
  }

  function isPinchZoomActive() {
    const vvp = typeof window !== 'undefined' ? window.visualViewport : null;
    return Boolean(vvp && typeof vvp.scale === 'number' && Math.abs(vvp.scale - 1) > 0.04);
  }

  function getViewportSize() {
    const vvp = typeof window !== 'undefined' ? window.visualViewport : null;
    const useVvp = vvp && !isPinchZoomActive();
    const w = (useVvp && vvp.width) || window.innerWidth || document.documentElement.clientWidth || 375;
    const h = (useVvp && vvp.height) || window.innerHeight || document.documentElement.clientHeight || 667;
    return { w: Math.round(w), h: Math.round(h) };
  }

  function computeArtworkLayout() {
    const vp = getViewportSize();
    vw = vp.w;
    vh = vp.h;
    const isMob = vw < 768;
    const isPortrait = vw <= vh;
    const isPortraitFlow = isPortrait && vw <= 1024;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    let compW, compH, compX, compY, gap, canvasH;

    if (!isPortrait) {
      // Full-screen edge-to-edge 100vw x 100vh on desktop, laptop & landscape screens
      compX = 0;
      compY = 0;
      compW = vw;
      compH = vh;
      gap = vw < 768 ? 2 : (vw < 1024 ? 4 : 2);
      canvasH = vh;
    } else {
      // Portrait mobile & tablet: substantially larger centered 2x2 composition with balanced black margins
      const sidePad = Math.round(clamp(vw * 0.032, 10, 28));
      compW = Math.max(240, vw - sidePad * 2);
      gap = vw < 420 ? 6 : (vw < 768 ? 8 : 10);

      const targetAspect = vw < 600 ? 1.12 : 1.18;
      const desiredH = Math.round(compW / targetAspect);
      compH = isPortraitFlow
        ? Math.round(clamp(desiredH, 236, Math.max(248, vh - 120)))
        : Math.round(compW / (16 / 9));

      const btnSpace = isPortraitFlow ? 76 : 0;
      compX = Math.round((vw - compW) * 0.5);
      compY = Math.max(isPortraitFlow ? 18 : 0, Math.round((vh - (compH + btnSpace)) * 0.46));

      const continueTop = Math.round(compY + compH + 22);
      canvasH = isPortraitFlow ? Math.max(vh, continueTop + 82) : vh;

      if (continueBtn && isPortraitFlow) {
        continueBtn.style.setProperty('--continue-top', continueTop + 'px');
      }
    }

    const pageEl = canvas ? canvas.closest('.opening-ascii-page') : null;
    if (pageEl) {
      pageEl.classList.toggle('opening-ascii-portrait-flow', isPortraitFlow);
    }
    if (continueBtn && !isPortraitFlow) {
      continueBtn.style.removeProperty('--continue-top');
    }

    canvas.width = Math.round(vw * dpr);
    canvas.height = Math.round(canvasH * dpr);
    canvas.style.width = vw + 'px';
    canvas.style.height = canvasH + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (!landedCanvas) {
      landedCanvas = document.createElement('canvas');
      landedCtx = landedCanvas.getContext('2d', { alpha: false });
    }
    landedCanvas.width = Math.round(vw * dpr);
    landedCanvas.height = Math.round(canvasH * dpr);
    landedCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    landedCtx.fillStyle = '#000000';
    landedCtx.fillRect(0, 0, vw, canvasH);

    const glowScale = 0.28;
    const gw = Math.max(64, Math.round(vw * glowScale));
    const gh = Math.max(64, Math.round(canvasH * glowScale));
    if (!glowCanvas) {
      glowCanvas = document.createElement('canvas');
      glowCtx = glowCanvas.getContext('2d');
    }
    glowCanvas.width = gw;
    glowCanvas.height = gh;

    compBox = { x: compX, y: compY, w: compW, h: compH, gap, canvasH };

    const quadW = (compW - gap) * 0.5;
    const quadH = (compH - gap) * 0.5;

    quadBoxes = [
      { x: compX, y: compY, w: quadW, h: quadH },
      { x: compX + quadW + gap, y: compY, w: quadW, h: quadH },
      { x: compX, y: compY + quadH + gap, w: quadW, h: quadH },
      { x: compX + quadW + gap, y: compY + quadH + gap, w: quadW, h: quadH }
    ];
  }

  function buildAmbientScatterPool(count) {
    ambientParticles = [];
    for (let i = 0; i < count; i++) {
      const ch = AMBIENT_POOL[i % AMBIENT_POOL.length];
      const palettePick = i % 5;
      let col = 'rgb(236,164,180)';
      if (palettePick === 1) col = 'rgb(154,204,108)';
      else if (palettePick === 2) col = 'rgb(238,218,186)';
      else if (palettePick === 3) col = 'rgb(138,170,210)';
      else if (palettePick === 4) col = 'rgb(214,88,128)';

      ambientParticles.push({
        ch,
        x: Math.random() * vw,
        y: Math.random() * vh,
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 0.5) * 14,
        phase: Math.random() * Math.PI * 2,
        fadeInAt: 0.1 + Math.random() * 0.95,
        alpha: 0.25 + Math.random() * 0.45,
        color: col
      });
    }
  }

  function getMessageLines(boxW) {
    if (boxW >= 760) {
      return ['In a world full of moments, this is my favourite one.'];
    }
    return ['In a world full of moments,', 'this is my favourite one.'];
  }

  function buildMessageMaskData() {
    const { x: compX, y: compY, w: compW, h: compH } = compBox;
    const isPortraitMob = vw <= vh && vw <= 1024;
    const isCompactPortrait = compH < 270;
    const isShortLandscape = vw > vh && vh < 520;

    // Integrate message inside the lower portion of the 2x2 composition (clear of all 4 faces)
    const boxW = isShortLandscape
      ? Math.round(compW * 0.64)
      : (isPortraitMob ? Math.round(compW * 0.90) : Math.round(clamp(compW * 0.68, 240, 960)));
    const boxH = isCompactPortrait
      ? 56
      : (isPortraitMob ? Math.round(clamp(compH * 0.165, 48, 86)) : Math.round(clamp(compH * 0.145, 58, 124)));
    const boxX = isShortLandscape
      ? Math.max(12, Math.round((compW - boxW) * 0.36))
      : compX + (compW - boxW) * 0.5;
    const boxY = isCompactPortrait
      ? compY + compH - Math.round(boxH * 0.52)
      : (isPortraitMob ? compY + compH - Math.round(boxH * 0.94) : compY + compH * 0.835);

    const lines = getMessageLines(boxW);

    const maskScale = 2;
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = Math.round(boxW * maskScale);
    maskCanvas.height = Math.round(boxH * maskScale);
    const mCtx = maskCanvas.getContext('2d');
    mCtx.scale(maskScale, maskScale);

    // Elegant Cormorant Garamond proportions inside the lower artwork
    let fontSize = lines.length === 1
      ? clamp(boxH * 0.40, 22, 38)
      : clamp(boxH * 0.33, 16, 28);
    const buildFontStr = (sz) => `600 ${sz}px "Cormorant Garamond", Georgia, serif`;
    mCtx.font = buildFontStr(fontSize);

    let maxMeasured = 0;
    for (const ln of lines) {
      maxMeasured = Math.max(maxMeasured, mCtx.measureText(ln).width);
    }
    const maxAllowedW = boxW * 0.92;
    if (maxMeasured > maxAllowedW && maxMeasured > 0) {
      fontSize = fontSize * (maxAllowedW / maxMeasured);
    }

    mCtx.font = buildFontStr(fontSize);
    mCtx.textAlign = 'center';
    mCtx.textBaseline = 'middle';
    mCtx.fillStyle = '#ffffff';
    mCtx.strokeStyle = '#ffffff';
    mCtx.lineWidth = Math.max(0.75, fontSize * 0.032);
    mCtx.lineJoin = 'round';

    const lineHeight = fontSize * 1.24;
    const totalTextH = lineHeight * lines.length;
    const startTextY = (boxH - totalTextH) * 0.5 + lineHeight * 0.5;

    lines.forEach((ln, idx) => {
      const ty = startTextY + idx * lineHeight;
      mCtx.fillText(ln, boxW * 0.5, ty);
      mCtx.strokeText(ln, boxW * 0.5, ty);
    });

    const maskData = mCtx.getImageData(0, 0, maskCanvas.width, maskCanvas.height).data;
    const stepX = vw < 900
      ? clamp(fontSize / 10.5, 2.35, 3.15)
      : clamp(fontSize / 13.5, 1.75, 2.60);
    const stepY = vw < 900
      ? clamp(stepX * 1.12, 2.65, 3.55)
      : clamp(stepX * 1.15, 2.0, 3.0);

    const microFontPx = vw < 900
      ? clamp(stepY * 1.24, 3.05, 4.25)
      : clamp(stepY * 1.18, 2.3, 3.7);
    messageFontPx = microFontPx;
    messageFont2x = `700 ${(microFontPx * 2).toFixed(1)}px ${MONO_FONT_STACK}`;

    // Bright warm ivory and luminous champagne palette for clear readability inside the artwork
    const champagneTones = [
      [255, 250, 236],
      [255, 244, 218],
      [252, 236, 204],
      [255, 248, 228]
    ];
    const champagneIdx = champagneTones.map(([mr, mg, mb]) => {
      const key = (mr << 16) | (mg << 8) | mb;
      let cIdx = paletteLookup.get(key);
      if (cIdx === undefined) {
        cIdx = paletteCss.length;
        paletteCss.push(`rgb(${mr},${mg},${mb})`);
        paletteLookup.set(key, cIdx);
      }
      return cIdx;
    });

    const items = [];
    const mw = maskCanvas.width;
    const mh = maskCanvas.height;

    for (let ly = stepY * 0.5; ly < boxH; ly += stepY) {
      const py = Math.min(mh - 1, Math.round(ly * maskScale));
      for (let lx = stepX * 0.5; lx < boxW; lx += stepX) {
        const px = Math.min(mw - 1, Math.round(lx * maskScale));
        const alphaVal = maskData[(py * mw + px) * 4 + 3];

        if (alphaVal > 56) {
          const tx = boxX + lx;
          const ty = boxY + ly;

          const ix = Math.round(lx);
          const iy = Math.round(ly);
          const h = hash2D(ix + 313, iy + 911);
          const ch = alphaVal > 165
            ? MSG_CORE_CHARS[h % MSG_CORE_CHARS.length]
            : MSG_EDGE_CHARS[h % MSG_EDGE_CHARS.length];

          const normCompX = clamp((tx - compX) / Math.max(1, compW), 0, 1);
          const arriveSec = 2.5 + normCompX * 0.75 + ((h % 100) / 100) * 1.4;

          items.push({
            tx,
            ty,
            charIdx: getCharIdx(ch),
            colorIdx: champagneIdx[h % champagneIdx.length],
            alpha: clamp(0.96 + (alphaVal / 255) * 0.04, 0.96, 1.0),
            arriveSec,
            h
          });
        }
      }
    }

    return {
      items,
      maskBox: {
        insideGrid: true,
        x: boxX,
        y: boxY,
        w: boxW,
        h: boxH,
        cx: boxX + boxW * 0.5,
        cy: boxY + boxH * 0.5,
        rx: boxW * 0.55,
        ry: boxH * 0.65,
        mw,
        mh,
        maskScale,
        maskData
      }
    };
  }

  function getMessageAreaDimFactor(tx, ty, maskBox) {
    if (!maskBox.insideGrid) return 1;
    const dx = (tx - maskBox.cx) / maskBox.rx;
    const dy = (ty - maskBox.cy) / maskBox.ry;
    const dSq = dx * dx + dy * dy;
    if (dSq >= 1) return 1;

    const d = Math.sqrt(dSq);
    // Smooth elliptical vignette behind the message (no hard rectangular box)
    let dim = 0.18 + 0.82 * Math.pow(d, 1.75);
    if (isNearMessageStroke(tx, ty, maskBox)) {
      dim *= 0.22;
    }
    return dim;
  }

  function isNearMessageStroke(tx, ty, maskBox) {
    if (!maskBox.insideGrid) return false;
    const lx = tx - maskBox.x;
    const ly = ty - maskBox.y;
    if (lx < -4 || ly < -4 || lx > maskBox.w + 4 || ly > maskBox.h + 4) {
      return false;
    }

    const cx = Math.round(lx * maskBox.maskScale);
    const cy = Math.round(ly * maskBox.maskScale);
    const pad = Math.round(3.5 * maskBox.maskScale);

    for (let dy = -pad; dy <= pad; dy += 3) {
      const py = cy + dy;
      if (py < 0 || py >= maskBox.mh) continue;
      for (let dx = -pad; dx <= pad; dx += 3) {
        const px = cx + dx;
        if (px < 0 || px >= maskBox.mw) continue;
        if (maskBox.maskData[(py * maskBox.mw + px) * 4 + 3] > 55) {
          return true;
        }
      }
    }
    return false;
  }

  function computeAdaptiveGridCounts(quadW, quadH) {
    // Finer sampling grid on desktop, larger responsive glyph sizing for crisp mobile readability
    const cores = (typeof navigator !== 'undefined' && navigator.hardwareConcurrency) ? navigator.hardwareConcurrency : 4;
    const deviceScale = cores <= 2 ? 1.12 : 1.0;
    const isMobView = vw < 900;

    let qCols;
    if (quadW >= 780) {
      const targetCellW = clamp(quadW / 298, 2.75, 3.25) * deviceScale;
      qCols = Math.max(88, Math.round(quadW / targetCellW));
    } else if (quadW >= 560) {
      const targetCellW = clamp(quadW / 256, 2.50, 2.90) * deviceScale;
      qCols = Math.max(88, Math.round(quadW / targetCellW));
    } else if (quadW >= 420 && !isMobView) {
      const targetCellW = clamp(quadW / 195, 2.28, 2.70) * deviceScale;
      qCols = Math.max(88, Math.round(quadW / targetCellW));
    } else if (quadW >= 230) {
      const targetCellW = clamp(quadW / 82, 3.15, 4.05) * deviceScale;
      qCols = clamp(Math.round(quadW / targetCellW), 58, 96);
    } else {
      // Portrait mobile phones (320px-459px): readable ~48-60 char columns per quadrant
      const targetCellW = clamp(quadW / 54, 2.95, 3.65) * deviceScale;
      qCols = clamp(Math.round(quadW / targetCellW), 44, 62);
    }

    const cellW = quadW / qCols;
    const cellH = cellW * (isMobView ? 1.07 : 1.12);
    const qRows = Math.max(isMobView ? 34 : 42, Math.round(quadH / cellH));

    return {
      qCols,
      qRows,
      cellW,
      cellH: quadH / qRows
    };
  }

  function sampleSingleQuadrant(img, qBox, qCols, qRows, sub, sampleCanvas, sCtx) {
    const sampleW = qCols * sub;
    const sampleH = qRows * sub;
    if (sampleCanvas.width !== sampleW || sampleCanvas.height !== sampleH) {
      sampleCanvas.width = sampleW;
      sampleCanvas.height = sampleH;
    }
    sCtx.imageSmoothingEnabled = true;
    sCtx.imageSmoothingQuality = 'high';
    sCtx.clearRect(0, 0, sampleW, sampleH);

    // Uniform aspect-preserving source framing (no stretching or distortion)
    const srcW = img.naturalWidth || 3072;
    const srcH = img.naturalHeight || 1728;
    const srcAspect = srcW / srcH;
    const dstAspect = qBox.w / qBox.h;
    let cropX = 0, cropY = 0, cropW = srcW, cropH = srcH;

    if (Math.abs(srcAspect - dstAspect) > 0.002) {
      if (dstAspect < srcAspect) {
        cropW = srcH * dstAspect;
        cropX = (srcW - cropW) * 0.5;
      } else {
        cropH = srcW / dstAspect;
        cropY = (srcH - cropH) * 0.35;
      }
    }

    sCtx.drawImage(img, cropX, cropY, cropW, cropH, 0, 0, sampleW, sampleH);

    return {
      data: sCtx.getImageData(0, 0, sampleW, sampleH).data,
      w: sampleW,
      h: sampleH
    };
  }

  function buildTargetParticles() {
    if (!imagesReady || !canvas) return;
    buildMeasuredDensityRamp();
    computeArtworkLayout();

    const quadW = quadBoxes[0].w;
    const quadH = quadBoxes[0].h;
    const grid = computeAdaptiveGridCounts(quadW, quadH);
    const { qCols, qRows, cellW, cellH } = grid;
    cellMetrics = { w: cellW, h: cellH };

    // Readable crisp glyphs scaled to viewport (larger weight & sizing on mobile)
    const isMobView = vw < 900;
    const fontPx = isMobView
      ? Math.max(3.35, cellH * 1.12)
      : Math.max(2.1, cellH * 1.04);
    const photoWeight = isMobView ? '600' : '500';
    photoFont2x = `${photoWeight} ${(fontPx * 2).toFixed(1)}px ${MONO_FONT_STACK}`;

    const sub = 2; // 2x2 pixel sampling recalculated directly from new qCols x qRows grid
    const sampleCanvas = document.createElement('canvas');
    const sCtx = sampleCanvas.getContext('2d', { willReadFrequently: true });

    const sampledQuads = [];
    for (let q = 0; q < 4; q++) {
      try {
        const sampled = sampleSingleQuadrant(sourceImgs[q], quadBoxes[q], qCols, qRows, sub, sampleCanvas, sCtx);
        sampledQuads.push({
          data: new Uint8ClampedArray(sampled.data),
          w: sampled.w,
          h: sampled.h
        });
      } catch (secErr) {
        retryCorruptedTaintedImage(q);
        return;
      }
    }

    paletteCss = [];
    paletteLookup.clear();

    const msgResult = buildMessageMaskData();
    const msgItems = msgResult.items;
    const maskBox = msgResult.maskBox;

    // Pre-build 18 smooth size buckets (from 1.0x final size up to 4.8x initial scattered size)
    shrinkPhotoFonts2x = new Array(SHRINK_BUCKETS);
    shrinkMsgFonts2x = new Array(SHRINK_BUCKETS);
    for (let b = 0; b < SHRINK_BUCKETS; b++) {
      const sc = MIN_FLYER_SCALE + (b / (SHRINK_BUCKETS - 1)) * (MAX_FLYER_SCALE - MIN_FLYER_SCALE);
      shrinkPhotoFonts2x[b] = `${photoWeight} ${(fontPx * 2 * sc).toFixed(1)}px ${MONO_FONT_STACK}`;
      shrinkMsgFonts2x[b] = `700 ${(messageFontPx * 2 * sc).toFixed(1)}px ${MONO_FONT_STACK}`;
    }

    // Pre-allocate max capacity across all 4 quadrants + message
    const maxCap = 4 * qCols * qRows + msgItems.length;
    pTx = new Float32Array(maxCap);
    pTy = new Float32Array(maxCap);
    pCharIdx = new Uint8Array(maxCap);
    pColorIdx = new Uint16Array(maxCap);
    pAlpha = new Float32Array(maxCap);
    pArriveSec = new Float32Array(maxCap);
    pIsMsg = new Uint8Array(maxCap);

    flyers = [];
    const shimmerTemp = [];
    displacedMap.clear();
    landedCursor = 0;

    // Spatial grid setup
    spatialCols = Math.max(1, Math.ceil(vw / GRID_CELL));
    spatialRows = Math.max(1, Math.ceil(vh / GRID_CELL));
    spatialGrid = new Array(spatialCols * spatialRows);
    for (let i = 0; i < spatialGrid.length; i++) {
      spatialGrid[i] = [];
    }

    const flyerBudget = vw < 768 ? 3600 : 8800;
    const approxTotal = maxCap;
    const flyerStride = Math.max(2, Math.floor(approxTotal / flyerBudget));

    let writeIdx = 0;

    for (let q = 0; q < 4; q++) {
      const qBox = quadBoxes[q];
      const qSample = sampledQuads[q];
      const imgData = qSample.data;
      const sampleW = qSample.w;
      const sampleH = qSample.h;

      const getLumAt = (sx, sy) => {
        const cx = clamp(sx, 0, sampleW - 1);
        const cy = clamp(sy, 0, sampleH - 1);
        const idx = (cy * sampleW + cx) * 4;
        return (0.299 * imgData[idx] + 0.587 * imgData[idx + 1] + 0.114 * imgData[idx + 2]) / 255;
      };

      for (let r = 0; r < qRows; r++) {
        const sy = r * sub;
        const ty = qBox.y + (r + 0.5) * cellH;
        const normY = (r + 0.5) / qRows;
        const edgeY = Math.min(normY, 1 - normY);
        const fadeY = edgeY < 0.01 ? edgeY / 0.01 : 1;

        for (let c = 0; c < qCols; c++) {
          const sx = c * sub;
          const tx = qBox.x + (c + 0.5) * cellW;
          const normX = (c + 0.5) / qCols;
          const edgeX = Math.min(normX, 1 - normX);
          const fadeX = edgeX < 0.01 ? edgeX / 0.01 : 1;
          const edgeFade = Math.min(fadeX, fadeY);

          // 2x2 sub-pixel block average recalculated on the finer sampling grid
          const idx00 = (sy * sampleW + sx) * 4;
          const idx10 = (sy * sampleW + sx + 1) * 4;
          const idx01 = ((sy + 1) * sampleW + sx) * 4;
          const idx11 = ((sy + 1) * sampleW + sx + 1) * 4;

          const sr = (imgData[idx00] + imgData[idx10] + imgData[idx01] + imgData[idx11]) * 0.25;
          const sg = (imgData[idx00 + 1] + imgData[idx10 + 1] + imgData[idx01 + 1] + imgData[idx11 + 1]) * 0.25;
          const sb = (imgData[idx00 + 2] + imgData[idx10 + 2] + imgData[idx01 + 2] + imgData[idx11 + 2]) * 0.25;

          const lum = (0.299 * sr + 0.587 * sg + 0.114 * sb) / 255;

          const gx = (getLumAt(sx + 2, sy) - getLumAt(sx - 1, sy)) * 0.65;
          const gy = (getLumAt(sx, sy + 2) - getLumAt(sx, sy - 1)) * 0.65;
          const edgeMag = Math.hypot(gx, gy);

          // Gentle natural unsharp detail + gamma shadow lift so dark eyes/hair stay crisp
          const avgNeighbor = (
            getLumAt(sx - 1, sy) + getLumAt(sx + 2, sy) +
            getLumAt(sx, sy - 1) + getLumAt(sx, sy + 2)
          ) * 0.25;
          const detailBoost = (lum - avgNeighbor) * 0.24;
          const baseLum = clamp(lum + detailBoost, 0, 1);
          const tone = clamp(Math.pow(baseLum, vw < 900 ? 0.56 : 0.66), 0.04, 1.0);

          const charIdx = pickCharIdxForPixel(tone, gx, gy, edgeMag, c + q * 31, r + q * 19);
          const colInfo = getOrCreateColorIdx(sr, sg, sb, baseLum, tone);

          let finalAlpha = colInfo.alpha * edgeFade;
          finalAlpha *= getMessageAreaDimFactor(tx, ty, maskBox);

          const h = hash2D(c + q * 97 + 17, r + q * 73 + 53);
          const compNormX = (tx - compBox.x) / compBox.w;
          const compNormY = (ty - compBox.y) / compBox.h;
          const radialDist = Math.hypot(compNormX - 0.5, compNormY - 0.5);

          const delay = clamp(radialDist * 1.0 + ((h % 100) / 100) * 0.55, 0, 1.32);
          const duration = 2.65 + ((h % 85) / 85) * 0.90;
          const arriveSec = delay + duration;

          const idx = writeIdx++;
          pTx[idx] = tx;
          pTy[idx] = ty;
          pCharIdx[idx] = charIdx;
          pColorIdx[idx] = colInfo.cIdx;
          pAlpha[idx] = finalAlpha;
          pArriveSec[idx] = arriveSec;
          pIsMsg[idx] = 0;

          const gxCell = clamp(Math.floor(tx / GRID_CELL), 0, spatialCols - 1);
          const gyCell = clamp(Math.floor(ty / GRID_CELL), 0, spatialRows - 1);
          spatialGrid[gyCell * spatialCols + gxCell].push(idx);

          if ((idx % flyerStride) === 0) {
            const startX = Math.random() * vw;
            const startY = Math.random() * vh;
            const dx = tx - startX;
            const dy = ty - startY;
            const dist = Math.hypot(dx, dy) || 1;
            flyers.push({
              idx,
              sx: startX,
              sy: startY,
              perpX: -dy / dist,
              perpY: dx / dist,
              swirlAmp: ((h % 2 === 0) ? 1 : -1) * (40 + (h % 105)),
              startScale: 3.3 + ((h % 150) / 150) * 1.5,
              delay,
              duration,
              phase: (h % 628) / 100,
              fadeInAt: 0.15 + ((h % 100) / 100) * 0.95,
              isStarter: (flyers.length % 14 === 0)
            });
          }

          if (tone > 0.45 && (h % 95 === 0) && shimmerTemp.length < 1600) {
            shimmerTemp.push(idx);
          }
        }
      }
    }

    // Append message particles into the same unified typed arrays
    const msgFlyerStride = 3;
    for (let m = 0; m < msgItems.length; m++) {
      const item = msgItems[m];
      const idx = writeIdx++;
      pTx[idx] = item.tx;
      pTy[idx] = item.ty;
      pCharIdx[idx] = item.charIdx;
      pColorIdx[idx] = item.colorIdx;
      pAlpha[idx] = item.alpha;
      pArriveSec[idx] = item.arriveSec;
      pIsMsg[idx] = 1;

      const gxCell = clamp(Math.floor(item.tx / GRID_CELL), 0, spatialCols - 1);
      const gyCell = clamp(Math.floor(item.ty / GRID_CELL), 0, spatialRows - 1);
      spatialGrid[gyCell * spatialCols + gxCell].push(idx);

      if ((m % msgFlyerStride) === 0) {
        const startX = Math.random() * vw;
        const startY = Math.random() * vh;
        const dx = item.tx - startX;
        const dy = item.ty - startY;
        const dist = Math.hypot(dx, dy) || 1;
        const delay = clamp(0.15 + ((item.h % 100) / 100) * 0.95, 0, 1.3);
        const duration = Math.max(2.2, item.arriveSec - delay);

        flyers.push({
          idx,
          sx: startX,
          sy: startY,
          perpX: -dy / dist,
          perpY: dx / dist,
          swirlAmp: ((item.h % 2 === 0) ? 1 : -1) * (34 + (item.h % 88)),
          startScale: 3.3 + ((item.h % 150) / 150) * 1.5,
          delay,
          duration,
          phase: (item.h % 628) / 100,
          fadeInAt: 0.2 + ((item.h % 100) / 100) * 0.85,
          isStarter: (m % 20 === 0)
        });
      }
    }

    totalCount = writeIdx;
    shimmerIndices = new Uint32Array(shimmerTemp);

    // Sort indices by arrival time ascending for O(1)-per-frame landing stamping in Phase 2
    orderByArrive = new Uint32Array(totalCount);
    for (let i = 0; i < totalCount; i++) {
      orderByArrive[i] = i;
    }
    orderByArrive.sort((a, b) => pArriveSec[a] - pArriveSec[b]);

    // Clear landing buffer ready for progressive Phase 2 reveal
    landedCtx.globalCompositeOperation = 'source-over';
    landedCtx.globalAlpha = 1;
    landedCtx.fillStyle = '#000000';
    landedCtx.fillRect(0, 0, vw, (compBox && compBox.canvasH) || vh);

    buildAmbientScatterPool(vw < 768 ? 140 : 220);
    targetsBuilt = true;
    const phase1Min = reducedMotion ? 0.5 : 1.25;
    const curElapsed = startTimeMs ? (performance.now() - startTimeMs) / 1000 : 0;
    phase2StartElapsed = Math.max(phase1Min, curElapsed);
    lastBuiltWidth = vw;
    lastBuiltHeight = vh;
  }

  function stampLandingBatch(upToTimeSec) {
    if (!landedCtx || landedCursor >= totalCount) return;

    // Collect newly arrived particles this frame, split by photo vs msg, and draw via 0.5x scale for razor-sharp tiny glyphs
    const photoBatch = [];
    const msgBatch = [];
    while (landedCursor < totalCount && pArriveSec[orderByArrive[landedCursor]] <= upToTimeSec) {
      const idx = orderByArrive[landedCursor++];
      if (pIsMsg[idx]) msgBatch.push(idx);
      else photoBatch.push(idx);
    }

    if (photoBatch.length === 0 && msgBatch.length === 0) return;

    landedCtx.save();
    landedCtx.scale(0.5, 0.5);
    landedCtx.textAlign = 'center';
    landedCtx.textBaseline = 'middle';

    if (photoBatch.length > 0) {
      // Sort small per-frame batch by color to minimize fillStyle parsing
      photoBatch.sort((a, b) => pColorIdx[a] - pColorIdx[b]);
      landedCtx.font = photoFont2x;
      let lastCol = -1;
      let lastAlpha = -1;
      for (let i = 0; i < photoBatch.length; i++) {
        const idx = photoBatch[i];
        const cIdx = pColorIdx[idx];
        if (cIdx !== lastCol) {
          lastCol = cIdx;
          landedCtx.fillStyle = paletteCss[cIdx];
        }
        const qAlpha = Math.round(pAlpha[idx] * 24) / 24;
        if (qAlpha !== lastAlpha) {
          lastAlpha = qAlpha;
          landedCtx.globalAlpha = qAlpha;
        }
        landedCtx.fillText(rampChars[pCharIdx[idx]], pTx[idx] * 2, pTy[idx] * 2);
      }
    }

    if (msgBatch.length > 0) {
      msgBatch.sort((a, b) => pColorIdx[a] - pColorIdx[b]);
      landedCtx.font = messageFont2x;
      // Subtle one-time warm champagne glow baked onto landedCanvas (zero Phase 3 runtime cost)
      landedCtx.shadowColor = 'rgba(255, 238, 205, 0.75)';
      landedCtx.shadowBlur = 7;
      let lastCol = -1;
      let lastAlpha = -1;
      for (let i = 0; i < msgBatch.length; i++) {
        const idx = msgBatch[i];
        const cIdx = pColorIdx[idx];
        if (cIdx !== lastCol) {
          lastCol = cIdx;
          landedCtx.fillStyle = paletteCss[cIdx];
        }
        const qAlpha = Math.round(pAlpha[idx] * 24) / 24;
        if (qAlpha !== lastAlpha) {
          lastAlpha = qAlpha;
          landedCtx.globalAlpha = qAlpha;
        }
        landedCtx.fillText(rampChars[pCharIdx[idx]], pTx[idx] * 2, pTy[idx] * 2);
      }
      landedCtx.shadowBlur = 0;
    }

    landedCtx.restore();
  }

  function flushAllToLanded() {
    stampLandingBatch(999999);
  }

  function retryCorruptedTaintedImage(qIdx) {
    const img = sourceImgs[qIdx];
    const srcPath = QUADRANT_SOURCES[qIdx];
    if (!img || img._retriedCors) return;
    img._retriedCors = true;

    const retryWithSupabase = () => {
      if (typeof window.resolveSupabasePhotoUrl !== 'function') return;
      const remote = window.resolveSupabasePhotoUrl(srcPath);
      if (remote && remote !== srcPath) {
        const corsImg = new Image();
        corsImg.crossOrigin = 'anonymous';
        corsImg.onload = () => {
          sourceImgs[qIdx] = corsImg;
          buildTargetParticles();
        };
        corsImg.src = remote;
      }
    };

    if (typeof window.loadSupabasePhotos === 'function') {
      window.loadSupabasePhotos().then(retryWithSupabase);
    } else {
      retryWithSupabase();
    }
  }

  function renderFrame(nowMs) {
    if (!isActive) {
      rafId = null;
      return;
    }

    rafId = requestAnimationFrame(renderFrame);

    if (!isTabVisible || !canvas || !ctx) {
      lastFrameMs = nowMs;
      return;
    }

    if (!startTimeMs) {
      startTimeMs = nowMs;
      lastFrameMs = nowMs;
    }

    const dt = Math.min(0.05, Math.max(0.001, (nowMs - lastFrameMs) / 1000));
    lastFrameMs = nowMs;
    const elapsed = (nowMs - startTimeMs) / 1000;

    const ch = (compBox && compBox.canvasH) || vh;
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, vw, ch);

    const phase1Duration = phase2StartElapsed;
    const formationDuration = reducedMotion ? 1.8 : 4.95;
    const formationEnd = phase1Duration + formationDuration;

    if (!targetsBuilt) {
      drawAmbientEmbers(elapsed, dt, 1.0);
      return;
    }

    const formationElapsed = Math.max(0, elapsed - phase1Duration);
    if (!isFormed && elapsed >= formationEnd) {
      flushAllToLanded();
      isFormed = true;
      clearTimeout(revealFallbackTimer);
      if (continueBtn) {
        continueBtn.classList.add('visible');
      }
    }

    if (nowMs - pointer.lastMoveMs > 90) {
      pointer.vx *= 0.85;
      pointer.vy *= 0.85;
    }

    if (elapsed < formationEnd + 0.6) {
      const emberFade = elapsed < phase1Duration
        ? 1.0
        : clamp(1 - (elapsed - phase1Duration) / (formationEnd - phase1Duration), 0, 1);
      if (emberFade > 0.02) {
        drawAmbientEmbers(elapsed, dt, emberFade);
      }
    }

    if (!isFormed) {
      // Stage 1 & Stage 2: Large scattered characters gradually shrink while swirling to final positions
      const timeScale = reducedMotion ? (4.95 / 1.8) : 1;
      const scaledFormElapsed = formationElapsed * timeScale;

      if (formationElapsed > 0) {
        stampLandingBatch(scaledFormElapsed);
        ctx.drawImage(landedCanvas, 0, 0, vw, ch);
      }

      for (let b = 0; b < SHRINK_BUCKETS; b++) {
        bucketLists[b].length = 0;
      }

      const scaleSpan = MAX_FLYER_SCALE - MIN_FLYER_SCALE;

      for (let i = 0; i < flyers.length; i++) {
        const f = flyers[i];
        const idx = f.idx;
        let x, y, alpha, curScale;

        if (formationElapsed <= 0) {
          if (!f.isStarter) continue;
          const fade = clamp((elapsed - f.fadeInAt) * 1.4, 0, 1);
          if (fade <= 0.01) continue;
          const drift = reducedMotion ? 0 : elapsed * 0.7;
          x = f.sx + Math.sin(f.phase + drift) * 12;
          y = f.sy + Math.cos(f.phase * 1.3 + drift * 0.8) * 12;
          alpha = fade * (0.34 + 0.24 * Math.sin(elapsed * 1.8 + f.phase));
          curScale = f.startScale;
        } else {
          const rawU = (scaledFormElapsed - f.delay) / f.duration;
          if (rawU <= 0) {
            if (!f.isStarter) continue;
            const drift = reducedMotion ? 0 : elapsed * 0.7;
            x = f.sx + Math.sin(f.phase + drift) * 12;
            y = f.sy + Math.cos(f.phase * 1.3 + drift * 0.8) * 12;
            alpha = 0.34 + 0.24 * Math.sin(elapsed * 1.8 + f.phase);
            curScale = f.startScale;
          } else if (rawU < 1) {
            const u = rawU;
            const e = easeInOutCubic(u);
            const driftAtStart = reducedMotion ? 0 : phase2StartElapsed * 0.7;
            const startX = f.isStarter ? (f.sx + Math.sin(f.phase + driftAtStart) * 12) : f.sx;
            const startY = f.isStarter ? (f.sy + Math.cos(f.phase * 1.3 + driftAtStart * 0.8) * 12) : f.sy;
            const swirl = reducedMotion ? 0 : Math.sin(u * Math.PI) * f.swirlAmp * (1 - u * 0.35);
            x = startX + (pTx[idx] - startX) * e + f.perpX * swirl;
            y = startY + (pTy[idx] - startY) * e + f.perpY * swirl;

            // Simultaneous smooth shrinking from large startScale down to 1.0x final size
            curScale = f.startScale + (MIN_FLYER_SCALE - f.startScale) * e;
            const baseStartAlpha = f.isStarter ? 0.40 : 0.0;
            alpha = baseStartAlpha + (pAlpha[idx] - baseStartAlpha) * clamp(u * 1.35, 0, 1);
          } else {
            continue;
          }
        }

        if (alpha <= 0.02) continue;
        f.cx = x;
        f.cy = y;
        f.ca = alpha;
        const bIdx = clamp(Math.round(((curScale - MIN_FLYER_SCALE) / scaleSpan) * (SHRINK_BUCKETS - 1)), 0, SHRINK_BUCKETS - 1);
        bucketLists[bIdx].push(f);
      }

      // Draw each size bucket with only 1 font switch per active bucket
      ctx.save();
      ctx.scale(0.5, 0.5);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      let lastCol = -1;
      let lastAlpha = -1;

      for (let b = 0; b < SHRINK_BUCKETS; b++) {
        const list = bucketLists[b];
        if (list.length === 0) continue;

        let currentFontIsMsg = -1;
        for (let i = 0; i < list.length; i++) {
          const item = list[i];
          const idx = item.idx;
          const isMsg = pIsMsg[idx];
          if (isMsg !== currentFontIsMsg) {
            currentFontIsMsg = isMsg;
            ctx.font = isMsg ? shrinkMsgFonts2x[b] : shrinkPhotoFonts2x[b];
          }

          const qAlpha = Math.round(item.ca * 20) / 20;
          if (qAlpha !== lastAlpha) {
            lastAlpha = qAlpha;
            ctx.globalAlpha = qAlpha;
          }

          const cIdx = pColorIdx[idx];
          if (cIdx !== lastCol) {
            lastCol = cIdx;
            ctx.fillStyle = paletteCss[cIdx];
          }

          ctx.fillText(rampChars[pCharIdx[idx]], item.cx * 2, item.cy * 2);
        }
      }

      ctx.restore();
    } else {
      // Phase 3: Visually stable 1:1 artwork + subtle static glow + localized cursor/touch magnification
      const cx = compBox.x + compBox.w * 0.5;
      const cy = compBox.y + compBox.h * 0.5;

      ctx.globalAlpha = 1;
      ctx.drawImage(landedCanvas, 0, 0, vw, ch);

      updateAndDrawDisplacedParticles(1, cx, cy);

      if (glowCanvas && glowCtx) {
        const gw = glowCanvas.width;
        const gh = glowCanvas.height;
        glowCtx.clearRect(0, 0, gw, gh);
        glowCtx.drawImage(canvas, 0, 0, gw, gh);

        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.16;
        ctx.imageSmoothingEnabled = true;
        ctx.drawImage(glowCanvas, 0, 0, vw, ch);
        ctx.restore();
      }
    }
  }

  function updateAndDrawDisplacedParticles(breathZoom, cx, cy) {
    if (reducedMotion) return;

    const interactRadius = vw < 768 ? 64 : 92;
    const interactRadiusSq = interactRadius * interactRadius;

    if (pointer.active && spatialGrid.length) {
      const minGx = clamp(Math.floor((pointer.x - interactRadius) / GRID_CELL), 0, spatialCols - 1);
      const maxGx = clamp(Math.floor((pointer.x + interactRadius) / GRID_CELL), 0, spatialCols - 1);
      const minGy = clamp(Math.floor((pointer.y - interactRadius) / GRID_CELL), 0, spatialRows - 1);
      const maxGy = clamp(Math.floor((pointer.y + interactRadius) / GRID_CELL), 0, spatialRows - 1);

      for (let gy = minGy; gy <= maxGy; gy++) {
        for (let gx = minGx; gx <= maxGx; gx++) {
          const bucket = spatialGrid[gy * spatialCols + gx];
          for (let i = 0; i < bucket.length; i++) {
            const idx = bucket[i];
            let state = displacedMap.get(idx);
            const ox = state ? state.ox : 0;
            const oy = state ? state.oy : 0;

            const hx = cx + (pTx[idx] - cx) * breathZoom;
            const hy = cy + (pTy[idx] - cy) * breathZoom;
            const dx = hx + ox - pointer.x;
            const dy = hy + oy - pointer.y;
            const distSq = dx * dx + dy * dy;

            if (distSq < interactRadiusSq && distSq > 0.01) {
              const dist = Math.sqrt(distSq);
              const falloff = 1 - dist / interactRadius;
              const force = falloff * falloff;
              const invDist = 1 / dist;

              if (!state) {
                state = { ox: 0, oy: 0, vx: 0, vy: 0 };
                displacedMap.set(idx, state);
              }
              state.vx += (dx * invDist * 1.45 + pointer.vx * 0.18) * force;
              state.vy += (dy * invDist * 1.45 + pointer.vy * 0.18) * force;
            }
          }
        }
      }
    }

    if (displacedMap.size === 0) return;

    // 1. Clear home slot for displaced characters so they move away cleanly without leaving duplicates
    const photoClearW = cellMetrics.w * 1.12;
    const photoClearH = cellMetrics.h * 1.12;
    const msgClearW = Math.max(2.6, cellMetrics.w * 0.78);
    const msgClearH = Math.max(3.0, cellMetrics.h * 0.78);

    ctx.globalAlpha = 1;
    ctx.fillStyle = '#000000';
    displacedMap.forEach((state, idx) => {
      const hx = cx + (pTx[idx] - cx) * breathZoom;
      const hy = cy + (pTy[idx] - cy) * breathZoom;
      const isMsg = pIsMsg[idx];
      const cw = isMsg ? msgClearW : photoClearW;
      const ch = isMsg ? msgClearH : photoClearH;
      ctx.fillRect(hx - cw * 0.5, hy - ch * 0.5, cw, ch);
    });

    // 2. Smooth spring-back and 1x rendering preserving original colors, brightness & glyphs
    ctx.save();
    ctx.scale(0.5, 0.5);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    let currentFont = '';

    displacedMap.forEach((state, idx) => {
      state.vx = (state.vx - state.ox * 0.082) * 0.84;
      state.vy = (state.vy - state.oy * 0.082) * 0.84;
      state.ox += state.vx;
      state.oy += state.vy;

      const hx = cx + (pTx[idx] - cx) * breathZoom;
      const hy = cy + (pTy[idx] - cy) * breathZoom;
      const dispMag = Math.hypot(state.ox, state.oy);

      const targetFont = pIsMsg[idx] ? messageFont2x : photoFont2x;
      if (targetFont !== currentFont) {
        currentFont = targetFont;
        ctx.font = currentFont;
      }

      ctx.globalAlpha = pAlpha[idx];
      ctx.fillStyle = paletteCss[pColorIdx[idx]];
      ctx.fillText(rampChars[pCharIdx[idx]], (hx + state.ox) * 2, (hy + state.oy) * 2);

      if (dispMag < 0.04 && Math.abs(state.vx) < 0.04 && Math.abs(state.vy) < 0.04) {
        displacedMap.delete(idx);
      }
    });

    ctx.restore();
  }

  function drawAmbientEmbers(elapsed, dt, globalFade) {
    if (!ambientParticles.length) return;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const basePx = vw < 768 ? 10 : 14;
    const curPx = Math.max(4.5, basePx * (0.45 + 0.55 * globalFade));
    ctx.font = `500 ${curPx.toFixed(1)}px ${MONO_FONT_STACK}`;

    for (let i = 0; i < ambientParticles.length; i++) {
      const a = ambientParticles[i];
      if (!reducedMotion) {
        a.x += a.vx * dt + Math.sin(elapsed + a.phase) * 0.14;
        a.y += a.vy * dt + Math.cos(elapsed * 0.8 + a.phase) * 0.14;
        if (a.x < -14) a.x = vw + 14;
        if (a.x > vw + 14) a.x = -14;
        if (a.y < -14) a.y = vh + 14;
        if (a.y > vh + 14) a.y = -14;
      }

      const fade = clamp((elapsed - a.fadeInAt) * 1.2, 0, 1) * globalFade;
      if (fade <= 0.02) continue;

      const twinkle = 0.65 + 0.35 * Math.sin(elapsed * 2.1 + a.phase);
      ctx.globalAlpha = a.alpha * fade * twinkle;
      ctx.fillStyle = a.color;
      ctx.fillText(a.ch, a.x, a.y);
    }
  }

  function bindPointerEvents() {
    if (!canvas) return;

    const updatePointerPos = (clientX, clientY, now) => {
      const rect = canvas.getBoundingClientRect();
      const nx = clientX - rect.left;
      const ny = clientY - rect.top;
      if (pointer.active) {
        pointer.vx = clamp(nx - pointer.x, -26, 26);
        pointer.vy = clamp(ny - pointer.y, -26, 26);
      } else {
        pointer.vx = 0;
        pointer.vy = 0;
      }
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;
      pointer.lastMoveMs = now;
    };

    canvas.addEventListener('mousemove', (e) => {
      updatePointerPos(e.clientX, e.clientY, performance.now());
    }, { passive: true });

    canvas.addEventListener('mouseleave', () => {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
    }, { passive: true });

    canvas.addEventListener('touchstart', (e) => {
      // Leave multi-touch gestures (pinch-to-zoom) completely unhindered
      if (!e.touches || e.touches.length !== 1) {
        pointer.active = false;
        pointer.vx = 0;
        pointer.vy = 0;
        return;
      }
      pointer.active = false;
      updatePointerPos(e.touches[0].clientX, e.touches[0].clientY, performance.now());
    }, { passive: true });

    canvas.addEventListener('touchmove', (e) => {
      if (!e.touches || e.touches.length !== 1) {
        pointer.active = false;
        pointer.vx = 0;
        pointer.vy = 0;
        return;
      }
      updatePointerPos(e.touches[0].clientX, e.touches[0].clientY, performance.now());
    }, { passive: true });

    canvas.addEventListener('touchend', () => {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
    }, { passive: true });

    canvas.addEventListener('touchcancel', () => {
      pointer.active = false;
    }, { passive: true });
  }

  function handleResize() {
    if (!isActive || !canvas || isPinchZoomActive()) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (!isActive || !canvas || isPinchZoomActive()) return;
      const vp = getViewportSize();
      const nw = vp.w;
      const nh = vp.h;
      const isMob = nw < 768;
      if (isMob && Math.abs(nw - lastBuiltWidth) < 3 && Math.abs(nh - lastBuiltHeight) < 85) {
        return;
      }
      if (nw === lastBuiltWidth && nh === lastBuiltHeight) {
        return;
      }
      if (imagesReady && fontReady) {
        const wasFormed = isFormed;
        buildTargetParticles();
        if (wasFormed) {
          flushAllToLanded();
          startTimeMs = performance.now() - (phase2StartElapsed + 5.5) * 1000;
          isFormed = true;
          if (continueBtn) continueBtn.classList.add('visible');
        }
      } else {
        computeArtworkLayout();
        buildAmbientScatterPool(vw < 768 ? 140 : 220);
      }
    }, 150);
  }

  function loadAssetsAndBuild() {
    const fontPromise = (document.fonts && typeof document.fonts.load === 'function')
      ? Promise.race([
          document.fonts.load('600 32px "Cormorant Garamond"'),
          new Promise((resolve) => setTimeout(resolve, 1400))
        ])
      : Promise.resolve();

    fontPromise.then(() => {
      fontReady = true;
      if (imagesReady && isActive) {
        buildTargetParticles();
      }
    });

    loadedCount = 0;
    QUADRANT_SOURCES.forEach((srcPath, idx) => {
      const img = new Image();
      const markLoaded = (loadedImg) => {
        if (sourceImgs[idx]) return;
        sourceImgs[idx] = loadedImg;
        loadedCount++;
        if (loadedCount === 4) {
          imagesReady = true;
          if (fontReady && isActive) {
            buildTargetParticles();
          }
        }
      };

      img.onload = () => markLoaded(img);
      img.onerror = () => {
        const tryRemoteFallback = () => {
          if (typeof window.resolveSupabasePhotoUrl === 'function') {
            const remote = window.resolveSupabasePhotoUrl(srcPath);
            if (remote && remote !== srcPath) {
              const fallbackImg = new Image();
              fallbackImg.crossOrigin = 'anonymous';
              fallbackImg.onload = () => markLoaded(fallbackImg);
              fallbackImg.onerror = () => {
                if (continueBtn) continueBtn.classList.add('visible');
              };
              fallbackImg.src = remote;
              return;
            }
          }
          // Never strand the user without the Continue button if a quadrant asset fails to load
          if (continueBtn) continueBtn.classList.add('visible');
        };

        if (typeof window.loadSupabasePhotos === 'function') {
          window.loadSupabasePhotos().then(tryRemoteFallback, tryRemoteFallback);
        } else {
          tryRemoteFallback();
        }
      };

      if (window.location.protocol === 'file:' && typeof window.resolveSupabasePhotoUrl === 'function') {
        const remote = window.resolveSupabasePhotoUrl(srcPath);
        if (remote && remote !== srcPath) {
          img.crossOrigin = 'anonymous';
          img.src = remote;
          return;
        }
      }
      img.src = srcPath;
    });
  }

  function init() {
    canvas = document.getElementById('opening-ascii-canvas');
    continueBtn = document.getElementById('btn-opening-continue');
    if (!canvas) return;

    ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    buildMeasuredDensityRamp();
    computeArtworkLayout();
    buildAmbientScatterPool(vw < 768 ? 140 : 220);

    bindPointerEvents();
    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('orientationchange', handleResize, { passive: true });
    if (window.visualViewport) {
      window.visualViewport.addEventListener('resize', handleResize, { passive: true });
    }
    document.addEventListener('visibilitychange', () => {
      isTabVisible = !document.hidden;
      if (isTabVisible) {
        lastFrameMs = performance.now();
      }
    });

    loadAssetsAndBuild();
  }

  function start(replay = false) {
    if (!canvas) init();
    if (!canvas) return;

    isActive = true;
    clearTimeout(revealFallbackTimer);
    if (replay || !startTimeMs) {
      isFormed = false;
      startTimeMs = 0;
      lastFrameMs = 0;
      if (continueBtn) continueBtn.classList.remove('visible');
      if (imagesReady && fontReady) {
        buildTargetParticles();
      }
    } else if (isFormed && continueBtn) {
      continueBtn.classList.add('visible');
    }

    // Failsafe guarantee: even on slow cellular networks or constrained Android WebViews,
    // never leave the visitor stranded without a visible, tappable Continue button.
    if (!isFormed) {
      const safetyDelayMs = reducedMotion ? 2600 : 6600;
      revealFallbackTimer = setTimeout(() => {
        if (isActive && continueBtn) {
          continueBtn.classList.add('visible');
        }
      }, safetyDelayMs);
    }

    if (!rafId) {
      lastFrameMs = performance.now();
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  function pause() {
    isActive = false;
    clearTimeout(revealFallbackTimer);
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  window.OpeningAsciiArt = {
    init,
    start,
    pause,
    isActive: () => isActive
  };
})();
