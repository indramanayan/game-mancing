/**
 * Audio Manager using Web Audio API
 * Generates all sound effects, ambient soundscapes, dynamic weather & relaxing procedural music!
 * 100% offline & zero external dependencies.
 */
class SoundManager {
  constructor() {
    this.ctx = null;
    this.isMuted = false;
    this.ambientGain = null;
    this.rainGain = null;
    this.cricketGain = null;
    this.musicGain = null;
    this.ambientRunning = false;
    this.musicTimer = null;
    this.musicStep = 0;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.setupMasterNodes();
      this.startAmbient();
      this.startGentleBGM();
    } else if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setupMasterNodes() {
    if (!this.ctx) return;
    this.ambientGain = this.ctx.createGain();
    this.ambientGain.gain.setValueAtTime(this.isMuted ? 0 : 0.06, this.ctx.currentTime);
    this.ambientGain.connect(this.ctx.destination);

    this.rainGain = this.ctx.createGain();
    this.rainGain.gain.setValueAtTime(0, this.ctx.currentTime);
    this.rainGain.connect(this.ctx.destination);

    this.cricketGain = this.ctx.createGain();
    this.cricketGain.gain.setValueAtTime(0, this.ctx.currentTime);
    this.cricketGain.connect(this.ctx.destination);

    this.musicGain = this.ctx.createGain();
    this.musicGain.gain.setValueAtTime(this.isMuted ? 0 : 0.05, this.ctx.currentTime);
    this.musicGain.connect(this.ctx.destination);
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    const now = this.ctx ? this.ctx.currentTime : 0;
    if (this.ambientGain) this.ambientGain.gain.setValueAtTime(this.isMuted ? 0 : 0.06, now);
    if (this.musicGain) this.musicGain.gain.setValueAtTime(this.isMuted ? 0 : 0.05, now);
    if (this.rainGain && window.game && window.game.weather === 'rain') {
      this.rainGain.gain.setValueAtTime(this.isMuted ? 0 : 0.07, now);
    }
    return this.isMuted;
  }

  // Set rain ambience volume based on weather
  setWeatherSound(weather) {
    if (!this.ctx || !this.rainGain) return;
    const now = this.ctx.currentTime;
    if (this.isMuted) {
      this.rainGain.gain.linearRampToValueAtTime(0, now + 1);
      return;
    }
    if (weather === 'rain') {
      this.startRainNoise();
      this.rainGain.gain.linearRampToValueAtTime(0.08, now + 1.5);
    } else {
      this.rainGain.gain.linearRampToValueAtTime(0, now + 1.5);
    }
  }

  // Set night cricket ambience
  setTimeOfDaySound(tod) {
    if (!this.ctx || !this.cricketGain) return;
    const now = this.ctx.currentTime;
    if (this.isMuted) {
      this.cricketGain.gain.linearRampToValueAtTime(0, now + 1);
      return;
    }
    if (tod === 'night') {
      this.cricketGain.gain.linearRampToValueAtTime(0.035, now + 2);
    } else {
      this.cricketGain.gain.linearRampToValueAtTime(0, now + 2);
    }
  }

  startRainNoise() {
    if (this.rainNode) return;
    if (!this.ctx) return;
    // Generate filtered brown/pink noise buffer for rain
    const bufferSize = this.ctx.sampleRate * 2;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      output[i] = (b0 + b1 + b2) * 0.15;
    }

