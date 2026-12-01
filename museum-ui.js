/**
 * MUSEUM UI, OVERLAYS, MAP, JOURNAL & SECRET SANCTUARY ENDING
 * -----------------------------------------------------------------------------
 * Manages:
 *   - Loading screen & graceful WebGL fallback
 *   - Welcome-Back screen ("Continue Exploring" / "Start a New Visit" + confirm)
 *   - HUD (Zone name, outside-pause Control Mode Switcher, Virtual Joystick,
 *     Map/Journal/Pause buttons, contextual interaction pill, guidance pill)
 *   - Receptionist dialogue ("Welcome, visitor" + controls/rules)
 *   - Automatic Exhibit Inspector Modal & Museum Challenge Notification -> Quiz Modal
 *   - Interactive Architectural Map (all 6 halls, live player dot/FOV, hall-revealed
 *     exhibit markers, directional guidance selector)
 *   - Visitor Journal (stamps/badges, visited halls, facts, qualitative progress)
 *   - Minimal Pause Menu (ONLY Resume & Sound Controls)
 *   - Secret Romantic Sanctuary Ending (Final Question -> Animated Handwritten
 *     Letter -> Configurable Slideshow -> Prominent "I LOVE YOU" Finale)
 */
(function (global) {
  'use strict';

  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  class MuseumUI {
    constructor({ root, stateManager, medicalEngine, audio, callbacks }) {
      this.root = root;
      this.stateManager = stateManager;
      this.medicalEngine = medicalEngine || null;
      this.audio = audio;
      this.callbacks = callbacks || {};

      this.els = {};
      this.activeModal = null;
      this.toastTimer = null;
      this.slideshowTimer = null;
      this.slideIdx = 0;
      this.letterTimers = [];
      this._joyPointerId = null;
      this.jigsawBoard = null;
      this._jigsawPeek = false;
      this._ptsDeltaTimer = null;
      this._ptsPopTimer = null;
      this._medState = {
        view: 'hub',
        selectedType: 'mcq',
        subOption: 'mcq-subject',
        academicYearId: 'year-1',
        subjectId: 'anatomy',
        resultAttempt: null,
        reviewAttempt: null,
        reviewFilter: 'all',
        reviewReturnTo: 'result',
        navDrawerOpen: false,
        lastTickSec: -1,
        journalFilter: {
          examType: 'all',
          scope: 'all',
          academicYearId: 'all',
          subjectId: 'all',
          outcome: 'all'
        }
      };

      this._buildDOM();
      this._bindDOMEvents();
      this.syncPointsUI(0);
      if (this.stateManager && typeof this.stateManager.subscribe === 'function') {
        this.stateManager.subscribe((eventType, detail) => {
          if (eventType === 'reset') {
            this.syncPointsUI(0);
          } else if (eventType === 'pointsChanged') {
            this.syncPointsUI((detail && detail.delta) || 0);
          }
        });
      }
    }

    _buildDOM() {
      this.root.innerHTML = `
        <div class="museum-shell" id="museum-shell">
          <!-- WebGL Canvas Container -->
          <div class="museum-viewport" id="museum-viewport"></div>

          <!-- Loading Curtain -->
          <div class="museum-loading-overlay" id="museum-loading">
            <div class="museum-loading-card">
              <div class="museum-crest-emblem">🏛️</div>
              <h2>Entering The Museum</h2>
              <p>Preparing galleries, archival frames &amp; acoustics…</p>
              <div class="museum-loading-bar"><span id="museum-loading-fill"></span></div>
            </div>
          </div>

          <!-- Graceful WebGL Fallback -->
          <div class="museum-error-overlay" id="museum-webgl-error" hidden>
            <div class="museum-modal-card">
              <h2>3D Gallery Unavailable</h2>
              <p id="museum-error-msg">Your device or browser could not initialize WebGL graphics for the 3D museum.</p>
              <div class="museum-modal-actions">
                <button type="button" class="m-btn m-btn-gold" id="museum-err-return">Return to Our Story</button>
              </div>
            </div>
          </div>

          <!-- Main Exploration HUD -->
          <div class="museum-hud" id="museum-hud">
            <div class="museum-hud-top">
              <div class="museum-hud-left">
                <button type="button" class="m-hud-chip m-back-story-btn" id="m-btn-story-back" title="Return to Story">
                  ← Story
                </button>
                <div class="museum-zone-badge" id="museum-zone-badge">Grand Museum Forecourt</div>
                <button type="button" class="m-hud-chip m-go-entry-chip" id="m-btn-go-entry" hidden title="Return to Museum Entrance Hall Menu">
                  Go to Entry
                </button>
              </div>

              <div class="museum-hud-right">
                <div class="museum-points-pill" id="museum-points-pill" aria-live="polite" title="Total Museum Points">
                  <span class="m-pts-star" aria-hidden="true">✦</span>
                  <span class="m-pts-label">MUSEUM POINTS:</span>
                  <strong class="m-pts-val" id="museum-points-value">0</strong>
                  <span class="m-pts-delta" id="museum-points-delta" hidden></span>
                </div>

                <!-- Movement Mode Switcher OUTSIDE Pause Menu -->
                <div class="m-mode-switch" role="group" aria-label="Movement mode">
                  <button type="button" class="m-mode-btn is-active" data-mode="joystick" id="m-mode-joy">Joystick</button>
                  <button type="button" class="m-mode-btn" data-mode="tap" id="m-mode-tap">Tap Walk</button>
                </div>

                <button type="button" class="m-hud-btn" id="m-btn-map" aria-label="Open Museum Map">
                  <span>Map</span>
                </button>
                <button type="button" class="m-hud-btn" id="m-btn-journal" aria-label="Open Visitor Journal">
                  <span>Journal</span>
                </button>
                <button type="button" class="m-hud-btn" id="m-btn-pause" aria-label="Pause Menu">
                  <span>Pause</span>
                </button>
              </div>
            </div>

            <!-- Waypoint Guidance Pill -->
            <div class="museum-guide-pill" id="museum-guide-pill" hidden>
              <span class="guide-dot"></span>
              <span id="museum-guide-text">Guiding toward Exhibit</span>
              <button type="button" id="m-btn-clear-guide" aria-label="Clear guidance">×</button>
            </div>

            <!-- Autonomous Walk Banner -->
            <div class="museum-walk-banner" id="museum-walk-banner" hidden>
              <span class="walk-pulse"></span>
              <span id="museum-walk-label">Walking through gallery…</span>
              <button type="button" id="m-btn-cancel-walk">Free Walk</button>
            </div>

            <!-- Floating Toast Notification -->
            <div class="museum-toast" id="museum-toast" aria-live="polite"></div>

            <!-- Contextual Interaction Button Pill -->
            <div class="museum-action-wrap" id="museum-action-wrap" hidden>
              <button type="button" class="m-action-pill" id="m-btn-context-action">Interact</button>
            </div>

            <!-- Virtual Joystick (Lower-Left, visible only in Joystick Mode) -->
            <div class="museum-joystick-zone" id="museum-joystick-zone">
              <div class="museum-joystick-base" id="museum-joystick-base">
                <div class="museum-joystick-knob" id="museum-joystick-knob"></div>
              </div>
              <span class="museum-joy-hint">Walk</span>
            </div>

            <!-- Touch Look Hint -->
            <div class="museum-look-hint" id="museum-look-hint">Swipe screen to look around</div>
          </div>

          <!-- WELCOME BACK MODAL -->
          <div class="museum-overlay" id="modal-welcome-back" hidden>
            <div class="museum-modal-card museum-welcome-card">
              <span class="m-kicker">Archival Visit Preserved</span>
              <h2>Welcome Back to the Museum</h2>
              <p class="m-lead" id="welcome-back-summary">
                Your previous visit was automatically saved right where you paused.
              </p>
              <div class="museum-modal-actions vertical">
                <button type="button" class="m-btn m-btn-gold" id="m-btn-continue-visit">Continue Exploring</button>
                <button type="button" class="m-btn m-btn-ghost" id="m-btn-request-new-visit">Start a New Visit</button>
              </div>
            </div>
          </div>

          <!-- NEW VISIT CONFIRMATION MODAL -->
          <div class="museum-overlay" id="modal-confirm-reset" hidden>
            <div class="museum-modal-card">
              <span class="m-kicker">Confirm New Visit</span>
              <h3>Begin From the Beginning?</h3>
              <p>
                Starting a new visit will clear your saved location, discovered facts,
                completed challenges, and earned hall stamps.
              </p>
              <div class="museum-modal-actions">
                <button type="button" class="m-btn m-btn-ghost" id="m-btn-cancel-reset">Cancel</button>
                <button type="button" class="m-btn m-btn-danger" id="m-btn-confirm-reset">Yes, Start New Visit</button>
              </div>
            </div>
          </div>

          <!-- RECEPTIONIST WELCOME DIALOGUE -->
          <div class="museum-overlay" id="modal-reception" hidden>
            <div class="museum-modal-card museum-reception-card">
              <div class="m-docent-header">
                <span class="m-docent-crest">✦</span>
                <div>
                  <span class="m-kicker">Museum Receptionist</span>
                  <h3>Visitor Orientation</h3>
                </div>
              </div>
              <p class="m-reception-quote">“Welcome, visitor.”</p>
              <p class="m-lead">
                Step freely through the <strong>Grand Central Concourse</strong> into any of our six connected historical wings in whatever order draws your eye.
              </p>
              <ul class="m-guide-list">
                <li><strong>Movement:</strong> Use the <em>Virtual Joystick</em> or switch anytime to <em>Tap Walk</em> using the control toggle on your screen (WASD / Arrow keys on keyboard).</li>
                <li><strong>Looking Around:</strong> Swipe or drag anywhere across the view to turn smoothly.</li>
                <li><strong>Exhibits &amp; Challenges:</strong> Approach framed works, glass cases, pedestals, or maps to inspect them automatically. Selected exhibits hold a reflective challenge.</li>
                <li><strong>Map &amp; Journal:</strong> Open your <em>Map</em> for directions and your <em>Journal</em> to review collected facts, incomplete or completed challenges, and hall stamps.</li>
                <li><strong>The North Sanctum Exit:</strong> The North Exit at the far end of the Concourse is always open — you may explore freely and exit whenever you wish.</li>
              </ul>
              <div class="museum-modal-actions">
                <button type="button" class="m-btn m-btn-gold" id="m-btn-close-reception">Begin Exploring</button>
              </div>
            </div>
          </div>

          <!-- EXHIBIT INSPECTOR MODAL -->
          <div class="museum-overlay" id="modal-exhibit" hidden>
            <div class="museum-modal-card museum-exhibit-card">
              <button type="button" class="m-close-x" id="m-btn-close-exhibit" aria-label="Close exhibit">×</button>
              <div class="m-exhibit-grid">
                <div class="m-exhibit-frame-wrap">
                  <div class="m-exhibit-mat">
                    <img id="m-ex-image" src="" alt="" />
                  </div>
                  <span class="m-ex-attribution" id="m-ex-attribution"></span>
                </div>
                <div class="m-exhibit-info">
                  <span class="m-kicker" id="m-ex-hall">Hall Name</span>
                  <h2 id="m-ex-title">Exhibit Title</h2>
                  <p class="m-plaque-line" id="m-ex-plaque">Catalog Plaque</p>
                  <p class="m-ex-desc" id="m-ex-desc"></p>
                  <div class="m-ex-facts">
                    <h4>Curator Notes</h4>
                    <ul id="m-ex-facts-list"></ul>
                  </div>

                  <!-- Museum-styled notification shown when exhibit has a quiz challenge -->
                  <div class="m-quiz-notice-banner" id="m-ex-quiz-notice" hidden>
                    <div class="m-notice-copy">
                      <strong>✦ Museum Challenge Connected</strong>
                      <span id="m-ex-quiz-notice-sub">A short reflective question is linked to this exhibit.</span>
                    </div>
                    <button type="button" class="m-btn m-btn-gold" id="m-btn-open-quiz">Open Challenge</button>
                  </div>

                  <div class="m-quiz-done-badge" id="m-ex-quiz-done" hidden>
                    <span>✓ Challenge Recorded in Your Journal</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- MUSEUM ENTRANCE — SEVEN HALL DIRECTORY -->
          <div class="museum-overlay" id="modal-entrance-hub" hidden>
            <div class="museum-modal-card museum-directory-card">
              <div class="m-modal-header">
                <div>
                  <span class="m-kicker">Museum Entrance</span>
                  <h2>Select a Hall to Visit</h2>
                </div>
                <div class="m-header-right-tools">
                  <span class="m-modal-points-tag">MUSEUM POINTS: <strong id="m-dir-points-val">0</strong></span>
                  <button type="button" class="m-close-x static" id="m-btn-entrance-freeroam" title="Explore on foot" aria-label="Explore on foot">×</button>
                </div>
              </div>
              <p class="m-lead">
                Choose any of the eight exhibition halls below to walk there directly, or visit the North Exit at any time.
              </p>
              <div class="m-halls-grid" id="m-entrance-halls-grid"></div>
              <div class="museum-modal-actions m-dir-footer">
                <button type="button" class="m-btn m-btn-ghost" id="m-btn-entrance-walk">Walk Manually</button>
                <button type="button" class="m-btn m-btn-gold" id="m-btn-go-exit">Go to Exit →</button>
              </div>
            </div>
          </div>

          <!-- HALL ACTIVITY & QUESTIONS INTERFACE (HALLS 1-6) -->
          <div class="museum-overlay" id="modal-hall-activity" hidden>
            <div class="museum-modal-card museum-hall-card">
              <div class="m-modal-header">
                <div>
                  <span class="m-kicker" id="m-ha-number">Hall I</span>
                  <h2 id="m-ha-title">Hall Title</h2>
                </div>
                <div class="m-header-right-tools">
                  <span class="m-modal-points-tag">MUSEUM POINTS: <strong id="m-ha-points-val">0</strong></span>
                  <button type="button" class="m-close-x static" id="m-btn-ha-close" title="Explore Hall on Foot" aria-label="Close hall menu">×</button>
                </div>
              </div>
              <p class="m-lead" id="m-ha-desc"></p>
              <div class="m-ha-questions" id="m-ha-questions-list"></div>
              <div class="museum-modal-actions m-ha-footer">
                <button type="button" class="m-btn m-btn-ghost" id="m-btn-ha-freeroam">Walk Around Hall</button>
                <button type="button" class="m-btn m-btn-gold" id="m-btn-ha-go-entry">Go to Entry</button>
              </div>
            </div>
          </div>

          <!-- QUIZ CHALLENGE & CLUES MODAL -->
          <div class="museum-overlay" id="modal-quiz" hidden>
            <div class="museum-modal-card museum-quiz-card">
              <button type="button" class="m-close-x" id="m-btn-close-quiz" aria-label="Close quiz">×</button>
              <div class="m-qz-topbar">
                <span class="m-kicker" id="m-qz-hall">Museum Challenge</span>
                <div class="m-qz-badges">
                  <span class="m-qz-attempt-badge" id="m-qz-attempt-badge">Attempt 1 of 3</span>
                  <span class="m-modal-points-tag">MUSEUM POINTS: <strong id="m-qz-points-val">0</strong></span>
                </div>
              </div>
              <h3 id="m-qz-exhibit">Exhibit Name</h3>
              <p class="m-plaque-line" id="m-qz-plaque"></p>
              <div class="m-qz-showcase">
                <div class="m-qz-media" id="m-qz-media" hidden>
                  <img id="m-qz-image" src="" alt="" />
                </div>
                <div class="m-qz-clues" id="m-qz-clues">
                  <h4>Exhibit Information &amp; Clues</h4>
                  <p id="m-qz-clue-desc"></p>
                  <ul id="m-qz-clue-facts"></ul>
                </div>
              </div>
              <p class="m-qz-question" id="m-qz-question"></p>
              <div class="m-qz-options" id="m-qz-options"></div>
              <div class="m-qz-submit-row" id="m-qz-submit-row">
                <button type="button" class="m-btn m-btn-gold" id="m-btn-qz-submit" disabled>Submit Answer</button>
                <button type="button" class="m-btn m-btn-ghost" id="m-btn-qz-back-hall" hidden>Back to Questions</button>
                <button type="button" class="m-btn m-btn-ghost" id="m-btn-qz-go-entry">Go to Entry</button>
              </div>
              <div class="m-qz-feedback" id="m-qz-feedback" hidden>
                <div class="m-win-sparkles" aria-hidden="true"><span>✦</span><span>✧</span><span>✦</span><span>✧</span><span>✦</span></div>
                <div class="m-qz-fb-headline" id="m-qz-fb-headline" hidden></div>
                <div class="m-qz-fb-reward" id="m-qz-fb-reward" hidden>
                  <span class="m-points-burst-pill" id="m-qz-fb-points"></span>
                  <span class="m-points-total-line" id="m-qz-fb-total"></span>
                </div>
                <p id="m-qz-feedback-text"></p>
                <div class="museum-modal-actions">
                  <button type="button" class="m-btn m-btn-ghost" id="m-btn-qz-retry" hidden>Try Another Answer</button>
                  <button type="button" class="m-btn m-btn-gold" id="m-btn-qz-continue" hidden>Return to Question List</button>
                </div>
              </div>
            </div>
          </div>

          <!-- INTERACTIVE MUSEUM MAP MODAL -->
          <div class="museum-overlay" id="modal-map" hidden>
            <div class="museum-modal-card museum-map-card">
              <div class="m-modal-header">
                <div>
                  <span class="m-kicker">Visitor Floorplan</span>
                  <h3>Architectural Museum Map</h3>
                </div>
                <button type="button" class="m-close-x static" id="m-btn-close-map" aria-label="Close map">×</button>
              </div>
              <p class="m-map-hint">
                Tap any revealed exhibit marker inside a visited hall to set directional guidance.
              </p>
              <div class="m-map-canvas-wrap">
                <canvas id="museum-map-canvas" width="640" height="760"></canvas>
              </div>
              <div class="m-map-legend">
                <span><i class="lg-dot lg-player"></i>You</span>
                <span><i class="lg-dot lg-unvisited"></i>Unvisited Exhibit</span>
                <span><i class="lg-dot lg-visited"></i>Inspected</span>
                <span><i class="lg-dot lg-solved"></i>Challenge Complete</span>
              </div>
            </div>
          </div>

          <!-- MUSEUM JOURNAL MODAL -->
          <div class="museum-overlay" id="modal-journal" hidden>
            <div class="museum-modal-card museum-journal-card">
              <div class="m-modal-header">
                <div>
                  <span class="m-kicker">Archival Keepsake Book</span>
                  <h3>Visitor Journal &amp; Stamps</h3>
                </div>
                <button type="button" class="m-close-x static" id="m-btn-close-journal" aria-label="Close journal">×</button>
              </div>

              <div class="m-journal-progress-box">
                <div class="m-jp-header-row">
                  <div class="m-jp-stage" id="m-jp-stage">Journeying Through the Halls</div>
                  <div class="m-jp-points-total">Total Museum Points: <strong id="m-j-total-points">0</strong></div>
                </div>
                <div class="m-jp-bar"><span id="m-jp-fill"></span></div>
              </div>

              <div class="m-j-stats-grid" id="m-j-stats-grid"></div>

              <h4 class="m-j-section-title">Points by Activity Category</h4>
              <div class="m-j-cat-grid" id="m-j-cat-grid"></div>

              <h4 class="m-j-section-title">Quiz &amp; Exhibit Question Ledger</h4>
              <div class="m-j-ledger" id="m-j-question-ledger"></div>

              <h4 class="m-j-section-title">Jigsaw &amp; Regular Puzzle Ledger</h4>
              <div class="m-j-ledger" id="m-j-puzzle-ledger"></div>

              <h4 class="m-j-section-title">Museum Hall Stamps</h4>
              <div class="m-stamps-grid" id="m-stamps-grid"></div>

              <h4 class="m-j-section-title">Explored Galleries &amp; Notes</h4>
              <div class="m-journal-halls" id="m-journal-halls"></div>

              <h4 class="m-j-section-title m-j-medical-heading" id="m-j-medical-heading">MEDICAL EXAMINATION HISTORY</h4>
              <div class="m-j-medical-wrap" id="m-j-medical-section"></div>
            </div>
          </div>

          <!-- PAUSE MENU MODAL (ONLY RESUME & SOUND CONTROLS) -->
          <div class="museum-overlay" id="modal-pause" hidden>
            <div class="museum-modal-card museum-pause-card">
              <span class="m-kicker">Museum Paused</span>
              <h2>Quiet Intermission</h2>
              <div class="m-sound-controls">
                <div class="m-sound-row">
                  <span>Gallery Acoustics</span>
                  <button type="button" class="m-btn m-btn-ghost" id="m-btn-sound-mute">Sound: On</button>
                </div>
                <label class="m-vol-label">
                  <span>Ambient &amp; Footstep Volume</span>
                  <input type="range" id="m-sound-volume" min="0" max="100" value="65" />
                </label>
              </div>
              <div class="museum-modal-actions">
                <button type="button" class="m-btn m-btn-gold" id="m-btn-resume">Resume</button>
              </div>
            </div>
          </div>

          <!-- DEDICATED JIGSAW ATELIER HALL (HALL VII) -->
          <div class="museum-overlay" id="modal-jigsaw" hidden>
            <div class="museum-modal-card museum-jigsaw-card">
              <div class="m-modal-header">
                <div>
                  <span class="m-kicker">Hall VII · The Jigsaw Atelier</span>
                  <h3 id="m-jigsaw-title">Optional Picture Puzzles</h3>
                </div>
                <div class="m-header-right-tools">
                  <span class="m-modal-points-tag">MUSEUM POINTS: <strong id="m-jigsaw-points-val">0</strong></span>
                  <button type="button" class="m-btn m-btn-ghost m-jigsaw-entry-top" id="m-btn-jigsaw-entry">Go to Entry</button>
                </div>
              </div>

              <!-- Stage 1: Puzzle List -->
              <div id="jigsaw-stage-list">
                <p class="m-lead">
                  Choose any photograph puzzle below at your own pace. Completing a puzzle awards <strong>+5</strong> (Easy), <strong>+10</strong> (Medium), or <strong>+15</strong> (Hard) points.
                </p>
                <div class="m-jigsaw-list" id="m-jigsaw-list"></div>
                <div class="museum-modal-actions">
                  <button type="button" class="m-btn m-btn-ghost" id="m-btn-jigsaw-freeroam">Walk Hall on Foot</button>
                  <button type="button" class="m-btn m-btn-gold" id="m-btn-jigsaw-entry-list">Go to Entry</button>
                </div>
              </div>

              <!-- Stage 2: Select Difficulty (Easy 9 / Medium 16 / Hard 25) -->
              <div id="jigsaw-stage-diff" hidden>
                <div class="m-jigsaw-diff-preview">
                  <img id="m-jigsaw-diff-img" src="" alt="" />
                  <div>
                    <h4 id="m-jigsaw-diff-name">Puzzle</h4>
                    <p id="m-jigsaw-diff-cap"></p>
                  </div>
                </div>
                <p class="m-lead">Select your puzzle difficulty:</p>
                <div class="m-jigsaw-diff-grid" id="m-jigsaw-diff-grid">
                  <button type="button" class="m-diff-card" data-pieces="9">
                    <strong>Easy</strong>
                    <span>9 Pieces (3×3) · +5 Points</span>
                  </button>
                  <button type="button" class="m-diff-card" data-pieces="16">
                    <strong>Medium</strong>
                    <span>16 Pieces (4×4) · +10 Points</span>
                  </button>
                  <button type="button" class="m-diff-card" data-pieces="25">
                    <strong>Hard</strong>
                    <span>25 Pieces (5×5) · +15 Points</span>
                  </button>
                </div>
                <div class="museum-modal-actions">
                  <button type="button" class="m-btn m-btn-gold" id="m-btn-jigsaw-resume-board" hidden>Resume In-Progress Board</button>
                  <button type="button" class="m-btn m-btn-ghost" id="m-btn-jigsaw-back-list-1">Back to Puzzle List</button>
                </div>
              </div>

              <!-- Stage 3: Playable Jigsaw Board + Side-by-Side Original Reference Image -->
              <div id="jigsaw-stage-play" hidden>
                <div class="m-jigsaw-toolbar">
                  <div class="m-jigsaw-meta">
                    <span class="m-jigsaw-diff" id="m-jigsaw-diff">Easy (9 Pieces)</span>
                    <button type="button" class="m-hud-chip" id="m-btn-jigsaw-peek">Peek Image</button>
                    <button type="button" class="m-hud-chip" id="m-btn-jigsaw-rediff">Difficulty</button>
                  </div>
                  <button type="button" class="m-hud-chip" id="m-btn-jigsaw-list-btn">All Puzzles</button>
                </div>

                <div class="m-jigsaw-reward-banner" id="m-jigsaw-reward-banner" hidden>
                  <div class="m-win-sparkles" aria-hidden="true"><span>✦</span><span>✧</span><span>✦</span><span>✧</span><span>✦</span></div>
                  <div class="m-jigsaw-reward-main">
                    <div class="m-jigsaw-reward-headline" id="m-jigsaw-reward-headline">PUZZLE COMPLETED!</div>
                    <div class="m-jigsaw-reward-meta" id="m-jigsaw-reward-diff">Easy (9 Pieces) Completed</div>
                  </div>
                  <div class="m-jigsaw-reward-pts-wrap">
                    <span class="m-points-burst-pill" id="m-jigsaw-reward-pts">+5 POINTS</span>
                    <span class="m-points-total-line" id="m-jigsaw-reward-total">TOTAL MUSEUM POINTS: 0</span>
                  </div>
                </div>

                <div class="m-jigsaw-play-workspace" id="m-jigsaw-play-workspace">
                  <div class="m-jigsaw-ref-panel" id="m-jigsaw-ref-panel">
                    <div class="m-jigsaw-ref-head">
                      <span>Reference Image</span>
                      <small id="m-jigsaw-ref-label">Complete Original</small>
                    </div>
                    <div class="m-jigsaw-ref-frame" id="m-jigsaw-ref-frame">
                      <img id="m-jigsaw-ref-img" src="" alt="Original puzzle reference artwork" />
                    </div>
                  </div>
                  <div class="m-jigsaw-board-wrap" id="m-jigsaw-board-wrap">
                    <canvas id="m-jigsaw-canvas"></canvas>
                  </div>
                </div>

                <div class="m-jigsaw-footer">
                  <span class="m-jigsaw-status" id="m-jigsaw-status">
                    Drag pieces into their correct positions — saved automatically.
                  </span>
                  <div class="m-jigsaw-footer-actions">
                    <button type="button" class="m-btn m-btn-ghost" id="m-btn-jigsaw-leave">Back to Puzzles</button>
                    <button type="button" class="m-btn m-btn-gold" id="m-btn-jigsaw-entry-play">Go to Entry</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- HALL 8: THE MEDICAL KNOWLEDGE HALL (THREE-TYPE MBBS EXAMINATION SYSTEM) -->
          <div class="museum-overlay med-overlay" id="modal-medical" hidden>
            <div class="museum-modal-card med-card" id="med-card-root">
              <!-- VIEW 1: MAIN EXAMINATION MENU & SELECTION -->
              <div id="med-view-hub">
                <div class="med-header">
                  <div class="med-header-titles">
                    <span class="med-kicker">Hall VIII · Medical College Examination Platform</span>
                    <h2>The Medical Knowledge Hall</h2>
                    <p class="med-subtitle">
                      Three Structured MBBS Assessment Formats · 50% Passing Standard · Separate from Museum Points &amp; Stamps
                    </p>
                  </div>
                  <div class="med-header-actions">
                    <button type="button" class="med-btn med-btn-outline" id="med-btn-history">Examination History</button>
                    <button type="button" class="med-close-x" id="med-btn-close-hub" title="Walk Hall VIII on Foot" aria-label="Close Medical Knowledge Hall">×</button>
                  </div>
                </div>

                <!-- Unfinished Exam Resume Banner -->
                <div class="med-resume-banner" id="med-resume-banner" hidden>
                  <div class="med-resume-info">
                    <span class="med-resume-badge">ACTIVE EXAMINATION IN PROGRESS</span>
                    <strong id="med-resume-title">Exam in Progress</strong>
                    <span id="med-resume-meta">0 Answered · Remaining Time: 40:00</span>
                  </div>
                  <div class="med-resume-btns">
                    <button type="button" class="med-btn med-btn-primary" id="med-btn-resume-active">Continue Exam →</button>
                    <button type="button" class="med-btn med-btn-subtle" id="med-btn-discard-active">Discard</button>
                  </div>
                </div>

                <!-- Step 1: Three Main Examination Types & Sub-Options -->
                <div class="med-step-block">
                  <div class="med-step-label">Step 1 — Select Examination Type &amp; Format</div>
                  <div class="med-types-grid" id="med-types-grid"></div>
                </div>

                <!-- Step 2: Academic Year & Subject Configuration -->
                <div class="med-step-block med-config-panel" id="med-config-panel">
                  <div class="med-config-head">
                    <div>
                      <span class="med-step-label" id="med-config-step-label">Step 2 — Select Academic Year &amp; Subject</span>
                      <p class="med-config-hint" id="med-config-hint"></p>
                    </div>
                    <span class="med-spec-pill" id="med-config-spec-pill">25 Qs · 40 min · 50 Marks (Pass: 25)</span>
                  </div>

                  <div class="med-year-tabs" id="med-year-tabs"></div>

                  <div class="med-subject-area" id="med-subject-area"></div>

                  <div class="med-year-blueprint" id="med-year-blueprint" hidden></div>

                  <div class="med-shortage-alert" id="med-shortage-alert" hidden></div>

                  <div class="med-start-row">
                    <div class="med-start-summary" id="med-start-summary"></div>
                    <button type="button" class="med-btn med-btn-primary med-btn-lg" id="med-btn-to-instructions">START EXAM →</button>
                  </div>
                </div>

                <div class="med-footer-bar">
                  <button type="button" class="med-btn med-btn-subtle" id="med-btn-walk-hall">Walk Hall on Foot</button>
                  <button type="button" class="med-btn med-btn-outline" id="med-btn-go-entry-hub">Return to Museum Entrance →</button>
                </div>
              </div>

              <!-- VIEW 2: COMMON INSTRUCTIONS & MANDATORY AGREEMENT -->
              <div id="med-view-instructions" hidden>
                <div class="med-header">
                  <div class="med-header-titles">
                    <span class="med-kicker" id="med-inst-kicker">Pre-Examination Briefing</span>
                    <h2 id="med-inst-title">Examination Instructions</h2>
                    <p class="med-subtitle" id="med-inst-sub"></p>
                  </div>
                  <button type="button" class="med-close-x" id="med-btn-close-inst" aria-label="Close">×</button>
                </div>

                <div class="med-setup-active-warn" id="med-inst-active-warn" hidden>
                  <span>An active examination is currently saved in progress. Agreeing below starts a brand new examination and replaces the previous draft.</span>
                  <button type="button" class="med-btn med-btn-outline med-btn-sm" id="med-btn-inst-resume">Resume Saved Exam</button>
                </div>

                <div class="med-inst-specs" id="med-inst-specs"></div>

                <div class="med-inst-sections" id="med-inst-sections" hidden></div>

                <div class="med-inst-rules-card">
                  <h4>Important Examination Conduct &amp; Evaluation Rules</h4>
                  <ul id="med-inst-rules-list"></ul>
                </div>

                <div class="med-agreement-box">
                  <p class="med-agreement-statement" id="med-agreement-statement">
                    I HAVE READ THE INSTRUCTIONS AND I AGREE TO FOLLOW THE EXAMINATION RULES.
                  </p>
                  <div class="med-agreement-actions">
                    <button type="button" class="med-btn med-btn-subtle" id="med-btn-inst-back">← Back to Examination Selection</button>
                    <button type="button" class="med-btn med-btn-primary med-btn-lg" id="med-btn-agree-start">I AGREE AND UNDERSTAND</button>
                  </div>
                </div>
              </div>

              <!-- VIEW 3: DISTRACTION-FREE EXAMINATION SESSION -->
              <div id="med-view-exam" hidden>
                <div class="med-exam-topbar">
                  <div class="med-exam-ident">
                    <span class="med-exam-badge" id="med-exam-badge">MCQ Examination · Year I</span>
                    <h3 id="med-exam-subject-title">Anatomy</h3>
                  </div>
                  <div class="med-exam-meters">
                    <div class="med-progress-pill" id="med-exam-progress-pill">Question 1 of 25 · 0/25 Answered</div>
                    <div class="med-timer-pill" id="med-exam-timer-pill" aria-live="off">
                      <span class="med-timer-icon" aria-hidden="true">⏱</span>
                      <strong id="med-exam-timer-val">40:00</strong>
                    </div>
                    <button type="button" class="med-btn med-btn-subtle med-btn-sm" id="med-btn-exam-save-exit" title="Save progress and step away — countdown keeps running">
                      Save &amp; Step Away
                    </button>
                  </div>
                </div>

                <!-- Section Navigation Strip for Year-Wise Exams -->
                <div class="med-section-tabs" id="med-section-tabs" hidden></div>

                <div class="med-exam-workspace">
                  <div class="med-question-pane">
                    <div class="med-q-meta-row">
                      <span class="med-q-num" id="med-q-num-label">Question 1 of 25</span>
                      <span class="med-type-pill" id="med-q-type-label">MCQ</span>
                      <span class="med-diff-pill" id="med-q-diff-label">Easy</span>
                      <span class="med-q-topic" id="med-q-topic-label">Topic</span>
                      <span class="med-q-state" id="med-q-state-label">Unanswered</span>
                    </div>

                    <div class="med-q-stem" id="med-q-stem"></div>

                    <!-- MCQ Options Container -->
                    <div id="med-mcq-area">
                      <div class="med-options-list" id="med-options-list"></div>
                      <div class="med-q-clear-row">
                        <button type="button" class="med-link-btn" id="med-btn-clear-choice" hidden>Clear Selected Option</button>
                      </div>
                    </div>

                    <!-- Fill in the Blanks Input Container -->
                    <div id="med-fib-area" hidden>
                      <label class="med-fib-label" for="med-fib-input">Type Your Answer Below (case-insensitive; spelling variations &amp; standard medical abbreviations accepted):</label>
                      <div class="med-fib-input-wrap">
                        <input
                          type="text"
                          id="med-fib-input"
                          class="med-fib-input"
                          placeholder="Enter exact medical term, enzyme, structure, or drug..."
                          autocomplete="off"
                          spellcheck="false"
                        />
                        <button type="button" class="med-btn med-btn-subtle med-btn-sm" id="med-btn-clear-fib">Clear</button>
                      </div>
                      <p class="med-fib-helper-note">Answers are saved automatically as you type and evaluated only after final submission.</p>
                    </div>
                  </div>

                  <aside class="med-nav-pane" id="med-nav-pane">
                    <button type="button" class="med-nav-toggle-mobile" id="med-btn-nav-toggle">
                      <span>Question Navigator</span>
                      <strong id="med-nav-answered-count">0/25 Answered</strong>
                    </button>
                    <div class="med-nav-grid-wrap" id="med-nav-grid-wrap">
                      <div class="med-nav-legend">
                        <span><i class="dot-ans"></i>Answered</span>
                        <span><i class="dot-un"></i>Unanswered</span>
                        <span><i class="dot-cur"></i>Current</span>
                      </div>
                      <div class="med-nav-diff-legend">
                        <span><i class="dot-diff-easy"></i>Easy</span>
                        <span><i class="dot-diff-medium"></i>Med</span>
                        <span><i class="dot-diff-hard"></i>Hard</span>
                      </div>
                      <div class="med-nav-grid" id="med-nav-grid"></div>
                    </div>
                  </aside>
                </div>

                <!-- Pre-submit Confirmation Drawer -->
                <div class="med-submit-confirm" id="med-submit-confirm" hidden>
                  <div class="med-confirm-copy">
                    <strong>Confirm Final Examination Submission</strong>
                    <span id="med-confirm-summary">You have answered all questions. Are you sure you want to submit your examination?</span>
                  </div>
                  <div class="med-confirm-btns">
                    <button type="button" class="med-btn med-btn-subtle" id="med-btn-confirm-cancel">Cancel</button>
                    <button type="button" class="med-btn med-btn-success" id="med-btn-confirm-final">Submit Final Answers</button>
                  </div>
                </div>

                <div class="med-exam-footer">
                  <div class="med-prev-next-group">
                    <button type="button" class="med-btn med-btn-outline" id="med-btn-prev-q">← Previous</button>
                    <button type="button" class="med-btn med-btn-outline" id="med-btn-next-q">Next →</button>
                    <button type="button" class="med-btn med-btn-subtle" id="med-btn-jump-unanswered" hidden>Jump Unanswered</button>
                  </div>
                  <div class="med-submit-status-wrap">
                    <span class="med-unanswered-warn" id="med-unanswered-warn"></span>
                    <button type="button" class="med-btn med-btn-success" id="med-btn-open-submit" disabled>SUBMIT EXAM</button>
                  </div>
                </div>
              </div>

              <!-- VIEW 4: EXAMINATION RESULT SUMMARY -->
              <div id="med-view-result" hidden>
                <div class="med-header">
                  <div class="med-header-titles">
                    <span class="med-kicker" id="med-res-kicker">Examination Result · Permanently Locked</span>
                    <h2 id="med-res-subject">Subject Name</h2>
                    <p class="med-subtitle" id="med-res-meta"></p>
                  </div>
                  <button type="button" class="med-close-x" id="med-btn-close-result" aria-label="Close">×</button>
                </div>

                <div class="med-res-banner" id="med-res-banner">
                  <div class="med-res-status-col">
                    <span class="med-res-badge" id="med-res-pass-badge">PASSED</span>
                    <h3 id="med-res-headline">Congratulations! You Passed the Examination.</h3>
                    <p id="med-res-feedback"></p>
                  </div>
                  <div class="med-res-score-col">
                    <div class="med-res-score-ring">
                      <strong id="med-res-score-val">0</strong>
                      <span>/ <em id="med-res-max-val">50</em></span>
                    </div>
                    <span class="med-res-pct" id="med-res-pct">0% · Passing: 25/50 (50%)</span>
                  </div>
                </div>

                <div class="med-res-stats-grid" id="med-res-stats-grid"></div>

                <!-- Dynamic Sub-Breakdowns (Difficulty, Subject Sections, and/or Format Split) -->
                <div class="med-res-breakdowns" id="med-res-breakdowns"></div>

                <div class="med-res-lock-note">
                  🔒 Answers are permanently locked for this completed examination and archived in Journal → Medical Examination History.
                </div>

                <div class="med-res-actions-grid">
                  <button type="button" class="med-btn med-btn-primary" id="med-btn-res-review">REVIEW ALL ANSWERS</button>
                  <button type="button" class="med-btn med-btn-outline" id="med-btn-res-retake">TAKE ANOTHER EXAM</button>
                  <button type="button" class="med-btn med-btn-outline" id="med-btn-res-hall">RETURN TO MEDICAL HALL</button>
                  <button type="button" class="med-btn med-btn-subtle" id="med-btn-res-entrance">RETURN TO MUSEUM ENTRANCE</button>
                </div>
              </div>

              <!-- VIEW 5: DETAILED ANSWER REVIEW (ALL QUESTION FORMATS) -->
              <div id="med-view-review" hidden>
                <div class="med-header med-rev-sticky-head">
                  <div class="med-header-titles">
                    <span class="med-kicker" id="med-rev-kicker">Detailed Answer Review</span>
                    <h2 id="med-rev-title">Answer Explanations</h2>
                    <p class="med-subtitle" id="med-rev-meta"></p>
                  </div>
                  <div class="med-header-actions">
                    <button type="button" class="med-btn med-btn-outline med-btn-sm" id="med-btn-rev-back-src">← Back to Result</button>
                    <button type="button" class="med-close-x" id="med-btn-close-review" aria-label="Close">×</button>
                  </div>
                </div>

                <div class="med-rev-toolbar">
                  <div class="med-rev-filters" id="med-rev-filters"></div>
                  <div class="med-rev-jump-strip" id="med-rev-jump-strip"></div>
                </div>

                <div class="med-rev-list" id="med-rev-list"></div>

                <div class="med-footer-bar">
                  <button type="button" class="med-btn med-btn-outline" id="med-btn-rev-back-bottom">← Back to Result</button>
                  <button type="button" class="med-btn med-btn-primary" id="med-btn-rev-hall">Return to Medical Hall</button>
                </div>
              </div>
            </div>
          </div>

          <!-- SECRET ROMANTIC SANCTUARY ENDING SEQUENCE OVERLAY -->
          <div class="museum-overlay sanctuary-overlay" id="modal-sanctuary" hidden>
            <!-- Stage 1: Final Relationship Question -->
            <div class="museum-modal-card sanctuary-card" id="sanc-stage-question" hidden>
              <span class="m-kicker">The Secret Sanctuary</span>
              <h2 id="sanc-q-title">Before Opening the Sealed Letter</h2>
              <div class="m-qz-media" id="sanc-q-media" hidden>
                <img id="sanc-q-image" src="" alt="" />
              </div>
              <p class="m-qz-question" id="sanc-q-prompt"></p>
              <div class="m-qz-options" id="sanc-q-options"></div>
              <p class="sanc-q-note" id="sanc-q-note" hidden></p>
              <div class="museum-modal-actions">
                <button type="button" class="m-btn m-btn-gold" id="sanc-btn-open-letter" hidden>Break the Wax Seal</button>
              </div>
            </div>

            <!-- Stage 2: Animated Handwritten Letter -->
            <div class="museum-modal-card sanctuary-letter-card" id="sanc-stage-letter" hidden>
              <span class="m-kicker">A Handwritten Keepsake</span>
              <div class="sanc-parchment">
                <div class="sanc-letter-heading" id="sanc-letter-heading"></div>
                <div class="sanc-letter-body" id="sanc-letter-body"></div>
                <div class="sanc-letter-sign" id="sanc-letter-sign"></div>
              </div>
              <p class="sanc-placeholder-note" id="sanc-placeholder-note"></p>
              <div class="museum-modal-actions">
                <button type="button" class="m-btn m-btn-ghost" id="sanc-btn-reveal-all">Reveal Full Letter</button>
                <button type="button" class="m-btn m-btn-gold" id="sanc-btn-to-slides" hidden>View Keepsake Gallery →</button>
              </div>
            </div>

            <!-- Stage 3: Configurable Photograph Slideshow -->
            <div class="museum-modal-card sanctuary-slide-card" id="sanc-stage-slides" hidden>
              <span class="m-kicker">Sanctuary Gallery</span>
              <div class="sanc-slide-frame">
                <img id="sanc-slide-img" src="" alt="" />
              </div>
              <h3 id="sanc-slide-caption"></h3>
              <p class="sanc-slide-sub" id="sanc-slide-sub"></p>
              <div class="sanc-slide-dots" id="sanc-slide-dots"></div>
              <div class="museum-modal-actions">
                <button type="button" class="m-btn m-btn-ghost" id="sanc-btn-prev-slide">‹ Prev</button>
                <button type="button" class="m-btn m-btn-ghost" id="sanc-btn-next-slide">Next ›</button>
                <button type="button" class="m-btn m-btn-gold" id="sanc-btn-to-finale">Continue →</button>
              </div>
            </div>

            <!-- Stage 4: Final "I LOVE YOU" Screen -->
            <div class="museum-modal-card sanctuary-finale-card" id="sanc-stage-finale" hidden>
              <div class="sanc-finale-glow"></div>
              <span class="m-kicker">Forever &amp; Always</span>
              <h1 class="sanc-love-title" id="sanc-finale-title">I LOVE YOU</h1>
              <p class="sanc-finale-sub" id="sanc-finale-sub"></p>
              <div class="museum-modal-actions">
                <button type="button" class="m-btn m-btn-ghost" id="sanc-btn-admire-room">Explore Sanctuary Room</button>
                <button type="button" class="m-btn m-btn-gold" id="sanc-btn-exit-story">Go to Our Story</button>
              </div>
            </div>
          </div>
        </div>
      `;

      const q = (id) => document.getElementById(id);
      this.els = {
        shell: q('museum-shell'),
        viewport: q('museum-viewport'),
        loading: q('museum-loading'),
        loadingFill: q('museum-loading-fill'),
        webglError: q('museum-webgl-error'),
        errorMsg: q('museum-error-msg'),
        zoneBadge: q('museum-zone-badge'),
        btnGoEntry: q('m-btn-go-entry'),
        pointsPill: q('museum-points-pill'),
        pointsValue: q('museum-points-value'),
        pointsDelta: q('museum-points-delta'),
        walkBanner: q('museum-walk-banner'),
        walkLabel: q('museum-walk-label'),
        modeJoy: q('m-mode-joy'),
        modeTap: q('m-mode-tap'),
        guidePill: q('museum-guide-pill'),
        guideText: q('museum-guide-text'),
        toast: q('museum-toast'),
        actionWrap: q('museum-action-wrap'),
        actionBtn: q('m-btn-context-action'),
        joyZone: q('museum-joystick-zone'),
        joyBase: q('museum-joystick-base'),
        joyKnob: q('museum-joystick-knob'),
        lookHint: q('museum-look-hint'),
        // Modals
        modalWelcomeBack: q('modal-welcome-back'),
        welcomeBackSummary: q('welcome-back-summary'),
        modalConfirmReset: q('modal-confirm-reset'),
        modalReception: q('modal-reception'),
        modalEntranceHub: q('modal-entrance-hub'),
        modalHallActivity: q('modal-hall-activity'),
        modalExhibit: q('modal-exhibit'),
        modalQuiz: q('modal-quiz'),
        modalMap: q('modal-map'),
        modalJournal: q('modal-journal'),
        modalPause: q('modal-pause'),
        modalJigsaw: q('modal-jigsaw'),
        modalMedical: q('modal-medical'),
        modalSanctuary: q('modal-sanctuary'),
        // Hall 8 Medical Exam sub-views
        medViewHub: q('med-view-hub'),
        medViewInst: q('med-view-instructions'),
        medViewExam: q('med-view-exam'),
        medViewResult: q('med-view-result'),
        medViewReview: q('med-view-review'),
        medSubmitConfirm: q('med-submit-confirm'),
        // Hall 7 Jigsaw Atelier
        jigsawStageList: q('jigsaw-stage-list'),
        jigsawStageDiff: q('jigsaw-stage-diff'),
        jigsawStagePlay: q('jigsaw-stage-play'),
        jigsawCanvas: q('m-jigsaw-canvas'),
        jigsawPeekBtn: q('m-btn-jigsaw-peek'),
        jigsawRefImg: q('m-jigsaw-ref-img'),
        jigsawRewardBanner: q('m-jigsaw-reward-banner'),
        // Sound controls
        btnSoundMute: q('m-btn-sound-mute'),
        volSlider: q('m-sound-volume'),
        // Map
        mapCanvas: q('museum-map-canvas')
      };
    }

    _bindDOMEvents() {
      const click = (id, fn) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', fn);
      };

      click('museum-err-return', () => this.callbacks.onReturnToStory && this.callbacks.onReturnToStory());
      click('m-btn-story-back', () => this.callbacks.onReturnToStory && this.callbacks.onReturnToStory());

      click('m-mode-joy', () => this.setControlMode('joystick'));
      click('m-mode-tap', () => this.setControlMode('tap'));

      click('m-btn-map', () => this.openMap());
      click('m-btn-close-map', () => this.closeModal('map'));
      click('m-btn-journal', () => this.openJournal());
      click('m-btn-close-journal', () => this.closeModal('journal'));
      click('m-btn-go-entry', () => {
        this.closeModal();
        if (this.callbacks.onGoToEntry) this.callbacks.onGoToEntry();
      });
      click('m-btn-cancel-walk', () => {
        if (this.callbacks.onCancelAutoWalk) this.callbacks.onCancelAutoWalk();
      });

      // Entrance Seven-Hall Selection Interface
      click('m-btn-entrance-freeroam', () => this.closeModal('entrance-hub'));
      click('m-btn-entrance-walk', () => this.closeModal('entrance-hub'));
      click('m-btn-go-exit', () => {
        this.closeModal('entrance-hub');
        if (this.callbacks.onGoToExit) this.callbacks.onGoToExit();
      });

      // Hall Activity Interface
      click('m-btn-ha-close', () => this.closeModal('hall-activity'));
      click('m-btn-ha-freeroam', () => this.closeModal('hall-activity'));
      click('m-btn-ha-go-entry', () => {
        this.closeModal('hall-activity');
        if (this.callbacks.onGoToEntry) this.callbacks.onGoToEntry();
      });

      // Jigsaw Hall (Hall VII) 3-stage buttons
      const goEntryFromJigsaw = () => {
        this.closeModal('jigsaw');
        if (this.callbacks.onGoToEntry) this.callbacks.onGoToEntry();
      };
      click('m-btn-jigsaw-entry', goEntryFromJigsaw);
      click('m-btn-jigsaw-entry-list', goEntryFromJigsaw);
      click('m-btn-jigsaw-entry-play', goEntryFromJigsaw);
      click('m-btn-jigsaw-freeroam', () => this.closeModal('jigsaw'));
      click('m-btn-jigsaw-back-list-1', () => this._renderJigsawListStage());
      click('m-btn-jigsaw-list-btn', () => this._renderJigsawListStage());
      click('m-btn-jigsaw-leave', () => this._renderJigsawListStage());
      click('m-btn-jigsaw-rediff', () => {
        if (this._currentPuzzleId) this._openJigsawDiffStage(this._currentPuzzleId, true);
      });
      click('m-btn-jigsaw-resume-board', () => {
        if (this._currentPuzzleId) this._openJigsawPlayStage(this._currentPuzzleId);
      });
      const diffGrid = document.getElementById('m-jigsaw-diff-grid');
      if (diffGrid) {
        diffGrid.querySelectorAll('.m-diff-card').forEach((btn) => {
          btn.addEventListener('click', () => {
            const pieces = parseInt(btn.getAttribute('data-pieces'), 10);
            if (!this._currentPuzzleId || !pieces) return;
            this.stateManager.setPuzzleDifficulty(this._currentPuzzleId, pieces);
            this._openJigsawPlayStage(this._currentPuzzleId);
          });
        });
      }
      click('m-btn-jigsaw-peek', () => {
        this._jigsawPeek = !this._jigsawPeek;
        if (this.els.jigsawPeekBtn) {
          this.els.jigsawPeekBtn.textContent = this._jigsawPeek ? 'Hide Preview' : 'Peek Image';
        }
        if (this.jigsawBoard) this.jigsawBoard.setPeek(this._jigsawPeek);
      });

      click('m-btn-pause', () => this.openPause());
      click('m-btn-resume', () => this.closeModal('pause'));

      click('m-btn-clear-guide', () => {
        if (this.callbacks.onClearGuide) this.callbacks.onClearGuide();
        this.setGuideTarget(null);
      });

      click('m-btn-context-action', () => {
        if (this.callbacks.onContextAction) this.callbacks.onContextAction();
      });

      // Welcome-back & Reset Confirm
      click('m-btn-continue-visit', () => {
        this.closeModal('welcome-back');
        if (this.callbacks.onContinueVisit) this.callbacks.onContinueVisit();
      });
      click('m-btn-request-new-visit', () => {
        this.els.modalWelcomeBack.hidden = true;
        this.els.modalConfirmReset.hidden = false;
        this.activeModal = 'confirm-reset';
      });
      click('m-btn-cancel-reset', () => {
        this.els.modalConfirmReset.hidden = true;
        this.els.modalWelcomeBack.hidden = false;
        this.activeModal = 'welcome-back';
      });
      click('m-btn-confirm-reset', () => {
        this.closeModal('confirm-reset');
        if (this.callbacks.onConfirmNewVisit) this.callbacks.onConfirmNewVisit();
      });

      // Reception
      click('m-btn-close-reception', () => {
        this.closeModal('reception');
        if (this.callbacks.onReceptionClosed) this.callbacks.onReceptionClosed();
      });

      // Exhibit & Quiz
      click('m-btn-close-exhibit', () => {
        this.closeModal('exhibit');
        if (this.callbacks.onExhibitClosed) this.callbacks.onExhibitClosed();
      });
      click('m-btn-open-quiz', () => {
        if (this._currentExhibit && this._currentQuestion) {
          this.showToast('Opening Museum Challenge…', 1800);
          this.els.modalExhibit.hidden = true;
          this.openQuizModal(this._currentExhibit, this._currentQuestion);
        }
      });
      click('m-btn-close-quiz', () => {
        this.closeModal('quiz');
        if (this.callbacks.onExhibitClosed) this.callbacks.onExhibitClosed();
      });
      const backToQuestions = () => {
        const hallId = this._quizReturnHallId || (this._currentExhibit && this._currentExhibit.hallId);
        const explicitReturn = Boolean(this._quizHasExplicitHallReturn);
        this.closeModal('quiz');
        if (this.callbacks.onExhibitClosed) this.callbacks.onExhibitClosed();
        if (explicitReturn && hallId && hallId !== 'hall-7') {
          this.openHallActivity(hallId);
        }
      };
      click('m-btn-qz-continue', backToQuestions);
      click('m-btn-qz-back-hall', backToQuestions);
      click('m-btn-qz-go-entry', () => {
        this.closeModal('quiz');
        if (this.callbacks.onExhibitClosed) this.callbacks.onExhibitClosed();
        if (this.callbacks.onGoToEntry) this.callbacks.onGoToEntry();
      });

      // Sound controls inside Pause menu
      click('m-btn-sound-mute', () => {
        const nextMuted = !this.stateManager.state.soundMuted;
        this.stateManager.setAudioSettings({ muted: nextMuted });
        this.audio.setSettings({ muted: nextMuted });
        this.syncAudioUI();
      });
      if (this.els.volSlider) {
        this.els.volSlider.addEventListener('input', (e) => {
          const v = Math.max(0, Math.min(1, Number(e.target.value) / 100));
          this.stateManager.setAudioSettings({ volume: v, muted: v === 0 ? true : this.stateManager.state.soundMuted });
          this.audio.setSettings({ volume: this.stateManager.state.soundVolume, muted: this.stateManager.state.soundMuted });
          this.syncAudioUI();
        });
      }

      // Map Click -> Pick Revealed Exhibit Marker for Waypoint Guidance
      if (this.els.mapCanvas) {
        this.els.mapCanvas.addEventListener('click', (e) => this._handleMapClick(e));
      }

      // Sanctuary Ending Controls
      click('sanc-btn-open-letter', () => {
        this.stateManager.markEndingStep('finalQuestionAnswered');
        this._openLetterStage();
      });
      click('sanc-btn-reveal-all', () => this._revealFullLetterImmediately());
      click('sanc-btn-to-slides', () => {
        this.stateManager.markEndingStep('letterRead');
        this._openSlideshowStage();
      });
      click('sanc-btn-prev-slide', () => this._stepSlide(-1));
      click('sanc-btn-next-slide', () => this._stepSlide(1));
      click('sanc-btn-to-finale', () => {
        this.stateManager.markEndingStep('slideshowDone');
        this._openFinaleStage();
      });
      click('sanc-btn-admire-room', () => {
        this.closeModal('sanctuary');
        if (this.callbacks.onModalStateChanged) this.callbacks.onModalStateChanged(false);
      });
      click('sanc-btn-exit-story', () => {
        this.closeModal('sanctuary');
        if (this.callbacks.onGoToFirstPage) {
          this.callbacks.onGoToFirstPage();
        } else if (this.callbacks.onReturnToStory) {
          this.callbacks.onReturnToStory();
        }
      });

      this._bindJoystickEvents();
      this._bindMedicalEvents();
    }

    _bindJoystickEvents() {
      const base = this.els.joyBase;
      const knob = this.els.joyKnob;
      if (!base || !knob) return;

      const updateStick = (clientX, clientY) => {
        const rect = base.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const maxR = rect.width * 0.4;
        let dx = clientX - cx;
        let dy = clientY - cy;
        const dist = Math.hypot(dx, dy);
        if (dist > maxR && dist > 0) {
          dx = (dx / dist) * maxR;
          dy = (dy / dist) * maxR;
        }
        knob.style.transform = `translate(${dx}px, ${dy}px)`;
        if (this.callbacks.onJoystickMove) {
          this.callbacks.onJoystickMove(dx / maxR, dy / maxR);
        }
      };

      const resetStick = () => {
        this._joyPointerId = null;
        knob.style.transform = 'translate(0px, 0px)';
        if (this.callbacks.onJoystickMove) {
          this.callbacks.onJoystickMove(0, 0);
        }
      };

      base.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        if (this._joyPointerId !== null) return;
        this._joyPointerId = e.pointerId;
        if (this.audio) this.audio.unlock();
        if (base.setPointerCapture) {
          try { base.setPointerCapture(e.pointerId); } catch (err) { }
        }
        updateStick(e.clientX, e.clientY);
      });

      base.addEventListener('pointermove', (e) => {
        if (this._joyPointerId !== e.pointerId) return;
        e.stopPropagation();
        updateStick(e.clientX, e.clientY);
      });

      base.addEventListener('pointerup', (e) => {
        if (this._joyPointerId !== e.pointerId) return;
        resetStick();
      });
      base.addEventListener('pointercancel', resetStick);
    }

    // -------------------------------------------------------------------------
    // HUD & STATE UPDATES
    // -------------------------------------------------------------------------
    setLoading(active, progressPct = 100) {
      if (!this.els.loading) return;
      if (this.els.loadingFill) this.els.loadingFill.style.width = `${progressPct}%`;
      if (active) {
        this.els.loading.hidden = false;
        this.els.loading.classList.remove('is-done');
      } else {
        this.els.loading.classList.add('is-done');
        setTimeout(() => {
          if (this.els.loading) this.els.loading.hidden = true;
        }, 420);
      }
    }

    showWebGLError(message) {
      if (this.els.loading) this.els.loading.hidden = true;
      if (this.els.errorMsg && message) this.els.errorMsg.textContent = message;
      if (this.els.webglError) this.els.webglError.hidden = false;
    }

    setControlMode(mode) {
      const next = mode === 'tap' ? 'tap' : 'joystick';
      this.stateManager.setControlMode(next);
      this.syncControlModeUI();
      if (this.callbacks.onControlModeChanged) {
        this.callbacks.onControlModeChanged(next);
      }
    }

    syncControlModeUI() {
      const mode = this.stateManager.state.controlMode;
      if (this.els.modeJoy) this.els.modeJoy.classList.toggle('is-active', mode === 'joystick');
      if (this.els.modeTap) this.els.modeTap.classList.toggle('is-active', mode === 'tap');
      if (this.els.joyZone) this.els.joyZone.style.display = mode === 'joystick' ? 'flex' : 'none';
      if (this.els.lookHint) {
        this.els.lookHint.textContent =
          mode === 'tap'
            ? 'Tap floor to walk · Swipe to look'
            : 'Swipe screen to look around';
      }
    }

    syncPointsUI(deltaPoints = 0) {
      const total = this.stateManager ? this.stateManager.getTotalPoints() : 0;
      if (this.els.pointsValue) this.els.pointsValue.textContent = String(total);
      ['m-dir-points-val', 'm-ha-points-val', 'm-qz-points-val', 'm-jigsaw-points-val'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.textContent = String(total);
      });

      if (deltaPoints > 0 && this.els.pointsPill) {
        if (this.els.pointsDelta) {
          this.els.pointsDelta.textContent = `+${deltaPoints}`;
          this.els.pointsDelta.hidden = false;
        }
        this.els.pointsPill.classList.remove('is-popping');
        if (this.els.pointsPill.offsetWidth !== undefined) {
          void this.els.pointsPill.offsetWidth;
        }
        this.els.pointsPill.classList.add('is-popping');
        clearTimeout(this._ptsDeltaTimer);
        clearTimeout(this._ptsPopTimer);
        this._ptsDeltaTimer = setTimeout(() => {
          if (this.els.pointsDelta) this.els.pointsDelta.hidden = true;
        }, 1600);
        this._ptsPopTimer = setTimeout(() => {
          if (this.els.pointsPill) this.els.pointsPill.classList.remove('is-popping');
        }, 700);
      } else if (deltaPoints === 0 && this.els.pointsDelta) {
        this.els.pointsDelta.hidden = true;
      }
    }

    syncAudioUI() {
      const muted = this.stateManager.state.soundMuted;
      const volPct = Math.round(this.stateManager.state.soundVolume * 100);
      if (this.els.btnSoundMute) {
        this.els.btnSoundMute.textContent = muted ? 'Sound: Muted' : 'Sound: On';
      }
      if (this.els.volSlider) {
        this.els.volSlider.value = String(muted ? 0 : volPct);
      }
    }

    updateZoneLabel(zone) {
      if (this.els.btnGoEntry) {
        this.els.btnGoEntry.hidden = zone === 'exterior';
      }
      if (!this.els.zoneBadge) return;
      if (zone === 'exterior') this.els.zoneBadge.textContent = 'Grand Museum Forecourt';
      else if (zone === 'reception') this.els.zoneBadge.textContent = 'Reception Foyer';
      else if (zone === 'concourse') this.els.zoneBadge.textContent = 'Grand Central Concourse';
      else if (zone === 'sanctuary') this.els.zoneBadge.textContent = 'The Secret Sanctuary';
      else {
        const hall = (global.museumHalls || []).find((h) => h.id === zone);
        this.els.zoneBadge.textContent = hall ? hall.name : 'Museum Gallery';
      }
    }

    setWalkBanner(label) {
      if (!this.els.walkBanner || !this.els.walkLabel) return;
      if (!label) {
        this.els.walkBanner.hidden = true;
      } else {
        this.els.walkLabel.textContent = label;
        this.els.walkBanner.hidden = false;
      }
    }

    setContextPrompt(label) {
      if (!this.els.actionWrap || !this.els.actionBtn) return;
      if (!label) {
        this.els.actionWrap.hidden = true;
      } else {
        this.els.actionBtn.textContent = label;
        this.els.actionWrap.hidden = false;
      }
    }

    setGuideTarget(target) {
      if (!this.els.guidePill || !this.els.guideText) return;
      if (!target) {
        this.els.guidePill.hidden = true;
      } else {
        this.els.guideText.textContent = 'Guiding: ' + target.label;
        this.els.guidePill.hidden = false;
      }
    }

    showToast(text, duration = 3200) {
      if (!this.els.toast) return;
      this.els.toast.textContent = text;
      this.els.toast.classList.add('is-visible');
      clearTimeout(this.toastTimer);
      this.toastTimer = setTimeout(() => {
        if (this.els.toast) this.els.toast.classList.remove('is-visible');
      }, duration);
    }

    // -------------------------------------------------------------------------
    // MODALS
    // -------------------------------------------------------------------------
    closeModal(kind) {
      const map = {
        'welcome-back': this.els.modalWelcomeBack,
        'confirm-reset': this.els.modalConfirmReset,
        reception: this.els.modalReception,
        'entrance-hub': this.els.modalEntranceHub,
        'hall-activity': this.els.modalHallActivity,
        exhibit: this.els.modalExhibit,
        quiz: this.els.modalQuiz,
        map: this.els.modalMap,
        journal: this.els.modalJournal,
        pause: this.els.modalPause,
        jigsaw: this.els.modalJigsaw,
        medical: this.els.modalMedical,
        sanctuary: this.els.modalSanctuary
      };
      if (kind && map[kind]) {
        map[kind].hidden = true;
      } else {
        Object.values(map).forEach((el) => el && (el.hidden = true));
      }
      this.activeModal = null;
      if (this.callbacks.onModalStateChanged) {
        this.callbacks.onModalStateChanged(false);
      }
    }

    hasOpenModal() {
      return this.activeModal !== null;
    }

    _openOverlay(name, el) {
      this.closeModal();
      if (!el) return;
      el.hidden = false;
      this.activeModal = name;
      if (this.callbacks.onModalStateChanged) {
        this.callbacks.onModalStateChanged(true);
      }
    }

    openWelcomeBack() {
      this.syncPointsUI(0);
      const snap = this.stateManager.getJournalSnapshot();
      const pts = snap.pointsSummary ? snap.pointsSummary.totalPoints : 0;
      this.els.welcomeBackSummary.textContent =
        `Status: ${snap.qualitativeStage} · Museum Points: ${pts}. Would you like to resume from your saved location or begin a fresh visit?`;
      this._openOverlay('welcome-back', this.els.modalWelcomeBack);
    }

    openReception() {
      this._openOverlay('reception', this.els.modalReception);
    }

    openPause() {
      this.syncAudioUI();
      this._openOverlay('pause', this.els.modalPause);
    }

    openExhibitModal(exhibit) {
      this._currentExhibit = exhibit;
      const hall = (global.museumHalls || []).find((h) => h.id === exhibit.hallId);
      const q = this.stateManager.getQuestionForExhibit(exhibit);
      this._currentQuestion = q;

      document.getElementById('m-ex-hall').textContent = hall ? hall.name : 'Museum Collection';
      document.getElementById('m-ex-title').textContent = exhibit.name;
      document.getElementById('m-ex-plaque').textContent = exhibit.plaqueText || exhibit.category;
      document.getElementById('m-ex-desc').textContent = exhibit.description;

      const img = document.getElementById('m-ex-image');
      img.src = exhibit.image;
      img.alt = exhibit.name;
      document.getElementById('m-ex-attribution').textContent = exhibit.attribution || '';

      const ul = document.getElementById('m-ex-facts-list');
      ul.innerHTML = (exhibit.facts || []).map((f) => `<li>${escHtml(f)}</li>`).join('');

      const noticeBox = document.getElementById('m-ex-quiz-notice');
      const doneBox = document.getElementById('m-ex-quiz-done');

      if (q) {
        const rec = this.stateManager.getQuizRecord(q.id);
        const solved = rec.completed;
        noticeBox.hidden = solved;
        doneBox.hidden = !solved;
        if (solved) {
          const span = doneBox.querySelector('span');
          const ptsCfg = global.MuseumPointsConfig;
          const ptsText = ptsCfg ? ptsCfg.formatPointsEarned(rec.pointsEarned) : `+${rec.pointsEarned} POINTS`;
          if (span) {
            span.textContent = rec.correct
              ? `✓ Challenge Completed · ${ptsText}`
              : 'Challenge Completed · 0 Points Earned';
          }
        } else {
          this.showToast('✦ Museum Challenge Associated With This Exhibit', 2600);
        }
      } else {
        noticeBox.hidden = true;
        doneBox.hidden = true;
      }

      this._openOverlay('exhibit', this.els.modalExhibit);
    }

    openEntranceHub() {
      this.syncPointsUI(0);
      const grid = document.getElementById('m-entrance-halls-grid');
      const halls = (global.museumHalls || []).slice().sort((a, b) => a.order - b.order);
      const cfg = global.MedicalSubjectsConfig;
      const totalMedicalQs = cfg ? cfg.getAllQuestions().length : 0;
      const totalFibQs = cfg && typeof cfg.getAllFillBlanks === 'function' ? cfg.getAllFillBlanks().length : 0;
      if (grid) {
        grid.innerHTML = '';
        halls.forEach((hall) => {
          const card = document.createElement('div');
          card.className =
            'm-dir-hall-card' +
            (hall.isJigsawHall ? ' is-jigsaw' : '') +
            (hall.isMedicalHall ? ' is-medical' : '');

          const qCount = hall.isJigsawHall || hall.isMedicalHall
            ? 0
            : this.stateManager.getQuestionsForHall(hall.id).length;
          const pCount = hall.isJigsawHall && Array.isArray(global.museumPuzzles) ? global.museumPuzzles.length : 0;
          const tagLabel = hall.isMedicalHall
            ? `${totalMedicalQs.toLocaleString()} MCQs + ${totalFibQs.toLocaleString()} Fill Blanks · 3 Modes`
            : hall.isJigsawHall
            ? `${pCount} Optional Puzzle${pCount === 1 ? '' : 's'}`
            : this.stateManager.isHallCompleted(hall.id)
            ? `${hall.badgeSymbol} Completed`
            : `${qCount} Question${qCount === 1 ? '' : 's'}`;
          const goLabel = hall.isMedicalHall
            ? 'Go to Medical Knowledge Hall →'
            : 'Go to Hall →';

          card.innerHTML = `
            <div class="m-dir-top">
              <span class="m-dir-num">Hall ${hall.order}</span>
              <span class="m-dir-tag">${escHtml(tagLabel)}</span>
            </div>
            <h3>${escHtml(hall.name)}</h3>
            <p>${escHtml(hall.description || hall.subtitle)}</p>
            <button type="button" class="m-btn m-btn-gold m-dir-go-btn">${escHtml(goLabel)}</button>
          `;
          card.querySelector('.m-dir-go-btn').addEventListener('click', () => {
            this.closeModal('entrance-hub');
            if (this.callbacks.onGoToHall) this.callbacks.onGoToHall(hall.id);
          });
          grid.appendChild(card);
        });
      }
      this._openOverlay('entrance-hub', this.els.modalEntranceHub);
    }

    openHallActivity(hallId) {
      this.syncPointsUI(0);
      const hall = (global.museumHalls || []).find((h) => h.id === hallId);
      if (!hall) return;
      if (hall.isJigsawHall) {
        this.openJigsaw();
        return;
      }
      if (hall.isMedicalHall) {
        this.openMedicalHall();
        return;
      }

      document.getElementById('m-ha-number').textContent = `Hall ${hall.order}`;
      document.getElementById('m-ha-title').textContent = hall.name;
      document.getElementById('m-ha-desc').textContent = hall.description || hall.subtitle;

      const listEl = document.getElementById('m-ha-questions-list');
      const questions = this.stateManager.getQuestionsForHall(hall.id);
      const ptsCfg = global.MuseumPointsConfig;
      listEl.innerHTML = '';

      if (questions.length === 0) {
        listEl.innerHTML = '<p class="m-jh-empty">No questions are currently configured for this hall.</p>';
      } else {
        questions.forEach((q, idx) => {
          const rec = this.stateManager.getQuizRecord(q.id);
          const solved = rec.completed;
          const exId = this.stateManager.getExhibitIdForQuestion(q.id) || q.exhibit;
          const ex = this.stateManager.getExhibitById(exId);
          const statusBadge = solved
            ? rec.correct
              ? `<span class="m-ha-q-done">✓ Solved · ${escHtml(ptsCfg ? ptsCfg.formatPointsEarned(rec.pointsEarned) : `+${rec.pointsEarned} PTS`)}</span>`
              : '<span class="m-ha-q-done is-zero">Completed · 0 PTS</span>'
            : rec.attemptsUsed > 0
            ? `<span class="m-ha-q-done is-progress">Attempt ${rec.attemptsUsed}/3 used</span>`
            : '';
          const row = document.createElement('div');
          row.className = 'm-ha-q-row' + (solved ? ' is-solved' : '');
          row.innerHTML = `
            <div class="m-ha-q-info">
              <div class="m-ha-q-title-row">
                <strong>Q${idx + 1}</strong>
                <span class="m-ha-q-type">${q.type === 'image' ? 'Image Clue' : 'Exhibit Question'}</span>
                ${statusBadge}
              </div>
              <span class="m-ha-q-ex">${escHtml(ex ? ex.name : 'Gallery Exhibit')}</span>
            </div>
            <button type="button" class="m-btn ${solved ? 'm-btn-ghost' : 'm-btn-gold'} m-ha-solve-btn">
              ${solved ? `Review Q${idx + 1}` : rec.attemptsUsed > 0 ? `Continue Q${idx + 1}` : `Solve Q${idx + 1}`}
            </button>
          `;
          row.querySelector('.m-ha-solve-btn').addEventListener('click', () => {
            this.closeModal('hall-activity');
            if (this.callbacks.onSelectHallQuestion) {
              this.callbacks.onSelectHallQuestion(q, hall.id);
            }
          });
          listEl.appendChild(row);
        });
      }

      this._openOverlay('hall-activity', this.els.modalHallActivity);
    }

    openQuizModal(exhibit, question, options = {}) {
      this.syncPointsUI(0);
      const hall = (global.museumHalls || []).find((h) => h.id === exhibit.hallId);
      const ptsCfg = global.MuseumPointsConfig;
      this._currentExhibit = exhibit;
      this._currentQuestion = question;
      this._quizHasExplicitHallReturn = Boolean(options.returnHallId);
      this._quizReturnHallId = options.returnHallId || (hall ? hall.id : null);

      document.getElementById('m-qz-hall').textContent = hall ? hall.name : 'Museum Challenge';
      document.getElementById('m-qz-exhibit').textContent = exhibit ? exhibit.name : 'Exhibit Challenge';
      const plaqueEl = document.getElementById('m-qz-plaque');
      if (plaqueEl) {
        plaqueEl.textContent = (exhibit && (exhibit.plaqueText || exhibit.category)) || '';
      }

      // Clues & Curator Information alongside Exhibit/Question Artwork
      const clueDesc = document.getElementById('m-qz-clue-desc');
      const clueFacts = document.getElementById('m-qz-clue-facts');
      if (clueDesc) clueDesc.textContent = (exhibit && exhibit.description) || '';
      if (clueFacts) {
        const factsList = (exhibit && Array.isArray(exhibit.facts)) ? exhibit.facts : [];
        clueFacts.innerHTML = factsList.map((f) => `<li>${escHtml(f)}</li>`).join('');
      }

      document.getElementById('m-qz-question').textContent = question.question;

      const mediaWrap = document.getElementById('m-qz-media');
      const mediaImg = document.getElementById('m-qz-image');
      if (mediaWrap && mediaImg) {
        const imgSrc =
          question.type === 'image' && question.image
            ? question.image
            : exhibit && exhibit.image
            ? exhibit.image
            : null;
        if (imgSrc && (question.type === 'image' || options.showExhibitMedia)) {
          mediaImg.onerror = () => {
            mediaWrap.hidden = true;
          };
          mediaImg.src = imgSrc;
          mediaImg.alt = exhibit ? exhibit.name + ' visual' : 'Quiz visual clue';
          mediaWrap.hidden = false;
        } else {
          mediaImg.onerror = null;
          mediaImg.removeAttribute('src');
          mediaWrap.hidden = true;
        }
      }

      const backHallBtn = document.getElementById('m-btn-qz-back-hall');
      if (backHallBtn) {
        backHallBtn.hidden = !this._quizReturnHallId;
      }

      const submitBtn = document.getElementById('m-btn-qz-submit');
      const submitRow = document.getElementById('m-qz-submit-row');
      const fb = document.getElementById('m-qz-feedback');
      const fbHeadline = document.getElementById('m-qz-fb-headline');
      const fbReward = document.getElementById('m-qz-fb-reward');
      const fbPoints = document.getElementById('m-qz-fb-points');
      const fbTotal = document.getElementById('m-qz-fb-total');
      const fbText = document.getElementById('m-qz-feedback-text');
      const btnCont = document.getElementById('m-btn-qz-continue');
      const btnRetry = document.getElementById('m-btn-qz-retry');
      const attemptBadge = document.getElementById('m-qz-attempt-badge');

      if (btnCont) {
        btnCont.textContent = this._quizHasExplicitHallReturn
          ? 'Return to Question List'
          : 'Continue Exploring';
      }

      const record = this.stateManager.getQuizRecord(question.id);
      const alreadyCompleted = record.completed;

      if (fb) {
        fb.hidden = true;
        fb.classList.remove('is-celebrating', 'is-correct', 'is-wrong');
      }
      if (fbHeadline) {
        fbHeadline.hidden = true;
        fbHeadline.textContent = '';
      }
      if (fbReward) fbReward.hidden = true;
      btnCont.hidden = true;
      btnRetry.hidden = true;
      if (submitRow) submitRow.hidden = false;

      if (attemptBadge) {
        if (alreadyCompleted) {
          const ptsText = ptsCfg
            ? ptsCfg.formatPointsEarned(record.pointsEarned)
            : `${record.pointsEarned} POINTS`;
          attemptBadge.textContent = `Completed · ${ptsText}`;
        } else {
          const nextTry = Math.min(3, record.attemptsUsed + 1);
          attemptBadge.textContent = `Attempt ${nextTry} of 3`;
        }
      }

      let selectedItem = null;
      let selectedBtn = null;
      let submitting = false;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.hidden = alreadyCompleted;
      }

      const optsWrap = document.getElementById('m-qz-options');
      optsWrap.innerHTML = '';

      const priorWrongSet = new Set(record.selectedIndices || []);
      const displayedOpts = this.stateManager.getShuffledOptions(question);

      const renderFeedbackCard = ({
        isSuccess,
        headline,
        pointsLabel,
        totalPoints,
        bodyText,
        animateCelebration
      }) => {
        fb.className = 'm-qz-feedback ' + (isSuccess ? 'is-correct' : 'is-wrong');
        if (animateCelebration) fb.classList.add('is-celebrating');
        if (fbHeadline) {
          if (headline) {
            fbHeadline.textContent = headline;
            fbHeadline.hidden = false;
          } else {
            fbHeadline.hidden = true;
          }
        }
        if (fbReward) {
          if (pointsLabel) {
            if (fbPoints) fbPoints.textContent = pointsLabel;
            if (fbTotal) fbTotal.textContent = `TOTAL MUSEUM POINTS: ${totalPoints}`;
            fbReward.hidden = false;
          } else {
            fbReward.hidden = true;
          }
        }
        fbText.textContent = bodyText || '';
        fb.hidden = false;
      };

      displayedOpts.forEach((optItem) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'm-qz-option-btn';
        btn.textContent = optItem.text;
        btn.setAttribute('data-orig-idx', String(optItem.origIndex));

        if (alreadyCompleted) {
          if (optItem.origIndex === question.correctAnswer) {
            btn.classList.add('is-correct');
          } else if (priorWrongSet.has(optItem.origIndex)) {
            btn.classList.add('is-wrong');
          }
          btn.disabled = true;
        } else if (priorWrongSet.has(optItem.origIndex)) {
          btn.classList.add('is-wrong');
          btn.disabled = true;
        }

        btn.addEventListener('click', () => {
          if (btn.disabled || this.stateManager.getQuizRecord(question.id).completed) return;
          optsWrap.querySelectorAll('button').forEach((b) => b.classList.remove('is-selected'));
          btn.classList.add('is-selected');
          selectedItem = optItem;
          selectedBtn = btn;
          if (submitBtn) submitBtn.disabled = false;
        });
        optsWrap.appendChild(btn);
      });

      if (alreadyCompleted) {
        const savedPtsText = ptsCfg
          ? ptsCfg.formatPointsEarned(record.pointsEarned)
          : `${record.pointsEarned} POINTS`;
        renderFeedbackCard({
          isSuccess: record.correct,
          headline: record.correct ? '✓ QUESTION ALREADY COMPLETED' : 'COMPLETED · 3 ATTEMPTS USED',
          pointsLabel: `${savedPtsText} (SAVED)`,
          totalPoints: this.stateManager.getTotalPoints(),
          bodyText: question.explanation || 'Already recorded in your museum journal.',
          animateCelebration: false
        });
        btnCont.hidden = !this._quizReturnHallId;
        if (submitBtn) submitBtn.onclick = null;
        if (btnRetry) btnRetry.onclick = null;
      } else if (submitBtn) {
        btnRetry.onclick = null;
        submitBtn.onclick = () => {
          if (!selectedItem || !selectedBtn || submitting) return;
          if (this.stateManager.getQuizRecord(question.id).completed) return;

          submitting = true;
          const allBtns = optsWrap.querySelectorAll('button');
          allBtns.forEach((b) => (b.disabled = true));
          submitBtn.disabled = true;

          const res = this.stateManager.submitQuizAnswer(question.id, selectedItem.origIndex);
          if (res.ignored) {
            submitting = false;
            return;
          }

          if (res.correct) {
            selectedBtn.classList.remove('is-selected');
            selectedBtn.classList.add('is-correct');
            const headline = ptsCfg
              ? ptsCfg.pickCelebrationMessage('mcq', res.attemptNumber)
              : 'WELL DONE! Correct Answer!';
            const ptsBadge = ptsCfg
              ? ptsCfg.formatPointsEarned(res.pointsEarned)
              : `+${res.pointsEarned} POINTS`;

            renderFeedbackCard({
              isSuccess: true,
              headline,
              pointsLabel: ptsBadge,
              totalPoints: res.totalPoints,
              bodyText: question.explanation || 'Recorded in your museum journal.',
              animateCelebration: true
            });
            if (attemptBadge) attemptBadge.textContent = `Completed · ${ptsBadge}`;
            submitBtn.hidden = true;
            btnRetry.hidden = true;
            btnRetry.onclick = null;
            submitBtn.onclick = null;
            btnCont.hidden = false;

            if (this.audio) this.audio.playCue('correct');
            if (res.pointsEarned > 0) {
              this.showToast(`✦ ${ptsBadge} · Total: ${res.totalPoints} pts`, 2600);
            }
            if (this.callbacks.onQuizCompleted) {
              this.callbacks.onQuizCompleted(question, exhibit, res);
            } else if (this.callbacks.onQuizSolved) {
              this.callbacks.onQuizSolved(question, exhibit, res);
            }
          } else if (res.exhausted) {
            selectedBtn.classList.remove('is-selected');
            selectedBtn.classList.add('is-wrong');
            allBtns.forEach((b) => {
              b.disabled = true;
              const oIdx = Number(b.getAttribute('data-orig-idx'));
              if (oIdx === question.correctAnswer) {
                b.classList.add('is-correct');
              }
            });

            const headline = ptsCfg
              ? ptsCfg.pickCelebrationMessage('mcq-exhausted', 3)
              : 'GOOD TRY! Better luck next time!';
            renderFeedbackCard({
              isSuccess: false,
              headline,
              pointsLabel: '0 POINTS EARNED',
              totalPoints: res.totalPoints,
              bodyText:
                (question.explanation ? question.explanation + ' ' : '') +
                'The correct answer is highlighted above.',
              animateCelebration: false
            });
            if (attemptBadge) attemptBadge.textContent = 'Completed · 0 Points Earned';
            submitBtn.hidden = true;
            btnRetry.hidden = true;
            btnRetry.onclick = null;
            submitBtn.onclick = null;
            btnCont.hidden = false;

            if (this.audio) this.audio.playCue('wrong');
            this.syncPointsUI(0);
            if (this.callbacks.onQuizCompleted) {
              this.callbacks.onQuizCompleted(question, exhibit, res);
            } else if (this.callbacks.onQuizSolved) {
              this.callbacks.onQuizSolved(question, exhibit, res);
            }
          } else {
            selectedBtn.classList.remove('is-selected');
            selectedBtn.classList.add('is-wrong');
            const rem = res.attemptsRemaining;
            const nextPts = ptsCfg ? ptsCfg.getMcqPointsForAttempt(res.attemptsUsed + 1) : 2;
            renderFeedbackCard({
              isSuccess: false,
              headline: `ATTEMPT ${res.attemptsUsed} INCORRECT · ${rem} ${rem === 1 ? 'ATTEMPT' : 'ATTEMPTS'} REMAINING`,
              pointsLabel: '',
              totalPoints: res.totalPoints,
              bodyText: `Not quite right. Review the exhibit clues and try again (next correct answer: +${nextPts} pt${nextPts === 1 ? '' : 's'}).`,
              animateCelebration: false
            });
            if (attemptBadge) attemptBadge.textContent = `Attempt ${res.attemptsUsed + 1} of 3`;
            btnCont.hidden = true;
            btnRetry.hidden = false;
            if (this.audio) this.audio.playCue('wrong');

            btnRetry.onclick = () => {
              submitting = false;
              fb.hidden = true;
              btnRetry.hidden = true;
              selectedItem = null;
              selectedBtn = null;
              const triedNow = new Set(this.stateManager.getQuizRecord(question.id).selectedIndices);
              allBtns.forEach((b) => {
                const oIdx = Number(b.getAttribute('data-orig-idx'));
                b.classList.remove('is-selected');
                if (triedNow.has(oIdx)) {
                  b.classList.add('is-wrong');
                  b.disabled = true;
                } else {
                  b.classList.remove('is-wrong');
                  b.disabled = false;
                }
              });
              submitBtn.disabled = true;
            };
          }
          submitting = false;
        };
      }

      this._openOverlay('quiz', this.els.modalQuiz);
    }

    // -------------------------------------------------------------------------
    // ARCHITECTURAL MAP
    // -------------------------------------------------------------------------
    openMap() {
      this._openOverlay('map', this.els.modalMap);
      this._drawMap();
    }

    _worldToMap(wx, wz, w, h) {
      // World bounds spanned cleanly: x [-28..28], z [-81..29]
      const nx = (wx + 28) / 56;
      const nz = (wz + 81) / 110;
      return { x: nx * w, y: nz * h };
    }

    _drawMap() {
      const canvas = this.els.mapCanvas;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const W = canvas.width;
      const H = canvas.height;
      this._mapMarkers = [];

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = '#17120e';
      ctx.fillRect(0, 0, W, H);

      const drawRect = (minX, maxX, minZ, maxZ, fill, stroke) => {
        const tl = this._worldToMap(minX, minZ, W, H);
        const br = this._worldToMap(maxX, maxZ, W, H);
        if (fill) {
          ctx.fillStyle = fill;
          ctx.fillRect(tl.x, tl.y, br.x - tl.x, br.y - tl.y);
        }
        if (stroke) {
          ctx.strokeStyle = stroke;
          ctx.lineWidth = 2;
          ctx.strokeRect(tl.x, tl.y, br.x - tl.x, br.y - tl.y);
        }
      };

      const layout = global.museumLayout;
      const halls = global.museumHalls || [];
      const exhibits = global.museumExhibits || [];
      const visitedHalls = this.stateManager.state.visitedHalls;
      const completedHalls = this.stateManager.state.completedHallIds;

      // Exterior Courtyard
      drawRect(-16, 16, 9, 27.5, '#222838', '#4f5a72');
      // Secret Sanctuary (always accessible beyond exit)
      drawRect(-11, 11, -79, -61.5, '#3a1b2b', '#d4af63');
      drawRect(-2.5, 2.5, -61.5, -56, '#3a1b2b', '#a9874c');
      // Reception & Concourse
      drawRect(-8.5, 8.5, -2, 9, '#33271e', '#a9874c');
      drawRect(-5.2, 5.2, -56, -2, '#2d231b', '#a9874c');

      // Museum Halls I–VIII
      halls.forEach((h) => {
        const b = h.bounds;
        const done = completedHalls.includes(h.id);
        const vis = visitedHalls.includes(h.id);
        if (h.isMedicalHall) {
          drawRect(
            b.minX,
            b.maxX,
            b.minZ,
            b.maxZ,
            vis ? '#1f364e' : '#18293b',
            '#7cb0e0'
          );
          const center = this._worldToMap((b.minX + b.maxX) / 2, (b.minZ + b.maxZ) / 2, W, H);
          ctx.textAlign = 'center';
          ctx.fillStyle = '#edf4fc';
          ctx.font = 'bold 13px Georgia, serif';
          ctx.fillText(h.shortName, center.x, center.y - 4);
          ctx.fillStyle = '#9fc7eb';
          ctx.font = '11px Georgia, serif';
          ctx.fillText(vis ? 'MBBS Hall' : 'Medical Wing', center.x, center.y + 13);
          return;
        }
        drawRect(
          b.minX,
          b.maxX,
          b.minZ,
          b.maxZ,
          done ? '#2e3b2d' : vis ? '#382c21' : '#241c17',
          done ? '#8fd49c' : '#c8a252'
        );
        const center = this._worldToMap((b.minX + b.maxX) / 2, (b.minZ + b.maxZ) / 2, W, H);
        ctx.textAlign = 'center';
        ctx.fillStyle = '#f5e8ce';
        ctx.font = 'bold 14px Georgia, serif';
        ctx.fillText(h.shortName, center.x, center.y - 4);
        ctx.fillStyle = done ? '#8fd49c' : '#cbb079';
        ctx.font = '11px Georgia, serif';
        ctx.fillText(done ? `${h.badgeSymbol} Completed` : vis ? 'Explored' : 'Unvisited', center.x, center.y + 13);
      });

      // Labels for Entrance, Concourse & Exit
      ctx.textAlign = 'center';
      ctx.fillStyle = '#d8c5a0';
      ctx.font = '12px Georgia, serif';
      const entPos = this._worldToMap(0, 14, W, H);
      ctx.fillText('MAIN ENTRANCE', entPos.x, entPos.y);

      const recPos = this._worldToMap(0, 3.5, W, H);
      ctx.fillText('RECEPTION', recPos.x, recPos.y);

      const extPos = this._worldToMap(0, -56, W, H);
      ctx.fillStyle = '#ffe194';
      ctx.fillText('SANCTUM EXIT (OPEN)', extPos.x, extPos.y - 6);

      // Reveal Exhibit Markers ONLY inside visited halls
      exhibits.forEach((ex) => {
        if (!visitedHalls.includes(ex.hallId)) return;
        const p = this._worldToMap(ex.arrangement.x, ex.arrangement.z, W, H);
        const linkedQ = this.stateManager.getQuestionForExhibit(ex);
        const solved = linkedQ && this.stateManager.state.completedQuizIds.includes(linkedQ.id);
        const visited = this.stateManager.state.visitedExhibits.includes(ex.id);

        ctx.beginPath();
        ctx.arc(p.x, p.y, 7.5, 0, Math.PI * 2);
        ctx.fillStyle = solved ? '#7be0a0' : visited ? '#e5be6a' : '#2a221c';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = linkedQ && !solved ? '#fff0b8' : '#d4af63';
        ctx.stroke();

        this._mapMarkers.push({
          exhibit: ex,
          mx: p.x,
          my: p.y
        });
      });

      // Reveal Jigsaw Craft Table pin once Hall 7 has been entered
      const ps = global.museumLayout && global.museumLayout.puzzleStation;
      if (ps && visitedHalls.includes(ps.hallId || 'hall-7')) {
        const pp = this._worldToMap(ps.x, ps.z, W, H);
        ctx.save();
        ctx.translate(pp.x, pp.y);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = '#d4af63';
        ctx.fillRect(-5.5, -5.5, 11, 11);
        ctx.restore();
        ctx.textAlign = 'center';
        ctx.fillStyle = '#f2d89b';
        ctx.font = '10px Georgia, serif';
        ctx.fillText('Jigsaw', pp.x, pp.y + 17);
        this._mapMarkers.push({
          exhibit: {
            id: ps.id,
            name: 'Hall VII Jigsaw Table',
            arrangement: { x: ps.x, z: ps.z, triggerOffset: { x: 0, z: 0 } }
          },
          mx: pp.x,
          my: pp.y
        });
      }

      // Reveal Medical Examination Lectern pin once Hall 8 has been entered
      const ms = global.museumLayout && global.museumLayout.medicalStation;
      if (ms && visitedHalls.includes(ms.hallId || 'hall-8')) {
        const mp = this._worldToMap(ms.x, ms.z, W, H);
        ctx.save();
        ctx.translate(mp.x, mp.y);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = '#7cb0e0';
        ctx.fillRect(-5.5, -5.5, 11, 11);
        ctx.restore();
        ctx.textAlign = 'center';
        ctx.fillStyle = '#d8ecfc';
        ctx.font = '10px Georgia, serif';
        ctx.fillText('MBBS Exam', mp.x, mp.y + 17);
        this._mapMarkers.push({
          exhibit: {
            id: ms.id,
            name: 'Hall VIII MBBS Examination Desk',
            arrangement: { x: ms.x, z: ms.z, triggerOffset: { x: 0, z: 0 } }
          },
          mx: mp.x,
          my: mp.y
        });
      }

      // Active Guide Line on Map
      const gTarget = this.callbacks.getGuideTarget && this.callbacks.getGuideTarget();
      const player = this.stateManager.state.position;
      const pm = this._worldToMap(player.x, player.z, W, H);

      if (gTarget) {
        const tm = this._worldToMap(gTarget.x, gTarget.z, W, H);
        ctx.save();
        ctx.strokeStyle = '#ffd978';
        ctx.setLineDash([6, 5]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(pm.x, pm.y);
        ctx.lineTo(tm.x, tm.y);
        ctx.stroke();
        ctx.restore();
      }

      // Live Player Marker & FOV Look Cone
      const forwardX = -Math.sin(player.yaw);
      const forwardZ = -Math.cos(player.yaw);
      const ang = Math.atan2(forwardZ, forwardX);
      ctx.save();
      ctx.translate(pm.x, pm.y);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, 22, ang - 0.45, ang + 0.45);
      ctx.closePath();
      ctx.fillStyle = 'rgba(255, 222, 145, 0.28)';
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
      ctx.fillStyle = '#fff5d6';
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#c89b3c';
      ctx.stroke();
      ctx.restore();
    }

    _handleMapClick(e) {
      if (!this._mapMarkers || this._mapMarkers.length === 0) return;
      const rect = this.els.mapCanvas.getBoundingClientRect();
      const scaleX = this.els.mapCanvas.width / rect.width;
      const scaleY = this.els.mapCanvas.height / rect.height;
      const mx = (e.clientX - rect.left) * scaleX;
      const my = (e.clientY - rect.top) * scaleY;

      let best = null;
      let bestDist = 26;
      this._mapMarkers.forEach((m) => {
        const d = Math.hypot(mx - m.mx, my - m.my);
        if (d < bestDist) {
          bestDist = d;
          best = m.exhibit;
        }
      });

      if (best) {
        const off = (best.arrangement && best.arrangement.triggerOffset) || { x: 0, z: 0 };
        const target = {
          x: best.arrangement.x + off.x,
          z: best.arrangement.z + off.z,
          label: best.name
        };
        if (this.callbacks.onSelectGuide) this.callbacks.onSelectGuide(target);
        this.setGuideTarget(target);
        this._drawMap();
        this.showToast(`Guiding toward: ${best.name}`, 2400);
      }
    }

    // -------------------------------------------------------------------------
    // JOURNAL
    // -------------------------------------------------------------------------
    openJournal(options = {}) {
      const snap = this.stateManager.getJournalSnapshot();
      const ps = snap.pointsSummary;
      const ptsCfg = global.MuseumPointsConfig;
      const fmtPts = (n) => (ptsCfg ? ptsCfg.formatPointsEarned(n) : n === 1 ? '+1 POINT' : `+${n} POINTS`);

      document.getElementById('m-jp-stage').textContent = snap.qualitativeStage;
      document.getElementById('m-jp-fill').style.width = `${Math.round(snap.visualProgressFraction * 100)}%`;
      const totalPtsEl = document.getElementById('m-j-total-points');
      if (totalPtsEl) totalPtsEl.textContent = String(ps.totalPoints);

      const statsGrid = document.getElementById('m-j-stats-grid');
      if (statsGrid) {
        statsGrid.innerHTML = `
          <div class="m-j-stat-card is-highlight">
            <span class="m-j-stat-label">Total Museum Points</span>
            <strong class="m-j-stat-value">${ps.totalPoints}</strong>
            <small>Across Halls I–VII (Excludes Hall VIII MBBS)</small>
          </div>
          <div class="m-j-stat-card">
            <span class="m-j-stat-label">Questions Completed</span>
            <strong class="m-j-stat-value">${ps.questionsCompleted} / ${ps.questionsTotal}</strong>
            <small>${ps.questionsCorrect} Answered Correctly</small>
          </div>
          <div class="m-j-stat-card">
            <span class="m-j-stat-label">Jigsaw Puzzles Completed</span>
            <strong class="m-j-stat-value">${ps.jigsawsCompleted} / ${ps.jigsawsTotal}</strong>
            <small>${ps.jigsawPointsTotal} pts from Jigsaw Atelier</small>
          </div>
          <div class="m-j-stat-card">
            <span class="m-j-stat-label">Regular Puzzles Completed</span>
            <strong class="m-j-stat-value">${ps.regularPuzzlesCompleted}${ps.regularPuzzlesTotal > 0 ? ` / ${ps.regularPuzzlesTotal}` : ''}</strong>
            <small>${ps.regularPuzzlePointsTotal} pts from other activities</small>
          </div>
        `;
      }

      const catGrid = document.getElementById('m-j-cat-grid');
      if (catGrid) {
        catGrid.innerHTML = ps.categoryTotals
          .map(
            (cat) => `
            <div class="m-j-cat-card">
              <span class="m-j-cat-name">${escHtml(cat.label)}</span>
              <strong class="m-j-cat-pts">${cat.points} pts</strong>
              <small>${cat.completedCount}${cat.totalCount > 0 ? ` / ${cat.totalCount}` : ''} completed</small>
            </div>
          `
          )
          .join('');
      }

      const qLedgerEl = document.getElementById('m-j-question-ledger');
      if (qLedgerEl) {
        qLedgerEl.innerHTML =
          ps.questionRecords.length === 0
            ? '<p class="m-jh-empty">No hall questions recorded yet.</p>'
            : ps.questionRecords
                .map((qr) => {
                  const statusLabel = qr.completed
                    ? qr.correct
                      ? `Attempt ${qr.attemptsUsed} Correct`
                      : '3 Attempts Used (Incorrect)'
                    : qr.attempted
                    ? `In Progress (${qr.attemptsUsed}/3 used)`
                    : 'Not Attempted';
                  const ptsChip = qr.completed
                    ? fmtPts(qr.pointsEarned)
                    : '—';
                  const cls = qr.completed
                    ? qr.correct
                      ? 'is-earned'
                      : 'is-missed'
                    : '';
                  return `
                    <div class="m-j-ledger-row ${cls}">
                      <div class="m-j-ledger-info">
                        <strong>${escHtml(qr.code)} · ${escHtml(qr.exhibitName)}</strong>
                        <span>${escHtml(statusLabel)}</span>
                      </div>
                      <span class="m-j-ledger-pts">${escHtml(ptsChip)}</span>
                    </div>
                  `;
                })
                .join('');
      }

      const pLedgerEl = document.getElementById('m-j-puzzle-ledger');
      if (pLedgerEl) {
        const jRows = ps.jigsawRecords.map((jr) => {
          const status = jr.solved
            ? `Completed (${jr.difficultyLabel})`
            : jr.inProgress
            ? `In Progress (${jr.difficultyLabel})`
            : 'Not Started';
          const ptsChip = jr.solved ? fmtPts(jr.pointsEarned) : '—';
          return `
            <div class="m-j-ledger-row ${jr.solved ? 'is-earned' : ''}">
              <div class="m-j-ledger-info">
                <strong>${escHtml(jr.title)}</strong>
                <span>${escHtml(status)}</span>
              </div>
              <span class="m-j-ledger-pts">${escHtml(ptsChip)}</span>
            </div>
          `;
        });
        const rRows = ps.regularPuzzleRecords.map(
          (rr) => `
          <div class="m-j-ledger-row ${rr.completed ? 'is-earned' : ''}">
            <div class="m-j-ledger-info">
              <strong>${escHtml(rr.title)}</strong>
              <span>${rr.completed ? 'Regular Puzzle Completed' : 'Not Completed'}</span>
            </div>
            <span class="m-j-ledger-pts">${rr.completed ? escHtml(fmtPts(rr.pointsEarned)) : '—'}</span>
          </div>
        `
        );
        pLedgerEl.innerHTML = jRows.concat(rRows).join('') || '<p class="m-jh-empty">No puzzles recorded yet.</p>';
      }

      const stampsEl = document.getElementById('m-stamps-grid');
      stampsEl.innerHTML = snap.hallEntries
        .filter((entry) => !entry.hall.isJigsawHall && !entry.hall.isMedicalHall)
        .map((entry) => {
          const earned = entry.stampEarned;
          return `
            <div class="m-stamp-card ${earned ? 'is-earned' : ''}">
              <span class="m-stamp-symbol">${escHtml(entry.hall.badgeSymbol)}</span>
              <strong>${escHtml(entry.hall.badgeTitle)}</strong>
              <small>${escHtml(entry.hall.shortName)}</small>
            </div>
          `;
        })
        .join('');

      const hallsEl = document.getElementById('m-journal-halls');
      hallsEl.innerHTML = snap.hallEntries
        .map((entry) => {
          if (!entry.visited) {
            return `
              <div class="m-j-hall-item is-unvisited">
                <div class="m-jh-head">
                  <strong>${escHtml(entry.hall.name)}</strong>
                  <span>Awaiting Visit</span>
                </div>
              </div>
            `;
          }
          if (entry.hall.isJigsawHall) {
            return `
              <div class="m-j-hall-item">
                <div class="m-jh-head">
                  <strong>${escHtml(entry.hall.name)}</strong>
                  <span>${ps.jigsawsCompleted}/${ps.jigsawsTotal} Solved · ${ps.jigsawPointsTotal} pts</span>
                </div>
                <p class="m-jh-empty">Tactile picture puzzles (points contribute to total museum score; independent of hall stamps).</p>
              </div>
            `;
          }
          if (entry.hall.isMedicalHall) {
            const medStats = this.medicalEngine ? this.medicalEngine.getSummaryStats() : null;
            const medLine = medStats
              ? `${medStats.totalExams} Exam${medStats.totalExams === 1 ? '' : 's'} · ${medStats.passedCount} Passed · Best ${medStats.bestPercentage}%`
              : 'Three MBBS Assessment Modes';
            return `
              <div class="m-j-hall-item">
                <div class="m-jh-head">
                  <strong>${escHtml(entry.hall.name)}</strong>
                  <span>${escHtml(medLine)}</span>
                </div>
                <p class="m-jh-empty">Independent four-year Indian MBBS examination hall featuring MCQ, Fill in the Blanks, and Combined exams (archived below; separate from museum points and stamps).</p>
              </div>
            `;
          }
          const notes = entry.unlockedFacts
            .map(
              (f) => `
              <li>
                <strong>${escHtml(f.name)}</strong>
                <span>${escHtml((f.facts && f.facts[0]) || f.description)}</span>
              </li>
            `
            )
            .join('');
          return `
            <div class="m-j-hall-item">
              <div class="m-jh-head">
                <strong>${escHtml(entry.hall.name)}</strong>
                <span>${entry.completed ? 'Hall Completed' : 'Explored'}</span>
              </div>
              ${notes ? `<ul class="m-jh-notes">${notes}</ul>` : '<p class="m-jh-empty">Walk closer to exhibits in this wing to record notes.</p>'}
            </div>
          `;
        })
        .join('');

      this._renderJournalMedicalSection();
      this._openOverlay('journal', this.els.modalJournal);
      if (options && options.scrollToMedical) {
        const medHeading = document.getElementById('m-j-medical-heading');
        if (medHeading && typeof medHeading.scrollIntoView === 'function') {
          setTimeout(() => medHeading.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
        }
      }
    }

    // -------------------------------------------------------------------------
    // DEDICATED JIGSAW ATELIER HALL (HALL VII)
    // -------------------------------------------------------------------------
    handleResize() {
      if (this.activeModal === 'jigsaw' && !this.els.jigsawStagePlay.hidden && this.jigsawBoard) {
        this.jigsawBoard.resize();
      }
    }

    openJigsaw() {
      this.syncPointsUI(0);
      this._openOverlay('jigsaw', this.els.modalJigsaw);
      this._renderJigsawListStage();
    }

    _showJigsawSubStage(stageName) {
      if (this.els.jigsawStageList) this.els.jigsawStageList.hidden = stageName !== 'list';
      if (this.els.jigsawStageDiff) this.els.jigsawStageDiff.hidden = stageName !== 'diff';
      if (this.els.jigsawStagePlay) this.els.jigsawStagePlay.hidden = stageName !== 'play';
    }

    _renderJigsawListStage() {
      this.syncPointsUI(0);
      this._showJigsawSubStage('list');
      const puzzles = Array.isArray(global.museumPuzzles) ? global.museumPuzzles : [];
      const plan = this.stateManager.getPuzzlePlan();
      const jRecs = this.stateManager.state.jigsawRecords || {};
      const ptsCfg = global.MuseumPointsConfig;
      document.getElementById('m-jigsaw-title').textContent = 'Select a Picture Puzzle';

      const listEl = document.getElementById('m-jigsaw-list');
      if (!listEl) return;
      listEl.innerHTML = '';

      if (puzzles.length === 0) {
        listEl.innerHTML = '<p class="m-jh-empty">No jigsaw images configured yet.</p>';
        return;
      }

      puzzles.forEach((puz, idx) => {
        const st = plan.items[puz.id] || {};
        const rec = jRecs[puz.id];
        const everSolved = Boolean((rec && rec.completed) || st.solved);
        const code = puz.shortCode || `JIG${idx + 1}`;
        const solvedDiff = global.MuseumJigsawLogic.getDifficultyLabel((rec && rec.pieceCount) || st.pieceCount);
        const ptsText = rec && ptsCfg ? ptsCfg.formatPointsEarned(rec.pointsEarned) : '+5/+10/+15 PTS';
        const statusText = everSolved
          ? `Solved (${solvedDiff}) · ${ptsText}`
          : st.snappedIds && st.snappedIds.length > 0
          ? `In Progress · ${global.MuseumJigsawLogic.getDifficultyLabel(st.pieceCount)}`
          : 'Ready · +5 (Easy) / +10 (Medium) / +15 (Hard)';

        const card = document.createElement('div');
        card.className = 'm-jigsaw-list-item' + (everSolved ? ' is-solved' : '');
        card.innerHTML = `
          <img class="m-jigsaw-thumb" src="${escHtml(puz.image)}" alt="${escHtml(puz.title)}" />
          <div class="m-jigsaw-list-info">
            <strong>${escHtml(code)} · ${escHtml(puz.title.replace(/^JIG\d+\s*[—-]\s*/i, ''))}</strong>
            <span>${escHtml(statusText)}</span>
          </div>
          <button type="button" class="m-btn m-btn-gold m-jigsaw-pick-btn">${everSolved ? `Replay ${escHtml(code)}` : `Solve ${escHtml(code)}`}</button>
        `;
        card.querySelector('.m-jigsaw-pick-btn').addEventListener('click', () => {
          this._currentPuzzleId = puz.id;
          this.stateManager.setActivePuzzleIndex(idx);
          if (st.hasChosenDifficulty && ((st.snappedIds && st.snappedIds.length > 0) || st.solved)) {
            this._openJigsawDiffStage(puz.id, false);
          } else {
            this._openJigsawDiffStage(puz.id, true);
          }
        });
        listEl.appendChild(card);
      });
    }

    _openJigsawDiffStage(puzzleId, hideResumeIfFresh) {
      this.syncPointsUI(0);
      const puzzles = Array.isArray(global.museumPuzzles) ? global.museumPuzzles : [];
      const puz = puzzles.find((p) => p.id === puzzleId);
      if (!puz) return;
      this._currentPuzzleId = puzzleId;

      const plan = this.stateManager.getPuzzlePlan();
      const st = plan.items[puzzleId];
      document.getElementById('m-jigsaw-title').textContent = puz.title;
      document.getElementById('m-jigsaw-diff-img').src = puz.image;
      document.getElementById('m-jigsaw-diff-img').alt = puz.title;
      document.getElementById('m-jigsaw-diff-name').textContent = puz.title;
      document.getElementById('m-jigsaw-diff-cap').textContent = puz.caption || '';

      const resumeBtn = document.getElementById('m-btn-jigsaw-resume-board');
      const hasProgress = Boolean(st && ((st.snappedIds && st.snappedIds.length > 0) || st.solved));
      if (resumeBtn) {
        if (hasProgress && !hideResumeIfFresh) {
          resumeBtn.textContent = st.solved
            ? `View Completed (${global.MuseumJigsawLogic.getDifficultyLabel(st.pieceCount)})`
            : `Continue Saved (${global.MuseumJigsawLogic.getDifficultyLabel(st.pieceCount)})`;
          resumeBtn.hidden = false;
        } else {
          resumeBtn.hidden = true;
        }
      }

      this._showJigsawSubStage('diff');
    }

    _openJigsawPlayStage(puzzleId) {
      const puzzles = Array.isArray(global.museumPuzzles) ? global.museumPuzzles : [];
      const idx = puzzles.findIndex((p) => p.id === puzzleId);
      if (idx < 0) return;
      const puz = puzzles[idx];
      this._currentPuzzleId = puzzleId;
      this.stateManager.setActivePuzzleIndex(idx);

      this._showJigsawSubStage('play');
      this._renderJigsawPlay(puz, this.stateManager.getPuzzlePlan().items[puzzleId], null);
    }

    _renderJigsawRewardBanner(pState, rewardRes) {
      const banner = this.els.jigsawRewardBanner || document.getElementById('m-jigsaw-reward-banner');
      if (!banner) return;
      if (!pState || !pState.solved) {
        banner.hidden = true;
        banner.classList.remove('is-celebrating');
        return;
      }

      const ptsCfg = global.MuseumPointsConfig;
      const diffLabel = global.MuseumJigsawLogic.getDifficultyLabel(pState.pieceCount);
      const total = this.stateManager.getTotalPoints();
      const headlineEl = document.getElementById('m-jigsaw-reward-headline');
      const diffEl = document.getElementById('m-jigsaw-reward-diff');
      const ptsEl = document.getElementById('m-jigsaw-reward-pts');
      const totalEl = document.getElementById('m-jigsaw-reward-total');

      const newlyAwarded = Boolean(rewardRes && rewardRes.completedNow && rewardRes.pointsEarned > 0);
      const earnedBefore =
        (this.stateManager.state.jigsawRecords &&
          this.stateManager.state.jigsawRecords[pState.id] &&
          this.stateManager.state.jigsawRecords[pState.id].pointsEarned) ||
        0;
      const showPts = newlyAwarded ? rewardRes.pointsEarned : earnedBefore;

      if (headlineEl) {
        headlineEl.textContent = newlyAwarded && ptsCfg
          ? ptsCfg.pickCelebrationMessage('jigsaw')
          : 'PUZZLE COMPLETED!';
      }
      if (diffEl) {
        diffEl.textContent = newlyAwarded
          ? `Difficulty Completed: ${diffLabel}`
          : `Difficulty: ${diffLabel} · Completion Already Recorded`;
      }
      if (ptsEl) {
        const fmt = ptsCfg ? ptsCfg.formatPointsEarned(showPts) : `+${showPts} POINTS`;
        ptsEl.textContent = newlyAwarded ? fmt : `${fmt} (SAVED)`;
      }
      if (totalEl) {
        totalEl.textContent = `TOTAL MUSEUM POINTS: ${total}`;
      }

      banner.classList.toggle('is-celebrating', newlyAwarded);
      banner.hidden = false;
    }

    _renderJigsawPlay(puzzle, pState, rewardRes = null) {
      document.getElementById('m-jigsaw-title').textContent = puzzle.title;
      document.getElementById('m-jigsaw-diff').textContent = global.MuseumJigsawLogic.getDifficultyLabel(pState.pieceCount);

      // Side-by-side Reference Image must always display the complete uncropped original image
      const refImg = this.els.jigsawRefImg || document.getElementById('m-jigsaw-ref-img');
      if (refImg) {
        refImg.onload = () => {
          if (this.jigsawBoard && this.activeModal === 'jigsaw') {
            this.jigsawBoard.resize();
          }
        };
        if (refImg.getAttribute('src') !== puzzle.image) {
          refImg.src = puzzle.image;
        }
        refImg.alt = `${puzzle.title} — original complete reference image`;
      }

      this._renderJigsawRewardBanner(pState, rewardRes);

      const statusEl = document.getElementById('m-jigsaw-status');
      if (statusEl) {
        statusEl.textContent = pState.solved
          ? 'Puzzle complete — well done! Choose another puzzle or return to Entry anytime.'
          : 'Inspect the Reference Image beside the board and drag pieces into place — saves automatically.';
      }

      if (!this.jigsawBoard && this.els.jigsawCanvas && global.MuseumJigsawBoard) {
        this.jigsawBoard = new global.MuseumJigsawBoard(this.els.jigsawCanvas, {
          onPieceSnapped: (pieceId, curState) => {
            if (this.audio) this.audio.playCue('door');
            if (!curState.solved) {
              this.stateManager.updatePuzzleProgress(curState.id, curState.snappedIds, false);
            }
          },
          onPuzzleCompleted: (curState) => {
            if (this.audio) this.audio.playCue('correct');
            const activePuzzle =
              (Array.isArray(global.museumPuzzles) &&
                global.museumPuzzles.find((p) => p.id === curState.id)) ||
              puzzle;
            const res = this.stateManager.updatePuzzleProgress(
              curState.id,
              curState.snappedIds,
              true
            );
            if (!res.pointsEarned) this.syncPointsUI(0);
            if (res.completedNow && res.pointsEarned > 0) {
              const ptsCfg = global.MuseumPointsConfig;
              const badge = ptsCfg ? ptsCfg.formatPointsEarned(res.pointsEarned) : `+${res.pointsEarned} POINTS`;
              this.showToast(`✦ Puzzle Complete! ${badge} · Total: ${res.totalPoints} pts`, 3000);
            }
            this._renderJigsawPlay(activePuzzle, curState, res);
          }
        });
      }

      if (this.jigsawBoard) {
        this._jigsawPeek = false;
        if (this.els.jigsawPeekBtn) this.els.jigsawPeekBtn.textContent = 'Peek Image';
        this.jigsawBoard.setPeek(false);
        this.jigsawBoard.loadPuzzle(puzzle, pState);
        if (typeof global.requestAnimationFrame === 'function') {
          global.requestAnimationFrame(() => {
            if (this.jigsawBoard && this.activeModal === 'jigsaw') {
              this.jigsawBoard.resize();
            }
          });
        }
      }
    }

    // -------------------------------------------------------------------------
    // SECRET ROMANTIC SANCTUARY ENDING SEQUENCE
    // -------------------------------------------------------------------------
    openSanctuaryEnding() {
      this._openOverlay('sanctuary', this.els.modalSanctuary);
      this._hideAllSanctuaryStages();

      const es = this.stateManager.state.endingState;
      if (!es.finalQuestionAnswered) {
        this._openFinalQuestionStage();
      } else if (!es.letterRead) {
        this._openLetterStage();
      } else if (!es.slideshowDone) {
        this._openSlideshowStage();
      } else {
        this._openFinaleStage();
      }
    }

    _hideAllSanctuaryStages() {
      this.letterTimers.forEach((t) => clearTimeout(t));
      this.letterTimers = [];
      clearInterval(this.slideshowTimer);
      ['sanc-stage-question', 'sanc-stage-letter', 'sanc-stage-slides', 'sanc-stage-finale'].forEach(
        (id) => {
          const el = document.getElementById(id);
          if (el) el.hidden = true;
        }
      );
    }

    _openFinalQuestionStage() {
      this._hideAllSanctuaryStages();
      const fq = global.museumFinalQuestion || {};
      const stage = document.getElementById('sanc-stage-question');
      document.getElementById('sanc-q-title').textContent = fq.title || 'Before the Sealed Letter';
      document.getElementById('sanc-q-prompt').textContent = fq.question || '';
      const mediaWrap = document.getElementById('sanc-q-media');
      const mediaImg = document.getElementById('sanc-q-image');
      if (mediaWrap && mediaImg) {
        if (fq.type === 'image' && fq.image) {
          mediaImg.src = fq.image;
          mediaImg.alt = fq.title || 'Sanctuary question image';
          mediaWrap.hidden = false;
        } else {
          mediaImg.removeAttribute('src');
          mediaWrap.hidden = true;
        }
      }
      const noteEl = document.getElementById('sanc-q-note');
      const openBtn = document.getElementById('sanc-btn-open-letter');
      noteEl.hidden = true;
      openBtn.hidden = true;

      const optsWrap = document.getElementById('sanc-q-options');
      optsWrap.innerHTML = '';

      (fq.options || []).forEach((opt, idx) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'm-qz-option-btn';
        b.textContent = opt;
        b.addEventListener('click', () => {
          const accepted = !Array.isArray(fq.acceptedAnswers) || fq.acceptedAnswers.includes(idx);
          if (accepted) {
            optsWrap.querySelectorAll('button').forEach((btn) => {
              btn.disabled = true;
              btn.classList.remove('is-correct');
            });
            b.classList.add('is-correct');
            noteEl.textContent = fq.closingNote || 'The wax seal parts gently.';
            noteEl.hidden = false;
            openBtn.hidden = false;
            if (this.audio) this.audio.playCue('correct');
          } else {
            b.classList.add('is-wrong');
          }
        });
        optsWrap.appendChild(b);
      });

      stage.hidden = false;
    }

    _openLetterStage() {
      this._hideAllSanctuaryStages();
      const cfg = global.museumEndingConfig || {};
      const stage = document.getElementById('sanc-stage-letter');
      document.getElementById('sanc-letter-heading').textContent = cfg.letterHeading || 'My Dearest,';
      document.getElementById('sanc-letter-sign').textContent = '';
      document.getElementById('sanc-placeholder-note').textContent = cfg.letterPlaceholderNote || '';
      const bodyEl = document.getElementById('sanc-letter-body');
      bodyEl.innerHTML = '';

      const nextBtn = document.getElementById('sanc-btn-to-slides');
      const revealBtn = document.getElementById('sanc-btn-reveal-all');
      nextBtn.hidden = true;
      revealBtn.hidden = false;

      const paras = cfg.letterParagraphs || [];
      this._letterParagraphEls = paras.map((txt) => {
        const p = document.createElement('p');
        p.className = 'sanc-handwritten-line';
        p.textContent = txt;
        bodyEl.appendChild(p);
        return p;
      });

      // Staggered handwriting reveal line-by-line
      this._letterParagraphEls.forEach((p, idx) => {
        const timer = setTimeout(() => {
          p.classList.add('is-written');
          if (idx === this._letterParagraphEls.length - 1) {
            const finishTimer = setTimeout(() => this._finishLetterWrite(), 900);
            this.letterTimers.push(finishTimer);
          }
        }, 450 + idx * 1450);
        this.letterTimers.push(timer);
      });

      stage.hidden = false;
    }

    _finishLetterWrite() {
      const cfg = global.museumEndingConfig || {};
      const sign = document.getElementById('sanc-letter-sign');
      sign.textContent = cfg.letterSignature || 'Forever yours';
      sign.classList.add('is-written');
      document.getElementById('sanc-btn-to-slides').hidden = false;
      document.getElementById('sanc-btn-reveal-all').hidden = true;
    }

    _revealFullLetterImmediately() {
      this.letterTimers.forEach((t) => clearTimeout(t));
      this.letterTimers = [];
      (this._letterParagraphEls || []).forEach((p) => p.classList.add('is-written'));
      this._finishLetterWrite();
    }

    _openSlideshowStage() {
      this._hideAllSanctuaryStages();
      const stage = document.getElementById('sanc-stage-slides');
      this.slideIdx = 0;
      this._renderSlide();
      this.slideshowTimer = setInterval(() => this._stepSlide(1), 5500);
      stage.hidden = false;
    }

    _stepSlide(delta) {
      const slides = (global.museumEndingConfig && global.museumEndingConfig.slides) || [];
      if (slides.length === 0) return;
      this.slideIdx = (this.slideIdx + delta + slides.length) % slides.length;
      this._renderSlide();
    }

    _renderSlide() {
      const slides = (global.museumEndingConfig && global.museumEndingConfig.slides) || [];
      const cur = slides[this.slideIdx] || {};
      const img = document.getElementById('sanc-slide-img');
      img.classList.remove('is-visible');
      setTimeout(() => {
        img.src = cur.src || '';
        img.alt = cur.caption || 'Sanctuary Gallery';
        img.classList.add('is-visible');
      }, 120);

      document.getElementById('sanc-slide-caption').textContent = cur.caption || '';
      document.getElementById('sanc-slide-sub').textContent = cur.subcaption || '';

      const dotsWrap = document.getElementById('sanc-slide-dots');
      dotsWrap.innerHTML = slides
        .map(
          (_, i) =>
            `<button type="button" class="sanc-dot ${i === this.slideIdx ? 'is-active' : ''}" data-sidx="${i}" aria-label="Slide ${i + 1}"></button>`
        )
        .join('');
      dotsWrap.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.slideIdx = Number(btn.getAttribute('data-sidx'));
          this._renderSlide();
        });
      });
    }

    _openFinaleStage() {
      this._hideAllSanctuaryStages();
      const cfg = global.museumEndingConfig || {};
      document.getElementById('sanc-finale-title').textContent = cfg.finalScreenTitle || 'I LOVE YOU';
      document.getElementById('sanc-finale-sub').textContent =
        cfg.finalScreenSubtitle || 'Every hall led straight to this.';
      if (this.audio) this.audio.playCue('unlock');
      document.getElementById('sanc-stage-finale').hidden = false;
    }

    // -------------------------------------------------------------------------
    // HALL 8: THE MEDICAL KNOWLEDGE HALL (THREE-TYPE MBBS EXAMINATION SYSTEM)
    // -------------------------------------------------------------------------
    _bindMedicalEvents() {
      const click = (id, fn) => {
        const el = document.getElementById(id);
        if (el) el.addEventListener('click', fn);
      };

      const closeMed = () => this.closeModal('medical');
      const goEntry = () => {
        this.closeModal('medical');
        if (this.callbacks.onGoToEntry) this.callbacks.onGoToEntry();
      };

      // Hub Controls
      click('med-btn-close-hub', closeMed);
      click('med-btn-walk-hall', closeMed);
      click('med-btn-history', () => this.openJournal({ scrollToMedical: true }));
      click('med-btn-go-entry-hub', goEntry);
      click('med-btn-resume-active', () => {
        if (!this.medicalEngine) return;
        const chk = this.medicalEngine.checkTimerExpiry();
        if (chk.expired && chk.result) {
          this.showToast('Examination deadline passed — auto-submitted and graded.', 3400);
          this._renderMedResult(chk.result);
        } else if (chk.hasActive) {
          this._openMedExamSession();
        } else {
          this._renderMedHub();
        }
      });
      click('med-btn-discard-active', () => {
        if (!this.medicalEngine) return;
        this.medicalEngine.abandonActiveExam();
        this._renderMedHub();
        this.showToast('Active examination draft cleared.', 2200);
      });
      click('med-btn-to-instructions', () => {
        if (!this.medicalEngine) return;
        const chk = this.medicalEngine.inspectSelectionReadiness({
          subOption: this._medState.subOption,
          academicYearId: this._medState.academicYearId,
          subjectId: this._medState.subjectId
        });
        if (!chk.ready) {
          this.showToast(chk.error || 'Insufficient questions for selected examination.', 3400);
          return;
        }
        this._renderMedInstructions();
      });

      // Pre-Exam Instructions & Mandatory Agreement Screen
      click('med-btn-close-inst', closeMed);
      click('med-btn-inst-back', () => this._renderMedHub());
      click('med-btn-inst-resume', () => {
        if (this.medicalEngine && this.medicalEngine.hasActiveExam()) {
          this._openMedExamSession();
        } else {
          this._renderMedHub();
        }
      });
      click('med-btn-agree-start', () => {
        if (!this.medicalEngine) return;
        try {
          this.medicalEngine.startExam({
            subOption: this._medState.subOption,
            academicYearId: this._medState.academicYearId,
            subjectId: this._medState.subjectId
          });
          this._openMedExamSession();
        } catch (err) {
          this.showToast(err.message || 'Unable to start examination.', 3600);
          this._renderMedHub();
        }
      });

      // Active Exam Session Controls
      click('med-btn-exam-save-exit', () => {
        this.closeModal('medical');
        this.showToast('Progress saved automatically — countdown timer continues running.', 3200);
      });
      click('med-btn-nav-toggle', () => {
        this._medState.navDrawerOpen = !this._medState.navDrawerOpen;
        const wrap = document.getElementById('med-nav-grid-wrap');
        if (wrap) wrap.classList.toggle('is-open', this._medState.navDrawerOpen);
      });
      click('med-btn-clear-choice', () => {
        if (!this.medicalEngine) return;
        const active = this.medicalEngine.getActiveExam();
        if (!active) return;
        const res = this.medicalEngine.selectAnswer(active.currentIndex, null);
        if (res.expired && res.result) {
          this._renderMedResult(res.result);
          return;
        }
        this._renderMedExamQuestion();
      });
      click('med-btn-clear-fib', () => {
        if (!this.medicalEngine) return;
        const active = this.medicalEngine.getActiveExam();
        if (!active) return;
        const inp = document.getElementById('med-fib-input');
        if (inp) inp.value = '';
        const res = this.medicalEngine.setFillBlankAnswer(active.currentIndex, '');
        if (res.expired && res.result) {
          this._renderMedResult(res.result);
          return;
        }
        this._syncMedExamStatusOnly();
        if (inp && typeof inp.focus === 'function') inp.focus();
      });

      const fibInput = document.getElementById('med-fib-input');
      if (fibInput) {
        fibInput.addEventListener('input', (e) => {
          if (!this.medicalEngine) return;
          const active = this.medicalEngine.getActiveExam();
          if (!active) return;
          const res = this.medicalEngine.setFillBlankAnswer(active.currentIndex, e.target.value);
          if (res.expired && res.result) {
            this.showToast('Time expired — examination auto-submitted.', 3400);
            this._renderMedResult(res.result);
            return;
          }
          this._syncMedExamStatusOnly();
        });
      }

      click('med-btn-prev-q', () => {
        if (!this.medicalEngine) return;
        const active = this.medicalEngine.getActiveExam();
        if (!active) return;
        const res = this.medicalEngine.setCurrentIndex(Math.max(0, active.currentIndex - 1));
        if (res && res.expired && res.result) {
          this._renderMedResult(res.result);
          return;
        }
        this._renderMedExamQuestion();
      });
      click('med-btn-next-q', () => {
        if (!this.medicalEngine) return;
        const active = this.medicalEngine.getActiveExam();
        if (!active) return;
        const nextIdx = Math.min(active.questions.length - 1, active.currentIndex + 1);
        const res = this.medicalEngine.setCurrentIndex(nextIdx);
        if (res && res.expired && res.result) {
          this._renderMedResult(res.result);
          return;
        }
        this._renderMedExamQuestion();
      });
      click('med-btn-jump-unanswered', () => {
        if (!this.medicalEngine) return;
        const active = this.medicalEngine.getActiveExam();
        if (!active) return;
        const unIdx = this.medicalEngine.getUnansweredIndices();
        if (unIdx.length === 0) return;
        const nextAfter = unIdx.find((i) => i > active.currentIndex);
        const targetIdx = nextAfter !== undefined ? nextAfter : unIdx[0];
        const res = this.medicalEngine.setCurrentIndex(targetIdx);
        if (res && res.expired && res.result) {
          this._renderMedResult(res.result);
          return;
        }
        this._renderMedExamQuestion();
      });
      click('med-btn-open-submit', () => {
        if (!this.medicalEngine) return;
        const chk = this.medicalEngine.checkTimerExpiry();
        if (chk.expired && chk.result) {
          this._renderMedResult(chk.result);
          return;
        }
        const active = this.medicalEngine.getActiveExam();
        if (!active) return;
        const unanswered = this.medicalEngine.getUnansweredIndices();
        if (unanswered.length > 0) {
          this.showToast(
            `Please answer all remaining ${unanswered.length} question(s) before early submission.`,
            3200
          );
          return;
        }
        const sumEl = document.getElementById('med-confirm-summary');
        if (sumEl) {
          sumEl.textContent =
            'You have answered all questions. Are you sure you want to submit your examination?';
        }
        if (this.els.medSubmitConfirm) this.els.medSubmitConfirm.hidden = false;
      });
      click('med-btn-confirm-cancel', () => {
        if (this.els.medSubmitConfirm) this.els.medSubmitConfirm.hidden = true;
      });
      click('med-btn-confirm-final', () => {
        if (!this.medicalEngine) return;
        if (this.els.medSubmitConfirm) this.els.medSubmitConfirm.hidden = true;
        const attempt = this.medicalEngine.submitExam({ autoExpired: false });
        if (attempt && attempt.blocked) {
          this.showToast(`Please answer all ${attempt.unansweredCount} remaining questions first.`, 3200);
          return;
        }
        if (attempt) this._renderMedResult(attempt);
      });

      // Result Screen Actions
      click('med-btn-close-result', closeMed);
      click('med-btn-res-review', () => {
        if (this._medState.resultAttempt) {
          this._renderMedReview(this._medState.resultAttempt, 'result');
        }
      });
      click('med-btn-res-retake', () => {
        const prev = this._medState.resultAttempt;
        if (prev) {
          this._medState.selectedType = prev.examType || 'mcq';
          this._medState.subOption = prev.subOption || 'mcq-subject';
          this._medState.academicYearId = prev.academicYearId || 'year-1';
          if (prev.scope === 'subject' && prev.subjectId) {
            this._medState.subjectId = prev.subjectId;
          }
        }
        this._renderMedHub();
      });
      click('med-btn-res-hall', () => this._renderMedHub());
      click('med-btn-res-entrance', goEntry);

      // Detailed Answer Review Screen Actions
      click('med-btn-close-review', closeMed);
      const backFromReview = () => {
        if (this._medState.reviewReturnTo === 'journal') {
          this.openJournal({ scrollToMedical: true });
        } else if (this._medState.reviewAttempt) {
          this._renderMedResult(this._medState.reviewAttempt);
        } else {
          this._renderMedHub();
        }
      };
      click('med-btn-rev-back-src', backFromReview);
      click('med-btn-rev-back-bottom', backFromReview);
      click('med-btn-rev-hall', () => this._renderMedHub());

      const rFilters = document.getElementById('med-rev-filters');
      if (rFilters) {
        rFilters.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-rfilter]');
          if (!btn) return;
          this._medState.reviewFilter = btn.getAttribute('data-rfilter') || 'all';
          this._renderMedReviewCards();
        });
      }
    }

    openMedicalHall() {
      this.syncPointsUI(0);
      this._openOverlay('medical', this.els.modalMedical);
      if (!this.medicalEngine) {
        this._renderMedHub();
        return;
      }
      const chk = this.medicalEngine.checkTimerExpiry();
      if (chk.expired && chk.result) {
        this.showToast('Examination timer expired — auto-submitted and graded.', 3600);
        this._renderMedResult(chk.result);
        return;
      }
      this._renderMedHub();
    }

    openMedicalReviewFromJournal(examId) {
      if (!this.medicalEngine) return;
      const attempt = this.medicalEngine.getAttemptById(examId);
      if (!attempt) {
        this.showToast('Unable to locate that examination record.', 2400);
        return;
      }
      this._openOverlay('medical', this.els.modalMedical);
      this._renderMedReview(attempt, 'journal');
    }

    tickMedicalTimer(nowMs) {
      if (!this.medicalEngine) return;
      if (nowMs - (this._medState._lastPollMs || 0) < 250) return;
      this._medState._lastPollMs = nowMs;

      const chk = this.medicalEngine.checkTimerExpiry();
      if (chk.expired && chk.result) {
        this._medState.lastTickSec = -1;
        this.showToast('Timer Expired (00:00) — Examination Auto-Submitted!', 3800);
        if (this.activeModal === 'medical' && this._medState.view === 'exam') {
          if (this.els.medSubmitConfirm) this.els.medSubmitConfirm.hidden = true;
          this._renderMedResult(chk.result);
        } else if (this.activeModal === 'medical' && this._medState.view === 'hub') {
          this._renderMedHub();
        }
        return;
      }

      if (!chk.hasActive) return;
      const rem = chk.remainingSeconds;
      if (rem === this._medState.lastTickSec) return;
      this._medState.lastTickSec = rem;

      if (this.activeModal === 'medical' && this._medState.view === 'exam') {
        this._updateMedTimerDisplay(rem);
      } else if (this.activeModal === 'medical' && this._medState.view === 'hub') {
        const active = this.medicalEngine.getActiveExam();
        const metaEl = document.getElementById('med-resume-meta');
        if (active && metaEl) {
          const unanswered = this.medicalEngine.getUnansweredIndices().length;
          const answered = active.questions.length - unanswered;
          metaEl.textContent = `${answered}/${active.questions.length} Answered · Remaining Time: ${this._formatMedClock(rem)}`;
        }
      }
    }

    _formatMedClock(totalSec) {
      const sec = Math.max(0, Math.floor(totalSec || 0));
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    _formatMedDurationLabel(totalSec) {
      const sec = Math.max(0, Math.round(totalSec || 0));
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${m}m ${String(s).padStart(2, '0')}s`;
    }

    _formatMedDate(ts) {
      if (!ts) return 'Recent';
      try {
        return new Date(ts).toLocaleString(undefined, {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        });
      } catch (e) {
        return 'Completed';
      }
    }

    _showMedView(viewName) {
      this._medState.view = viewName;
      if (this.els.medViewHub) this.els.medViewHub.hidden = viewName !== 'hub';
      if (this.els.medViewInst) this.els.medViewInst.hidden = viewName !== 'instructions';
      if (this.els.medViewExam) this.els.medViewExam.hidden = viewName !== 'exam';
      if (this.els.medViewResult) this.els.medViewResult.hidden = viewName !== 'result';
      if (this.els.medViewReview) this.els.medViewReview.hidden = viewName !== 'review';
      const card = document.getElementById('med-card-root');
      if (card) card.scrollTop = 0;
    }

    _renderMedHub() {
      this._showMedView('hub');
      const exCfg = global.MedicalExamConfig;
      const subCfg = global.MedicalSubjectsConfig;
      if (!exCfg || !subCfg) return;

      // Active exam resume banner
      const banner = document.getElementById('med-resume-banner');
      if (banner && this.medicalEngine && this.medicalEngine.hasActiveExam()) {
        const active = this.medicalEngine.getActiveExam();
        const rem = this.medicalEngine.getRemainingSeconds();
        const unanswered = this.medicalEngine.getUnansweredIndices().length;
        const answered = active.questions.length - unanswered;
        document.getElementById('med-resume-title').textContent =
          `${active.subOptionLabel} · ${active.subjectName}`;
        document.getElementById('med-resume-meta').textContent =
          `${answered}/${active.questions.length} Answered · Remaining Time: ${this._formatMedClock(rem)}`;
        banner.hidden = false;
      } else if (banner) {
        banner.hidden = true;
      }

      // Render Three Main Examination Type Cards & Sub-Options
      const typesGrid = document.getElementById('med-types-grid');
      if (typesGrid) {
        typesGrid.innerHTML = '';
        exCfg.getExamTypes().forEach((typeObj) => {
          const isTypeActive = this._medState.selectedType === typeObj.id;
          const card = document.createElement('div');
          card.className = 'med-type-card' + (isTypeActive ? ' is-active' : '');

          const subButtonsHtml = typeObj.subOptions
            .map((subOptId) => {
              const so = exCfg.getSubOption(subOptId);
              if (!so) return '';
              const isSelectedSub = this._medState.subOption === subOptId;
              const mins = Math.round(so.durationSeconds / 60);
              return `
                <button
                  type="button"
                  class="med-subopt-btn ${isSelectedSub ? 'is-selected' : ''}"
                  data-type="${escHtml(typeObj.id)}"
                  data-subopt="${escHtml(subOptId)}"
                >
                  <strong>${escHtml(so.label)}</strong>
                  <span>${so.totalQuestions} Qs · ${mins} min · Pass ${so.passingMarks}/${so.maxMarks}</span>
                </button>
              `;
            })
            .join('');

          card.innerHTML = `
            <div class="med-type-head">
              <span class="med-type-badge">${escHtml(typeObj.badge)}</span>
              <h3>${escHtml(typeObj.title)}</h3>
            </div>
            <p class="med-type-desc">${escHtml(typeObj.description)}</p>
            <div class="med-subopts-wrap">${subButtonsHtml}</div>
          `;

          card.querySelectorAll('.med-subopt-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
              this._medState.selectedType = btn.getAttribute('data-type');
              this._medState.subOption = btn.getAttribute('data-subopt');
              this._renderMedHub();
            });
          });

          typesGrid.appendChild(card);
        });
      }

      this._renderMedConfigPanel();
    }

    _renderMedConfigPanel() {
      const exCfg = global.MedicalExamConfig;
      const subCfg = global.MedicalSubjectsConfig;
      if (!exCfg || !subCfg) return;

      const so = exCfg.getSubOption(this._medState.subOption);
      if (!so) return;

      const years = subCfg.getAcademicYears();
      if (!years.some((y) => y.id === this._medState.academicYearId)) {
        this._medState.academicYearId = years[0].id;
      }

      const yearSubjects = subCfg.getSubjectsForYear(this._medState.academicYearId);
      if (yearSubjects.length > 0 && !yearSubjects.some((s) => s.id === this._medState.subjectId)) {
        this._medState.subjectId = yearSubjects[0].id;
      }

      document.getElementById('med-config-step-label').textContent =
        so.scope === 'year'
          ? `Step 2 — Select Academic Year (${so.label})`
          : `Step 2 — Select Academic Year & Subject (${so.label})`;
      document.getElementById('med-config-hint').textContent = so.selectionHint;
      document.getElementById('med-config-spec-pill').textContent =
        `${so.totalQuestions} Qs · ${Math.round(so.durationSeconds / 60)} min · ${so.maxMarks} Marks (Pass: ${so.passingMarks})`;

      const allMcqs = so.requiresMcq ? subCfg.getAllQuestions() : [];
      const allFibs = so.requiresFib ? subCfg.getAllFillBlanks() : [];

      // Year Selector Pills
      const yearTabs = document.getElementById('med-year-tabs');
      if (yearTabs) {
        yearTabs.innerHTML = '';
        years.forEach((yr) => {
          const yFibCnt = so.requiresFib
            ? allFibs.filter((q) => q.academicYear === yr.id).length
            : null;
          const yMcqCnt = so.requiresMcq
            ? allMcqs.filter((q) => q.academicYear === yr.id).length
            : null;
          let countTag = '';
          if (so.requiresMcq && so.requiresFib) {
            countTag = yFibCnt > 0 ? `${yMcqCnt} MCQs · ${yFibCnt} Fill Blanks` : 'Fill Blanks pending';
          } else if (so.requiresFib) {
            countTag = yFibCnt > 0 ? `${yFibCnt} Fill Blanks` : 'Not added yet';
          } else {
            countTag = `${yMcqCnt} MCQs`;
          }

          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className =
            'med-year-tab' +
            (this._medState.academicYearId === yr.id ? ' is-selected' : '') +
            (so.requiresFib && yFibCnt === 0 ? ' is-unpopulated' : '');
          btn.innerHTML = `<strong>${escHtml(yr.name)}</strong><span>${escHtml(countTag)}</span>`;
          btn.addEventListener('click', () => {
            this._medState.academicYearId = yr.id;
            const subs = subCfg.getSubjectsForYear(yr.id);
            if (subs.length > 0) this._medState.subjectId = subs[0].id;
            this._renderMedConfigPanel();
          });
          yearTabs.appendChild(btn);
        });
      }

      // Subject Selection Area OR Year-Wise Section Preview
      const subArea = document.getElementById('med-subject-area');
      const bpArea = document.getElementById('med-year-blueprint');

      if (so.scope === 'subject') {
        if (bpArea) bpArea.hidden = true;
        if (subArea) {
          subArea.hidden = false;
          subArea.innerHTML = '';
          const grid = document.createElement('div');
          grid.className = 'med-subjects-grid';

          yearSubjects.forEach((sub) => {
            const mCnt = allMcqs.filter((q) => q.subjectId === sub.id).length;
            const fCnt = allFibs.filter((q) => q.subjectId === sub.id).length;
            const isSel = this._medState.subjectId === sub.id;

            let poolLine = '';
            if (so.id === 'combined-subject') {
              poolLine = `${mCnt} MCQs + ${fCnt} Fill Blanks`;
            } else if (so.id === 'fib-subject') {
              poolLine = `${fCnt} Fill in the Blanks`;
            } else {
              poolLine = `${mCnt} Verified MCQs`;
            }

            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'med-subject-select-card' + (isSel ? ' is-selected' : '');
            card.innerHTML = `
              <div class="med-sub-top">
                <span class="med-sub-code">${escHtml(sub.shortCode)}</span>
                <span class="med-sub-meta">${escHtml(poolLine)}</span>
              </div>
              <h4>${escHtml(sub.name)}</h4>
              <p>${escHtml(sub.description)}</p>
            `;
            card.addEventListener('click', () => {
              this._medState.subjectId = sub.id;
              this._renderMedConfigPanel();
            });
            grid.appendChild(card);
          });

          subArea.appendChild(grid);
        }
      } else {
        if (subArea) subArea.hidden = true;
        if (bpArea) {
          bpArea.hidden = false;
          const sections = exCfg.buildYearWiseBlueprint(so.id, yearSubjects);
          const secRows = sections
            .map(
              (sec) => `
              <div class="med-bp-card">
                <div class="med-bp-head">
                  <strong>${escHtml(sec.sectionTitle)}</strong>
                  <span>${sec.total} Questions</span>
                </div>
                <div class="med-bp-diffs">
                  <span class="med-diff-chip diff-easy">Easy: ${sec.difficulty.easy}</span>
                  <span class="med-diff-chip diff-medium">Medium: ${sec.difficulty.medium}</span>
                  <span class="med-diff-chip diff-hard">Hard: ${sec.difficulty.hard}</span>
                </div>
              </div>
            `
            )
            .join('');
          bpArea.innerHTML = `
            <div class="med-bp-title">Year-Wise Section Structure (All Subjects Included Automatically):</div>
            <div class="med-bp-grid">${secRows}</div>
          `;
        }
      }

      // Check Dataset Sufficiency cleanly
      const readiness = this.medicalEngine
        ? this.medicalEngine.inspectSelectionReadiness({
            subOption: so.id,
            academicYearId: this._medState.academicYearId,
            subjectId: this._medState.subjectId
          })
        : { ready: false, error: 'Exam engine unavailable.' };

      const shortEl = document.getElementById('med-shortage-alert');
      const startBtn = document.getElementById('med-btn-to-instructions');
      const sumEl = document.getElementById('med-start-summary');

      if (!readiness.ready) {
        if (shortEl) {
          shortEl.hidden = false;
          shortEl.textContent =
            readiness.error ||
            'Insufficient verified questions available in the dataset for this selection.';
        }
        if (startBtn) startBtn.disabled = true;
        if (sumEl) sumEl.textContent = 'Select an available year/subject combination to proceed.';
      } else {
        if (shortEl) shortEl.hidden = true;
        if (startBtn) startBtn.disabled = false;
        if (sumEl) {
          const curYr = subCfg.getAcademicYearById(this._medState.academicYearId);
          const curSub =
            so.scope === 'subject' ? subCfg.getSubjectById(this._medState.subjectId) : null;
          sumEl.textContent = curSub
            ? `Ready: ${so.label} · ${curSub.name} (${curYr ? curYr.name : ''})`
            : `Ready: ${so.label} · ${curYr ? curYr.name : ''} (${so.totalQuestions} Questions across ${yearSubjects.length} Sections)`;
        }
      }
    }

    _renderMedInstructions() {
      const subCfg = global.MedicalSubjectsConfig;
      const readiness = this.medicalEngine
        ? this.medicalEngine.inspectSelectionReadiness({
            subOption: this._medState.subOption,
            academicYearId: this._medState.academicYearId,
            subjectId: this._medState.subjectId
          })
        : null;

      if (!readiness || !readiness.ready || !subCfg) {
        this.showToast((readiness && readiness.error) || 'Dataset unavailable.', 3200);
        this._renderMedHub();
        return;
      }

      this._showMedView('instructions');
      const { cfg: so, yearObj, subjects, blueprint } = readiness;
      const subjLabel =
        so.scope === 'subject'
          ? subjects[0].name
          : subjects.map((s) => s.name).join(', ');

      document.getElementById('med-inst-kicker').textContent =
        `${so.examTypeLabel} · ${so.label}`;
      document.getElementById('med-inst-title').textContent = 'Examination Instructions & Agreement';
      document.getElementById('med-inst-sub').textContent =
        `${yearObj.name} · ${so.scope === 'subject' ? subjLabel : `All ${subjects.length} Configured Subjects`}`;

      const warnEl = document.getElementById('med-inst-active-warn');
      if (warnEl) {
        warnEl.hidden = !(this.medicalEngine && this.medicalEngine.hasActiveExam());
      }

      let diffSummaryHtml = '';
      if (so.id === 'mcq-subject') {
        diffSummaryHtml =
          '<span class="med-diff-chip diff-easy">Easy: 10 (Green)</span> ' +
          '<span class="med-diff-chip diff-medium">Medium: 8 (Yellow)</span> ' +
          '<span class="med-diff-chip diff-hard">Hard: 7 (Red)</span>';
      } else if (so.id === 'fib-subject') {
        diffSummaryHtml =
          '<span class="med-diff-chip diff-easy">Easy: 8 (Green)</span> ' +
          '<span class="med-diff-chip diff-medium">Medium: 4 (Yellow)</span> ' +
          '<span class="med-diff-chip diff-hard">Hard: 3 (Red)</span>';
      } else if (so.id === 'combined-subject') {
        diffSummaryHtml =
          '10 MCQs + 5 Fill in the Blanks · Mixed Easy / Medium / Hard randomized order';
      } else if (so.id === 'fib-year' && blueprint) {
        diffSummaryHtml =
          '<span class="med-diff-chip diff-easy">Easy: 23 (~51.1%, Green)</span> ' +
          '<span class="med-diff-chip diff-medium">Medium: 13 (~28.9%, Yellow)</span> ' +
          '<span class="med-diff-chip diff-hard">Hard: 9 (20%, Red)</span>';
      } else if (so.id === 'mcq-year' && blueprint) {
        const totE = blueprint.reduce((a, b) => a + b.difficulty.easy, 0);
        const totM = blueprint.reduce((a, b) => a + b.difficulty.medium, 0);
        const totH = blueprint.reduce((a, b) => a + b.difficulty.hard, 0);
        diffSummaryHtml =
          `<span class="med-diff-chip diff-easy">Easy: ${totE} (Green)</span> ` +
          `<span class="med-diff-chip diff-medium">Medium: ${totM} (Yellow)</span> ` +
          `<span class="med-diff-chip diff-hard">Hard: ${totH} (Red)</span>`;
      }

      const specsEl = document.getElementById('med-inst-specs');
      if (specsEl) {
        specsEl.innerHTML = `
          <div><strong>Examination Type</strong><span>${escHtml(so.examTypeLabel)}</span></div>
          <div><strong>Format Sub-Option</strong><span>${escHtml(so.label)}</span></div>
          <div><strong>Academic Year</strong><span>${escHtml(yearObj.name)}</span></div>
          <div><strong>${so.scope === 'subject' ? 'Selected Subject' : 'Included Subjects'}</strong><span>${escHtml(subjLabel)}</span></div>
          <div><strong>Question Count</strong><span>${so.totalQuestions} Questions</span></div>
          <div><strong>Duration</strong><span>${Math.round(so.durationSeconds / 60)} Minutes Countdown</span></div>
          <div><strong>Scoring Scheme</strong><span>+2 Correct · 0 Wrong / Unanswered</span></div>
          <div><strong>Maximum &amp; Passing</strong><span>${so.maxMarks} Max Marks · Pass: ${so.passingMarks} (${so.passingPercentage}%)</span></div>
          <div class="med-inst-diff-span"><strong>Difficulty Mix</strong><span>${diffSummaryHtml}</span></div>
        `;
      }

      const secBox = document.getElementById('med-inst-sections');
      if (secBox) {
        if (so.hasSections && blueprint && blueprint.length > 0) {
          secBox.hidden = false;
          secBox.innerHTML = `
            <h4>Subject Section Structure</h4>
            <div class="med-inst-sec-chips">
              ${blueprint
                .map(
                  (s) =>
                    `<span><strong>${escHtml(s.sectionTitle)}</strong>: ${s.total} Qs (${s.difficulty.easy}E / ${s.difficulty.medium}M / ${s.difficulty.hard}H)</span>`
                )
                .join('')}
            </div>
          `;
        } else {
          secBox.hidden = true;
        }
      }

      const rulesList = document.getElementById('med-inst-rules-list');
      if (rulesList) {
        const rules = [
          'The examination countdown timer begins only after you click "I AGREE AND UNDERSTAND" below and tracks wall-clock progress across refreshes.',
          'Early manual submission is permitted ONLY after every question in the examination has been attempted (Submit Exam remains disabled while any question is unanswered).',
          'If the countdown timer reaches 00:00, the examination will be automatically submitted immediately, grading all entered answers and assigning 0 marks to any remaining blanks.',
          'Difficulty color badges on questions and navigation buttons always indicate Easy (Green), Medium (Yellow), and Hard (Red). Correct answers and explanations remain strictly hidden until final submission.'
        ];
        if (so.requiresFib) {
          rules.push(
            'Fill in the Blanks Evaluation: Type the medical answer into the box provided. Evaluation is case-insensitive, trims extra whitespace, and accepts predefined medical synonyms, standard abbreviations, and spelling variations without fuzzy matching for incorrect look-alike terms. Leaving the box blank preserves an empty unanswered response.'
          );
        }
        rulesList.innerHTML = rules.map((r) => `<li>${escHtml(r)}</li>`).join('');
      }

      const exCfg = global.MedicalExamConfig;
      const stmtEl = document.getElementById('med-agreement-statement');
      const agreeBtn = document.getElementById('med-btn-agree-start');
      if (stmtEl && exCfg) stmtEl.textContent = exCfg.AGREEMENT_STATEMENT;
      if (agreeBtn && exCfg) agreeBtn.textContent = exCfg.AGREEMENT_BUTTON_LABEL;
    }

    _openMedExamSession() {
      if (!this.medicalEngine) return;
      const chk = this.medicalEngine.checkTimerExpiry();
      if (chk.expired && chk.result) {
        this._renderMedResult(chk.result);
        return;
      }
      if (!chk.hasActive) {
        this._renderMedHub();
        return;
      }
      this._medState.navDrawerOpen = false;
      this._medState.lastTickSec = -1;
      if (this.els.medSubmitConfirm) this.els.medSubmitConfirm.hidden = true;
      const wrap = document.getElementById('med-nav-grid-wrap');
      if (wrap) wrap.classList.remove('is-open');

      this._showMedView('exam');
      this._updateMedTimerDisplay(this.medicalEngine.getRemainingSeconds());
      this._renderMedExamQuestion();
    }

    _updateMedTimerDisplay(remainingSec) {
      const valEl = document.getElementById('med-exam-timer-val');
      const pillEl = document.getElementById('med-exam-timer-pill');
      if (valEl) valEl.textContent = this._formatMedClock(remainingSec);
      if (pillEl) {
        pillEl.classList.toggle('is-warning', remainingSec <= 300 && remainingSec > 60);
        pillEl.classList.toggle('is-critical', remainingSec <= 60);
      }
    }

    _syncMedExamStatusOnly() {
      if (!this.medicalEngine) return;
      const active = this.medicalEngine.getActiveExam();
      if (!active) return;

      const idx = active.currentIndex;
      const total = active.questions.length;
      const q = active.questions[idx];
      const curAns = active.answers[idx];
      const isAttempted = this.medicalEngine.isAnswerAttempted(q, curAns);
      const unanswered = this.medicalEngine.getUnansweredIndices();
      const answeredTotal = total - unanswered.length;
      const letters = ['A', 'B', 'C', 'D'];

      document.getElementById('med-exam-progress-pill').textContent =
        `Question ${idx + 1} of ${total} · ${answeredTotal}/${total} Answered`;

      const stateEl = document.getElementById('med-q-state-label');
      if (stateEl) {
        stateEl.textContent =
          q.format === 'fill-blanks'
            ? isAttempted
              ? 'Entered'
              : 'Unanswered'
            : isAttempted
            ? `Selected: Option ${letters[curAns]}`
            : 'Unanswered';
        stateEl.classList.toggle('is-answered', isAttempted);
      }

      const navCountEl = document.getElementById('med-nav-answered-count');
      if (navCountEl) navCountEl.textContent = `${answeredTotal}/${total} Answered`;

      // Update navigator button states cleanly without destroying input focus
      const navGrid = document.getElementById('med-nav-grid');
      if (navGrid && navGrid.children) {
        for (let ci = 0; ci < navGrid.children.length; ci++) {
          const btn = navGrid.children[ci];
          const qIndexAttr = btn.getAttribute && btn.getAttribute('data-qidx');
          if (qIndexAttr === null || qIndexAttr === undefined) continue;
          const qIdx = Number(qIndexAttr);
          const ansFlag = this.medicalEngine.isAnswerAttempted(active.questions[qIdx], active.answers[qIdx]);
          btn.classList.toggle('is-answered', ansFlag);
          btn.classList.toggle('is-current', qIdx === idx);
        }
      }

      // Enforce strict Early Submission Rule (only enabled when 0 unanswered remain!)
      const submitBtn = document.getElementById('med-btn-open-submit');
      const warnEl = document.getElementById('med-unanswered-warn');
      const jumpBtn = document.getElementById('med-btn-jump-unanswered');

      if (unanswered.length > 0) {
        if (submitBtn) submitBtn.disabled = true;
        if (warnEl) warnEl.textContent = `Remaining Unanswered: ${unanswered.length}`;
        if (jumpBtn) {
          jumpBtn.hidden = false;
          jumpBtn.textContent = `Next Unanswered (${unanswered.length})`;
        }
      } else {
        if (submitBtn) submitBtn.disabled = false;
        if (warnEl) warnEl.textContent = 'All questions answered — ready to submit.';
        if (jumpBtn) jumpBtn.hidden = true;
      }

      // Refresh Section Tab Progress Badges in Year-Wise modes
      if (active.hasSections) {
        const tabsEl = document.getElementById('med-section-tabs');
        if (tabsEl && tabsEl.children) {
          active.sections.forEach((sec, si) => {
            const tab = tabsEl.children[si];
            if (!tab) return;
            let doneInSec = 0;
            for (let k = sec.startIndex; k < sec.startIndex + sec.count; k++) {
              if (this.medicalEngine.isAnswerAttempted(active.questions[k], active.answers[k])) {
                doneInSec += 1;
              }
            }
            const cntSpan = tab.querySelector && tab.querySelector('.med-sec-cnt');
            if (cntSpan) cntSpan.textContent = `${doneInSec}/${sec.count}`;
          });
        }
      }
    }

    _renderMedExamQuestion() {
      if (!this.medicalEngine) return;
      const active = this.medicalEngine.getActiveExam();
      if (!active) {
        this._renderMedHub();
        return;
      }

      const exCfg = global.MedicalExamConfig;
      const idx = active.currentIndex;
      const total = active.questions.length;
      const q = active.questions[idx];
      const curAns = active.answers[idx];
      const dMeta = exCfg ? exCfg.getDifficultyMeta(q.difficulty) : { label: q.difficulty, className: `diff-${q.difficulty}` };
      const letters = ['A', 'B', 'C', 'D'];

      document.getElementById('med-exam-badge').textContent =
        `${active.subOptionLabel} · ${active.academicYearLabel}`;
      document.getElementById('med-exam-subject-title').textContent =
        q.sectionTitle ? `${active.academicYearLabel} · ${q.sectionTitle}` : active.subjectName;

      // Render Section Navigation Strip for Year-Wise Exams
      const secTabs = document.getElementById('med-section-tabs');
      if (secTabs) {
        if (active.hasSections && Array.isArray(active.sections) && active.sections.length > 0) {
          secTabs.hidden = false;
          secTabs.innerHTML = '';
          active.sections.forEach((sec) => {
            const isCurSec = idx >= sec.startIndex && idx < sec.startIndex + sec.count;
            let doneInSec = 0;
            for (let k = sec.startIndex; k < sec.startIndex + sec.count; k++) {
              if (this.medicalEngine.isAnswerAttempted(active.questions[k], active.answers[k])) {
                doneInSec += 1;
              }
            }
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'med-sec-tab' + (isCurSec ? ' is-active' : '');
            btn.innerHTML = `<strong>${escHtml(sec.sectionTitle)}</strong> <span class="med-sec-cnt">${doneInSec}/${sec.count}</span>`;
            btn.addEventListener('click', () => {
              const res = this.medicalEngine.setCurrentIndex(sec.startIndex);
              if (res && res.expired && res.result) {
                this._renderMedResult(res.result);
                return;
              }
              this._renderMedExamQuestion();
            });
            secTabs.appendChild(btn);
          });
        } else {
          secTabs.hidden = true;
          secTabs.innerHTML = '';
        }
      }

      document.getElementById('med-q-num-label').textContent = `Question ${idx + 1} of ${total}`;
      const typePill = document.getElementById('med-q-type-label');
      if (typePill) {
        typePill.textContent = q.format === 'fill-blanks' ? 'Fill in the Blanks' : 'MCQ';
        typePill.className =
          'med-type-pill ' + (q.format === 'fill-blanks' ? 'is-fib' : 'is-mcq');
      }
      const diffPill = document.getElementById('med-q-diff-label');
      if (diffPill) {
        diffPill.textContent = dMeta.label;
        diffPill.className = `med-diff-pill ${dMeta.className}`;
      }
      document.getElementById('med-q-topic-label').textContent =
        q.subtopic ? `${q.subject} · ${q.topic} (${q.subtopic})` : `${q.subject} · ${q.topic}`;

      document.getElementById('med-q-stem').textContent = q.question;

      const mcqArea = document.getElementById('med-mcq-area');
      const fibArea = document.getElementById('med-fib-area');

      if (q.format === 'fill-blanks') {
        if (mcqArea) mcqArea.hidden = true;
        if (fibArea) fibArea.hidden = false;
        const inp = document.getElementById('med-fib-input');
        if (inp) inp.value = typeof curAns === 'string' ? curAns : '';
      } else {
        if (fibArea) fibArea.hidden = true;
        if (mcqArea) mcqArea.hidden = false;
        const optList = document.getElementById('med-options-list');
        optList.innerHTML = '';
        q.options.forEach((optText, optIdx) => {
          const isSelected = curAns === optIdx;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'med-option-btn' + (isSelected ? ' is-selected' : '');
          btn.innerHTML = `
            <span class="med-opt-letter">${letters[optIdx]}</span>
            <span class="med-opt-text">${escHtml(optText)}</span>
          `;
          btn.addEventListener('click', () => {
            const res = this.medicalEngine.selectAnswer(idx, optIdx);
            if (res.expired && res.result) {
              this.showToast('Time Expired — Examination Auto-Submitted.', 3400);
              this._renderMedResult(res.result);
              return;
            }
            this._renderMedExamQuestion();
          });
          optList.appendChild(btn);
        });
        const clearBtn = document.getElementById('med-btn-clear-choice');
        if (clearBtn) clearBtn.hidden = !Number.isInteger(curAns);
      }

      const prevBtn = document.getElementById('med-btn-prev-q');
      const nextBtn = document.getElementById('med-btn-next-q');
      if (prevBtn) prevBtn.disabled = idx === 0;
      if (nextBtn) nextBtn.disabled = idx >= total - 1;

      // Render Question Navigator Grid with Explicit Difficulty Colours
      const navGrid = document.getElementById('med-nav-grid');
      if (navGrid) {
        navGrid.innerHTML = '';
        for (let i = 0; i < total; i++) {
          const qi = active.questions[i];
          const isCur = i === idx;
          const isAns = this.medicalEngine.isAnswerAttempted(qi, active.answers[i]);
          const qDiffCls = `diff-${qi.difficulty || 'easy'}`;

          const cell = document.createElement('button');
          cell.type = 'button';
          cell.setAttribute('data-qidx', String(i));
          cell.className =
            `med-nav-cell ${qDiffCls}` +
            (isAns ? ' is-answered' : '') +
            (isCur ? ' is-current' : '');
          cell.textContent = String(i + 1);
          cell.title = `Q${i + 1} · ${(qi.difficulty || 'easy').toUpperCase()} · ${qi.subject}`;
          cell.setAttribute(
            'aria-label',
            `Question ${i + 1}, ${qi.difficulty} difficulty, ${isAns ? 'Answered' : 'Unanswered'}`
          );
          cell.addEventListener('click', () => {
            const res = this.medicalEngine.setCurrentIndex(i);
            if (res && res.expired && res.result) {
              this._renderMedResult(res.result);
              return;
            }
            this._renderMedExamQuestion();
          });
          navGrid.appendChild(cell);
        }
      }

      this._syncMedExamStatusOnly();
    }

    _renderMedResult(attempt) {
      if (!attempt) {
        this._renderMedHub();
        return;
      }
      this._medState.resultAttempt = attempt;
      this._showMedView('result');

      const passed = Boolean(attempt.passed);
      document.getElementById('med-res-kicker').textContent = attempt.autoSubmitted
        ? `${attempt.subOptionLabel} · Timer Expired (Auto-Submitted)`
        : `${attempt.subOptionLabel} · Permanently Locked`;
      document.getElementById('med-res-subject').textContent = attempt.subjectName;
      document.getElementById('med-res-meta').textContent =
        `${attempt.examTypeLabel} · ${attempt.academicYearLabel} · Completed ${this._formatMedDate(attempt.submittedAt)}`;

      const banner = document.getElementById('med-res-banner');
      if (banner) {
        banner.classList.toggle('is-passed', passed);
        banner.classList.toggle('is-failed', !passed);
      }

      const passBadge = document.getElementById('med-res-pass-badge');
      passBadge.textContent = passed ? 'PASSED' : 'FAIL';
      passBadge.classList.toggle('is-pass', passed);
      passBadge.classList.toggle('is-fail', !passed);

      document.getElementById('med-res-headline').textContent = passed
        ? 'Congratulations! You Passed the Examination.'
        : 'Score Below 50% Passing Threshold — Review Explanations Below.';
      document.getElementById('med-res-feedback').textContent = passed
        ? `You earned ${attempt.marksObtained}/${attempt.maxMarks} marks (${attempt.percentage}%), meeting or exceeding the ${attempt.passingMarks}/${attempt.maxMarks} (50%) passing requirement.`
        : `You earned ${attempt.marksObtained}/${attempt.maxMarks} marks (${attempt.percentage}%). At least ${attempt.passingMarks}/${attempt.maxMarks} (50%) is required to pass.`;

      document.getElementById('med-res-score-val').textContent = String(attempt.marksObtained);
      document.getElementById('med-res-max-val').textContent = String(attempt.maxMarks);
      document.getElementById('med-res-pct').textContent =
        `${attempt.percentage}% · Passing: ${attempt.passingMarks}/${attempt.maxMarks} (50%)`;

      const durMins = Math.round((attempt.durationSeconds || 2400) / 60);
      const statsEl = document.getElementById('med-res-stats-grid');
      if (statsEl) {
        statsEl.innerHTML = `
          <div class="med-res-stat is-correct">
            <span>Correct Answers</span>
            <strong>${attempt.correctCount} / ${attempt.totalQuestions}</strong>
            <small>+${attempt.marksObtained} Marks (+2 each)</small>
          </div>
          <div class="med-res-stat is-wrong">
            <span>Incorrect Answers</span>
            <strong>${attempt.incorrectCount}</strong>
            <small>0 Marks (No Negative)</small>
          </div>
          <div class="med-res-stat is-unanswered">
            <span>Unanswered</span>
            <strong>${attempt.unansweredCount}</strong>
            <small>0 Marks</small>
          </div>
          <div class="med-res-stat">
            <span>Time Taken</span>
            <strong>${this._formatMedDurationLabel(attempt.timeTakenSeconds)}</strong>
            <small>${attempt.autoSubmitted ? `Auto-Submitted at ${durMins}:00` : `Completed within ${durMins}:00`}</small>
          </div>
        `;
      }

      // Render Result Breakdown Panels (Format Split, Subject Performance, Difficulty Performance)
      const bkEl = document.getElementById('med-res-breakdowns');
      if (bkEl) {
        const blocks = [];

        // Combined Exam Format Split
        if (attempt.examType === 'combined' && attempt.formatBreakdown) {
          const mf = attempt.formatBreakdown.mcq || { total: 0, correct: 0, incorrect: 0, unanswered: 0, marks: 0, maxMarks: 0 };
          const ff = attempt.formatBreakdown['fill-blanks'] || { total: 0, correct: 0, incorrect: 0, unanswered: 0, marks: 0, maxMarks: 0 };
          blocks.push(`
            <div class="med-bk-section">
              <h4>Performance by Question Format</h4>
              <div class="med-bk-grid med-bk-two">
                <div class="med-bk-card">
                  <strong>MCQ Portion (${mf.total} Questions)</strong>
                  <span>${mf.marks} / ${mf.maxMarks} Marks</span>
                  <small>Correct: ${mf.correct} · Incorrect: ${mf.incorrect} · Unanswered: ${mf.unanswered}</small>
                </div>
                <div class="med-bk-card">
                  <strong>Fill in the Blanks Portion (${ff.total} Questions)</strong>
                  <span>${ff.marks} / ${ff.maxMarks} Marks</span>
                  <small>Correct: ${ff.correct} · Incorrect: ${ff.incorrect} · Unanswered: ${ff.unanswered}</small>
                </div>
              </div>
            </div>
          `);
        }

        // Year-Wise or Multi-Subject Performance
        if (attempt.subjectBreakdown) {
          const sEntries = Object.values(attempt.subjectBreakdown);
          if (sEntries.length > 0 && (attempt.hasSections || sEntries.length > 1)) {
            blocks.push(`
              <div class="med-bk-section">
                <h4>Subject-Wise Performance</h4>
                <div class="med-bk-grid">
                  ${sEntries
                    .map(
                      (s) => `
                    <div class="med-bk-card">
                      <strong>${escHtml(s.sectionTitle || s.subjectName)}</strong>
                      <span>${s.marks} / ${s.maxMarks} Marks (${s.percentage}%)</span>
                      <small>Correct: ${s.correct} · Incorrect: ${s.incorrect} · Unanswered: ${s.unanswered}</small>
                    </div>
                  `
                    )
                    .join('')}
                </div>
              </div>
            `);
          }
        }

        // Difficulty Performance (with exact Color Badges)
        if (attempt.difficultyBreakdown) {
          const diffs = [
            { id: 'easy', label: 'Easy', cls: 'diff-easy' },
            { id: 'medium', label: 'Medium', cls: 'diff-medium' },
            { id: 'hard', label: 'Hard', cls: 'diff-hard' }
          ];
          blocks.push(`
            <div class="med-bk-section">
              <h4>Difficulty-Wise Performance</h4>
              <div class="med-bk-grid med-bk-three">
                ${diffs
                  .map((d) => {
                    const stat = attempt.difficultyBreakdown[d.id] || { total: 0, correct: 0, incorrect: 0, unanswered: 0, marks: 0, maxMarks: 0 };
                    return `
                      <div class="med-bk-card">
                        <div class="med-bk-title-row">
                          <span class="med-diff-pill ${d.cls}">${d.label}</span>
                          <strong>${stat.total} Questions</strong>
                        </div>
                        <span>${stat.marks} / ${stat.maxMarks} Marks</span>
                        <small>Correct: ${stat.correct} · Incorrect: ${stat.incorrect} · Unanswered: ${stat.unanswered}</small>
                      </div>
                    `;
                  })
                  .join('')}
              </div>
            </div>
          `);
        }

        bkEl.innerHTML = blocks.join('');
      }
    }

    _renderMedReview(attempt, returnTo = 'result') {
      if (!attempt) return;
      this._medState.reviewAttempt = attempt;
      this._medState.reviewReturnTo = returnTo;
      this._medState.reviewFilter = 'all';
      this._showMedView('review');

      const backLabel = returnTo === 'journal' ? '← Back to Journal History' : '← Back to Result';
      const topBack = document.getElementById('med-btn-rev-back-src');
      const botBack = document.getElementById('med-btn-rev-back-bottom');
      if (topBack) topBack.textContent = backLabel;
      if (botBack) botBack.textContent = backLabel;

      document.getElementById('med-rev-kicker').textContent =
        `${attempt.subOptionLabel} · ${attempt.academicYearLabel} · ${attempt.marksObtained}/${attempt.maxMarks} (${attempt.passed ? 'PASSED' : 'FAIL'})`;
      document.getElementById('med-rev-title').textContent = `${attempt.subjectName} — Answer Review`;
      document.getElementById('med-rev-meta').textContent =
        `${attempt.correctCount} Correct · ${attempt.incorrectCount} Incorrect · ${attempt.unansweredCount} Unanswered · ${this._formatMedDate(attempt.submittedAt)}`;

      const filtersEl = document.getElementById('med-rev-filters');
      if (filtersEl) {
        filtersEl.innerHTML = `
          <button type="button" class="med-filter-chip is-active" data-rfilter="all">All (${attempt.totalQuestions})</button>
          <button type="button" class="med-filter-chip" data-rfilter="correct">Correct (${attempt.correctCount})</button>
          <button type="button" class="med-filter-chip" data-rfilter="incorrect">Incorrect (${attempt.incorrectCount})</button>
          <button type="button" class="med-filter-chip" data-rfilter="unanswered">Unanswered (${attempt.unansweredCount})</button>
        `;
      }

      const jumpEl = document.getElementById('med-rev-jump-strip');
      if (jumpEl && Array.isArray(attempt.reviewItems)) {
        jumpEl.innerHTML = attempt.reviewItems
          .map(
            (item, i) =>
              `<button type="button" class="med-rev-jump is-${item.status} diff-${item.difficulty || 'easy'}" data-rjump="${i}" title="Q${i + 1} (${item.difficulty})">${i + 1}</button>`
          )
          .join('');
        jumpEl.querySelectorAll('.med-rev-jump').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.getAttribute('data-rjump'));
            this._medState.reviewFilter = 'all';
            this._renderMedReviewCards();
            const targetCard = document.getElementById(`med-rev-card-${idx}`);
            if (targetCard && typeof targetCard.scrollIntoView === 'function') {
              targetCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          });
        });
      }

      this._renderMedReviewCards();
    }

    _renderMedReviewCards() {
      const attempt = this._medState.reviewAttempt;
      const listEl = document.getElementById('med-rev-list');
      if (!attempt || !listEl) return;

      const exCfg = global.MedicalExamConfig;
      const filter = this._medState.reviewFilter || 'all';
      document.querySelectorAll('#med-rev-filters .med-filter-chip').forEach((b) => {
        b.classList.toggle('is-active', b.getAttribute('data-rfilter') === filter);
      });

      const letters = ['A', 'B', 'C', 'D'];
      const items = (attempt.reviewItems || []).filter((item) =>
        filter === 'all' ? true : item.status === filter
      );

      if (items.length === 0) {
        listEl.innerHTML = `<p class="med-rev-empty">No questions match the "${escHtml(filter)}" filter.</p>`;
        return;
      }

      let lastSectionSeen = null;
      const htmlChunks = [];

      items.forEach((item) => {
        if (attempt.hasSections && item.sectionTitle && item.sectionTitle !== lastSectionSeen) {
          lastSectionSeen = item.sectionTitle;
          htmlChunks.push(`<div class="med-rev-section-banner">${escHtml(item.sectionTitle)}</div>`);
        }

        const dMeta = exCfg ? exCfg.getDifficultyMeta(item.difficulty) : { label: item.difficulty || 'Easy', className: `diff-${item.difficulty || 'easy'}` };
        const statusLabel =
          item.status === 'correct'
            ? '✓ Correct (+2 Marks)'
            : item.status === 'incorrect'
            ? '✕ Incorrect (0 Marks)'
            : '— Not Answered (0 Marks)';
        const formatLabel = item.format === 'fill-blanks' ? 'Fill in the Blanks' : 'MCQ';

        let answerBodyHtml = '';
        let explanationBodyHtml = '';

        if (item.format === 'fill-blanks') {
          const acceptedList = []
            .concat(item.acceptedAlternatives || [])
            .concat(item.acceptedAbbreviations || [])
            .concat(item.spellingVariations || []);
          const uniqueAccepted = Array.from(new Set(acceptedList.filter((x) => x && x.trim())));
          const studentDisplay =
            item.typedAnswer && item.typedAnswer.trim()
              ? escHtml(item.typedAnswer.trim())
              : '<em>Not Answered</em>';

          answerBodyHtml = `
            <div class="med-rev-fib-box">
              <div class="med-rev-fib-row ${item.status === 'correct' ? 'is-right' : item.status === 'incorrect' ? 'is-wrong' : 'is-blank'}">
                <strong>Your Answer:</strong>
                <span>${studentDisplay}</span>
              </div>
              <div class="med-rev-fib-row is-expected">
                <strong>Correct Answer:</strong>
                <span>${escHtml(item.correctAnswer)}</span>
              </div>
              ${
                uniqueAccepted.length > 0
                  ? `<div class="med-rev-fib-variants"><strong>Accepted Alternatives / Abbreviations / Variations:</strong> ${uniqueAccepted.map((v) => `<code>${escHtml(v)}</code>`).join(' ')}</div>`
                  : ''
              }
            </div>
          `;

          explanationBodyHtml = `
            <div class="med-rev-expl-box">
              <div class="med-rev-correct-expl">
                <strong>Detailed Explanation:</strong>
                <p>${escHtml(item.explanation)}</p>
              </div>
            </div>
          `;
        } else {
          const optionsHtml = item.options
            .map((optText, oIdx) => {
              const isCorrect = oIdx === item.correctAnswer;
              const isSelected = oIdx === item.selectedAnswer;
              const cls = [
                'med-rev-opt',
                isCorrect ? 'is-correct-opt' : '',
                isSelected && !isCorrect ? 'is-wrong-picked' : '',
                isSelected && isCorrect ? 'is-correct-picked' : ''
              ]
                .filter(Boolean)
                .join(' ');
              const tags = [];
              if (isSelected) tags.push('<span class="med-rev-tag is-pick">Your Answer</span>');
              if (isCorrect) tags.push('<span class="med-rev-tag is-right">Correct Answer</span>');

              return `
                <div class="${cls}">
                  <span class="med-opt-letter">${letters[oIdx]}</span>
                  <span class="med-opt-text">${escHtml(optText)}</span>
                  <div class="med-rev-tags">${tags.join('')}</div>
                </div>
              `;
            })
            .join('');

          const wrongIndices = [0, 1, 2, 3].filter((oIdx) => oIdx !== item.correctAnswer);
          wrongIndices.sort((a, b) => {
            if (a === item.selectedAnswer) return -1;
            if (b === item.selectedAnswer) return 1;
            return a - b;
          });

          const wrongExplanationsHtml = wrongIndices
            .map((oIdx) => {
              const reason =
                (item.incorrectExplanations && item.incorrectExplanations[oIdx]) ||
                'This option does not match the finding or mechanism asked in this question.';
              const isUserWrong = oIdx === item.selectedAnswer;
              return `
                <li class="${isUserWrong ? 'is-user-wrong-reason' : ''}">
                  <strong>Option ${letters[oIdx]}${isUserWrong ? ' (Your Selection — Why Incorrect)' : ''}:</strong>
                  <span>${escHtml(reason)}</span>
                </li>
              `;
            })
            .join('');

          answerBodyHtml = `<div class="med-rev-options">${optionsHtml}</div>`;
          explanationBodyHtml = `
            <div class="med-rev-expl-box">
              <div class="med-rev-correct-expl">
                <strong>Why Option ${letters[item.correctAnswer]} is Correct:</strong>
                <p>${escHtml(item.explanation)}</p>
              </div>
              <div class="med-rev-wrong-expl">
                <strong>Why the Other Options Are Incorrect:</strong>
                <ul>${wrongExplanationsHtml}</ul>
              </div>
            </div>
          `;
        }

        htmlChunks.push(`
          <article class="med-rev-card is-${escHtml(item.status)}" id="med-rev-card-${item.index}">
            <div class="med-rev-card-head">
              <div class="med-rev-qmeta">
                <span class="med-rev-qnum">Q${item.index + 1}</span>
                <span class="med-type-pill ${item.format === 'fill-blanks' ? 'is-fib' : 'is-mcq'}">${formatLabel}</span>
                <span class="med-diff-pill ${dMeta.className}">${escHtml(dMeta.label)}</span>
                <span class="med-rev-subj">${escHtml(item.subject || attempt.subjectName)} · ${escHtml(item.topic || 'MBBS Concept')}</span>
              </div>
              <span class="med-rev-status-badge is-${escHtml(item.status)}">${statusLabel}</span>
            </div>

            <p class="med-rev-question">${escHtml(item.question)}</p>
            ${answerBodyHtml}
            ${explanationBodyHtml}
          </article>
        `);
      });

      listEl.innerHTML = htmlChunks.join('');
    }

    _renderJournalMedicalSection() {
      const container = document.getElementById('m-j-medical-section');
      if (!container) return;

      if (!this.medicalEngine || !global.MedicalSubjectsConfig) {
        container.innerHTML = '<p class="m-jh-empty">Medical examination records are loading or unavailable.</p>';
        return;
      }

      const cfg = global.MedicalSubjectsConfig;
      const stats = this.medicalEngine.getSummaryStats();
      const jf = this._medState.journalFilter;

      const recentVal = stats.mostRecentAttempt
        ? `${stats.mostRecentAttempt.marksObtained}/${stats.mostRecentAttempt.maxMarks}`
        : '—';
      const recentSub = stats.mostRecentAttempt
        ? `${stats.mostRecentAttempt.subOptionLabel} · ${stats.mostRecentAttempt.subjectName} (${stats.mostRecentAttempt.passed ? 'PASS' : 'FAIL'})`
        : 'No exams submitted yet';

      const subRows = Object.keys(stats.bySubject)
        .filter((sKey) => stats.bySubject[sKey].totalQuestions > 0)
        .map((sKey) => {
          const s = stats.bySubject[sKey];
          return `
            <div class="m-j-med-break-chip">
              <strong>${escHtml(s.label)}</strong>
              <span>${s.correctQuestions}/${s.totalQuestions} Qs Right (${s.accuracyPercent}%) · ${s.examAppearances} Exam${s.examAppearances === 1 ? '' : 's'}</span>
            </div>
          `;
        })
        .join('');

      const diffRows = ['easy', 'medium', 'hard']
        .map((dKey) => {
          const d = stats.byDifficulty[dKey];
          const lbl = dKey.charAt(0).toUpperCase() + dKey.slice(1);
          return `
            <div class="m-j-med-break-chip">
              <strong>${lbl} Questions</strong>
              <span>${d.correct}/${d.total} Correct (${d.accuracyPercent}%) · Wrong: ${d.incorrect} · Blank: ${d.unanswered}</span>
            </div>
          `;
        })
        .join('');

      const yearOpts = cfg
        .getAcademicYears()
        .map((y) => `<option value="${escHtml(y.id)}" ${jf.academicYearId === y.id ? 'selected' : ''}>${escHtml(y.name)}</option>`)
        .join('');

      const subOpts = cfg.SUBJECTS
        .map((s) => `<option value="${escHtml(s.id)}" ${jf.subjectId === s.id ? 'selected' : ''}>${escHtml(s.name)}</option>`)
        .join('');

      const filteredHistory = this.medicalEngine.getHistory(jf);
      const historyHtml =
        filteredHistory.length === 0
          ? `<div class="m-j-med-empty">
               <p>${stats.totalExams === 0 ? 'You have not submitted any MBBS examinations in Hall VIII yet.' : 'No saved examination attempts match these filter criteria.'}</p>
               ${stats.totalExams === 0 ? '<button type="button" class="m-btn m-btn-gold" id="m-j-med-open-hall">Enter Medical Knowledge Hall →</button>' : ''}
             </div>`
          : filteredHistory
              .map((h) => {
                const badgeCls = h.passed ? 'is-pass' : 'is-fail';
                const statusWord = h.passed ? 'PASS' : 'FAIL';
                return `
                  <div class="m-j-med-attempt-card ${badgeCls}">
                    <div class="m-j-med-att-main">
                      <div class="m-j-med-att-top">
                        <span class="m-j-med-pill">${escHtml(h.examTypeLabel || 'MCQ Exam')}</span>
                        <span class="m-j-med-pill">${escHtml(h.subOptionLabel || 'Subject-Wise')}</span>
                        <span class="m-j-med-pill">${escHtml(h.academicYearLabel)}</span>
                        ${h.autoSubmitted ? '<span class="m-j-med-pill is-auto">Auto-Submitted</span>' : ''}
                      </div>
                      <h5>${escHtml(h.subjectName)}</h5>
                      <p class="m-j-med-att-meta">
                        ${escHtml(this._formatMedDate(h.submittedAt))} · Correct ${h.correctCount}/${h.totalQuestions} · Wrong ${h.incorrectCount} · Unanswered ${h.unansweredCount} · Time ${escHtml(this._formatMedDurationLabel(h.timeTakenSeconds))}
                      </p>
                    </div>
                    <div class="m-j-med-att-right">
                      <div class="m-j-med-score">
                        <strong>${h.marksObtained}/${h.maxMarks}</strong>
                        <span class="m-j-med-status ${badgeCls}">${statusWord} (${h.percentage}%)</span>
                      </div>
                      <button type="button" class="m-btn m-btn-ghost m-j-med-rev-btn" data-exam-id="${escHtml(h.examId)}">Review Answers</button>
                    </div>
                  </div>
                `;
              })
              .join('');

      container.innerHTML = `
        <div class="m-j-med-note">
          Independent from Museum Points &amp; Stamps · 50% Passing Threshold Applied to All Formats
        </div>

        <div class="m-j-stats-grid m-j-med-stats">
          <div class="m-j-stat-card">
            <span class="m-j-stat-label">Exams Attempted</span>
            <strong class="m-j-stat-value">${stats.totalExams}</strong>
            <small>MCQ: ${stats.byExamType.mcq.total} · FIB: ${stats.byExamType['fill-blanks'].total} · Combined: ${stats.byExamType.combined.total}</small>
          </div>
          <div class="m-j-stat-card">
            <span class="m-j-stat-label">Passes / Failures</span>
            <strong class="m-j-stat-value">${stats.passedCount} / ${stats.failedCount}</strong>
            <small>Overall Pass Rate: ${stats.passRatePercent}%</small>
          </div>
          <div class="m-j-stat-card">
            <span class="m-j-stat-label">Best &amp; Average Score</span>
            <strong class="m-j-stat-value">${stats.bestPercentage}%</strong>
            <small>Best Attempt: ${escHtml(stats.bestAttemptLabel)} · Avg: ${stats.averagePercentage}%</small>
          </div>
          <div class="m-j-stat-card">
            <span class="m-j-stat-label">Most Recent Exam</span>
            <strong class="m-j-stat-value">${escHtml(recentVal)}</strong>
            <small>${escHtml(recentSub)}</small>
          </div>
        </div>

        <div class="m-j-med-breakdowns">
          <div class="m-j-med-break-group">
            <h5>Difficulty-Wise Cumulative Performance</h5>
            <div class="m-j-med-break-grid">${diffRows}</div>
          </div>
          ${subRows ? `
          <div class="m-j-med-break-group">
            <h5>Subject-Wise Performance Across Attempts</h5>
            <div class="m-j-med-break-grid">${subRows}</div>
          </div>` : ''}
        </div>

        <div class="m-j-med-filters">
          <label>
            <span>Examination Type</span>
            <select id="m-j-med-f-type">
              <option value="all" ${jf.examType === 'all' ? 'selected' : ''}>All Types</option>
              <option value="mcq" ${jf.examType === 'mcq' ? 'selected' : ''}>MCQ Examination</option>
              <option value="fill-blanks" ${jf.examType === 'fill-blanks' ? 'selected' : ''}>Fill in the Blanks</option>
              <option value="combined" ${jf.examType === 'combined' ? 'selected' : ''}>MCQ + Fill in the Blanks</option>
            </select>
          </label>
          <label>
            <span>Scope</span>
            <select id="m-j-med-f-scope">
              <option value="all" ${jf.scope === 'all' ? 'selected' : ''}>All Scopes</option>
              <option value="subject" ${jf.scope === 'subject' ? 'selected' : ''}>Subject-Wise</option>
              <option value="year" ${jf.scope === 'year' ? 'selected' : ''}>Year-Wise</option>
            </select>
          </label>
          <label>
            <span>Academic Year</span>
            <select id="m-j-med-f-year">
              <option value="all" ${jf.academicYearId === 'all' ? 'selected' : ''}>All Years</option>
              ${yearOpts}
            </select>
          </label>
          <label>
            <span>Subject</span>
            <select id="m-j-med-f-subject">
              <option value="all" ${jf.subjectId === 'all' ? 'selected' : ''}>All Subjects</option>
              ${subOpts}
            </select>
          </label>
          <label>
            <span>Outcome</span>
            <select id="m-j-med-f-outcome">
              <option value="all" ${jf.outcome === 'all' ? 'selected' : ''}>All Results</option>
              <option value="pass" ${jf.outcome === 'pass' ? 'selected' : ''}>PASS Only</option>
              <option value="fail" ${jf.outcome === 'fail' ? 'selected' : ''}>FAIL Only</option>
            </select>
          </label>
          <button type="button" class="m-btn m-btn-ghost m-j-med-reset-btn" id="m-j-med-f-reset">Reset</button>
        </div>

        <div class="m-j-med-history-list">${historyHtml}</div>
      `;

      const bindSel = (id, key) => {
        const el = document.getElementById(id);
        if (el) {
          el.addEventListener('change', () => {
            this._medState.journalFilter[key] = el.value;
            this._renderJournalMedicalSection();
          });
        }
      };
      bindSel('m-j-med-f-type', 'examType');
      bindSel('m-j-med-f-scope', 'scope');
      bindSel('m-j-med-f-year', 'academicYearId');
      bindSel('m-j-med-f-subject', 'subjectId');
      bindSel('m-j-med-f-outcome', 'outcome');

      const resetBtn = document.getElementById('m-j-med-f-reset');
      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          this._medState.journalFilter = {
            examType: 'all',
            scope: 'all',
            academicYearId: 'all',
            subjectId: 'all',
            outcome: 'all'
          };
          this._renderJournalMedicalSection();
        });
      }

      const openHallBtn = document.getElementById('m-j-med-open-hall');
      if (openHallBtn) {
        openHallBtn.addEventListener('click', () => this.openMedicalHall());
      }

      container.querySelectorAll('.m-j-med-rev-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const examId = btn.getAttribute('data-exam-id');
          if (examId) this.openMedicalReviewFromJournal(examId);
        });
      });
    }
  }

  global.MuseumUI = MuseumUI;
})(typeof window !== 'undefined' ? window : globalThis);
