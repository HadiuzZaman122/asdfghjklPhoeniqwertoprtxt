/**
 * MUSEUM EXPERIENCE COORDINATOR (`window.MuseumApp`)
 * -----------------------------------------------------------------------------
 * Integrates Three.js world rendering, first-person collision & dual controls,
 * procedural Web Audio, automatic range-based exhibit inspection with cooldowns,
 * reception & exit triggers, local save/resume, and Secret Sanctuary ending.
 */
(function (global) {
  'use strict';

  class MuseumExperience {
    constructor() {
      this.initialized = false;
      this.active = false;
      this.rafId = null;
      this.lastFrameTime = 0;
      this.elapsed = 0;

      this.stateManager = null;
      this.medicalEngine = null;
      this.audio = null;
      this.world = null;
      this.controls = null;
      this.ui = null;

      this.suppressedExhibitIds = new Set();
      this.activeExhibit = null;
      this.triggerCooldownUntil = 0;
      this._sanctuaryAutoOpened = false;
      this._contextActionHandler = null;
      this._pendingResize = null;
    }

    enter() {
      this.active = true;
      const root = document.getElementById('museum-page-root');
      if (!root) return;

      if (!this.initialized) {
        this._initialize(root);
      } else {
        this.world && this.world.resize();
        this._syncStateToWorld();
        if (this.controls) {
          const p = this.stateManager.state.position;
          this.controls.setPosition(p.x, p.z, p.yaw, p.pitch);
          this.controls.setEnabled(!this.ui.hasOpenModal());
        }
        this.audio && this.audio.resume();
      }

      this._startLoop();
    }

    leave() {
      this.active = false;
      this._stopLoop();
      if (this.controls) this.controls.setEnabled(false);
      if (this.audio) this.audio.pause();
      if (this.stateManager && this.stateManager.state.hasStarted) {
        this.stateManager.save();
      }
    }

    _initialize(root) {
      this.initialized = true;
      this.stateManager = new global.MuseumStateManager();
      this.medicalEngine = global.MedicalExamEngine ? new global.MedicalExamEngine() : null;
      this.audio = new global.MuseumAudioEngine();
      this.audio.setSettings({
        muted: this.stateManager.state.soundMuted,
        volume: this.stateManager.state.soundVolume
      });

      this.ui = new global.MuseumUI({
        root,
        stateManager: this.stateManager,
        medicalEngine: this.medicalEngine,
        audio: this.audio,
        callbacks: {
          onReturnToStory: () => {
            this.ui && this.ui.closeModal();
            if (typeof global.showPage === 'function') {
              global.showPage(8);
            }
          },
          onGoToFirstPage: () => {
            this.ui && this.ui.closeModal();
            if (typeof global.showPage === 'function') {
              global.showPage(0);
            }
          },
          onControlModeChanged: (mode) => {
            this.controls && this.controls.setControlMode(mode);
          },
          onJoystickMove: (jx, jy) => {
            this.controls && this.controls.setJoystickInput(jx, jy);
          },
          onClearGuide: () => {
            this.world && this.world.setGuideTarget(null);
          },
          onSelectGuide: (target) => {
            this.world && this.world.setGuideTarget(target);
          },
          getGuideTarget: () => this.world && this.world.guideTarget,
          onContextAction: () => {
            if (this._contextActionHandler) this._contextActionHandler();
          },
          onContinueVisit: () => {
            this.audio.unlock();
            const p = this.stateManager.state.position;
            this.controls.setPosition(p.x, p.z, p.yaw, p.pitch);
            this._syncStateToWorld();
            const z = this.stateManager.state.currentZone;
            if (z === 'sanctuary' && !this.stateManager.state.endingState.slideshowDone) {
              this.controls.setEnabled(false);
              this.ui.openSanctuaryEnding();
            } else if (z === 'reception') {
              this.controls.setEnabled(false);
              this.ui.openEntranceHub();
            } else {
              this.controls.setEnabled(true);
            }
          },
          onConfirmNewVisit: () => {
            this.stateManager.resetVisit(true);
            this.suppressedExhibitIds.clear();
            this._sanctuaryAutoOpened = false;
            this.controls.cancelAutoWalk();
            this.ui.setWalkBanner(null);
            this.ui.syncPointsUI(0);
            const spawn = global.museumLayout.exterior.spawn;
            this.controls.setPosition(spawn.x, spawn.z, spawn.yaw, 0);
            this.world.setGuideTarget(null);
            this.ui.setGuideTarget(null);
            this._syncStateToWorld();
            this.audio.unlock();
            this.controls.setEnabled(true);
            this.ui.showToast('Began a fresh visit at the Museum Forecourt.', 2600);
          },
          onReceptionClosed: () => {
            this.stateManager.markReceptionSeen();
            this.triggerCooldownUntil = performance.now() + 700;
            this.ui.openEntranceHub();
          },
          onGoToHall: (hallId) => {
            this._navigateToHall(hallId);
          },
          onSelectHallQuestion: (question, hallId) => {
            this._navigateToQuestion(question, hallId);
          },
          onGoToEntry: () => {
            this._navigateToEntry();
          },
          onGoToExit: () => {
            this._navigateToExit();
          },
          onCancelAutoWalk: () => {
            this.controls.cancelAutoWalk();
            this.ui.setWalkBanner(null);
            this.controls.setEnabled(true);
          },
          onExhibitClosed: () => {
            if (this.activeExhibit) {
              this.suppressedExhibitIds.add(this.activeExhibit.id);
              this.activeExhibit = null;
            }
            this.triggerCooldownUntil = performance.now() + 650;
            this.controls && this.controls.setEnabled(true);
          },
          onQuizCompleted: (question, exhibit, res) => {
            const stampRes =
              res && Object.prototype.hasOwnProperty.call(res, 'newlyCompletedHalls')
                ? res
                : this.stateManager.markQuizCompleted(question.id);
            this.world.markExhibitState(exhibit.id, true, true);
            this.ui.syncPointsUI(0);

            if (stampRes.newlyCompletedHalls && stampRes.newlyCompletedHalls.length > 0) {
              setTimeout(() => {
                if (this.audio) this.audio.playCue('stamp');
                stampRes.newlyCompletedHalls.forEach((h) => {
                  this.ui.showToast(`${h.badgeSymbol} Hall Stamp Earned: ${h.badgeTitle}`, 3800);
                });
              }, 500);
            }

            if (stampRes.allChallengesJustFinished) {
              setTimeout(() => {
                if (this.audio) this.audio.playCue('unlock');
                this.ui.showToast(
                  '✦ Every Museum Challenge Completed! The Secret Sanctuary awaits whenever you are ready.',
                  4600
                );
              }, 950);
            }
          },
          onQuizSolved: (question, exhibit, res) => {
            const stampRes =
              res && Object.prototype.hasOwnProperty.call(res, 'newlyCompletedHalls')
                ? res
                : this.stateManager.markQuizCompleted(question.id);
            if (!res && this.audio) this.audio.playCue('correct');
            this.world.markExhibitState(exhibit.id, true, true);
            this.ui.syncPointsUI(0);

            if (stampRes.newlyCompletedHalls && stampRes.newlyCompletedHalls.length > 0) {
              setTimeout(() => {
                if (this.audio) this.audio.playCue('stamp');
                stampRes.newlyCompletedHalls.forEach((h) => {
                  this.ui.showToast(`${h.badgeSymbol} Hall Stamp Earned: ${h.badgeTitle}`, 3800);
                });
              }, 500);
            }
          },
          onModalStateChanged: (isOpen) => {
            if (this.controls) {
              this.controls.setEnabled(!isOpen);
            }
          }
        }
      });

      this.ui.setLoading(true, 35);
      this.ui.syncControlModeUI();
      this.ui.syncAudioUI();

      // Verify WebGL availability gracefully
      try {
        if (!this._isWebGLSupported()) {
          throw new Error('WebGL rendering is unavailable on this browser.');
        }

        this.world = new global.MuseumWorld(this.ui.els.viewport);
        this.world.init();
        this.ui.setLoading(true, 80);

        this.controls = new global.MuseumControls({
          world: this.world,
          stateManager: this.stateManager,
          audio: this.audio,
          onInteract: (info) => this._handleInteractInput(info),
          onBlockedHit: (tags) => this._handleCollisionFeedback(tags),
          onStepMove: (pos, zoneChanged) => this._onPlayerMoved(pos, zoneChanged)
        });
        this.controls.bind(this.world.renderer.domElement);

        this._syncStateToWorld();
        this._bindWindowEvents();

        this.ui.setLoading(false, 100);

        if (this.stateManager.hasSavedVisit()) {
          this.controls.setEnabled(false);
          this.ui.openWelcomeBack();
        } else {
          this.controls.setEnabled(true);
        }
      } catch (err) {
        this.ui.showWebGLError(
          'Unable to start the 3D WebGL museum scene (' + (err.message || 'WebGL error') + ').'
        );
      }
    }

    _isWebGLSupported() {
      try {
        const c = document.createElement('canvas');
        return Boolean(
          global.WebGLRenderingContext &&
            (c.getContext('webgl') || c.getContext('experimental-webgl'))
        );
      } catch (err) {
        return false;
      }
    }

    _syncStateToWorld() {
      const s = this.stateManager.state;
      const shouldOpenEntrance = s.enteredMuseum || s.position.z < 9.0;
      this.world.setEntranceOpen(shouldOpenEntrance);
      // Exit is always open so visitors can leave freely at any point
      this.world.setExitUnlocked(true);

      (global.museumExhibits || []).forEach((ex) => {
        const vis = s.visitedExhibits.includes(ex.id);
        const linkedQ = this.stateManager.getQuestionForExhibit(ex);
        const solved = linkedQ ? s.completedQuizIds.includes(linkedQ.id) : false;
        this.world.markExhibitState(ex.id, vis, solved);
      });

      this.controls.setControlMode(s.controlMode);
      const zone = this.stateManager.state.currentZone;
      this.ui.updateZoneLabel(zone);
      this.ui.syncPointsUI(0);
      this.audio.setZone(zone);
      this._sanctuaryAutoOpened = zone === 'sanctuary';
    }

    _bindWindowEvents() {
      const onResize = () => {
        clearTimeout(this._pendingResize);
        this._pendingResize = setTimeout(() => {
          if (this.world && this.active) {
            this.world.resize();
          }
          if (this.ui && this.active) {
            this.ui.handleResize();
          }
        }, 70);
      };
      global.addEventListener('resize', onResize);
      global.addEventListener('orientationchange', onResize);
      if (global.visualViewport) {
        global.visualViewport.addEventListener('resize', onResize);
      }

      // Context loss safety fallback
      if (this.world && this.world.renderer && this.world.renderer.domElement) {
        this.world.renderer.domElement.addEventListener('webglcontextlost', (e) => {
          e.preventDefault();
          this._stopLoop();
          this.ui.showWebGLError('The 3D graphics context was lost. Return or reload to continue.');
        });
      }
    }

    _startLoop() {
      this._stopLoop();
      this.lastFrameTime = performance.now();
      const tick = (now) => {
        if (!this.active) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - this.lastFrameTime) / 1000));
        this.lastFrameTime = now;
        this.elapsed += dt;

        if (this.controls && !this.ui.hasOpenModal()) {
          this.controls.update(dt, now);
        }
        if (this.world) {
          this.world.update(
            dt,
            this.controls ? this.controls.pos : null,
            this.elapsed,
            this.stateManager.state.currentZone
          );
          this.world.render();
          this._evaluateProximityAndContext(now);
        }
        if (this.ui && typeof this.ui.tickMedicalTimer === 'function') {
          this.ui.tickMedicalTimer(now);
        }

        this.rafId = global.requestAnimationFrame(tick);
      };
      this.rafId = global.requestAnimationFrame(tick);
    }

    _stopLoop() {
      if (this.rafId !== null) {
        global.cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    _onPlayerMoved(pos, zoneChanged) {
      const zone = this.stateManager.state.currentZone;
      if (zoneChanged) {
        this.ui.updateZoneLabel(zone);
        this.audio.setZone(zone);

        // First entry across reception triggers docent greeting
        if (zone === 'reception' && !this.stateManager.state.receptionSeen && !this.controls.isAutoWalking()) {
          this.stateManager.markReceptionSeen();
          setTimeout(() => {
            if (this.active && !this.ui.hasOpenModal() && !this.controls.isAutoWalking()) {
              this.controls.setEnabled(false);
              this.ui.openReception();
            }
          }, 350);
        }

        // Stepping manually into Secret Romantic Room launches Sanctuary Finale sequence
        if (zone === 'sanctuary' && !this._sanctuaryAutoOpened && !this.controls.isAutoWalking()) {
          this._sanctuaryAutoOpened = true;
          this.stateManager.markEndingStep('sanctuaryEntered');
          setTimeout(() => {
            if (this.active) {
              this.controls.setEnabled(false);
              this.ui.openSanctuaryEnding();
            }
          }, 650);
        }
      }
    }

    _navigateToEntry() {
      if (!this.controls || !global.MuseumNavigation) return;
      this.audio.unlock();
      this.ui.closeModal();
      this.ui.setContextPrompt(null);
      if (!this.world.entranceOpen) {
        this.world.setEntranceOpen(true);
      }
      const route = global.MuseumNavigation.getPathToEntry(
        this.controls.pos,
        this.stateManager.state.currentZone
      );
      this.ui.setWalkBanner('Walking to Museum Entrance…');
      this.controls.startAutoWalk(route.waypoints, {
        lookYaw: route.lookYaw,
        speed: 9.8,
        onArrive: () => {
          this.ui.setWalkBanner(null);
          this.controls.setEnabled(false);
          this.ui.openEntranceHub();
        }
      });
    }

    _navigateToHall(hallId) {
      if (!this.controls || !global.MuseumNavigation) return;
      const hall = (global.museumHalls || []).find((h) => h.id === hallId);
      if (!hall) return;
      this.audio.unlock();
      this.ui.closeModal();
      this.ui.setContextPrompt(null);
      if (!this.world.entranceOpen) {
        this.world.setEntranceOpen(true);
      }
      const route = global.MuseumNavigation.getPathToHall(
        this.controls.pos,
        this.stateManager.state.currentZone,
        hallId
      );
      this.ui.setWalkBanner(`Walking to ${hall.name}…`);
      this.controls.startAutoWalk(route.waypoints, {
        lookYaw: route.lookYaw,
        speed: 9.8,
        onArrive: () => {
          this.ui.setWalkBanner(null);
          this.stateManager.markStarted();
          if (!this.stateManager.state.visitedHalls.includes(hallId)) {
            this.stateManager.state.visitedHalls.push(hallId);
            this.stateManager.save();
          }
          this.controls.setEnabled(false);
          this.ui.openHallActivity(hallId);
        }
      });
    }

    _navigateToQuestion(question, hallId) {
      if (!this.controls || !global.MuseumNavigation || !question) return;
      const exId = this.stateManager.getExhibitIdForQuestion(question.id) || question.exhibit;
      const exhibit = this.stateManager.getExhibitById(exId);
      if (!exhibit) return;

      this.audio.unlock();
      this.ui.closeModal();
      this.ui.setContextPrompt(null);
      const route = global.MuseumNavigation.getPathToExhibit(
        this.controls.pos,
        this.stateManager.state.currentZone,
        exhibit.id
      );
      this.ui.setWalkBanner(`Walking to ${exhibit.name}…`);
      this.controls.startAutoWalk(route.waypoints, {
        lookYaw: route.lookYaw,
        speed: 8.8,
        onArrive: () => {
          this.ui.setWalkBanner(null);
          this.activeExhibit = exhibit;
          this.suppressedExhibitIds.add(exhibit.id);
          const res = this.stateManager.markExhibitVisited(exhibit.id);
          const solved = this.stateManager.state.completedQuizIds.includes(question.id);
          this.world.markExhibitState(exhibit.id, true, solved);
          if (res.newlyCompletedHalls && res.newlyCompletedHalls.length > 0) {
            if (this.audio) this.audio.playCue('stamp');
          }
          this.controls.setEnabled(false);
          this.ui.openQuizModal(exhibit, question, {
            returnHallId: hallId || exhibit.hallId
          });
        }
      });
    }

    _navigateToExit() {
      if (!this.controls || !global.MuseumNavigation) return;
      this.audio.unlock();
      this.ui.closeModal();
      this.ui.setContextPrompt(null);
      if (!this.world.entranceOpen) {
        this.world.setEntranceOpen(true);
      }
      this.world.setExitUnlocked(true);
      const route = global.MuseumNavigation.getPathToExit(
        this.controls.pos,
        this.stateManager.state.currentZone
      );
      this.ui.setWalkBanner('Walking to the Museum Exit…');
      this.controls.startAutoWalk(route.waypoints, {
        lookYaw: route.lookYaw,
        speed: 10.2,
        onArrive: () => {
          this.ui.setWalkBanner(null);
          this._sanctuaryAutoOpened = true;
          this.stateManager.markEndingStep('sanctuaryEntered');
          this.controls.setEnabled(false);
          this.ui.openSanctuaryEnding();
        }
      });
    }

    _handleCollisionFeedback(tags) {
      if (!tags || tags.length === 0) return;
      if (tags.includes('entranceDoor') && !this.world.entranceOpen) {
        this._enterMuseumDoors();
      }
    }

    _enterMuseumDoors() {
      if (this.world.entranceOpen) return;
      this.audio.unlock();
      this.audio.playCue('door');
      this.world.setEntranceOpen(true);
      this.stateManager.markStarted();
      if (this.controls.pos.z > 8.2) {
        // Gently guide across doorway into reception foyer
        this.controls.setPosition(0, 7.6, 0, 0);
        this.stateManager.updatePosition(0, 2.13, 7.6, 0, 0, false);
        this._onPlayerMoved(this.controls.pos, true);
      }
    }

    _handleInteractInput(info) {
      if (this.ui.hasOpenModal()) return;
      if (info && info.action === 'enter-museum') {
        this._enterMuseumDoors();
        return;
      }
      if (info && info.action === 'reception') {
        this.controls.setEnabled(false);
        this.ui.openReception();
        return;
      }
      if (info && info.action === 'sanctuary-ending') {
        this.controls.setEnabled(false);
        this.ui.openSanctuaryEnding();
        return;
      }
      if (info && info.action === 'open-jigsaw') {
        this.controls.clearTapTarget();
        this.controls.setEnabled(false);
        this.ui.openJigsaw();
        return;
      }
      if (info && info.action === 'open-medical') {
        this.controls.clearTapTarget();
        this.controls.setEnabled(false);
        this.ui.openMedicalHall();
        return;
      }
      if (this._contextActionHandler) {
        this._contextActionHandler();
      }
    }

    _evaluateProximityAndContext(nowMs) {
      if (!this.controls) return;
      const p = this.controls.pos;
      const zone = this.stateManager.state.currentZone;

      // Never trigger intermediate popups while auto-walking along waypoints
      if (this.controls.isAutoWalking()) {
        this.ui.setContextPrompt(null);
        this._contextActionHandler = null;
        return;
      }

      // Update guidance pill cleared cleanly by World
      if (!this.world.guideTarget) {
        this.ui.setGuideTarget(null);
      }

      // 1. Update suppression hysteresis for all exhibits cleanly
      const exhibits = global.museumExhibits || [];
      let nearest = null;
      let nearestDist = Infinity;

      for (let i = 0; i < exhibits.length; i++) {
        const ex = exhibits[i];
        const a = ex.arrangement;
        if (!a) continue;
        const off = a.triggerOffset || { x: 0, z: 0 };
        const tx = a.x + off.x;
        const tz = a.z + off.z;
        const r = a.triggerRadius || 2.5;
        const dist = Math.hypot(p.x - tx, p.z - tz);

        if (this.suppressedExhibitIds.has(ex.id) && dist > r + 0.72) {
          this.suppressedExhibitIds.delete(ex.id);
        }

        if (dist <= r && dist < nearestDist) {
          nearestDist = dist;
          nearest = ex;
        }
      }

      // If any modal is already open, don't auto-open or overwrite context button
      if (this.ui.hasOpenModal()) {
        this.ui.setContextPrompt(null);
        this._contextActionHandler = null;
        return;
      }

      // 2. Priority Context Prompts (Entrance / Receptionist / Sanctuary Keepsake)
      const distEntrance = Math.hypot(p.x - 0, p.z - 9.6);
      if (!this.world.entranceOpen && p.z > 8.6 && distEntrance < 4.5) {
        this.ui.setContextPrompt('Open Doors & Enter Museum');
        this._contextActionHandler = () => this._enterMuseumDoors();
        return;
      }

      const distRec = Math.hypot(p.x - -3.6, p.z - 4.5);
      if (zone === 'reception' && distRec < 3.2) {
        this.ui.setContextPrompt('Speak with Receptionist');
        this._contextActionHandler = () => {
          this.controls.setEnabled(false);
          this.ui.openReception();
        };
        return;
      }

      if (zone === 'sanctuary' && Math.hypot(p.x - 0, p.z - -70.2) < 3.8) {
        this.ui.setContextPrompt('Open Final Keepsake');
        this._contextActionHandler = () => {
          this.controls.setEnabled(false);
          this.ui.openSanctuaryEnding();
        };
        return;
      }

      // Optional Hall 1 Jigsaw Station proximity prompt (manual open, never auto-forced)
      const ps = global.museumLayout && global.museumLayout.puzzleStation;
      if (ps && Math.hypot(p.x - ps.x, p.z - ps.z) <= (ps.triggerRadius || 2.6)) {
        this.ui.setContextPrompt('Open Optional Jigsaw Table');
        this._contextActionHandler = () => {
          this.controls.clearTapTarget();
          this.controls.setEnabled(false);
          this.ui.openJigsaw();
        };
        return;
      }

      // Hall 8 MBBS Examination Desk proximity prompt (manual open, never auto-forced)
      const ms = global.museumLayout && global.museumLayout.medicalStation;
      if (ms && Math.hypot(p.x - ms.x, p.z - ms.z) <= (ms.triggerRadius || 2.9)) {
        this.ui.setContextPrompt('Open MBBS Examination Desk');
        this._contextActionHandler = () => {
          this.controls.clearTapTarget();
          this.controls.setEnabled(false);
          this.ui.openMedicalHall();
        };
        return;
      }

      // 3. Auto-trigger single nearest exhibit OR show manual re-open pill if suppressed
      if (nearest) {
        if (!this.suppressedExhibitIds.has(nearest.id) && nowMs >= this.triggerCooldownUntil) {
          this._openExhibitAndRecord(nearest);
          return;
        }
        this.ui.setContextPrompt(`Inspect: ${nearest.name}`);
        this._contextActionHandler = () => this._openExhibitAndRecord(nearest);
        return;
      }

      this.ui.setContextPrompt(null);
      this._contextActionHandler = null;
    }

    _openExhibitAndRecord(exhibit) {
      this.activeExhibit = exhibit;
      this.controls.clearTapTarget();
      this.controls.setEnabled(false);

      const res = this.stateManager.markExhibitVisited(exhibit.id);
      const q = this.stateManager.getQuestionForExhibit(exhibit);
      const solved = q ? this.stateManager.state.completedQuizIds.includes(q.id) : false;
      this.world.markExhibitState(exhibit.id, true, solved);

      if (res.newlyCompletedHalls && res.newlyCompletedHalls.length > 0) {
        if (this.audio) this.audio.playCue('stamp');
        res.newlyCompletedHalls.forEach((h) => {
          this.ui.showToast(`${h.badgeSymbol} Hall Stamp Earned: ${h.badgeTitle}`, 3800);
        });
      }

      this.ui.openExhibitModal(exhibit);
    }
  }

  global.MuseumApp = new MuseumExperience();
})(typeof window !== 'undefined' ? window : globalThis);
