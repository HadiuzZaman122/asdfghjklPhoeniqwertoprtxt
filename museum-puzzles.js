/**
 * JIGSAW ATELIER (HALL VII) — OPTIONAL INTERACTIVE JIGSAW PUZZLES
 * -----------------------------------------------------------------------------
 * Edit `museumPuzzles` below to supply 2-3 original images. Provide only the
 * full image path (`image`); this engine automatically divides each image into
 * the visitor's chosen difficulty:
 *   - Easy:   9 pieces  (3x3)
 *   - Medium: 16 pieces (4x4)
 *   - Hard:   25 pieces (5x5)
 * while preserving original image proportions and saving progress cleanly.
 *
 * All supplied puzzles can be played independently in any order and left
 * anytime without blocking halls, badges, stamps, or museum exit access.
 */
(function (global) {
  'use strict';

  const DIFFICULTIES = [
    { key: 'easy', label: 'Easy', pieces: 9, gridLabel: '3×3' },
    { key: 'medium', label: 'Medium', pieces: 16, gridLabel: '4×4' },
    { key: 'hard', label: 'Hard', pieces: 25, gridLabel: '5×5' }
  ];
  const ALLOWED_COUNTS = [9, 16, 25];

  const museumPuzzles = [
    {
      id: 'jigsaw-1',
      title: 'JIG1 — Dawn Archway Study',
      shortCode: 'JIG1',
      subtitle: 'Jigsaw Atelier · Picture Keepsake I',
      caption: '[Placeholder Image I — Swap image path with your own photo anytime]',
      image: 'assets/museum/puzzle-01-dawn-arch.svg'
    },
    {
      id: 'jigsaw-2',
      title: 'JIG2 — Botanical Courtyard',
      shortCode: 'JIG2',
      subtitle: 'Jigsaw Atelier · Picture Keepsake II',
      caption: '[Placeholder Image II — Swap image path with your own photo anytime]',
      image: 'assets/museum/puzzle-02-botanical-garden.svg'
    },
    {
      id: 'jigsaw-3',
      title: 'JIG3 — Twilight Pier Lantern',
      shortCode: 'JIG3',
      subtitle: 'Jigsaw Atelier · Picture Keepsake III',
      caption: '[Placeholder Image III — Swap image path with your own photo anytime]',
      image: 'assets/museum/puzzle-03-lantern-pier.svg'
    },
    {
      id: 'jigsaw-4',
      title: 'JIG4 — The Cat',
      shortCode: 'JIG4',
      subtitle: 'Jigsaw Atelier · Picture Keepsake III',
      caption: '[Placeholder Image III — Swap image path with your own photo anytime]',
      image: 'assets/museum/jig1.png'
    },
    {
      id: 'jigsaw-5',
      title: 'JIG5 — The Paper',
      shortCode: 'JIG5',
      subtitle: 'Jigsaw Atelier · Picture Keepsake III',
      caption: '[Placeholder Image III — Swap image path with your own photo anytime]',
      image: 'assets/museum/jig2.jpeg'
    },
    {
      id: 'jigsaw-6',
      title: 'JIG6 — The Bird',
      shortCode: 'JIG6',
      subtitle: 'Jigsaw Atelier · Picture Keepsake III',
      caption: '[Placeholder Image III — Swap image path with your own photo anytime]',
      image: 'assets/museum/jig3.jpeg'
    },
    {
      id: 'jigsaw-7',
      title: 'JIG7 — The Hands',
      shortCode: 'JIG7',
      subtitle: 'Jigsaw Atelier · Picture Keepsake III',
      caption: '[Placeholder Image III — Swap image path with your own photo anytime]',
      image: 'assets/museum/jig4.jpeg'
    },
    {
      id: 'jigsaw-8',
      title: 'JIG8 — The Flower',
      shortCode: 'JIG8',
      subtitle: 'Jigsaw Atelier · Picture Keepsake III',
      caption: '[Placeholder Image III — Swap image path with your own photo anytime]',
      image: 'assets/museum/jig5.jpeg'
    },
    {
      id: 'jigsaw-9',
      title: 'JIG9 — The Juice',
      shortCode: 'JIG9',
      subtitle: 'Jigsaw Atelier · Picture Keepsake III',
      caption: '[Placeholder Image III — Swap image path with your own photo anytime]',
      image: 'assets/museum/jig6.jpeg'
    },
    {
      id: 'jigsaw-10',
      title: 'JIG10 — The Rose',
      shortCode: 'JIG6',
      subtitle: 'Jigsaw Atelier · Picture Keepsake III',
      caption: '[Placeholder Image III — Swap image path with your own photo anytime]',
      image: 'assets/museum/jig8.jpeg'
    },
    {
      id: 'jigsaw-11',
      title: 'JIG11 — The Water-Lily',
      shortCode: 'JIG11',
      subtitle: 'Jigsaw Atelier · Picture Keepsake III',
      caption: '[Placeholder Image III — Swap image path with your own photo anytime]',
      image: 'assets/museum/jig9.jpeg'
    }
  ];

  function createRng(seed) {
    let s = (Number(seed) || 1337) >>> 0;
    return function () {
      s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleWithMathRandom(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  const MuseumJigsawLogic = {
    DIFFICULTIES,
    ALLOWED_COUNTS,

    getGridDimensions(pieceCount) {
      if (pieceCount === 25) return { cols: 5, rows: 5 };
      if (pieceCount === 16) return { cols: 4, rows: 4 };
      return { cols: 3, rows: 3 };
    },

    getDifficultyLabel(pieceCount) {
      const found = DIFFICULTIES.find((d) => d.pieces === pieceCount);
      return found ? `${found.label} (${found.pieces} Pieces)` : `${pieceCount} Pieces`;
    },

    buildEdgeMatrix(rows, cols, seed) {
      const rand = createRng(seed);
      const edges = [];
      for (let r = 0; r < rows; r++) {
        const rowArr = [];
        for (let c = 0; c < cols; c++) {
          const top = r === 0 ? 0 : -edges[r - 1][c].bottom;
          const left = c === 0 ? 0 : -rowArr[c - 1].right;
          const right = c === cols - 1 ? 0 : rand() < 0.5 ? 1 : -1;
          const bottom = r === rows - 1 ? 0 : rand() < 0.5 ? 1 : -1;
          rowArr.push({ top, right, bottom, left });
        }
        edges.push(rowArr);
      }
      return edges;
    },

    buildFreshPuzzleItem(puzzle, index, pieceCount = 9) {
      const count = ALLOWED_COUNTS.includes(pieceCount) ? pieceCount : 9;
      const indices = [];
      for (let i = 0; i < count; i++) indices.push(i);
      return {
        id: puzzle.id,
        index,
        pieceCount: count,
        hasChosenDifficulty: false,
        seed: Math.floor(Math.random() * 899999 + 100000),
        trayOrder: shuffleWithMathRandom(indices),
        snappedIds: [],
        solved: false
      };
    },

    createVisitPuzzlePlan(puzzles, previousSignature) {
      const list = Array.isArray(puzzles) ? puzzles : museumPuzzles;
      let best = null;

      for (let attempt = 0; attempt < 8; attempt++) {
        const items = {};
        const sigParts = [];

        list.forEach((puz, idx) => {
          const item = this.buildFreshPuzzleItem(puz, idx, 9);
          items[puz.id] = item;
          sigParts.push(`${puz.id}:${item.pieceCount}:${item.trayOrder.join(',')}`);
        });

        const signature = sigParts.join('|');
        best = {
          activePuzzleIndex: 0,
          highestUnlockedIndex: Math.max(0, list.length - 1),
          items,
          signature
        };

        if (!previousSignature || signature !== previousSignature) {
          break;
        }
      }

      return best;
    },

    reconcilePuzzlePlan(savedPlan, puzzles, previousSignature) {
      const list = Array.isArray(puzzles) ? puzzles : museumPuzzles;
      if (!savedPlan || typeof savedPlan !== 'object' || !savedPlan.items) {
        return this.createVisitPuzzlePlan(list, previousSignature);
      }

      const items = {};
      list.forEach((puz, idx) => {
        const raw = savedPlan.items[puz.id];
        const validCount = raw && ALLOWED_COUNTS.includes(raw.pieceCount) ? raw.pieceCount : null;
        if (raw && validCount) {
          const validOrder =
            Array.isArray(raw.trayOrder) &&
            raw.trayOrder.length === validCount &&
            new Set(raw.trayOrder).size === validCount;
          const snappedIds = Array.isArray(raw.snappedIds)
            ? Array.from(new Set(raw.snappedIds.filter((id) => Number.isInteger(id) && id >= 0 && id < validCount)))
            : [];
          const solved = Boolean(raw.solved || snappedIds.length === validCount);
          const indices = [];
          for (let i = 0; i < validCount; i++) indices.push(i);

          items[puz.id] = {
            id: puz.id,
            index: idx,
            pieceCount: validCount,
            hasChosenDifficulty: Boolean(raw.hasChosenDifficulty || snappedIds.length > 0 || solved),
            seed: Number.isFinite(raw.seed) ? raw.seed : 123456 + idx,
            trayOrder: validOrder ? raw.trayOrder.slice() : shuffleWithMathRandom(indices),
            snappedIds,
            solved
          };
        } else {
          items[puz.id] = this.buildFreshPuzzleItem(puz, idx, 9);
        }
      });

      const highestUnlockedIndex = Math.max(0, list.length - 1);
      const activePuzzleIndex = Math.max(
        0,
        Math.min(
          highestUnlockedIndex,
          Number.isInteger(savedPlan.activePuzzleIndex) ? savedPlan.activePuzzleIndex : 0
        )
      );

      const signature =
        typeof savedPlan.signature === 'string'
          ? savedPlan.signature
          : list.map((p) => `${p.id}:${items[p.id].pieceCount}:${items[p.id].trayOrder.join(',')}`).join('|');

      return {
        activePuzzleIndex,
        highestUnlockedIndex,
        items,
        signature
      };
    }
  };

  function traceJigsawPiecePath(ctx, x, y, w, h, edges) {
    const tabSize = Math.min(w, h) * 0.22;

    const drawHorizontalSide = (x0, x1, yy, dir, sign) => {
      if (dir === 0) {
        ctx.lineTo(x1, yy);
        return;
      }
      const dx = x1 - x0;
      const mid = (x0 + x1) * 0.5;
      const n = dir * sign;
      const p1x = x0 + dx * 0.34;
      const p2x = x0 + dx * 0.66;
      ctx.lineTo(p1x, yy);
      ctx.bezierCurveTo(
        x0 + dx * 0.4,
        yy + n * tabSize * 0.12,
        mid - dx * 0.14,
        yy + n * tabSize,
        mid,
        yy + n * tabSize
      );
      ctx.bezierCurveTo(
        mid + dx * 0.14,
        yy + n * tabSize,
        x0 + dx * 0.6,
        yy + n * tabSize * 0.12,
        p2x,
        yy
      );
      ctx.lineTo(x1, yy);
    };

    const drawVerticalSide = (xx, y0, y1, dir, sign) => {
      if (dir === 0) {
        ctx.lineTo(xx, y1);
        return;
      }
      const dy = y1 - y0;
      const mid = (y0 + y1) * 0.5;
      const n = dir * sign;
      const p1y = y0 + dy * 0.34;
      const p2y = y0 + dy * 0.66;
      ctx.lineTo(xx, p1y);
      ctx.bezierCurveTo(
        xx + n * tabSize * 0.12,
        y0 + dy * 0.4,
        xx + n * tabSize,
        mid - dy * 0.14,
        xx + n * tabSize,
        mid
      );
      ctx.bezierCurveTo(
        xx + n * tabSize,
        mid + dy * 0.14,
        xx + n * tabSize * 0.12,
        y0 + dy * 0.6,
        xx,
        p2y
      );
      ctx.lineTo(xx, y1);
    };

    ctx.beginPath();
    ctx.moveTo(x, y);
    drawHorizontalSide(x, x + w, y, edges.top, -1);
    drawVerticalSide(x + w, y, y + h, edges.right, 1);
    drawHorizontalSide(x + w, x, y + h, edges.bottom, 1);
    drawVerticalSide(x, y + h, y, edges.left, -1);
    ctx.closePath();
  }

  class MuseumJigsawBoard {
    constructor(canvas, { onPieceSnapped, onPuzzleCompleted } = {}) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.onPieceSnapped = onPieceSnapped || (() => { });
      this.onPuzzleCompleted = onPuzzleCompleted || (() => { });

      this.puzzle = null;
      this.puzzleState = null;
      this.img = null;
      this.imgLoaded = false;
      this.imgError = false;
      this.aspectRatio = 4 / 3;
      this.grid = { cols: 3, rows: 3 };
      this.edges = [];
      this.pieces = [];
      this.layout = null;

      this.showPeek = false;
      this.activeDrag = null;
      this._bound = false;
      this._cssW = 600;
      this._cssH = 420;

      this._bindPointer();
    }

    loadPuzzle(puzzle, puzzleState) {
      this.puzzle = puzzle;
      this.puzzleState = puzzleState;
      this.activeDrag = null;
      this.imgLoaded = false;
      this.imgError = false;

      const loader = new Image();
      loader.onload = () => {
        if (loader !== this.img) return;
        const w = loader.naturalWidth || 800;
        const h = loader.naturalHeight || 600;
        this.aspectRatio = Math.max(0.45, Math.min(2.2, w / Math.max(1, h)));
        this.imgLoaded = true;
        this.rebuild();
      };
      loader.onerror = () => {
        if (loader !== this.img) return;
        this.imgError = true;
        this.rebuild();
      };
      this.img = loader;
      loader.src = puzzle.image;
      this.rebuild();
    }

    setPeek(enabled) {
      this.showPeek = Boolean(enabled);
      this.render();
    }

    resize() {
      if (!this.canvas || !this.canvas.parentElement) return;
      const rect = this.canvas.parentElement.getBoundingClientRect();
      this._cssW = Math.max(260, Math.floor(rect.width));
      this._cssH = Math.max(260, Math.floor(rect.height));
      const dpr = Math.min(global.devicePixelRatio || 1, 2);
      this.canvas.width = Math.floor(this._cssW * dpr);
      this.canvas.height = Math.floor(this._cssH * dpr);
      this.canvas.style.width = `${this._cssW}px`;
      this.canvas.style.height = `${this._cssH}px`;
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      this._recomputePositions();
      this.render();
    }

    rebuild() {
      if (!this.puzzleState) return;
      this.grid = MuseumJigsawLogic.getGridDimensions(this.puzzleState.pieceCount);
      this.edges = MuseumJigsawLogic.buildEdgeMatrix(
        this.grid.rows,
        this.grid.cols,
        this.puzzleState.seed
      );

      const snappedSet = new Set(this.puzzleState.snappedIds || []);
      const count = this.grid.cols * this.grid.rows;
      this.pieces = [];

      for (let i = 0; i < count; i++) {
        const row = Math.floor(i / this.grid.cols);
        const col = i % this.grid.cols;
        const trayIdx = this.puzzleState.trayOrder.indexOf(i);
        this.pieces.push({
          id: i,
          row,
          col,
          traySlot: trayIdx >= 0 ? trayIdx : i,
          edges: this.edges[row][col],
          snapped: snappedSet.has(i),
          x: 0,
          y: 0,
          w: 60,
          h: 60,
          scale: 1
        });
      }

      this.resize();
    }

    _recomputePositions() {
      if (!this.grid || !this.pieces.length) return;
      const W = this._cssW;
      const H = this._cssH;
      const landscape = W >= H * 1.15;
      const pad = 14;

      let boardAvailW;
      let boardAvailH;
      let boardAreaX;
      let boardAreaY;
      let trayX;
      let trayY;
      let trayW;
      let trayH;

      if (landscape) {
        boardAreaX = pad;
        boardAreaY = pad;
        boardAvailW = W * 0.51 - pad * 1.5;
        boardAvailH = H - pad * 2;
        trayX = W * 0.53;
        trayY = pad;
        trayW = W * 0.47 - pad;
        trayH = H - pad * 2;
      } else {
        boardAreaX = pad;
        boardAreaY = pad;
        boardAvailW = W - pad * 2;
        boardAvailH = H * 0.48 - pad * 1.2;
        trayX = pad;
        trayY = H * 0.51;
        trayW = W - pad * 2;
        trayH = H * 0.49 - pad;
      }

      let boardW = boardAvailW;
      let boardH = boardW / this.aspectRatio;
      if (boardH > boardAvailH) {
        boardH = boardAvailH;
        boardW = boardH * this.aspectRatio;
      }

      const boardX = boardAreaX + (boardAvailW - boardW) * 0.5;
      const boardY = boardAreaY + (boardAvailH - boardH) * 0.5;
      const cellW = boardW / this.grid.cols;
      const cellH = boardH / this.grid.rows;

      this.layout = { boardX, boardY, boardW, boardH, cellW, cellH, trayX, trayY, trayW, trayH };

      const nTotal = this.pieces.length;
      const trayCols = this.grid.cols; // 3 for Easy(9), 4 for Medium(16), 5 for Hard(25)
      const trayRows = Math.ceil(nTotal / trayCols);
      const slotW = trayW / trayCols;
      const slotH = trayH / trayRows;
      const trayScale = Math.min((slotW * 0.64) / cellW, (slotH * 0.64) / cellH, 0.96);

      this.pieces.forEach((p) => {
        p.w = cellW;
        p.h = cellH;
        if (p.snapped) {
          p.scale = 1;
          p.x = boardX + p.col * cellW;
          p.y = boardY + p.row * cellH;
        } else {
          p.scale = Math.max(0.38, trayScale);
          const tCol = p.traySlot % trayCols;
          const tRow = Math.floor(p.traySlot / trayCols);
          const cx = trayX + (tCol + 0.5) * slotW;
          const cy = trayY + (tRow + 0.5) * slotH;
          p.x = cx - cellW * p.scale * 0.5;
          p.y = cy - cellH * p.scale * 0.5;
        }
      });
    }

    _bindPointer() {
      if (this._bound || !this.canvas) return;
      this._bound = true;

      const toLocal = (clientX, clientY) => {
        const r = this.canvas.getBoundingClientRect();
        return { x: clientX - r.left, y: clientY - r.top };
      };

      this.canvas.addEventListener('pointerdown', (e) => {
        if (!this.pieces.length || this.activeDrag) return;
        const pt = toLocal(e.clientX, e.clientY);

        for (let i = this.pieces.length - 1; i >= 0; i--) {
          const p = this.pieces[i];
          if (p.snapped) continue;
          const pw = p.w * p.scale;
          const ph = p.h * p.scale;
          const pad = 12;
          if (
            pt.x >= p.x - pad &&
            pt.x <= p.x + pw + pad &&
            pt.y >= p.y - pad &&
            pt.y <= p.y + ph + pad
          ) {
            const relX = Math.max(0.15, Math.min(0.85, (pt.x - p.x) / Math.max(1, pw)));
            const relY = Math.max(0.15, Math.min(0.85, (pt.y - p.y) / Math.max(1, ph)));
            const offsetX = relX * p.w;
            const offsetY = relY * p.h;
            this.activeDrag = {
              pointerId: e.pointerId,
              piece: p,
              offsetX,
              offsetY,
              x: pt.x - offsetX,
              y: pt.y - offsetY
            };
            if (this.canvas.setPointerCapture) {
              try { this.canvas.setPointerCapture(e.pointerId); } catch (err) { }
            }
            this.render();
            return;
          }
        }
      });

      this.canvas.addEventListener('pointermove', (e) => {
        if (!this.activeDrag || this.activeDrag.pointerId !== e.pointerId) return;
        const pt = toLocal(e.clientX, e.clientY);
        const drag = this.activeDrag;
        drag.x = Math.max(-drag.piece.w * 0.25, Math.min(this._cssW - drag.piece.w * 0.75, pt.x - drag.offsetX));
        drag.y = Math.max(-drag.piece.h * 0.25, Math.min(this._cssH - drag.piece.h * 0.75, pt.y - drag.offsetY));
        this.render();
      });

      const endDrag = (e) => {
        if (!this.activeDrag || this.activeDrag.pointerId !== e.pointerId) return;
        const drag = this.activeDrag;
        const p = drag.piece;
        this.activeDrag = null;

        if (this.layout) {
          const targetX = this.layout.boardX + p.col * this.layout.cellW;
          const targetY = this.layout.boardY + p.row * this.layout.cellH;
          const snapTol = Math.max(20, Math.min(this.layout.cellW, this.layout.cellH) * 0.48);

          if (Math.hypot(drag.x - targetX, drag.y - targetY) <= snapTol) {
            p.snapped = true;
            p.scale = 1;
            p.x = targetX;
            p.y = targetY;

            if (!this.puzzleState.snappedIds.includes(p.id)) {
              this.puzzleState.snappedIds.push(p.id);
            }
            const justCompleted =
              !this.puzzleState.solved &&
              this.puzzleState.snappedIds.length === this.pieces.length;
            if (justCompleted) {
              this.puzzleState.solved = true;
            }
            this.onPieceSnapped(p.id, this.puzzleState);
            if (justCompleted) {
              this.onPuzzleCompleted(this.puzzleState);
            }
          }
        }

        this.render();
      };

      this.canvas.addEventListener('pointerup', endDrag);
      this.canvas.addEventListener('pointercancel', endDrag);
    }

    _drawPiece(p, drawX, drawY, scale, isDragged = false) {
      const ctx = this.ctx;
      const w = p.w * scale;
      const h = p.h * scale;
      const bleed = Math.min(w, h) * 0.28;

      ctx.save();
      if (isDragged) {
        ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
        ctx.shadowBlur = 18;
        ctx.shadowOffsetY = 8;
      }

      traceJigsawPiecePath(ctx, drawX, drawY, w, h, p.edges);

      if (this.imgLoaded && this.img) {
        ctx.save();
        ctx.clip();
        const iw = this.img.naturalWidth || 960;
        const ih = this.img.naturalHeight || 720;
        const srcCellW = iw / this.grid.cols;
        const srcCellH = ih / this.grid.rows;
        const sxRatio = bleed / w;
        const syRatio = bleed / h;

        const rx0 = p.col * srcCellW - sxRatio * srcCellW;
        const ry0 = p.row * srcCellH - syRatio * srcCellH;
        const fullSw = srcCellW * (1 + 2 * sxRatio);
        const fullSh = srcCellH * (1 + 2 * syRatio);
        const rx1 = rx0 + fullSw;
        const ry1 = ry0 + fullSh;

        const cx0 = Math.max(0, rx0);
        const cy0 = Math.max(0, ry0);
        const cx1 = Math.min(iw, rx1);
        const cy1 = Math.min(ih, ry1);
        const fullDw = w + 2 * bleed;
        const fullDh = h + 2 * bleed;

        const dx = drawX - bleed + ((cx0 - rx0) / fullSw) * fullDw;
        const dy = drawY - bleed + ((cy0 - ry0) / fullSh) * fullDh;
        const dw = ((cx1 - cx0) / fullSw) * fullDw;
        const dh = ((cy1 - cy0) / fullSh) * fullDh;

        if (cx1 > cx0 && cy1 > cy0) {
          ctx.drawImage(this.img, cx0, cy0, cx1 - cx0, cy1 - cy0, dx, dy, dw, dh);
        }
        ctx.restore();
      } else {
        ctx.fillStyle = this.imgError ? '#4b2d30' : '#3a2b20';
        ctx.fill();
      }

      traceJigsawPiecePath(ctx, drawX, drawY, w, h, p.edges);
      ctx.strokeStyle = isDragged ? '#ffe49e' : p.snapped ? 'rgba(255, 240, 200, 0.28)' : 'rgba(226, 190, 114, 0.72)';
      ctx.lineWidth = isDragged ? 2.4 : 1.2;
      ctx.stroke();
      ctx.restore();
    }

    render() {
      const ctx = this.ctx;
      if (!ctx || !this.layout) return;
      const { boardX, boardY, boardW, boardH, cellW, cellH, trayX, trayY, trayW, trayH } = this.layout;

      ctx.clearRect(0, 0, this._cssW, this._cssH);

      ctx.fillStyle = 'rgba(20, 15, 11, 0.55)';
      ctx.strokeStyle = 'rgba(212, 175, 99, 0.22)';
      ctx.lineWidth = 1;
      ctx.fillRect(trayX, trayY, trayW, trayH);
      ctx.strokeRect(trayX, trayY, trayW, trayH);

      ctx.fillStyle = '#18120e';
      ctx.strokeStyle = '#c8a252';
      ctx.lineWidth = 2.5;
      ctx.fillRect(boardX, boardY, boardW, boardH);
      ctx.strokeRect(boardX, boardY, boardW, boardH);

      if (this.showPeek && this.imgLoaded && this.img) {
        ctx.save();
        ctx.globalAlpha = 0.24;
        ctx.drawImage(this.img, boardX, boardY, boardW, boardH);
        ctx.restore();
      }

      ctx.save();
      ctx.strokeStyle = 'rgba(212, 175, 99, 0.16)';
      ctx.lineWidth = 1;
      for (let r = 0; r < this.grid.rows; r++) {
        for (let c = 0; c < this.grid.cols; c++) {
          traceJigsawPiecePath(
            ctx,
            boardX + c * cellW,
            boardY + r * cellH,
            cellW,
            cellH,
            this.edges[r][c]
          );
          ctx.stroke();
        }
      }
      ctx.restore();

      this.pieces.forEach((p) => {
        if (p.snapped) this._drawPiece(p, p.x, p.y, 1, false);
      });

      this.pieces.forEach((p) => {
        if (!p.snapped && (!this.activeDrag || this.activeDrag.piece.id !== p.id)) {
          this._drawPiece(p, p.x, p.y, p.scale, false);
        }
      });

      if (this.activeDrag) {
        this._drawPiece(this.activeDrag.piece, this.activeDrag.x, this.activeDrag.y, 1.03, true);
      }

      if (!this.imgLoaded && !this.imgError) {
        ctx.fillStyle = '#d8be85';
        ctx.font = '14px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('Preparing artwork plate…', boardX + boardW * 0.5, boardY + boardH * 0.5);
      }
    }
  }

  global.museumPuzzles = museumPuzzles;
  global.MuseumJigsawLogic = MuseumJigsawLogic;
  global.MuseumJigsawBoard = MuseumJigsawBoard;
})(typeof window !== 'undefined' ? window : globalThis);
