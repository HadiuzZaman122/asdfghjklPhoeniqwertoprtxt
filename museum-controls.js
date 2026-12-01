/**
 * MUSEUM FIRST-PERSON CONTROLS & COLLISION SYSTEM
 * -----------------------------------------------------------------------------
 * Supports:
 *   - First-person eye-level camera (no player avatar, no sprint)
 *   - Circle vs AABB smooth sliding collision against walls, pillars, & exhibits
 *   - Swipe/drag anywhere on canvas to look around (zero look joystick)
 *   - Mobile Mode A: Virtual Joystick movement
 *   - Mobile Mode B: Tap-to-Move ground navigation (ignores drag swipes)
 *   - Desktop keyboard WASD / Arrow keys + pointer drag look + click interact
 */
(function (global) {
  'use strict';

  const WALK_SPEED = 3.6; // meters/second (comfortable gentle gallery stroll)
  const PLAYER_RADIUS = 0.42;
  const EYE_HEIGHT = 1.68;

  /**
   * Pure 2D circle-vs-AABB sliding collision resolver usable in browser & Node tests.
   */
  function resolveCircleAABBCollision(x, z, radius, colliders) {
    let px = x;
    let pz = z;

    if (!Array.isArray(colliders)) return { x: px, z: pz, hitTags: [] };
    const hitTags = [];

    // Two relaxation passes keep corners & tight doorways butter-smooth
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < colliders.length; i++) {
        const box = colliders[i];
        if (!box || box.active === false) continue;

        const closestX = Math.max(box.minX, Math.min(px, box.maxX));
        const closestZ = Math.max(box.minZ, Math.min(pz, box.maxZ));
        const dx = px - closestX;
        const dz = pz - closestZ;
        const distSq = dx * dx + dz * dz;

        if (distSq < radius * radius) {
          if (box.tag && hitTags.indexOf(box.tag) === -1) {
            hitTags.push(box.tag);
          }

          const dist = Math.sqrt(distSq);
          if (dist > 0.00001) {
            const push = radius - dist;
            px += (dx / dist) * push;
            pz += (dz / dist) * push;
          } else {
            // Center inside AABB: push out along nearest face
            const leftPen = Math.abs(px - box.minX);
            const rightPen = Math.abs(box.maxX - px);
            const topPen = Math.abs(pz - box.minZ);
            const botPen = Math.abs(box.maxZ - pz);
            const m = Math.min(leftPen, rightPen, topPen, botPen);
            if (m === leftPen) px = box.minX - radius;
            else if (m === rightPen) px = box.maxX + radius;
            else if (m === topPen) pz = box.minZ - radius;
            else pz = box.maxZ + radius;
          }
        }
      }
    }

    return { x: px, z: pz, hitTags };
  }

  class MuseumControls {
    constructor({ world, stateManager, audio, onInteract, onBlockedHit, onStepMove }) {
      this.world = world;
      this.stateManager = stateManager;
      this.audio = audio;
      this.onInteract = onInteract || (() => {});
      this.onBlockedHit = onBlockedHit || (() => {});
      this.onStepMove = onStepMove || (() => {});

      const p = stateManager.state.position;
      this.pos = { x: p.x, y: p.y || 1.72, z: p.z, yaw: p.yaw || 0, pitch: p.pitch || 0 };
      this.controlMode = stateManager.state.controlMode || 'joystick';
      this.enabled = false;

      // Inputs
      this.keys = new Set();
      this.joyInput = { x: 0, y: 0 };
      this.tapTarget = null;
      this.autoWalk = null; // { waypoints: [{x,z}], lookYaw, speed, onArrive }
      this._tapStallTimer = 0;

      // Look / Touch tracking
      this._lookPointerId = null;
      this._lastLookX = 0;
      this._lastLookY = 0;
      this._downX = 0;
      this._downY = 0;
      this._downAt = 0;
      this._maxDragDist = 0;

      this._lastSaveAt = 0;
      this._bound = {};
    }

    setPosition(x, z, yaw = 0, pitch = 0) {
      const getElev = global.MuseumStateManager && global.MuseumStateManager.getFloorElevation;
      const floorY = getElev ? getElev(x, z) : 0.45;
      this.pos.x = x;
      this.pos.z = z;
      this.pos.y = floorY + EYE_HEIGHT;
      this.pos.yaw = yaw;
      this.pos.pitch = Math.max(-0.85, Math.min(0.85, pitch));
      this.tapTarget = null;
      this.world.setMoveTargetVisual(0, 0, 0, false);
      this._syncCamera();
    }

    setEnabled(val) {
      this.enabled = Boolean(val);
      if (!this.enabled) {
        this.keys.clear();
        this.joyInput.x = 0;
        this.joyInput.y = 0;
        this._lookPointerId = null;
      }
    }

    setControlMode(mode) {
      this.controlMode = mode === 'tap' ? 'tap' : 'joystick';
      if (this.controlMode !== 'tap') {
        this.clearTapTarget();
      }
    }

    startAutoWalk(waypoints, { lookYaw = 0, speed = 9.2, onArrive } = {}) {
      this.clearTapTarget();
      const list = Array.isArray(waypoints) ? waypoints.map((p) => ({ x: p.x, z: p.z })) : [];
      if (list.length === 0) {
        this.pos.yaw = lookYaw;
        this.pos.pitch = 0;
        this._syncCamera();
        if (onArrive) onArrive();
        return;
      }
      this.autoWalk = {
        waypoints: list,
        lookYaw,
        speed,
        onArrive: onArrive || (() => {})
      };
      this.enabled = true;
    }

    cancelAutoWalk() {
      if (this.autoWalk) {
        this.autoWalk = null;
      }
    }

    isAutoWalking() {
      return Boolean(this.autoWalk);
    }

    setJoystickInput(x, y) {
      this.joyInput.x = Math.max(-1, Math.min(1, x));
      this.joyInput.y = Math.max(-1, Math.min(1, y));
      if (Math.hypot(this.joyInput.x, this.joyInput.y) > 0.12) {
        this.clearTapTarget();
        this.cancelAutoWalk();
      }
    }

    clearTapTarget() {
      this.tapTarget = null;
      this._tapStallTimer = 0;
      this.world.setMoveTargetVisual(0, 0, 0, false);
    }

    bind(domElement) {
      this.domElement = domElement;

      this._bound.keyDown = (e) => {
        if (!this.enabled) return;
        const code = e.code;
        if (
          code === 'KeyW' ||
          code === 'KeyA' ||
          code === 'KeyS' ||
          code === 'KeyD' ||
          code === 'ArrowUp' ||
          code === 'ArrowDown' ||
          code === 'ArrowLeft' ||
          code === 'ArrowRight'
        ) {
          this.keys.add(code);
          this.clearTapTarget();
          this.cancelAutoWalk();
          if (this.audio) this.audio.unlock();
        } else if (code === 'KeyE' || code === 'Enter') {
          this.onInteract({ type: 'key' });
        }
      };

      this._bound.keyUp = (e) => {
        this.keys.delete(e.code);
      };

      this._bound.pointerDown = (e) => {
        if (!this.enabled) return;
        if (this._lookPointerId !== null) return;
        // Only handle primary canvas touches
        if (e.target !== this.domElement) return;
        if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;

        if (this.audio) this.audio.unlock();

        this._lookPointerId = e.pointerId !== undefined ? e.pointerId : 'mouse';
        this._lastLookX = e.clientX;
        this._lastLookY = e.clientY;
        this._downX = e.clientX;
        this._downY = e.clientY;
        this._downAt = performance.now();
        this._maxDragDist = 0;

        if (this.domElement.setPointerCapture && e.pointerId !== undefined) {
          try {
            this.domElement.setPointerCapture(e.pointerId);
          } catch (err) { }
        }
      };

      this._bound.pointerMove = (e) => {
        if (!this.enabled) return;
        const pid = e.pointerId !== undefined ? e.pointerId : 'mouse';
        if (this._lookPointerId !== pid) return;

        const dx = e.clientX - this._lastLookX;
        const dy = e.clientY - this._lastLookY;
        this._lastLookX = e.clientX;
        this._lastLookY = e.clientY;

        const dragDist = Math.hypot(e.clientX - this._downX, e.clientY - this._downY);
        if (dragDist > this._maxDragDist) this._maxDragDist = dragDist;

        const sens = e.pointerType === 'touch' ? 0.004 : 0.003;
        this.pos.yaw -= dx * sens;
        this.pos.pitch = Math.max(-0.82, Math.min(0.82, this.pos.pitch - dy * sens));
        this._syncCamera();
      };

      this._bound.pointerUp = (e) => {
        const pid = e.pointerId !== undefined ? e.pointerId : 'mouse';
        if (this._lookPointerId !== pid) return;
        this._lookPointerId = null;

        if (!this.enabled) return;
        const elapsed = performance.now() - this._downAt;
        if (this._maxDragDist < 10 && elapsed < 420) {
          this._handleCanvasTap(e.clientX, e.clientY);
        }
      };

      this._bound.blur = () => {
        this.keys.clear();
        this._lookPointerId = null;
      };

      global.addEventListener('keydown', this._bound.keyDown);
      global.addEventListener('keyup', this._bound.keyUp);
      global.addEventListener('blur', this._bound.blur);
      domElement.addEventListener('pointerdown', this._bound.pointerDown);
      domElement.addEventListener('pointermove', this._bound.pointerMove);
      domElement.addEventListener('pointerup', this._bound.pointerUp);
      domElement.addEventListener('pointercancel', this._bound.pointerUp);

      this._syncCamera();
    }

    unbind() {
      if (this._bound.keyDown) {
        global.removeEventListener('keydown', this._bound.keyDown);
        global.removeEventListener('keyup', this._bound.keyUp);
        global.removeEventListener('blur', this._bound.blur);
      }
      if (this.domElement && this._bound.pointerDown) {
        this.domElement.removeEventListener('pointerdown', this._bound.pointerDown);
        this.domElement.removeEventListener('pointermove', this._bound.pointerMove);
        this.domElement.removeEventListener('pointerup', this._bound.pointerUp);
        this.domElement.removeEventListener('pointercancel', this._bound.pointerUp);
      }
      this._bound = {};
    }

    _handleCanvasTap(clientX, clientY) {
      const THREE = global.THREE;
      if (!THREE || !this.world || !this.world.camera || !this.domElement) return;

      const rect = this.domElement.getBoundingClientRect();
      const ndc = new THREE.Vector2(
        ((clientX - rect.left) / rect.width) * 2 - 1,
        -((clientY - rect.top) / rect.height) * 2 + 1
      );

      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(ndc, this.world.camera);

      // 1. Check direct interactive 3D props (doors, reception desk/docent, sanctum folio)
      if (this.world.interactiveObjects && this.world.interactiveObjects.length > 0) {
        const hits = raycaster.intersectObjects(this.world.interactiveObjects, false);
        if (hits.length > 0 && hits[0].distance < 9.0) {
          const action = hits[0].object.userData && hits[0].object.userData.interactAction;
          if (action) {
            this.onInteract({ type: 'object', action });
            return;
          }
        }
      }

      // 2. If in Tap-to-Move mode, project tap onto floor plane (respecting wall occlusion)
      if (this.controlMode === 'tap') {
        const dir = raycaster.ray.direction;
        const orig = raycaster.ray.origin;
        if (dir.y >= -0.02) return; // Tapped sky / ceiling

        const getElev = global.MuseumStateManager && global.MuseumStateManager.getFloorElevation;
        const estElev = getElev ? getElev(this.pos.x, this.pos.z) : 0.45;
        let t = (estElev - orig.y) / dir.y;
        if (t <= 0.3 || t > 26) return;

        // Occlude against physical walls so tapping another room's wall stops in front of it
        if (this.world.blockingWalls && this.world.blockingWalls.length > 0) {
          const wallHits = raycaster.intersectObjects(this.world.blockingWalls, false);
          if (wallHits.length > 0 && wallHits[0].distance < t) {
            t = Math.max(0.45, wallHits[0].distance - 0.55);
          }
        }

        let tx = orig.x + dir.x * t;
        let tz = orig.z + dir.z * t;

        // Clamp within general museum estate envelope
        tx = Math.max(-25.3, Math.min(25.3, tx));
        tz = Math.max(-78.0, Math.min(26.5, tz));

        const resolved = resolveCircleAABBCollision(tx, tz, PLAYER_RADIUS, this.world.colliders);
        this.tapTarget = { x: resolved.x, z: resolved.z };
        this._tapStallTimer = 0;

        const targetFloor = getElev ? getElev(resolved.x, resolved.z) : 0.45;
        this.world.setMoveTargetVisual(resolved.x, targetFloor, resolved.z, true);
      }
    }

    update(dt, nowMs) {
      if (!this.enabled) return;

      let moveForward = 0;
      let moveRight = 0;

      // Keyboard movement
      if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) moveForward += 1;
      if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) moveForward -= 1;
      if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) moveRight += 1;
      if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) moveRight -= 1;

      // Virtual joystick movement (when joystick active)
      if (Math.hypot(this.joyInput.x, this.joyInput.y) > 0.08) {
        moveRight += this.joyInput.x;
        moveForward += -this.joyInput.y; // up on screen = -y -> walk forward
      }

      let vx = 0;
      let vz = 0;
      let walkSpeed = WALK_SPEED;

      if (Math.abs(moveForward) > 0.01 || Math.abs(moveRight) > 0.01) {
        this.cancelAutoWalk();
        const len = Math.hypot(moveForward, moveRight);
        const nf = moveForward / Math.max(1, len);
        const nr = moveRight / Math.max(1, len);

        const sinY = Math.sin(this.pos.yaw);
        const cosY = Math.cos(this.pos.yaw);
        vx = (-sinY * nf + cosY * nr) * WALK_SPEED;
        vz = (-cosY * nf - sinY * nr) * WALK_SPEED;
      } else if (this.autoWalk) {
        const aw = this.autoWalk;
        while (
          aw.waypoints.length > 0 &&
          Math.hypot(aw.waypoints[0].x - this.pos.x, aw.waypoints[0].z - this.pos.z) < 0.28
        ) {
          aw.waypoints.shift();
        }

        if (aw.waypoints.length === 0) {
          this.pos.yaw = aw.lookYaw;
          this.pos.pitch = -0.05;
          this.autoWalk = null;
          this.stateManager.updatePosition(
            this.pos.x,
            this.pos.y,
            this.pos.z,
            this.pos.yaw,
            this.pos.pitch,
            false
          );
          this._syncCamera();
          aw.onArrive();
          return;
        }

        const nextPt = aw.waypoints[0];
        const dx = nextPt.x - this.pos.x;
        const dz = nextPt.z - this.pos.z;
        const dist = Math.hypot(dx, dz);
        walkSpeed = aw.speed || 9.2;
        const maxStep = Math.min(walkSpeed, dist / Math.max(dt, 0.001));
        vx = (dx / dist) * maxStep;
        vz = (dz / dist) * maxStep;

        // Smoothly turn camera toward walk heading
        const desiredYaw = Math.atan2(-dx, -dz);
        const deltaYaw = Math.atan2(Math.sin(desiredYaw - this.pos.yaw), Math.cos(desiredYaw - this.pos.yaw));
        this.pos.yaw += deltaYaw * Math.min(1, dt * 8.5);
        this.pos.pitch += (0 - this.pos.pitch) * Math.min(1, dt * 6);
      } else if (this.tapTarget && this.controlMode === 'tap') {
        const dx = this.tapTarget.x - this.pos.x;
        const dz = this.tapTarget.z - this.pos.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 0.32) {
          this.clearTapTarget();
        } else {
          vx = (dx / dist) * WALK_SPEED;
          vz = (dz / dist) * WALK_SPEED;
        }
      }

      if (Math.abs(vx) > 0.001 || Math.abs(vz) > 0.001) {
        const prevX = this.pos.x;
        const prevZ = this.pos.z;
        const stepX = this.pos.x + vx * dt;
        const stepZ = this.pos.z + vz * dt;

        const res = resolveCircleAABBCollision(
          stepX,
          stepZ,
          PLAYER_RADIUS,
          this.world.colliders
        );
        this.pos.x = res.x;
        this.pos.z = res.z;

        const getElev = global.MuseumStateManager && global.MuseumStateManager.getFloorElevation;
        const floorY = getElev ? getElev(this.pos.x, this.pos.z) : 0.45;
        this.pos.y = floorY + EYE_HEIGHT;

        if (res.hitTags && res.hitTags.length > 0) {
          this.onBlockedHit(res.hitTags);
        }

        const movedDist = Math.hypot(this.pos.x - prevX, this.pos.z - prevZ);
        if (movedDist > 0.012) {
          this.stateManager.markStarted();
          const zoneChanged = this.stateManager.updatePosition(
            this.pos.x,
            this.pos.y,
            this.pos.z,
            this.pos.yaw,
            this.pos.pitch,
            true
          );
          if (this.audio) {
            this.audio.playFootstep(this.stateManager.state.currentZone);
          }
          this.onStepMove(this.pos, zoneChanged);
          this._tapStallTimer = 0;

          if (nowMs - this._lastSaveAt > 1200) {
            this.stateManager.save();
            this._lastSaveAt = nowMs;
          }
        } else if (this.tapTarget) {
          this._tapStallTimer += dt;
          if (this._tapStallTimer > 0.55) {
            this.clearTapTarget();
          }
        }
      } else if (nowMs - this._lastSaveAt > 2500) {
        this.stateManager.updatePosition(
          this.pos.x,
          this.pos.y,
          this.pos.z,
          this.pos.yaw,
          this.pos.pitch,
          false
        );
        this._lastSaveAt = nowMs;
      }

      this._syncCamera();
    }

    _syncCamera() {
      if (!this.world || !this.world.camera) return;
      this.world.camera.position.set(this.pos.x, this.pos.y, this.pos.z);
      this.world.camera.rotation.y = this.pos.yaw;
      this.world.camera.rotation.x = this.pos.pitch;
    }
  }

  global.resolveCircleAABBCollision = resolveCircleAABBCollision;
  global.MuseumControls = MuseumControls;
})(typeof window !== 'undefined' ? window : globalThis);
