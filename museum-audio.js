/**
 * MUSEUM PROCEDURAL WEB AUDIO ENGINE
 * -----------------------------------------------------------------------------
 * Generates subtle acoustic room ambiance (quiet reverberant stone-hall air)
 * and soft footsteps/chimes using Web Audio API.
 * Strictly NO background music is played anywhere in the museum or ending.
 */
(function (global) {
  'use strict';

  class MuseumAudioEngine {
    constructor() {
      this.ctx = null;
      this.masterGain = null;
      this.ambienceGain = null;
      this.ambienceFilter = null;
      this.noiseSource = null;
      this.noiseBuffer = null;
      this.stepNoiseBuffer = null;
      this.muted = false;
      this.volume = 0.65;
      this.isRunning = false;
      this.currentZone = 'exterior';
      this._lastStepAt = 0;
    }

    setSettings({ muted, volume }) {
      if (typeof muted === 'boolean') this.muted = muted;
      if (typeof volume === 'number' && Number.isFinite(volume)) {
        this.volume = Math.max(0, Math.min(1, volume));
      }
      this._applyGain();
    }

    getSettings() {
      return { muted: this.muted, volume: this.volume };
    }

    unlock() {
      const AudioCtx = global.AudioContext || global.webkitAudioContext;
      if (!AudioCtx) return false;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0;
        this.masterGain.connect(this.ctx.destination);

        this._buildNoiseBuffers();
        this._setupAmbience();
      }

      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      this.isRunning = true;
      this._applyGain();
      return true;
    }

    pause() {
      this.isRunning = false;
      this._applyGain();
      if (this.ctx && this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
    }

    resume() {
      if (!this.ctx) return;
      this.isRunning = true;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      this._applyGain();
    }

    dispose() {
      this.isRunning = false;
      try {
        if (this.noiseSource) this.noiseSource.stop();
      } catch (err) { }
      try {
        if (this.ctx) this.ctx.close();
      } catch (err) { }
      this.ctx = null;
      this.masterGain = null;
      this.ambienceGain = null;
      this.noiseSource = null;
    }

    _buildNoiseBuffers() {
      if (!this.ctx) return;
      const sampleRate = this.ctx.sampleRate;

      // 3-second soft Brownian/pink atmospheric air texture
      const length = sampleRate * 3;
      const buf = this.ctx.createBuffer(1, length, sampleRate);
      const data = buf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.025 * white) / 1.025;
        data[i] = lastOut * 2.2;
      }
      this.noiseBuffer = buf;

      // Short noise burst for soft footsteps & stamp impressions
      const stepLen = Math.floor(sampleRate * 0.14);
      const stepBuf = this.ctx.createBuffer(1, stepLen, sampleRate);
      const stepData = stepBuf.getChannelData(0);
      for (let i = 0; i < stepLen; i++) {
        const env = Math.exp(-i / (sampleRate * 0.025));
        stepData[i] = (Math.random() * 2 - 1) * env;
      }
      this.stepNoiseBuffer = stepBuf;
    }

    _setupAmbience() {
      if (!this.ctx || !this.noiseBuffer) return;
      const src = this.ctx.createBufferSource();
      src.buffer = this.noiseBuffer;
      src.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 340;
      filter.Q.value = 0.7;

      const gain = this.ctx.createGain();
      gain.gain.value = 0.16;

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      src.start();

      this.noiseSource = src;
      this.ambienceFilter = filter;
      this.ambienceGain = gain;
    }

    _applyGain() {
      if (!this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const target = !this.isRunning || this.muted ? 0 : this.volume * 0.7;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(target, now, 0.08);
    }

    setZone(zone) {
      this.currentZone = zone || 'exterior';
      if (!this.ctx || !this.ambienceFilter || !this.ambienceGain) return;
      const now = this.ctx.currentTime;
      if (zone === 'exterior') {
        // Slightly more open courtyard breeze
        this.ambienceFilter.frequency.setTargetAtTime(520, now, 0.35);
        this.ambienceGain.gain.setTargetAtTime(0.18, now, 0.35);
      } else if (zone === 'sanctuary') {
        // Warm hushed sanctuary stillness
        this.ambienceFilter.frequency.setTargetAtTime(220, now, 0.5);
        this.ambienceGain.gain.setTargetAtTime(0.1, now, 0.5);
      } else {
        // Quiet museum marble hall room tone
        this.ambienceFilter.frequency.setTargetAtTime(300, now, 0.35);
        this.ambienceGain.gain.setTargetAtTime(0.14, now, 0.35);
      }
    }

    playFootstep(zone) {
      if (!this.ctx || !this.isRunning || this.muted || !this.stepNoiseBuffer) return;
      if (this.ctx.state !== 'running') return;

      const nowMs = performance.now();
      if (nowMs - this._lastStepAt < 380) return;
      this._lastStepAt = nowMs;

      const t = this.ctx.currentTime;
      const z = zone || this.currentZone;

      // Subtle low thud
      const osc = this.ctx.createOscillator();
      const oscGain = this.ctx.createGain();
      osc.type = 'sine';
      const baseFreq = z === 'exterior' ? 95 : z === 'hall-3' || z === 'hall-2' ? 112 : 128;
      osc.frequency.setValueAtTime(baseFreq + Math.random() * 14, t);
      osc.frequency.exponentialRampToValueAtTime(48, t + 0.08);

      oscGain.gain.setValueAtTime(0.08, t);
      oscGain.gain.exponentialRampToValueAtTime(0.001, t + 0.09);

      osc.connect(oscGain);
      oscGain.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.1);

      // Soft stone/floor heel scuff
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.stepNoiseBuffer;
      const bp = this.ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = z === 'exterior' ? 880 : 620;
      bp.Q.value = 1.6;

      const nGain = this.ctx.createGain();
      nGain.gain.setValueAtTime(z === 'exterior' ? 0.055 : 0.038, t);
      nGain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);

      noise.connect(bp);
      bp.connect(nGain);
      nGain.connect(this.masterGain);
      noise.start(t);
    }

    playCue(kind) {
      if (!this.ctx || !this.isRunning || this.muted) return;
      if (this.ctx.state !== 'running') return;
      const t = this.ctx.currentTime;

      const playPartial = (freq, startOffset, dur, peak) => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, t + startOffset);
        g.gain.setValueAtTime(0.0001, t + startOffset);
        g.gain.linearRampToValueAtTime(peak, t + startOffset + 0.025);
        g.gain.exponentialRampToValueAtTime(0.0001, t + startOffset + dur);
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start(t + startOffset);
        osc.stop(t + startOffset + dur + 0.02);
      };

      if (kind === 'door') {
        playPartial(196, 0, 0.35, 0.07);
        playPartial(293.66, 0.08, 0.45, 0.06);
      } else if (kind === 'correct') {
        playPartial(523.25, 0, 0.32, 0.07);
        playPartial(659.25, 0.09, 0.48, 0.065);
      } else if (kind === 'stamp') {
        playPartial(392.0, 0, 0.25, 0.065);
        playPartial(587.33, 0.08, 0.42, 0.065);
        playPartial(783.99, 0.17, 0.65, 0.055);
      } else if (kind === 'unlock') {
        playPartial(329.63, 0, 0.4, 0.06);
        playPartial(440.0, 0.12, 0.5, 0.06);
        playPartial(659.25, 0.24, 0.85, 0.07);
      } else if (kind === 'wrong') {
        playPartial(220, 0, 0.22, 0.05);
      }
    }
  }

  global.MuseumAudioEngine = MuseumAudioEngine;
})(typeof window !== 'undefined' ? window : globalThis);