    const whiteNoise = this.ctx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, this.ctx.currentTime);

    whiteNoise.connect(filter);
    filter.connect(this.rainGain);
    whiteNoise.start();
    this.rainNode = whiteNoise;
  }

  // Start gentle procedural relaxing Indonesian gamelan/pentatonic arpeggio music
  startGentleBGM() {
    if (this.musicTimer) return;
    // Slendro / Pelog peaceful pentatonic frequencies (G, A, B, D, E in octave 4 & 5)
    const notes = [293.66, 329.63, 392.00, 440.00, 493.88, 587.33, 659.25, 783.99];

    const playNextNote = () => {
      if (this.ctx && !this.isMuted && this.musicGain) {
        const note = notes[Math.floor(Math.random() * notes.length)];
        const now = this.ctx.currentTime;

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        // Soft sine/bell-like marimba tone
        osc.type = Math.random() > 0.4 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(note, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(0.04, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.8);

        osc.connect(gain);
        gain.connect(this.musicGain);

        osc.start(now);
        osc.stop(now + 1.85);
      }

      // Variable interval for natural relaxing rhythm (0.8s - 2.5s)
      const nextDelay = 1200 + Math.random() * 1800;
      this.musicTimer = setTimeout(playNextNote, nextDelay);
    };

    this.musicTimer = setTimeout(playNextNote, 2000);
  }

  startAmbient() {
    if (this.ambientRunning || !this.ctx) return;
    this.ambientRunning = true;

    // Water wave wash
    const playWaveWash = () => {
      if (this.isMuted || !this.ctx) {
        setTimeout(playWaveWash, 5000);
        return;
      }
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(65, now);
      osc.frequency.linearRampToValueAtTime(110, now + 2.5);
      osc.frequency.linearRampToValueAtTime(50, now + 5.0);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.05, now + 2.5);
      gain.gain.linearRampToValueAtTime(0.0001, now + 5.0);

      osc.connect(gain);
      gain.connect(this.ambientGain);

      osc.start(now);
      osc.stop(now + 5.1);

      setTimeout(playWaveWash, 6500 + Math.random() * 4000);
    };

    playWaveWash();
  }

  // Thunder rumble for rain weather
  playThunder() {
    if (this.isMuted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(60, now);
    osc.frequency.exponentialRampToValueAtTime(25, now + 1.8);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.8);

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(180, now);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 1.9);
  }

  // Perfect Cast Chime (sparkle / magical sound)
  playPerfectCast() {
    if (this.isMuted || !this.ctx) return;
    const freqs = [523.25, 659.25, 783.99, 1046.50, 1318.51];
    freqs.forEach((f, idx) => {
      const now = this.ctx.currentTime + idx * 0.05;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now);

      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.36);
    });
  }

  // Fish Jump / Splash slam
  playFishJump() {
    if (this.isMuted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.3);

    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.32);
    this.playNoiseBurst(0.2, 0.2, 1100);
  }

  // Level Up Fanfare!
  playLevelUp() {
    if (this.isMuted || !this.ctx) return;
    const melody = [
      { f: 440, d: 0.12 },
      { f: 554.37, d: 0.12 },
      { f: 659.25, d: 0.12 },
      { f: 880, d: 0.35 }
    ];
    let offset = 0;
    melody.forEach((note) => {
      const now = this.ctx.currentTime + offset;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(note.f, now);

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + note.d);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + note.d + 0.05);
      offset += note.d * 0.9;
    });
  }

  // Digging earth sound (Gali cacing)
  playDig() {
    if (this.isMuted || !this.ctx) return;
    this.playNoiseBurst(0.12, 0.15, 450);
  }

  // Cast whoosh sound
  playCast() {
    if (this.isMuted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(460, now);
    osc.frequency.exponentialRampToValueAtTime(80, now + 0.32);

    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.33);
  }

  // Splash sound
  playSplash() {
    if (this.isMuted || !this.ctx) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(170, now);
    osc.frequency.exponentialRampToValueAtTime(45, now + 0.25);

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.26);

    this.playNoiseBurst(0.16, 0.15, 800);
  }

  // Reeling click sound
  playReel() {
    if (this.isMuted || !this.ctx) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(850 + Math.random() * 350, now);

    gain.gain.setValueAtTime(0.045, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.05);
  }

  // Strike Alert
  playStrike() {
    if (this.isMuted || !this.ctx) return;
    const notes = [440, 659, 880, 1174];
    notes.forEach((freq, idx) => {
      const now = this.ctx.currentTime + idx * 0.06;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.28, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.23);
    });
  }

  // Line snap sound
  playSnap() {
    if (this.isMuted || !this.ctx) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1300, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.2);

    gain.gain.setValueAtTime(0.32, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.21);
  }

  // Catch fanfare
  playCatchFanfare(rarity = 'Biasa') {
    if (this.isMuted || !this.ctx) return;
    const chords = [523.25, 659.25, 783.99, 1046.5];
    const delayStep = rarity === 'Legendaris' ? 0.12 : 0.09;

    chords.forEach((freq, idx) => {
      const now = this.ctx.currentTime + idx * delayStep;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (idx === chords.length - 1 ? 0.6 : 0.25));

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + (idx === chords.length - 1 ? 0.65 : 0.26));
    });
  }

  // Click UI button sound
  playClick() {
    if (this.isMuted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.06);
  }

  playNoiseBurst(duration = 0.15, volume = 0.15, cutoff = 1000) {
    if (this.isMuted || !this.ctx) return;
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.4));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(volume, this.ctx.currentTime);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start();
  }
}

// Global Sound instance
window.soundManager = new SoundManager();
