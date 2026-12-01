/**
 * MUSEUM 3D WORLD ENGINE (THREE.JS)
 * -----------------------------------------------------------------------------
 * Builds the connected classical museum complex:
 *   - Grand Museum Exterior (courtyard, steps, fluted columns, pediment, doors)
 *   - Reception Foyer with Desk & Docent ("Welcome, visitor")
 *   - Central Concourse Spine + Side Archways
 *   - Six Distinct Themed Exhibition Halls (accessible in any order)
 *   - Physical Monumental Exit Doors (dynamically locked/unlocked)
 *   - Intimate Secret Romantic Sanctuary behind the Exit
 *   - Lightweight animated distant museum visitors & wayfinder indicator
 */
(function (global) {
  'use strict';

  /**
   * Pure geometry collision builder shared with museum-controls and tests.
   * All coordinates in meters match the 3D meshes built by MuseumWorld.
   */
  function buildMuseumColliders(layout, halls, exhibits) {
    const colliders = [];
    const addBox = (minX, maxX, minZ, maxZ, tag, active = true) => {
      colliders.push({ minX, maxX, minZ, maxZ, tag, active });
    };

    // Exterior Forecourt Perimeters & Facade Wall (z = 9.0)
    addBox(-16.5, -15.4, 8.8, 28.0, 'ext-west');
    addBox(15.4, 16.5, 8.8, 28.0, 'ext-east');
    addBox(-16.5, 16.5, 26.8, 28.0, 'ext-south');
    addBox(-16.5, -2.0, 8.7, 9.3, 'facade-west');
    addBox(2.0, 16.5, 8.7, 9.3, 'facade-east');

    // Dynamic entrance doorway blocker (clears once visitor opens/enters doors)
    addBox(-2.0, 2.0, 8.82, 9.18, 'entranceDoor', true);

    // Exterior Stairway Cheek Walls & Portico Columns
    addBox(-6.3, -5.4, 10.9, 14.5, 'stair-cheek-w');
    addBox(5.4, 6.3, 10.9, 14.5, 'stair-cheek-e');
    [-6.2, -3.7, 3.7, 6.2].forEach((cx, idx) => {
      addBox(cx - 0.42, cx + 0.42, 10.18, 11.02, 'portico-col-' + idx);
    });

    // Reception Foyer (x: -8.5..8.5, z: -2.0..9.0)
    addBox(-8.9, -8.3, -2.4, 9.2, 'rec-west');
    addBox(8.3, 8.9, -2.4, 9.2, 'rec-east');
    addBox(-8.9, -3.2, -2.3, -1.7, 'rec-north-w');
    addBox(3.2, 8.9, -2.3, -1.7, 'rec-north-e');
    // Reception Desk + Receptionist
    addBox(-5.15, -2.05, 3.05, 5.2, 'rec-desk');

    // Central Concourse Dividing Walls (x = -5.4 & x = +5.4)
    // West doorways: [-13.2,-9.4] (H1), [-27.7,-23.9] (H3), [-42.3,-38.5] (H5), [-54.7,-50.9] (H7 Jigsaw)
    // East doorways: [-13.2,-9.4] (H2), [-27.7,-23.9] (H4), [-42.3,-38.5] (H6)
    const concourseWestSegs = [
      [-9.4, -2.0],
      [-23.9, -13.2],
      [-38.5, -27.7],
      [-50.9, -42.3],
      [-59.2, -54.7]
    ];
    concourseWestSegs.forEach(([z0, z1], idx) => {
      addBox(-5.65, -5.15, z0, z1, 'conc-w-' + idx);
    });

    const concourseEastSegs = [
      [-9.4, -2.0],
      [-23.9, -13.2],
      [-38.5, -27.7],
      [-50.9, -42.3],
      [-59.2, -54.7]
    ];
    concourseEastSegs.forEach(([z0, z1], idx) => {
      addBox(5.15, 5.65, z0, z1, 'conc-e-' + idx);
    });

    // Concourse Colonnade Columns (kept close to edges & clear of all doorways including Hall 7)
    [-6.5, -16.2, -21.2, -30.5, -35.8, -45.5, -47.8].forEach((cz, idx) => {
      addBox(-4.55, -3.85, cz - 0.35, cz + 0.35, 'conc-col-w-' + idx);
      addBox(3.85, 4.55, cz - 0.35, cz + 0.35, 'conc-col-e-' + idx);
    });

    // Eight Wing Outer & Inter-Hall Dividing Walls
    addBox(-26.3, -25.6, -59.2, -4.1, 'wing-outer-w');
    addBox(25.6, 26.3, -59.2, -4.1, 'wing-outer-e');
    // South boundary walls of Hall 1 & Hall 2 (z = -4.4)
    addBox(-26.2, -5.2, -4.7, -4.1, 'hall1-south');
    addBox(5.2, 26.2, -4.7, -4.1, 'hall2-south');

    // Row 1 / Row 2 Dividing Wall (z = -18.5) with West/East Arches at x = [-17.4,-13.8] & [13.8,17.4]
    addBox(-26.2, -17.4, -18.8, -18.2, 'div12-w-outer');
    addBox(-13.8, -5.2, -18.8, -18.2, 'div12-w-inner');
    addBox(5.2, 13.8, -18.8, -18.2, 'div12-e-inner');
    addBox(17.4, 26.2, -18.8, -18.2, 'div12-e-outer');

    // Row 2 / Row 3 Dividing Wall (z = -33.1) with West/East Arches
    addBox(-26.2, -17.4, -33.4, -32.8, 'div23-w-outer');
    addBox(-13.8, -5.2, -33.4, -32.8, 'div23-w-inner');
    addBox(5.2, 13.8, -33.4, -32.8, 'div23-e-inner');
    addBox(17.4, 26.2, -33.4, -32.8, 'div23-e-outer');

    // North boundary wall of Hall 5 (separating Hall 5 & Hall 7 Jigsaw Hall), Hall 6 & Hall 7 North Wall
    addBox(-26.2, -5.2, -48.0, -47.4, 'hall5-north');
    addBox(5.2, 26.2, -47.7, -47.1, 'hall6-north');
    addBox(-26.2, -5.2, -59.4, -58.8, 'hall7-north');
    addBox(5.2, 26.2, -59.4, -58.8, 'hall8-north');
    addBox(7.2, 13.8, -48.6, -47.7, 'hall8-books-w');
    addBox(18.2, 24.4, -48.6, -47.7, 'hall8-books-e');

    // North Sanctum Exit Wall (z = -56.0)
    addBox(-5.8, -2.2, -56.3, -55.7, 'sanctum-wall-w');
    addBox(2.2, 5.8, -56.3, -55.7, 'sanctum-wall-e');
    // Museum exit is always accessible at any point in exploration
    addBox(-2.2, 2.2, -56.25, -55.75, 'exitDoor', false);

    // Sanctum Entrance Corridor (x: -2.5..2.5, z: -61.5..-56.0)
    addBox(-2.95, -2.35, -61.8, -55.8, 'sanc-corr-w');
    addBox(2.35, 2.95, -61.8, -55.8, 'sanc-corr-e');

    // Secret Romantic Room Outer Walls (x: -11..11, z: -79..-61.5)
    addBox(-11.4, -2.35, -61.8, -61.2, 'sanc-south-w');
    addBox(2.35, 11.4, -61.8, -61.2, 'sanc-south-e');
    addBox(-11.5, -10.8, -79.4, -61.2, 'sanc-west');
    addBox(10.8, 11.5, -79.4, -61.2, 'sanc-east');
    addBox(-11.5, 11.5, -79.5, -78.8, 'sanc-north');

    // Optional Hall 7 Jigsaw Puzzle Station collider
    if (layout && layout.puzzleStation) {
      const ps = layout.puzzleStation;
      addBox(ps.x - 1.05, ps.x + 1.05, ps.z - 0.72, ps.z + 0.72, 'jigsaw-station');
    }

    // Optional Hall 8 MBBS Medical Examination Lectern collider
    if (layout && layout.medicalStation) {
      const ms = layout.medicalStation;
      addBox(ms.x - 1.05, ms.x + 1.05, ms.z - 0.75, ms.z + 0.75, 'medical-station');
    }

    // Freestanding Exhibit Display Colliders
    if (Array.isArray(exhibits)) {
      exhibits.forEach((ex) => {
        const a = ex.arrangement;
        if (!a) return;
        if (a.type === 'glass-case') {
          addBox(a.x - 0.68, a.x + 0.68, a.z - 0.68, a.z + 0.68, 'ex-' + ex.id);
        } else if (a.type === 'pedestal') {
          addBox(a.x - 0.58, a.x + 0.58, a.z - 0.58, a.z + 0.58, 'ex-' + ex.id);
        } else if (a.type === 'artifact-table') {
          addBox(a.x - 1.05, a.x + 1.05, a.z - 0.72, a.z + 0.72, 'ex-' + ex.id);
        } else if (a.type === 'timeline-panel') {
          addBox(a.x - 0.95, a.x + 0.95, a.z - 0.55, a.z + 0.55, 'ex-' + ex.id);
        }
      });
    }

    return colliders;
  }

  class MuseumWorld {
    constructor(container) {
      this.container = container;
      this.scene = null;
      this.camera = null;
      this.renderer = null;
      this.colliders = [];
      this.exhibitMeshes = new Map();
      this.dynamicArtifacts = [];
      this.visitors = [];
      this.moveTargetMesh = null;
      this.guideArrow = null;
      this.guideTarget = null;
      this.starField = null;
      this.flameMeshes = [];

      // Door states
      this.entranceOpen = false;
      this.entranceAnim = 0;
      this.entranceLeftDoor = null;
      this.entranceRightDoor = null;
      this.exitUnlocked = true;
      this.exitAnim = 0;
      this.exitLeftDoor = null;
      this.exitRightDoor = null;
      this.exitLockOrb = null;
      this.exitLockMat = null;
      this.sanctuaryFolioMesh = null;

      // Interactive raycast targets (entrance doors, receptionist, sanctum folio) & wall raycast list
      this.interactiveObjects = [];
      this.blockingWalls = [];
      this._svgCache = new Map();
      this._materialsToDispose = [];
      this._geometriesToDispose = [];
      this._texturesToDispose = [];
    }

    init() {
      const THREE = global.THREE;
      if (!THREE) {
        throw new Error('Three.js library is not loaded.');
      }

      this.scene = new THREE.Scene();
      this.scene.background = new THREE.Color('#1c1614');
      this.scene.fog = new THREE.FogExp2('#1c1614', 0.017);

      const width = Math.max(1, this.container.clientWidth || global.innerWidth);
      const height = Math.max(1, this.container.clientHeight || global.innerHeight);

      this.camera = new THREE.PerspectiveCamera(62, width / height, 0.1, 130);
      this.camera.rotation.order = 'YXZ';

      this.renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance'
      });
      this.renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 2));
      this.renderer.setSize(width, height);
      this.renderer.outputEncoding = THREE.sRGBEncoding;
      this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
      this.renderer.toneMappingExposure = 1.08;

      this.container.innerHTML = '';
      this.renderer.domElement.className = 'museum-webgl-canvas';
      this.container.appendChild(this.renderer.domElement);

      this.colliders = buildMuseumColliders(
        global.museumLayout,
        global.museumHalls,
        global.museumExhibits
      );

      this._setupLights();
      this._buildExterior();
      this._buildReception();
      this._buildConcourse();
      this._buildHalls();
      this._buildExhibits();
      this._buildExitPortal();
      this._buildSanctuary();
      this._buildDistantVisitors();
      this._buildHelpers();
    }

    resize(width, height) {
      if (!this.renderer || !this.camera) return;
      const w = Math.max(1, width || this.container.clientWidth || global.innerWidth);
      const h = Math.max(1, height || this.container.clientHeight || global.innerHeight);
      const portrait = h > w;
      this.camera.fov = portrait ? 70 : 60;
      this.camera.aspect = w / h;
      this.camera.updateProjectionMatrix();
      this.renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 2));
      this.renderer.setSize(w, h);
    }

    render() {
      if (this.renderer && this.scene && this.camera) {
        this.renderer.render(this.scene, this.camera);
      }
    }

    update(dt, playerPos, elapsed, zone) {
      // Smoothly animate entrance doors when opened
      const targetEntrance = this.entranceOpen ? 1 : 0;
      if (Math.abs(this.entranceAnim - targetEntrance) > 0.002) {
        this.entranceAnim += (targetEntrance - this.entranceAnim) * Math.min(1, dt * 4.5);
        if (this.entranceLeftDoor) this.entranceLeftDoor.rotation.y = this.entranceAnim * 1.45;
        if (this.entranceRightDoor) this.entranceRightDoor.rotation.y = -this.entranceAnim * 1.45;
      }

      // Smoothly animate Exit Doors when unlocked and player approaches
      const nearExit = playerPos && playerPos.z < -47 && playerPos.x > -4.5 && playerPos.x < 4.5;
      const targetExitOpen = this.exitUnlocked && (nearExit || playerPos.z < -56) ? 1 : 0;
      if (Math.abs(this.exitAnim - targetExitOpen) > 0.002) {
        this.exitAnim += (targetExitOpen - this.exitAnim) * Math.min(1, dt * 3.5);
        if (this.exitLeftDoor) this.exitLeftDoor.rotation.y = -this.exitAnim * 1.48;
        if (this.exitRightDoor) this.exitRightDoor.rotation.y = this.exitAnim * 1.48;
      }

      if (this.exitLockOrb) {
        this.exitLockOrb.rotation.y += dt * 0.9;
        this.exitLockOrb.position.y = 2.5 + Math.sin(elapsed * 2.1) * 0.08;
      }

      // Gently animate display case artifacts (compass needle, knot, locket, etc.)
      for (let i = 0; i < this.dynamicArtifacts.length; i++) {
        this.dynamicArtifacts[i].rotation.y += dt * 0.42;
      }

      // Gentle candle flame shimmer in Sanctuary & Hall 6
      for (let i = 0; i < this.flameMeshes.length; i++) {
        const f = this.flameMeshes[i];
        const flicker = 0.92 + Math.sin(elapsed * 6.5 + i * 1.7) * 0.1;
        f.scale.set(flicker, 0.95 + Math.cos(elapsed * 5.2 + i) * 0.12, flicker);
      }

      if (this.starField) {
        this.starField.rotation.y += dt * 0.015;
      }

      if (this.sanctuaryFolioMesh) {
        this.sanctuaryFolioMesh.position.y = 1.68 + Math.sin(elapsed * 1.9) * 0.06;
        this.sanctuaryFolioMesh.rotation.y = Math.sin(elapsed * 0.6) * 0.15;
      }

      // Update distant strolling museum visitors
      this._updateDistantVisitors(dt, elapsed);

      // Update subtle fog & backdrop mood based on current zone
      if (this.scene && this.scene.fog) {
        const THREE = global.THREE;
        let targetBg = '#1f1815';
        if (zone === 'exterior') targetBg = '#202636';
        else if (zone === 'sanctuary') targetBg = '#110912';
        else {
          const hall = (global.museumHalls || []).find((h) => h.id === zone);
          if (hall && hall.theme && hall.theme.fogHex) targetBg = hall.theme.fogHex;
        }
        const tc = new THREE.Color(targetBg);
        this.scene.fog.color.lerp(tc, Math.min(1, dt * 2.5));
        this.scene.background.lerp(tc, Math.min(1, dt * 2.5));
      }

      // Update floating directional guide arrow near visitor when waypoint selected
      if (this.guideArrow && playerPos && this.guideTarget) {
        this.guideArrow.visible = true;
        const dx = this.guideTarget.x - playerPos.x;
        const dz = this.guideTarget.z - playerPos.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 2.2) {
          this.guideTarget = null;
          this.guideArrow.visible = false;
        } else {
          const yawToTarget = Math.atan2(dx, dz);
          const camForwardX = -Math.sin(playerPos.yaw);
          const camForwardZ = -Math.cos(playerPos.yaw);
          this.guideArrow.position.set(
            playerPos.x + camForwardX * 1.9,
            playerPos.y - 0.58 + Math.sin(elapsed * 3.2) * 0.04,
            playerPos.z + camForwardZ * 1.9
          );
          this.guideArrow.rotation.y = yawToTarget;
        }
      } else if (this.guideArrow) {
        this.guideArrow.visible = false;
      }
    }

    setEntranceOpen(open) {
      this.entranceOpen = Boolean(open);
      const col = this.colliders.find((c) => c.tag === 'entranceDoor');
      if (col) col.active = !this.entranceOpen;
    }

    setExitUnlocked() {
      this.exitUnlocked = true;
      const col = this.colliders.find((c) => c.tag === 'exitDoor');
      if (col) col.active = false;
      if (this.exitLockMat) {
        this.exitLockMat.color.set('#ffe08a');
        this.exitLockMat.emissive.set('#d9a441');
      }
    }

    setMoveTargetVisual(x, y, z, active) {
      if (!this.moveTargetMesh) return;
      this.moveTargetMesh.visible = Boolean(active);
      if (active) {
        this.moveTargetMesh.position.set(x, y + 0.03, z);
      }
    }

    setGuideTarget(target) {
      this.guideTarget = target ? { x: target.x, z: target.z, label: target.label } : null;
    }

    markExhibitState(exhibitId, visited, completed) {
      const entry = this.exhibitMeshes.get(exhibitId);
      if (!entry || !entry.beaconMat) return;
      if (completed) {
        entry.beaconMat.color.set('#7be0a0');
        entry.beaconMat.emissive.set('#2c8c50');
      } else if (visited) {
        entry.beaconMat.color.set('#e5c16c');
        entry.beaconMat.emissive.set('#96732a');
      } else {
        entry.beaconMat.color.set('#ffffff');
        entry.beaconMat.emissive.set('#b8903e');
      }
    }

    // -------------------------------------------------------------------------
    // HELPERS FOR PROCEDURAL TEXTURES & GEOMETRIES
    // -------------------------------------------------------------------------
    _trackTex(t) {
      this._texturesToDispose.push(t);
      return t;
    }

    _makeMat(params) {
      const m = new global.THREE.MeshStandardMaterial(params);
      this._materialsToDispose.push(m);
      return m;
    }

    _makeGeo(g) {
      this._geometriesToDispose.push(g);
      return g;
    }

    _createStoneFloorTexture(primaryHex, secondaryHex, scale = 4) {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = primaryHex;
      ctx.fillRect(0, 0, 512, 512);

      // Subtle classical diamond / tile veining
      ctx.fillStyle = secondaryHex;
      const half = 256;
      ctx.globalAlpha = 0.28;
      ctx.fillRect(0, 0, half, half);
      ctx.fillRect(half, half, half, half);
      ctx.globalAlpha = 0.14;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.strokeRect(4, 4, half - 8, half - 8);
      ctx.strokeRect(half + 4, half + 4, half - 8, half - 8);

      // Delicate marble veins
      ctx.globalAlpha = 0.08;
      ctx.strokeStyle = '#635340';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 18; i++) {
        ctx.beginPath();
        const x0 = Math.random() * 512;
        const y0 = Math.random() * 512;
        ctx.moveTo(x0, y0);
        ctx.bezierCurveTo(
          x0 + 80,
          y0 + 30,
          x0 + 130,
          y0 - 40,
          x0 + 220,
          y0 + 15
        );
        ctx.stroke();
      }

      const tex = new global.THREE.CanvasTexture(canvas);
      tex.wrapS = global.THREE.RepeatWrapping;
      tex.wrapT = global.THREE.RepeatWrapping;
      tex.repeat.set(scale, scale);
      tex.encoding = global.THREE.sRGBEncoding;
      return this._trackTex(tex);
    }

    _createSignTexture(title, subtitle, bg = '#241a15', border = '#d4af63', text = '#f7ebd2') {
      const canvas = document.createElement('canvas');
      canvas.width = 768;
      canvas.height = 192;
      const ctx = canvas.getContext('2d');

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = border;
      ctx.lineWidth = 8;
      ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);
      ctx.lineWidth = 2;
      ctx.strokeRect(22, 22, canvas.width - 44, canvas.height - 44);

      ctx.textAlign = 'center';
      ctx.fillStyle = text;
      ctx.font = 'bold 34px Georgia, serif';
      ctx.fillText(title, canvas.width / 2, subtitle ? 90 : 108);

      if (subtitle) {
        ctx.fillStyle = border;
        ctx.font = '20px Georgia, serif';
        ctx.fillText(subtitle, canvas.width / 2, 134);
      }

      const tex = new global.THREE.CanvasTexture(canvas);
      tex.encoding = global.THREE.sRGBEncoding;
      return this._trackTex(tex);
    }

    _createExhibitTexture(exhibit) {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 384;
      const ctx = canvas.getContext('2d');

      // Immediate warm archival canvas plate so zero frame is ever blank
      const grad = ctx.createLinearGradient(0, 0, 0, 384);
      grad.addColorStop(0, '#efe1c4');
      grad.addColorStop(1, '#baa074');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 384);

      ctx.strokeStyle = '#9c7838';
      ctx.lineWidth = 6;
      ctx.strokeRect(16, 16, 480, 352);

      ctx.fillStyle = '#3c2a19';
      ctx.textAlign = 'center';
      ctx.font = 'bold 24px Georgia, serif';
      ctx.fillText(exhibit.name.slice(0, 28), 256, 185);
      ctx.fillStyle = '#755732';
      ctx.font = '15px Georgia, serif';
      ctx.fillText(exhibit.category, 256, 220);

      const tex = new global.THREE.CanvasTexture(canvas);
      tex.encoding = global.THREE.sRGBEncoding;
      this._trackTex(tex);

      // Load local SVG artwork asynchronously onto the canvas texture
      if (exhibit.image) {
        const img = new Image();
        img.onload = () => {
          try {
            ctx.clearRect(0, 0, 512, 384);
            ctx.drawImage(img, 0, 0, 512, 384);
            // Force a gentle draw test to confirm untainted canvas before marking dirty
            ctx.getImageData(0, 0, 1, 1);
            tex.needsUpdate = true;
          } catch (err) {
            // Tainted under strict file:// policy -> keep procedural canvas artwork cleanly
          }
        };
        img.src = exhibit.image;
      }

      return tex;
    }

    // -------------------------------------------------------------------------
    // SCENE CONSTRUCTION
    // -------------------------------------------------------------------------
    _setupLights() {
      const THREE = global.THREE;
      const hemi = new THREE.HemisphereLight('#fff3dc', '#4a382c', 0.85);
      this.scene.add(hemi);

      const dir = new THREE.DirectionalLight('#ffedd0', 0.55);
      dir.position.set(14, 24, 18);
      this.scene.add(dir);

      // Reception & Concourse pools of warm chandelier light
      const keyPoints = [
        { x: 0, y: 4.8, z: 20.5, color: '#ffd99e', intensity: 1.1, dist: 24 },
        { x: 0, y: 4.8, z: 4.5, color: '#ffe6be', intensity: 1.25, dist: 22 },
        { x: 0, y: 5.0, z: -11.3, color: '#ffecd0', intensity: 1.0, dist: 22 },
        { x: 0, y: 5.0, z: -25.8, color: '#ffecd0', intensity: 1.0, dist: 22 },
        { x: 0, y: 5.0, z: -40.4, color: '#ffecd0', intensity: 1.0, dist: 22 },
        { x: 0, y: 4.8, z: -53.2, color: '#ffdfb0', intensity: 1.2, dist: 16 }
      ];
      keyPoints.forEach((p) => {
        const pt = new THREE.PointLight(p.color, p.intensity, p.dist, 1.5);
        pt.position.set(p.x, p.y, p.z);
        this.scene.add(pt);
      });
    }

    _buildExterior() {
      const THREE = global.THREE;
      const g = new THREE.Group();
      const elev = 0.45;

      // Exterior paved stone plaza
      const plazaMat = this._makeMat({
        map: this._createStoneFloorTexture('#c4b8a6', '#a29584', 8),
        roughness: 0.85
      });
      const plaza = new THREE.Mesh(this._makeGeo(new THREE.PlaneGeometry(36, 22)), plazaMat);
      plaza.rotation.x = -Math.PI / 2;
      plaza.position.set(0, 0, 19);
      g.add(plaza);

      // Decorative stone walkways leading toward steps
      const walkMat = this._makeMat({ color: '#ddd2bf', roughness: 0.75 });
      const walkway = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(5.6, 0.04, 14)), walkMat);
      walkway.position.set(0, 0.02, 20.5);
      g.add(walkway);

      // Grand 5-step stone staircase (z = 14.4 down to portico top at z = 11.2)
      const stepMat = this._makeMat({ color: '#e6dcc9', roughness: 0.65 });
      for (let i = 0; i < 5; i++) {
        const stepH = (elev / 5) * (i + 1);
        const stepZ = 14.1 - i * 0.65;
        const step = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(10.8, stepH, 0.72)), stepMat);
        step.position.set(0, stepH / 2, stepZ);
        g.add(step);
      }

      // Elevated Marble Portico Platform (z = 9.0..11.2)
      const portico = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(16.0, elev, 2.5)), stepMat);
      portico.position.set(0, elev / 2, 10.1);
      g.add(portico);

      // Classical Exterior Limestone Facade around Entrance Portal (z = 9.0)
      const facadeMat = this._makeMat({ color: '#dfd3be', roughness: 0.72 });
      const trimMat = this._makeMat({ color: '#c8a252', metalness: 0.45, roughness: 0.35 });

      const fLeft = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(14, 7.6, 0.6)), facadeMat);
      fLeft.position.set(-9, 3.8, 9.0);
      g.add(fLeft);

      const fRight = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(14, 7.6, 0.6)), facadeMat);
      fRight.position.set(9, 3.8, 9.0);
      g.add(fRight);
      this.blockingWalls.push(fLeft, fRight);

      const fTransom = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(4.2, 3.4, 0.6)), facadeMat);
      fTransom.position.set(0, 5.9, 9.0);
      g.add(fTransom);

      // Classical Entablature & Pediment above Portico Columns
      const beam = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(15.6, 1.15, 3.0)), facadeMat);
      beam.position.set(0, 6.9, 9.9);
      g.add(beam);

      // Pediment Triangle Crown
      const pedGeo = this._makeGeo(new THREE.ConeGeometry(8.1, 2.3, 4));
      const ped = new THREE.Mesh(pedGeo, facadeMat);
      ped.rotation.y = Math.PI / 4;
      ped.scale.set(1.36, 1, 0.36);
      ped.position.set(0, 8.6, 10.0);
      g.add(ped);

      // Museum Name Plaque above Doors & Entablature
      const signMat = this._makeMat({
        map: this._createSignTexture(
          'MUSEUM OF HISTORIES & HEARTS',
          'ESTABLISHED FOR QUIET REFLECTION',
          '#271d16',
          '#d8b468',
          '#faf0dc'
        ),
        roughness: 0.4
      });
      const signMesh = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(7.2, 1.0, 0.14)), signMat);
      signMesh.position.set(0, 6.85, 11.42);
      g.add(signMesh);

      // Fluted Portico Columns (matching collider coordinates)
      const colGeo = this._makeGeo(new THREE.CylinderGeometry(0.36, 0.42, 5.8, 18));
      const baseGeo = this._makeGeo(new THREE.BoxGeometry(0.95, 0.3, 0.95));
      [-6.2, -3.7, 3.7, 6.2].forEach((cx) => {
        const col = new THREE.Mesh(colGeo, facadeMat);
        col.position.set(cx, elev + 2.9, 10.6);
        g.add(col);
        const base = new THREE.Mesh(baseGeo, trimMat);
        base.position.set(cx, elev + 0.15, 10.6);
        g.add(base);
      });

      // Double Carved Oak & Brass Entrance Doors (pivoting inward when opened)
      const doorMat = this._makeMat({ color: '#4d3020', roughness: 0.55 });
      const doorFrameGeo = this._makeGeo(new THREE.BoxGeometry(1.94, 3.7, 0.18));

      const buildLeaf = (hingeX, offsetX) => {
        const pivot = new THREE.Group();
        pivot.position.set(hingeX, elev, 9.0);
        const leaf = new THREE.Mesh(doorFrameGeo, doorMat);
        leaf.position.set(offsetX, 1.85, 0);
        leaf.userData = { interactAction: 'enter-museum' };
        const inset = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(1.4, 2.8, 0.22)), trimMat);
        inset.position.set(offsetX, 1.9, 0);
        inset.userData = { interactAction: 'enter-museum' };
        pivot.add(leaf, inset);
        this.interactiveObjects.push(leaf, inset);
        return pivot;
      };

      this.entranceLeftDoor = buildLeaf(-2.0, 0.97);
      this.entranceRightDoor = buildLeaf(2.0, -0.97);
      g.add(this.entranceLeftDoor, this.entranceRightDoor);

      // Exterior Warm Lantern Columns & Cypress Topiaries flanking the path
      const lanternGlass = this._makeMat({
        color: '#ffe29e',
        emissive: '#ffb84d',
        emissiveIntensity: 0.95
      });
      const postMat = this._makeMat({ color: '#3b332c', metalness: 0.5, roughness: 0.5 });
      const foliageMat = this._makeMat({ color: '#274532', roughness: 0.85 });

      [[-3.8, 16.5], [3.8, 16.5], [-3.8, 22.0], [3.8, 22.0]].forEach(([lx, lz]) => {
        const post = new THREE.Mesh(this._makeGeo(new THREE.CylinderGeometry(0.12, 0.18, 2.4, 10)), postMat);
        post.position.set(lx, 1.2, lz);
        const globe = new THREE.Mesh(this._makeGeo(new THREE.SphereGeometry(0.24, 12, 12)), lanternGlass);
        globe.position.set(lx, 2.52, lz);
        g.add(post, globe);
      });

      [[-7.8, 12.2], [7.8, 12.2]].forEach(([tx, tz]) => {
        const urn = new THREE.Mesh(this._makeGeo(new THREE.CylinderGeometry(0.55, 0.35, 0.75, 14)), facadeMat);
        urn.position.set(tx, 0.38, tz);
        const tree = new THREE.Mesh(this._makeGeo(new THREE.ConeGeometry(0.68, 2.5, 12)), foliageMat);
        tree.position.set(tx, 1.9, tz);
        g.add(urn, tree);
      });

      // Soft star-speckled dusk dome over courtyard
      const skyGeo = this._makeGeo(new THREE.SphereGeometry(62, 24, 16));
      const skyMat = this._makeMat({
        color: '#252d44',
        side: THREE.BackSide,
        roughness: 1
      });
      const skyDome = new THREE.Mesh(skyGeo, skyMat);
      g.add(skyDome);

      this.scene.add(g);
    }

    _buildReception() {
      const THREE = global.THREE;
      const g = new THREE.Group();
      const elev = 0.45;
      const ch = 5.8;

      const floorMat = this._makeMat({
        map: this._createStoneFloorTexture('#f2e6d1', '#b69b75', 6),
        roughness: 0.45
      });
      const floor = new THREE.Mesh(this._makeGeo(new THREE.PlaneGeometry(17.4, 11.4)), floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(0, elev, 3.5);
      g.add(floor);

      const wallMat = this._makeMat({ color: '#ede0c9', roughness: 0.78 });
      const ceilMat = this._makeMat({ color: '#f7efe0', roughness: 0.85 });
      const trimMat = this._makeMat({ color: '#c8a252', metalness: 0.4, roughness: 0.35 });

      const ceil = new THREE.Mesh(this._makeGeo(new THREE.PlaneGeometry(17.4, 11.4)), ceilMat);
      ceil.rotation.x = Math.PI / 2;
      ceil.position.set(0, elev + ch, 3.5);
      g.add(ceil);

      const addWall = (w, h, d, x, y, z, mat = wallMat) => {
        const m = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(w, h, d)), mat);
        m.position.set(x, y, z);
        g.add(m);
        if (h >= 3.5) this.blockingWalls.push(m);
      };

      // West & East Reception Walls
      addWall(0.5, ch, 11.4, -8.6, elev + ch / 2, 3.5);
      addWall(0.5, ch, 11.4, 8.6, elev + ch / 2, 3.5);
      // North Wall with 6.4m Archway into Grand Concourse
      addWall(5.6, ch, 0.55, -5.9, elev + ch / 2, -2.0);
      addWall(5.6, ch, 0.55, 5.9, elev + ch / 2, -2.0);
      addWall(6.8, 1.4, 0.55, 0, elev + ch - 0.7, -2.0);

      // Arch Header Plaque
      const concourseSign = new THREE.Mesh(
        this._makeGeo(new THREE.BoxGeometry(4.4, 0.72, 0.12)),
        this._makeMat({
          map: this._createSignTexture('THE EXHIBITION WINGS', 'EXPLORE THE SIX HALLS IN ANY ORDER'),
          roughness: 0.4
        })
      );
      concourseSign.position.set(0, elev + 4.35, -1.68);
      g.add(concourseSign);

      // Crimson Welcome Carpet Runner down Center Aisle
      const runnerMat = this._makeMat({ color: '#6b1d2a', roughness: 0.9 });
      const runner = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(2.6, 0.02, 10.6)), runnerMat);
      runner.position.set(0, elev + 0.01, 3.5);
      g.add(runner);

      // Curved / Classical Mahogany Reception Desk at (-3.6, 4.5)
      const deskMat = this._makeMat({ color: '#472a1c', roughness: 0.5 });
      const deskTopMat = this._makeMat({ color: '#f5ecda', roughness: 0.35 });
      const deskBase = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(2.8, 1.05, 1.0)), deskMat);
      deskBase.position.set(-3.6, elev + 0.525, 4.5);
      deskBase.userData = { interactAction: 'reception' };
      const deskCounter = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(3.0, 0.09, 1.2)), deskTopMat);
      deskCounter.position.set(-3.6, elev + 1.08, 4.5);
      deskCounter.userData = { interactAction: 'reception' };

      const deskSign = new THREE.Mesh(
        this._makeGeo(new THREE.BoxGeometry(1.75, 0.42, 0.08)),
        this._makeMat({
          map: this._createSignTexture('RECEPTION DESK', 'VISITOR GUIDANCE', '#291a14', '#d4af63'),
          roughness: 0.4
        })
      );
      deskSign.position.set(-3.6, elev + 0.68, 5.05);
      deskSign.userData = { interactAction: 'reception' };
      g.add(deskBase, deskCounter, deskSign);
      this.interactiveObjects.push(deskBase, deskCounter, deskSign);

      // Stylized Docent / Receptionist Standing Behind Desk (z = 3.5 facing +Z toward entrance)
      const docent = this._createHumanFigure('#26323f', '#e7c6a9', '#d4af63');
      docent.position.set(-3.6, elev, 3.5);
      docent.traverse((child) => {
        if (child.isMesh) {
          child.userData = { interactAction: 'reception' };
          this.interactiveObjects.push(child);
        }
      });
      g.add(docent);

      // Reception Overhead Chandelier Ring
      const ring = new THREE.Mesh(this._makeGeo(new THREE.TorusGeometry(1.15, 0.06, 10, 32)), trimMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(0, elev + 4.7, 3.5);
      g.add(ring);

      this.scene.add(g);
    }

    _buildConcourse() {
      const THREE = global.THREE;
      const g = new THREE.Group();
      const elev = 0.45;
      const ch = 6.0;

      const floorMat = this._makeMat({
        map: this._createStoneFloorTexture('#eae0cc', '#cab896', 14),
        roughness: 0.45
      });
      const floor = new THREE.Mesh(this._makeGeo(new THREE.PlaneGeometry(11.4, 54.4)), floorMat);
      floor.rotation.x = -Math.PI / 2;
      floor.position.set(0, elev, -29.0);
      g.add(floor);

      const ceil = new THREE.Mesh(
        this._makeGeo(new THREE.PlaneGeometry(11.4, 54.4)),
        this._makeMat({ color: '#f3ebda', roughness: 0.85 })
      );
      ceil.rotation.x = Math.PI / 2;
      ceil.position.set(0, elev + ch, -29.0);
      g.add(ceil);

      // Crimson carpet runner along central promenade
      const runner = new THREE.Mesh(
        this._makeGeo(new THREE.BoxGeometry(2.4, 0.02, 51.5)),
        this._makeMat({ color: '#691c28', roughness: 0.9 })
      );
      runner.position.set(0, elev + 0.01, -28.0);
      g.add(runner);

      const wallMat = this._makeMat({ color: '#eadcc6', roughness: 0.78 });
      const goldMat = this._makeMat({ color: '#c8a252', metalness: 0.42, roughness: 0.35 });

      // Concourse dividing wall segments matching buildMuseumColliders (with Hall 7 doorway on West)
      const concourseWestSegs = [
        [-9.4, -2.0],
        [-23.9, -13.2],
        [-38.5, -27.7],
        [-50.9, -42.3],
        [-58.8, -54.7]
      ];
      concourseWestSegs.forEach(([z0, z1]) => {
        const len = z1 - z0;
        const midZ = (z0 + z1) / 2;
        const wall = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(0.45, ch, len)), wallMat);
        wall.position.set(-5.4, elev + ch / 2, midZ);
        g.add(wall);
        this.blockingWalls.push(wall);
      });

      const concourseEastSegs = [
        [-9.4, -2.0],
        [-23.9, -13.2],
        [-38.5, -27.7],
        [-50.9, -42.3],
        [-59.0, -54.7]
      ];
      concourseEastSegs.forEach(([z0, z1]) => {
        const len = z1 - z0;
        const midZ = (z0 + z1) / 2;
        const wall = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(0.45, ch, len)), wallMat);
        wall.position.set(5.4, elev + ch / 2, midZ);
        g.add(wall);
        this.blockingWalls.push(wall);
      });

      // Transom beams & Hall Entrance Signage above every Wing Doorway
      const halls = global.museumHalls || [];
      halls.forEach((hall) => {
        const doorZ = hall.concourseDoor.z;
        const doorX = hall.wing === 'west' ? -5.4 : 5.4;
        const transom = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(0.45, 1.5, 4.0)), wallMat);
        transom.position.set(doorX, elev + ch - 0.75, doorZ);
        g.add(transom);

        const plaque = new THREE.Mesh(
          this._makeGeo(new THREE.BoxGeometry(0.1, 0.65, 3.2)),
          this._makeMat({
            map: this._createSignTexture(
              hall.name.toUpperCase(),
              hall.subtitle.toUpperCase(),
              hall.theme.wallColor,
              hall.theme.trimColor,
              hall.wing === 'west' && hall.id === 'hall-1' ? '#3a2b1a' : '#f7ebd2'
            ),
            roughness: 0.45
          })
        );
        // Slightly fix contrast if ivory background
        if (hall.id === 'hall-1' || hall.id === 'hall-4' || hall.id === 'hall-6' || hall.id === 'hall-8') {
          plaque.material.map = this._createSignTexture(
            hall.name.toUpperCase(),
            hall.subtitle.toUpperCase(),
            hall.id === 'hall-8' ? '#193654' : '#2b2016',
            hall.theme.trimColor,
            hall.id === 'hall-8' ? '#f4f7fb' : '#f8efdc'
          );
        }
        plaque.position.set(hall.wing === 'west' ? -5.12 : 5.12, elev + 4.35, doorZ);
        g.add(plaque);
      });

      // Concourse Marble Colonnade Columns
      const colGeo = this._makeGeo(new THREE.CylinderGeometry(0.28, 0.33, ch, 14));
      [-6.5, -16.2, -21.2, -30.5, -35.8, -45.5, -47.8].forEach((cz) => {
        [-4.2, 4.2].forEach((cx) => {
          const col = new THREE.Mesh(colGeo, wallMat);
          col.position.set(cx, elev + ch / 2, cz);
          const cap = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(0.82, 0.25, 0.82)), goldMat);
          cap.position.set(cx, elev + ch - 0.14, cz);
          g.add(col, cap);
        });
      });

      this.scene.add(g);
    }

    _buildHalls() {
      const THREE = global.THREE;
      const elev = 0.45;
      const ch = 5.6;
      const halls = global.museumHalls || [];

      halls.forEach((hall) => {
        const g = new THREE.Group();
        const b = hall.bounds;
        const w = b.maxX - b.minX;
        const d = b.maxZ - b.minZ;
        const cx = (b.minX + b.maxX) / 2;
        const cz = (b.minZ + b.maxZ) / 2;

        // Custom Hall Floor
        const floorMat = this._makeMat({
          map: this._createStoneFloorTexture(hall.theme.floorPrimary, hall.theme.floorSecondary, 6),
          roughness: 0.48
        });
        const floor = new THREE.Mesh(this._makeGeo(new THREE.PlaneGeometry(w + 0.6, d + 0.6)), floorMat);
        floor.rotation.x = -Math.PI / 2;
        floor.position.set(cx, elev, cz);
        g.add(floor);

        // Coffered Ceiling
        const ceil = new THREE.Mesh(
          this._makeGeo(new THREE.PlaneGeometry(w + 0.6, d + 0.6)),
          this._makeMat({ color: hall.theme.ceilingColor, roughness: 0.86 })
        );
        ceil.rotation.x = Math.PI / 2;
        ceil.position.set(cx, elev + ch, cz);
        g.add(ceil);

        // Hall Atmospheric Point Light
        const light = new THREE.PointLight(hall.theme.lightHex, 1.35, 26, 1.35);
        light.position.set(cx, elev + 4.4, cz);
        g.add(light);

        // Outer Wing Wall
        const wallMat = this._makeMat({ color: hall.theme.wallColor, roughness: 0.78 });
        const trimMat = this._makeMat({ color: hall.theme.trimColor, metalness: 0.42, roughness: 0.35 });

        const outerX = hall.wing === 'west' ? -25.9 : 25.9;
        const outerWall = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(0.5, ch, d + 0.6)), wallMat);
        outerWall.position.set(outerX, elev + ch / 2, cz);
        g.add(outerWall);
        this.blockingWalls.push(outerWall);

        // Wainscoting Trim Moldings along Outer Wall
        const dado = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(0.12, 0.14, d)), trimMat);
        dado.position.set(outerX + (hall.wing === 'west' ? 0.27 : -0.27), elev + 1.05, cz);
        g.add(dado);

        // Corner Decorative Pilasters
        const pOffsets = [
          [b.minX + 0.5, b.minZ + 0.5],
          [b.maxX - 0.5, b.minZ + 0.5],
          [b.minX + 0.5, b.maxZ - 0.5],
          [b.maxX - 0.5, b.maxZ - 0.5]
        ];
        const pilGeo = this._makeGeo(new THREE.BoxGeometry(0.55, ch, 0.55));
        pOffsets.forEach(([px, pz]) => {
          const pil = new THREE.Mesh(pilGeo, trimMat);
          pil.position.set(px, elev + ch / 2, pz);
          g.add(pil);
        });

        this.scene.add(g);
      });

      // End Walls (Hall 1/2 South z=-4.4, Hall 5/6 North z=-47.4) & Wing Dividing Walls
      const addSeg = (x0, x1, z, color) => {
        const len = x1 - x0;
        const m = new THREE.Mesh(
          this._makeGeo(new THREE.BoxGeometry(len, ch, 0.55)),
          this._makeMat({ color, roughness: 0.78 })
        );
        m.position.set((x0 + x1) / 2, elev + ch / 2, z);
        this.scene.add(m);
        this.blockingWalls.push(m);
      };

      addSeg(-26.0, -5.2, -4.4, '#f4ebda');
      addSeg(5.2, 26.0, -4.4, '#5c1e2a');
      addSeg(-26.0, -5.2, -47.7, '#222b23');
      addSeg(5.2, 26.0, -47.4, '#fbf5e7');
      addSeg(-26.0, -5.2, -59.0, '#2c221b');
      addSeg(5.2, 26.0, -59.0, '#f5f4ef');

      // Dividing Walls between Row 1/2 (z = -18.5) and Row 2/3 (z = -33.1) with arches
      const dividers = [
        { z: -18.5, wCol: '#4c3224', eCol: '#7b3943' },
        { z: -33.1, wCol: '#293125', eCol: '#d5c6a7' }
      ];
      dividers.forEach((dv) => {
        addSeg(-26.0, -17.4, dv.z, dv.wCol);
        addSeg(-13.8, -5.2, dv.z, dv.wCol);
        addSeg(5.2, 13.8, dv.z, dv.eCol);
        addSeg(17.4, 26.0, dv.z, dv.eCol);
        // Arch transoms over wing doors
        [-15.6, 15.6].forEach((ax) => {
          const tr = new THREE.Mesh(
            this._makeGeo(new THREE.BoxGeometry(3.8, 1.45, 0.55)),
            this._makeMat({ color: ax < 0 ? dv.wCol : dv.eCol, roughness: 0.78 })
          );
          tr.position.set(ax, elev + ch - 0.72, dv.z);
          this.scene.add(tr);
        });
      });
    }

    _buildExhibits() {
      const THREE = global.THREE;
      const elev = 0.45;
      const exhibits = global.museumExhibits || [];

      const brassMat = this._makeMat({ color: '#c8a252', metalness: 0.65, roughness: 0.28 });
      const plinthMat = this._makeMat({ color: '#ded4c2', roughness: 0.55 });
      const darkWoodMat = this._makeMat({ color: '#3b2416', roughness: 0.55 });
      const glassMat = this._makeMat({
        color: '#e6f4f7',
        transparent: true,
        opacity: 0.24,
        roughness: 0.1,
        metalness: 0.15
      });

      exhibits.forEach((ex) => {
        const a = ex.arrangement;
        if (!a) return;
        const grp = new THREE.Group();
        const exTex = this._createExhibitTexture(ex);

        // Status indicator crystal/dot (gold/green once visited/completed)
        const beaconMat = this._makeMat({
          color: '#ffffff',
          emissive: '#b8903e',
          emissiveIntensity: 0.85
        });

        if (a.type === 'frame' || a.type === 'map-panel') {
          const fw = a.width || 2.3;
          const fh = a.height || 1.75;
          grp.position.set(a.x, elev + (a.y || 2.2), a.z);
          grp.rotation.y = a.rotY || 0;

          const backing = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(fw + 0.24, fh + 0.24, 0.08)), brassMat);
          const canvasMesh = new THREE.Mesh(
            this._makeGeo(new THREE.PlaneGeometry(fw, fh)),
            this._makeMat({ map: exTex, roughness: 0.4 })
          );
          canvasMesh.position.z = 0.048;

          const plaque = new THREE.Mesh(
            this._makeGeo(new THREE.BoxGeometry(0.95, 0.22, 0.04)),
            this._makeMat({ color: '#241a13', roughness: 0.4 })
          );
          plaque.position.set(0, -fh / 2 - 0.34, 0.02);

          const beacon = new THREE.Mesh(this._makeGeo(new THREE.SphereGeometry(0.055, 10, 10)), beaconMat);
          beacon.position.set(fw / 2 - 0.06, -fh / 2 - 0.34, 0.05);

          grp.add(backing, canvasMesh, plaque, beacon);
        } else if (a.type === 'glass-case') {
          grp.position.set(a.x, elev, a.z);
          grp.rotation.y = a.rotY || 0;

          const base = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(1.18, 0.96, 1.18)), darkWoodMat);
          base.position.y = 0.48;
          const rim = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(1.22, 0.07, 1.22)), brassMat);
          rim.position.y = 0.96;
          const vitrine = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(1.06, 0.92, 1.06)), glassMat);
          vitrine.position.y = 1.45;
          const cap = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(1.12, 0.06, 1.12)), brassMat);
          cap.position.y = 1.94;

          const artifact = this._buildArtifactMesh(a.artifactKind, brassMat);
          artifact.position.y = 1.38;
          this.dynamicArtifacts.push(artifact);

          const beacon = new THREE.Mesh(this._makeGeo(new THREE.SphereGeometry(0.06, 10, 10)), beaconMat);
          beacon.position.set(0, 2.08, 0);

          grp.add(base, rim, vitrine, cap, artifact, beacon);
        } else if (a.type === 'pedestal') {
          grp.position.set(a.x, elev, a.z);
          grp.rotation.y = a.rotY || 0;

          const plinth = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(0.92, 1.12, 0.92)), plinthMat);
          plinth.position.y = 0.56;
          const collar = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(1.0, 0.08, 1.0)), brassMat);
          collar.position.y = 1.14;

          const artifact = this._buildArtifactMesh(a.artifactKind, brassMat);
          artifact.position.y = 1.56;
          this.dynamicArtifacts.push(artifact);

          const beacon = new THREE.Mesh(this._makeGeo(new THREE.SphereGeometry(0.06, 10, 10)), beaconMat);
          beacon.position.set(0, 2.15, 0);

          grp.add(plinth, collar, artifact, beacon);
        } else if (a.type === 'artifact-table') {
          grp.position.set(a.x, elev, a.z);
          grp.rotation.y = a.rotY || 0;

          const top = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(1.92, 0.1, 1.24)), darkWoodMat);
          top.position.y = 0.9;
          [[-0.82, -0.48], [0.82, -0.48], [-0.82, 0.48], [0.82, 0.48]].forEach(([lx, lz]) => {
            const leg = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(0.1, 0.88, 0.1)), darkWoodMat);
            leg.position.set(lx, 0.44, lz);
            grp.add(leg);
          });
          const plate = new THREE.Mesh(
            this._makeGeo(new THREE.PlaneGeometry(1.45, 0.95)),
            this._makeMat({ map: exTex, roughness: 0.4 })
          );
          plate.rotation.x = -Math.PI / 2;
          plate.position.y = 0.96;

          const artifact = this._buildArtifactMesh(a.artifactKind, brassMat);
          artifact.position.set(0.5, 1.12, 0);
          grp.add(top, plate, artifact);

          const beacon = new THREE.Mesh(this._makeGeo(new THREE.SphereGeometry(0.06, 10, 10)), beaconMat);
          beacon.position.set(0, 1.52, 0);
          grp.add(beacon);
        } else if (a.type === 'timeline-panel') {
          grp.position.set(a.x, elev, a.z);
          grp.rotation.y = a.rotY || 0;

          const stand = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(1.8, 0.9, 0.45)), darkWoodMat);
          stand.position.y = 0.45;
          const board = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(1.9, 1.4, 0.12)), brassMat);
          board.position.y = 1.65;
          const faceF = new THREE.Mesh(
            this._makeGeo(new THREE.PlaneGeometry(1.76, 1.26)),
            this._makeMat({ map: exTex, roughness: 0.4 })
          );
          faceF.position.set(0, 1.65, 0.068);
          const faceB = new THREE.Mesh(
            this._makeGeo(new THREE.PlaneGeometry(1.76, 1.26)),
            this._makeMat({ map: exTex, roughness: 0.4 })
          );
          faceB.rotation.y = Math.PI;
          faceB.position.set(0, 1.65, -0.068);

          const beacon = new THREE.Mesh(this._makeGeo(new THREE.SphereGeometry(0.06, 10, 10)), beaconMat);
          beacon.position.set(0, 2.5, 0);

          grp.add(stand, board, faceF, faceB, beacon);
        }

        this.scene.add(grp);
        this.exhibitMeshes.set(ex.id, { group: grp, beaconMat });
      });

      // Optional Hall 1 Jigsaw Puzzle Activity Station
      const ps = global.museumLayout && global.museumLayout.puzzleStation;
      if (ps) {
        const jg = new THREE.Group();
        jg.position.set(ps.x, elev, ps.z);

        const top = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(1.9, 0.1, 1.24)), darkWoodMat);
        top.position.y = 0.88;
        top.userData = { interactAction: 'open-jigsaw' };
        [[-0.82, -0.48], [0.82, -0.48], [-0.82, 0.48], [0.82, 0.48]].forEach(([lx, lz]) => {
          const leg = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(0.1, 0.86, 0.1)), darkWoodMat);
          leg.position.set(lx, 0.43, lz);
          jg.add(leg);
        });

        const boardTrim = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(1.18, 0.04, 0.88)), brassMat);
        boardTrim.position.y = 0.94;
        boardTrim.userData = { interactAction: 'open-jigsaw' };

        const surface = new THREE.Mesh(
          this._makeGeo(new THREE.PlaneGeometry(1.06, 0.76)),
          this._makeMat({
            map: this._createSignTexture('OPTIONAL JIGSAW TABLE', 'HALL OF FIRSTS · DRAG & SNAP', '#271e17', '#d8b468'),
            roughness: 0.45
          })
        );
        surface.rotation.x = -Math.PI / 2;
        surface.position.y = 0.965;
        surface.userData = { interactAction: 'open-jigsaw' };

        jg.add(top, boardTrim, surface);
        this.interactiveObjects.push(top, boardTrim, surface);
        this.scene.add(jg);
      }

      // Hall 8 MBBS Medical Examination Lectern & Medical Library Bookshelves
      const ms = global.museumLayout && global.museumLayout.medicalStation;
      if (ms) {
        const mg = new THREE.Group();
        mg.position.set(ms.x, elev, ms.z);

        const steelMat = this._makeMat({ color: '#47688a', metalness: 0.45, roughness: 0.32 });
        const ivoryMat = this._makeMat({ color: '#f3f1eb', roughness: 0.48 });

        const basePed = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(1.9, 0.92, 1.24)), darkWoodMat);
        basePed.position.y = 0.46;
        basePed.userData = { interactAction: 'open-medical' };

        const deskRim = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(1.98, 0.08, 1.32)), steelMat);
        deskRim.position.y = 0.96;
        deskRim.userData = { interactAction: 'open-medical' };

        const deskDeck = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(1.48, 0.06, 0.96)), ivoryMat);
        deskDeck.position.y = 1.02;
        deskDeck.userData = { interactAction: 'open-medical' };

        const consoleScreen = new THREE.Mesh(
          this._makeGeo(new THREE.PlaneGeometry(1.36, 0.84)),
          this._makeMat({
            map: this._createSignTexture(
              'MBBS EXAMINATION DESK',
              '4 YEARS · 14 SUBJECTS · 1,341+ MCQs',
              '#142c47',
              '#5a8fc2',
              '#eef5ff'
            ),
            roughness: 0.35
          })
        );
        consoleScreen.rotation.x = -Math.PI / 2;
        consoleScreen.position.y = 1.055;
        consoleScreen.userData = { interactAction: 'open-medical' };

        // Standing upright academic lectern banner post behind console
        const post = new THREE.Mesh(this._makeGeo(new THREE.CylinderGeometry(0.04, 0.05, 0.72, 10)), steelMat);
        post.position.set(0, 1.34, 0.42);
        const crestBoard = new THREE.Mesh(
          this._makeGeo(new THREE.BoxGeometry(1.52, 0.56, 0.08)),
          this._makeMat({
            map: this._createSignTexture(
              'THE MEDICAL KNOWLEDGE HALL',
              'PRESS E OR CLICK TO OPEN EXAMS',
              '#1c3c5c',
              '#79a8d4',
              '#ffffff'
            ),
            roughness: 0.4
          })
        );
        crestBoard.position.set(0, 1.72, 0.42);
        crestBoard.userData = { interactAction: 'open-medical' };

        mg.add(basePed, deskRim, deskDeck, consoleScreen, post, crestBoard);
        this.interactiveObjects.push(basePed, deskRim, deskDeck, consoleScreen, crestBoard);
        this.scene.add(mg);

        // Two Medical Reference Bookshelves along Hall 8 South Wall (z = -48.1)
        const shelfMat = this._makeMat({ color: '#4b3628', roughness: 0.65 });
        const bookPalette = ['#1f4b78', '#7d2932', '#265c4b', '#87662a', '#2c3d55'];
        [10.5, 21.3].forEach((bx) => {
          const shelfGrp = new THREE.Group();
          shelfGrp.position.set(bx, elev, -48.1);
          const backing = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(5.8, 3.1, 0.45)), shelfMat);
          backing.position.y = 1.55;
          shelfGrp.add(backing);
          [0.65, 1.35, 2.05, 2.75].forEach((sy, rowIdx) => {
            const ledge = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(5.9, 0.08, 0.56)), shelfMat);
            ledge.position.y = sy;
            shelfGrp.add(ledge);
            for (let k = -2.5; k <= 2.5; k += 0.34) {
              const colHex = bookPalette[(Math.abs(Math.round(k * 7 + rowIdx * 3))) % bookPalette.length];
              const bh = 0.42 + ((Math.abs(Math.round(k * 11 + rowIdx)) % 4) * 0.04);
              const book = new THREE.Mesh(
                this._makeGeo(new THREE.BoxGeometry(0.24, bh, 0.38)),
                this._makeMat({ color: colHex, roughness: 0.55 })
              );
              book.position.set(k, sy + 0.04 + bh / 2, 0.04);
              shelfGrp.add(book);
            }
          });
          this.scene.add(shelfGrp);
        });
      }
    }

    _buildArtifactMesh(kind, brassMat) {
      const THREE = global.THREE;
      const g = new THREE.Group();
      const rubyMat = this._makeMat({ color: '#9c2c3f', metalness: 0.2, roughness: 0.35 });
      const porcelainMat = this._makeMat({ color: '#fcf8ef', roughness: 0.25 });
      const glowMat = this._makeMat({ color: '#ffd989', emissive: '#ffae3d', emissiveIntensity: 0.8 });

      if (kind === 'infinity-knot') {
        const knot = new THREE.Mesh(
          this._makeGeo(new THREE.TorusKnotGeometry(0.24, 0.065, 72, 12)),
          brassMat
        );
        g.add(knot);
      } else if (kind === 'rose') {
        const bloom = new THREE.Mesh(this._makeGeo(new THREE.DodecahedronGeometry(0.2, 1)), rubyMat);
        bloom.position.y = 0.06;
        const stem = new THREE.Mesh(
          this._makeGeo(new THREE.CylinderGeometry(0.02, 0.025, 0.34, 8)),
          this._makeMat({ color: '#456842', roughness: 0.8 })
        );
        stem.position.y = -0.14;
        g.add(bloom, stem);
      } else if (kind === 'lantern') {
        const cap = new THREE.Mesh(this._makeGeo(new THREE.ConeGeometry(0.22, 0.16, 6)), brassMat);
        cap.position.y = 0.22;
        const core = new THREE.Mesh(this._makeGeo(new THREE.CylinderGeometry(0.14, 0.16, 0.32, 6)), glowMat);
        g.add(cap, core);
      } else if (kind === 'candelabra') {
        [-0.14, 0.14].forEach((cx) => {
          const stick = new THREE.Mesh(this._makeGeo(new THREE.CylinderGeometry(0.035, 0.04, 0.32, 10)), porcelainMat);
          stick.position.set(cx, 0, 0);
          const flame = new THREE.Mesh(this._makeGeo(new THREE.SphereGeometry(0.045, 8, 8)), glowMat);
          flame.position.set(cx, 0.21, 0);
          this.flameMeshes.push(flame);
          g.add(stick, flame);
        });
      } else if (kind === 'teacups') {
        [-0.22, 0.12].forEach((cx) => {
          const cup = new THREE.Mesh(this._makeGeo(new THREE.CylinderGeometry(0.08, 0.055, 0.11, 14)), porcelainMat);
          cup.position.set(cx, 0, 0);
          g.add(cup);
        });
      } else if (kind === 'medical-scope') {
        const medBlueMat = this._makeMat({ color: '#2b5a84', metalness: 0.45, roughness: 0.32 });
        const foot = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(0.28, 0.04, 0.34)), medBlueMat);
        foot.position.y = -0.16;
        const arm = new THREE.Mesh(this._makeGeo(new THREE.CylinderGeometry(0.028, 0.032, 0.3, 10)), brassMat);
        arm.position.set(0, -0.01, -0.06);
        const stage = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(0.2, 0.025, 0.2)), porcelainMat);
        stage.position.set(0, -0.03, 0.04);
        const tube = new THREE.Mesh(this._makeGeo(new THREE.CylinderGeometry(0.038, 0.042, 0.28, 12)), brassMat);
        tube.rotation.x = 0.28;
        tube.position.set(0, 0.14, 0.03);
        const lens = new THREE.Mesh(this._makeGeo(new THREE.SphereGeometry(0.04, 10, 10)), rubyMat);
        lens.position.set(0, 0.02, 0.05);
        g.add(foot, arm, stage, tube, lens);
      } else {
        // Compass / watch / key / locket / melody disc medallion silhouette
        const disc = new THREE.Mesh(this._makeGeo(new THREE.CylinderGeometry(0.24, 0.24, 0.06, 20)), brassMat);
        disc.rotation.x = Math.PI / 3;
        const gem = new THREE.Mesh(this._makeGeo(new THREE.OctahedronGeometry(0.11)), rubyMat);
        gem.position.z = 0.06;
        g.add(disc, gem);
      }

      return g;
    }

    _buildExitPortal() {
      const THREE = global.THREE;
      const g = new THREE.Group();
      const elev = 0.45;
      const ch = 6.0;

      const wallMat = this._makeMat({ color: '#38221e', roughness: 0.7 });
      const goldMat = this._makeMat({ color: '#d4af63', metalness: 0.55, roughness: 0.28 });

      // North Sanctum Wall around Exit Doors (z = -56.0)
      const wL = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(3.4, ch, 0.6)), wallMat);
      wL.position.set(-3.9, elev + ch / 2, -56.0);
      const wR = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(3.4, ch, 0.6)), wallMat);
      wR.position.set(3.9, elev + ch / 2, -56.0);
      const transom = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(4.6, 1.8, 0.6)), wallMat);
      transom.position.set(0, elev + ch - 0.9, -56.0);
      g.add(wL, wR, transom);
      this.blockingWalls.push(wL, wR);

      // Ornate Arch Signage above Sanctum Doors
      const sign = new THREE.Mesh(
        this._makeGeo(new THREE.BoxGeometry(4.0, 0.72, 0.14)),
        this._makeMat({
          map: this._createSignTexture('NORTH SANCTUM EXIT', 'PASS FREELY WHENEVER READY', '#261419', '#d8b468'),
          roughness: 0.35
        })
      );
      sign.position.set(0, elev + 4.45, -55.66);
      g.add(sign);

      // Gilded Bronze Double Exit Doors
      const doorMat = this._makeMat({ color: '#5b3922', roughness: 0.45, metalness: 0.2 });
      const mkExitLeaf = (hingeX, offX) => {
        const p = new THREE.Group();
        p.position.set(hingeX, elev, -56.0);
        const m = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(2.15, 4.1, 0.22)), doorMat);
        m.position.set(offX, 2.05, 0);
        const trim = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(1.7, 3.4, 0.26)), goldMat);
        trim.position.set(offX, 2.05, 0);
        p.add(m, trim);
        return p;
      };
      this.exitLeftDoor = mkExitLeaf(-2.2, 1.075);
      this.exitRightDoor = mkExitLeaf(2.2, -1.075);
      g.add(this.exitLeftDoor, this.exitRightDoor);

      // Floating Radiant Emblem in front of Exit Doors (Exit always open)
      this.exitLockMat = this._makeMat({
        color: '#ffe08a',
        emissive: '#d9a441',
        emissiveIntensity: 0.9,
        metalness: 0.5,
        roughness: 0.25
      });
      this.exitLockOrb = new THREE.Mesh(this._makeGeo(new THREE.OctahedronGeometry(0.28, 0)), this.exitLockMat);
      this.exitLockOrb.position.set(0, elev + 2.1, -55.4);
      g.add(this.exitLockOrb);

      this.scene.add(g);
    }

    _buildSanctuary() {
      const THREE = global.THREE;
      const g = new THREE.Group();
      const elev = 0.45;
      const ch = 7.2;

      // Connecting Sanctuary Corridor (z: -61.5..-56.0)
      const corrWallMat = this._makeMat({ color: '#2b1620', roughness: 0.72 });
      const corrFloorMat = this._makeMat({
        map: this._createStoneFloorTexture('#2c1722', '#4a2535', 4),
        roughness: 0.45
      });

      const corrFloor = new THREE.Mesh(this._makeGeo(new THREE.PlaneGeometry(5.2, 5.8)), corrFloorMat);
      corrFloor.rotation.x = -Math.PI / 2;
      corrFloor.position.set(0, elev, -58.8);
      g.add(corrFloor);

      [-2.65, 2.65].forEach((cx) => {
        const w = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(0.5, 4.4, 5.8)), corrWallMat);
        w.position.set(cx, elev + 2.2, -58.8);
        g.add(w);
      });
      const corrCeil = new THREE.Mesh(this._makeGeo(new THREE.PlaneGeometry(5.2, 5.8)), corrWallMat);
      corrCeil.rotation.x = Math.PI / 2;
      corrCeil.position.set(0, elev + 4.4, -58.8);
      g.add(corrCeil);

      // Secret Romantic Room Chamber (x: -11..11, z: -79..-61.5)
      const sancFloor = new THREE.Mesh(this._makeGeo(new THREE.PlaneGeometry(22.4, 18.0)), corrFloorMat);
      sancFloor.rotation.x = -Math.PI / 2;
      sancFloor.position.set(0, elev, -70.2);
      g.add(sancFloor);

      // Walls
      const addSWall = (w, d, x, z) => {
        const m = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(w, ch, d)), corrWallMat);
        m.position.set(x, elev + ch / 2, z);
        g.add(m);
      };
      addSWall(8.9, 0.5, -6.9, -61.5);
      addSWall(8.9, 0.5, 6.9, -61.5);
      addSWall(0.5, 18.0, -11.1, -70.2);
      addSWall(0.5, 18.0, 11.1, -70.2);
      addSWall(22.4, 0.5, 0, -79.1);

      // Starlit Sanctuary Canopy
      const starCount = 280;
      const posArr = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount; i++) {
        posArr[i * 3] = (Math.random() - 0.5) * 20;
        posArr[i * 3 + 1] = elev + 4.8 + Math.random() * 2.2;
        posArr[i * 3 + 2] = -70.2 + (Math.random() - 0.5) * 16;
      }
      const starGeo = this._makeGeo(new THREE.BufferGeometry());
      starGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
      const starMat = new THREE.PointsMaterial({ color: '#ffe8b5', size: 0.14 });
      this._materialsToDispose.push(starMat);
      this.starField = new THREE.Points(starGeo, starMat);
      g.add(this.starField);

      // Warm Golden Sanctuary Lighting & Candle Circle
      const sancLight = new THREE.PointLight('#ffbd7a', 1.6, 22, 1.3);
      sancLight.position.set(0, elev + 3.6, -70.2);
      g.add(sancLight);

      const goldMat = this._makeMat({ color: '#e2bd72', metalness: 0.5, roughness: 0.25 });
      const waxMat = this._makeMat({ color: '#fff4df', roughness: 0.6 });
      const flameMat = this._makeMat({ color: '#ffd989', emissive: '#ffaa38', emissiveIntensity: 1.0 });

      // Central Raised Marble Dais
      const dais = new THREE.Mesh(this._makeGeo(new THREE.CylinderGeometry(2.6, 2.9, 0.28, 32)), goldMat);
      dais.position.set(0, elev + 0.14, -70.2);
      g.add(dais);

      // Hovering Golden Letter Folio at Center Dais (also clickable!)
      const altar = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(1.1, 1.0, 1.1)), corrWallMat);
      altar.position.set(0, elev + 0.78, -70.2);
      g.add(altar);

      this.sanctuaryFolioMesh = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(0.65, 0.08, 0.5)), goldMat);
      this.sanctuaryFolioMesh.position.set(0, elev + 1.48, -70.2);
      this.sanctuaryFolioMesh.userData = { interactAction: 'sanctuary-ending' };
      this.interactiveObjects.push(this.sanctuaryFolioMesh);
      g.add(this.sanctuaryFolioMesh);

      // Candle Ring surrounding the Sanctuary
      for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const cx = Math.cos(ang) * 4.8;
        const cz = -70.2 + Math.sin(ang) * 4.8;
        const base = new THREE.Mesh(this._makeGeo(new THREE.CylinderGeometry(0.18, 0.22, 0.8, 12)), goldMat);
        base.position.set(cx, elev + 0.4, cz);
        const candle = new THREE.Mesh(this._makeGeo(new THREE.CylinderGeometry(0.1, 0.1, 0.45, 10)), waxMat);
        candle.position.set(cx, elev + 1.02, cz);
        const flame = new THREE.Mesh(this._makeGeo(new THREE.SphereGeometry(0.08, 8, 8)), flameMat);
        flame.position.set(cx, elev + 1.32, cz);
        this.flameMeshes.push(flame);
        g.add(base, candle, flame);
      }

      this.scene.add(g);
    }

    _createHumanFigure(coatHex, skinHex, accentHex) {
      const THREE = global.THREE;
      const fig = new THREE.Group();
      const coat = this._makeMat({ color: coatHex, roughness: 0.75 });
      const skin = this._makeMat({ color: skinHex, roughness: 0.7 });
      const acc = this._makeMat({ color: accentHex, metalness: 0.4, roughness: 0.35 });

      const torso = new THREE.Mesh(this._makeGeo(new THREE.CylinderGeometry(0.22, 0.28, 0.98, 12)), coat);
      torso.position.y = 0.85;
      const head = new THREE.Mesh(this._makeGeo(new THREE.SphereGeometry(0.17, 14, 14)), skin);
      head.position.y = 1.54;
      const badge = new THREE.Mesh(this._makeGeo(new THREE.BoxGeometry(0.1, 0.06, 0.05)), acc);
      badge.position.set(0.11, 1.1, 0.22);

      fig.add(torso, head, badge);
      return fig;
    }

    _buildDistantVisitors() {
      const elev = 0.45;
      const patrols = [
        { cx: 0, cz: -18.5, rx: 1.4, rz: 10.0, speed: 0.14, phase: 0.4, color: '#333b4a' },
        { cx: 0, cz: -40.0, rx: 1.4, rz: 9.0, speed: 0.12, phase: 2.3, color: '#4d3138' },
        { cx: -15.6, cz: -11.3, rx: 5.5, rz: 2.8, speed: 0.15, phase: 1.2, color: '#2b3e35' },
        { cx: 15.6, cz: -25.8, rx: 5.0, rz: 2.6, speed: 0.13, phase: 4.1, color: '#453b2f' }
      ];

      patrols.forEach((p) => {
        const fig = this._createHumanFigure(p.color, '#dec3aa', '#b4904d');
        fig.position.set(p.cx, elev, p.cz);
        fig.scale.setScalar(0.95);
        this.scene.add(fig);
        this.visitors.push({ mesh: fig, patrol: p });
      });
    }

    _updateDistantVisitors(dt, elapsed) {
      for (let i = 0; i < this.visitors.length; i++) {
        const v = this.visitors[i];
        const p = v.patrol;
        const t = elapsed * p.speed + p.phase;
        const nx = p.cx + Math.cos(t) * p.rx;
        const nz = p.cz + Math.sin(t) * p.rz;
        const dx = nx - v.mesh.position.x;
        const dz = nz - v.mesh.position.z;
        v.mesh.position.x = nx;
        v.mesh.position.z = nz;
        if (Math.hypot(dx, dz) > 0.0001) {
          v.mesh.rotation.y = Math.atan2(dx, dz);
        }
      }
    }

    _buildHelpers() {
      const THREE = global.THREE;
      // Ground Target Reticle for Tap-to-Move
      const ringGeo = this._makeGeo(new THREE.RingGeometry(0.24, 0.36, 28));
      const ringMat = this._makeMat({
        color: '#f2cc78',
        emissive: '#c8963e',
        emissiveIntensity: 0.9,
        side: THREE.DoubleSide
      });
      this.moveTargetMesh = new THREE.Mesh(ringGeo, ringMat);
      this.moveTargetMesh.rotation.x = -Math.PI / 2;
      this.moveTargetMesh.visible = false;
      this.scene.add(this.moveTargetMesh);

      // Subtle Wayfinder Floating Golden Compass Chevron
      const arrowGroup = new THREE.Group();
      const cone = new THREE.Mesh(
        this._makeGeo(new THREE.ConeGeometry(0.085, 0.22, 4)),
        this._makeMat({
          color: '#f7d88c',
          emissive: '#c9973e',
          emissiveIntensity: 0.9,
          transparent: true,
          opacity: 0.85
        })
      );
      cone.rotation.x = Math.PI / 2;
      arrowGroup.add(cone);
      arrowGroup.visible = false;
      this.guideArrow = arrowGroup;
      this.scene.add(this.guideArrow);
    }

    dispose() {
      this._materialsToDispose.forEach((m) => m && m.dispose && m.dispose());
      this._geometriesToDispose.forEach((g) => g && g.dispose && g.dispose());
      this._texturesToDispose.forEach((t) => t && t.dispose && t.dispose());
      if (this.renderer) {
        this.renderer.dispose();
        if (this.renderer.domElement && this.renderer.domElement.parentNode) {
          this.renderer.domElement.parentNode.removeChild(this.renderer.domElement);
        }
      }
      this.scene = null;
      this.camera = null;
      this.renderer = null;
    }
  }

  global.buildMuseumColliders = buildMuseumColliders;
  global.MuseumWorld = MuseumWorld;
})(typeof window !== 'undefined' ? window : globalThis);
