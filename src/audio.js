// Lightweight Web Audio API Music & SFX Synthesizer (no external assets needed)

class AudioManager {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.volume = 0.7;
    this.musicTimer = null;
    this.noteIndex = 0;
    this.scale = [220, 261.63, 293.66, 329.63, 392.0, 440.0, 392.0, 329.63];
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setSettings(enabled, volumePct) {
    this.enabled = enabled;
    this.volume = Math.max(0, Math.min(1, volumePct / 100));
  }

  startMusic() {
    this.init();
    if (this.musicTimer) return;
    this.musicTimer = setInterval(() => {
      if (!this.enabled || !this.ctx || this.volume <= 0) return;
      const freq = this.scale[this.noteIndex % this.scale.length];
      this.noteIndex++;
      this.playTone(freq * 0.5, 0.45, 'sine', 0.06 * this.volume);
    }, 520);
  }

  playTone(freq, duration, type = 'triangle', gainVal = 0.12) {
    if (!this.enabled || !this.ctx || this.volume <= 0) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(gainVal * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playSfx(name) {
    this.init();
    if (!this.enabled || !this.ctx) return;
    if (name === 'slash') this.playTone(520, 0.09, 'sawtooth', 0.12);
    else if (name === 'hit') this.playTone(160, 0.12, 'square', 0.15);
    else if (name === 'jump') this.playTone(360, 0.11, 'sine', 0.12);
    else if (name === 'coin') this.playTone(880, 0.14, 'triangle', 0.14);
    else if (name === 'unlock') {
      this.playTone(523.25, 0.14, 'triangle', 0.16);
      setTimeout(() => this.playTone(659.25, 0.18, 'triangle', 0.16), 90);
      setTimeout(() => this.playTone(783.99, 0.24, 'triangle', 0.16), 180);
    }
  }
}

export const audio = new AudioManager();
