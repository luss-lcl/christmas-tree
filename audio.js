/**
 * ============================================================================
 * 🎵 冬夜配乐与星光音效引擎 (audio.js)
 * - 内置零外部依赖《Silent Night 平安夜》双声部柔音钢琴 + 八音盒混响合成器
 * - 支持在 content.js 中配置 customMp3Url 自动切换为自定义 MP3 音频
 * - 兼容 iOS Safari 与手机微信解锁播放策略
 * ============================================================================
 */
(function () {
  const NOTE_OFFSETS = {
    C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4,
    F: 5, "F#": 6, Gb: 6, G: 7, "G#": 8, Ab: 8, A: 9, "A#": 10, Bb: 10, B: 11
  };

  function noteToFreq(note) {
    const match = /^([A-G][b#]?)(\d)$/.exec(note);
    if (!match) return 440;
    const semitone = NOTE_OFFSETS[match[1]];
    const octave = parseInt(match[2], 10);
    const midi = (octave + 1) * 12 + semitone;
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  // 《Silent Night 平安夜》降B大调 3/4 拍完整24小节编曲（主旋律 + 温暖分解和弦伴奏）
  // 每个小节 3 拍：[小节号(0起), 小节内拍偏移, 音名, 时值(拍), 力度(0~1)]
  const SILENT_NIGHT_SCORE = [
    // Bar 0-1: Si-lent night
    [0, 0, "Bb2", 2.8, 0.34], [0, 1, "F3", 1.8, 0.24], [0, 2, "Bb3", 1.2, 0.22],
    [0, 0, "F4", 1.5, 0.72], [0, 1.5, "G4", 0.5, 0.58], [0, 2.0, "F4", 1.0, 0.66],
    [1, 0, "Bb2", 2.8, 0.32], [1, 1, "F3", 1.8, 0.24], [1, 2, "Bb3", 1.2, 0.2],
    [1, 0, "D4", 2.8, 0.68],

    // Bar 2-3: Ho-ly night
    [2, 0, "Bb2", 2.8, 0.34], [2, 1, "F3", 1.8, 0.24], [2, 2, "Bb3", 1.2, 0.22],
    [2, 0, "F4", 1.5, 0.72], [2, 1.5, "G4", 0.5, 0.58], [2, 2.0, "F4", 1.0, 0.66],
    [3, 0, "Bb2", 2.8, 0.32], [3, 1, "F3", 1.8, 0.24], [3, 2, "Bb3", 1.2, 0.2],
    [3, 0, "D4", 2.8, 0.68],

    // Bar 4-5: All is calm
    [4, 0, "F2", 2.8, 0.36], [4, 1, "C3", 1.8, 0.25], [4, 2, "Eb4", 1.2, 0.22],
    [4, 0, "C5", 2.0, 0.78], [4, 2.0, "C5", 1.0, 0.68],
    [5, 0, "F2", 2.8, 0.32], [5, 1, "C3", 1.8, 0.24], [5, 2, "F3", 1.2, 0.22],
    [5, 0, "A4", 2.8, 0.72],

    // Bar 6-7: All is bright
    [6, 0, "Bb2", 2.8, 0.35], [6, 1, "F3", 1.8, 0.24], [6, 2, "D4", 1.2, 0.22],
    [6, 0, "Bb4", 2.0, 0.76], [6, 2.0, "Bb4", 1.0, 0.66],
    [7, 0, "Bb2", 2.8, 0.32], [7, 1, "F3", 1.8, 0.24], [7, 2, "Bb3", 1.2, 0.2],
    [7, 0, "F4", 2.8, 0.68],

    // Bar 8-9: Round yon Virgin
    [8, 0, "Eb2", 2.8, 0.36], [8, 1, "Bb2", 1.8, 0.25], [8, 2, "Eb3", 1.2, 0.22],
    [8, 0, "G4", 2.0, 0.74], [8, 2.0, "G4", 1.0, 0.64],
    [9, 0, "Eb2", 2.8, 0.34], [9, 1, "Bb2", 1.8, 0.25], [9, 2, "Eb3", 1.2, 0.22],
    [9, 0, "Bb4", 1.5, 0.76], [9, 1.5, "A4", 0.5, 0.6], [9, 2.0, "G4", 1.0, 0.66],

    // Bar 10-11: Mother and Child
    [10, 0, "Bb2", 2.8, 0.34], [10, 1, "F3", 1.8, 0.24], [10, 2, "Bb3", 1.2, 0.22],
    [10, 0, "F4", 1.5, 0.72], [10, 1.5, "G4", 0.5, 0.58], [10, 2.0, "F4", 1.0, 0.66],
    [11, 0, "Bb2", 2.8, 0.32], [11, 1, "F3", 1.8, 0.24], [11, 2, "Bb3", 1.2, 0.2],
    [11, 0, "D4", 2.8, 0.68],

    // Bar 12-13: Holy Infant so
    [12, 0, "Eb2", 2.8, 0.36], [12, 1, "Bb2", 1.8, 0.25], [12, 2, "Eb3", 1.2, 0.22],
    [12, 0, "G4", 2.0, 0.74], [12, 2.0, "G4", 1.0, 0.64],
    [13, 0, "Eb2", 2.8, 0.34], [13, 1, "Bb2", 1.8, 0.25], [13, 2, "Eb3", 1.2, 0.22],
    [13, 0, "Bb4", 1.5, 0.76], [13, 1.5, "A4", 0.5, 0.6], [13, 2.0, "G4", 1.0, 0.66],

    // Bar 14-15: tender and mild
    [14, 0, "Bb2", 2.8, 0.34], [14, 1, "F3", 1.8, 0.24], [14, 2, "Bb3", 1.2, 0.22],
    [14, 0, "F4", 1.5, 0.72], [14, 1.5, "G4", 0.5, 0.58], [14, 2.0, "F4", 1.0, 0.66],
    [15, 0, "Bb2", 2.8, 0.32], [15, 1, "F3", 1.8, 0.24], [15, 2, "Bb3", 1.2, 0.2],
    [15, 0, "D4", 2.8, 0.68],

    // Bar 16-17: Sleep in heavenly
    [16, 0, "F2", 2.8, 0.36], [16, 1, "C3", 1.8, 0.25], [16, 2, "A3", 1.2, 0.22],
    [16, 0, "C5", 2.0, 0.8], [16, 2.0, "C5", 1.0, 0.7],
    [17, 0, "F2", 2.8, 0.36], [17, 1, "C3", 1.8, 0.25], [17, 2, "A3", 1.2, 0.22],
    [17, 0, "Eb5", 1.5, 0.84], [17, 1.5, "C5", 0.5, 0.68], [17, 2.0, "A4", 1.0, 0.7],

    // Bar 18-19: peace...
    [18, 0, "Bb2", 2.8, 0.36], [18, 1, "F3", 1.8, 0.25], [18, 2, "D4", 1.2, 0.24],
    [18, 0, "Bb4", 2.8, 0.78],
    [19, 0, "G2", 2.8, 0.34], [19, 1, "D3", 1.8, 0.24], [19, 2, "Bb3", 1.2, 0.22],
    [19, 0, "D5", 2.8, 0.8],

    // Bar 20-21: Sleep in heavenly
    [20, 0, "F2", 2.8, 0.35], [20, 1, "D3", 1.8, 0.24], [20, 2, "Bb3", 1.2, 0.22],
    [20, 0, "Bb4", 1.0, 0.72], [20, 1.0, "F4", 1.0, 0.66], [20, 2.0, "D4", 1.0, 0.62],
    [21, 0, "F2", 2.8, 0.35], [21, 1, "C3", 1.8, 0.24], [21, 2, "A3", 1.2, 0.22],
    [21, 0, "F4", 1.5, 0.72], [21, 1.5, "Eb4", 0.5, 0.6], [21, 2.0, "C4", 1.0, 0.62],

    // Bar 22-23: peace... (gentle music-box turnaround)
    [22, 0, "Bb2", 3.0, 0.36], [22, 1, "F3", 2.0, 0.25], [22, 2, "D4", 1.5, 0.22],
    [22, 0, "Bb3", 3.2, 0.72],
    [23, 0, "Bb2", 2.8, 0.28], [23, 1.0, "F4", 1.4, 0.36], [23, 2.0, "Bb4", 1.6, 0.38]
  ];

  const BEAT_SECONDS = 0.78; // 约 77 BPM 舒缓摇篮曲速度
  const LOOP_BEATS = 24 * 3;
  const LOOP_DURATION = LOOP_BEATS * BEAT_SECONDS;

  const CHIME_NOTES = ["Bb5", "C6", "D6", "F6", "G6", "Bb6", "C7"];

  class WinterAudioEngine {
    constructor(config) {
      this.config = (config && config.music) || {};
      this.enabled = this.config.enabledByDefault !== false;
      this.customMp3Url = (this.config.customMp3Url || "").trim();

      this.ctx = null;
      this.masterGain = null;
      this.reverbNode = null;
      this.dryGain = null;
      this.wetGain = null;

      this.audioEl = null;
      this.usingMp3 = false;

      this.isStarted = false;
      this.schedulerTimer = null;
      this.loopStartTime = 0;
      this.scheduledLoopIndex = -1;
    }

    initContext() {
      if (this.ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.enabled ? 0.85 : 0.0001;
      this.masterGain.connect(this.ctx.destination);

      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.value = 0.68;
      this.dryGain.connect(this.masterGain);

      this.wetGain = this.ctx.createGain();
      this.wetGain.gain.value = 0.42;
      this.reverbNode = this.createHallImpulse(2.6, 2.4);
      if (this.reverbNode) {
        this.reverbNode.connect(this.wetGain);
        this.wetGain.connect(this.masterGain);
      }
    }

    createHallImpulse(durationSec, decay) {
      if (!this.ctx) return null;
      const rate = this.ctx.sampleRate;
      const length = Math.floor(rate * durationSec);
      const impulse = this.ctx.createBuffer(2, length, rate);
      for (let ch = 0; ch < 2; ch++) {
        const data = impulse.getChannelData(ch);
        for (let i = 0; i < length; i++) {
          const env = Math.pow(1 - i / length, decay);
          data[i] = (Math.random() * 2 - 1) * env * 0.5;
        }
      }
      const convolver = this.ctx.createConvolver();
      convolver.buffer = impulse;
      return convolver;
    }

    start() {
      this.initContext();
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      if (this.isStarted) return;
      this.isStarted = true;

      if (this.customMp3Url) {
        this.tryStartMp3();
      } else {
        this.startSynthLoop();
      }
    }

    tryStartMp3() {
      const audio = new Audio();
      audio.src = encodeURI(this.customMp3Url);
      audio.loop = true;
      audio.preload = "auto";
      audio.volume = this.enabled ? 0.72 : 0;

      audio.addEventListener("error", () => {
        // 若 MP3 路径不存在或加载失败，自动无缝回退到内置平安夜合成器
        this.usingMp3 = false;
        this.startSynthLoop();
      }, { once: true });

      this.audioEl = audio;
      this.usingMp3 = true;
      if (this.enabled) {
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            // 等待下一次触摸恢复
          });
        }
      }
    }

    startSynthLoop() {
      if (!this.ctx || this.schedulerTimer) return;
      this.loopStartTime = this.ctx.currentTime + 0.12;
      this.scheduledLoopIndex = -1;
      this.scheduleAhead();
      this.schedulerTimer = window.setInterval(() => this.scheduleAhead(), 1200);
    }

    scheduleAhead() {
      if (!this.ctx || this.usingMp3) return;
      const now = this.ctx.currentTime;
      const elapsed = Math.max(0, now - this.loopStartTime);
      const currentLoop = Math.floor(elapsed / LOOP_DURATION);

      for (let loopIdx = currentLoop; loopIdx <= currentLoop + 1; loopIdx++) {
        if (loopIdx <= this.scheduledLoopIndex) continue;
        const baseTime = this.loopStartTime + loopIdx * LOOP_DURATION;
        for (let i = 0; i < SILENT_NIGHT_SCORE.length; i++) {
          const [bar, beatOffset, note, durBeats, velocity] = SILENT_NIGHT_SCORE[i];
          const noteTime = baseTime + (bar * 3 + beatOffset) * BEAT_SECONDS;
          if (noteTime + durBeats * BEAT_SECONDS >= now - 0.05) {
            this.triggerFeltPianoNote(noteToFreq(note), noteTime, durBeats * BEAT_SECONDS, velocity);
          }
        }
        this.scheduledLoopIndex = loopIdx;
      }
    }

    triggerFeltPianoNote(freq, startTime, duration, velocity) {
      if (!this.ctx) return;
      const t0 = Math.max(this.ctx.currentTime, startTime);
      const releaseTime = t0 + Math.max(0.45, duration * 1.35);

      const noteGain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(Math.min(3600, freq * 5.2 + 520), t0);
      filter.frequency.exponentialRampToValueAtTime(Math.max(420, freq * 1.8), releaseTime);

      const peak = 0.13 * velocity;
      noteGain.gain.setValueAtTime(0.0001, t0);
      noteGain.gain.linearRampToValueAtTime(peak, t0 + 0.022);
      noteGain.gain.exponentialRampToValueAtTime(peak * 0.42, t0 + 0.28);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, releaseTime);

      // 柔和三角波基音（温暖毛毡钢琴质感）
      const oscMain = this.ctx.createOscillator();
      oscMain.type = "triangle";
      oscMain.frequency.setValueAtTime(freq, t0);

      // 八音盒泛音点缀（仅中高音区轻柔闪烁）
      const oscBell = this.ctx.createOscillator();
      const bellGain = this.ctx.createGain();
      oscBell.type = "sine";
      oscBell.frequency.setValueAtTime(freq * 2, t0);
      const bellAmt = freq > 280 ? 0.18 : 0.05;
      bellGain.gain.setValueAtTime(bellAmt, t0);
      bellGain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.45);

      oscMain.connect(filter);
      oscBell.connect(bellGain);
      bellGain.connect(filter);
      filter.connect(noteGain);

      noteGain.connect(this.dryGain);
      if (this.reverbNode) {
        noteGain.connect(this.reverbNode);
      }

      oscMain.start(t0);
      oscBell.start(t0);
      oscMain.stop(releaseTime + 0.05);
      oscBell.stop(releaseTime + 0.05);
    }

    playOrnamentChime(index = 0) {
      if (!this.enabled) return;
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === "suspended") this.ctx.resume();

      const noteName = CHIME_NOTES[index % CHIME_NOTES.length];
      const freq = noteToFreq(noteName);
      const t0 = this.ctx.currentTime;

      this.playCrystalBell(freq, t0, 0.09, 1.4);
      this.playCrystalBell(freq * 1.5, t0 + 0.07, 0.04, 1.1);
    }

    playStarBurst() {
      if (!this.enabled) return;
      this.initContext();
      if (!this.ctx) return;
      if (this.ctx.state === "suspended") this.ctx.resume();

      const arpeggio = ["Bb4", "D5", "F5", "A5", "C6", "D6", "F6", "Bb6"];
      const t0 = this.ctx.currentTime;
      arpeggio.forEach((n, idx) => {
        this.playCrystalBell(noteToFreq(n), t0 + idx * 0.085, 0.075, 2.1);
      });
    }

    playSparkleWrite() {
      if (!this.enabled || !this.ctx) return;
      const notes = ["F5", "Bb5", "C6", "D6", "F6"];
      const t0 = this.ctx.currentTime;
      notes.forEach((n, idx) => {
        this.playCrystalBell(noteToFreq(n), t0 + idx * 0.14, 0.045, 1.5);
      });
    }

    playCrystalBell(freq, startTime, gainVal, duration) {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const overtone = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const overGain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, startTime);
      overtone.type = "sine";
      overtone.frequency.setValueAtTime(freq * 2.99, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(gainVal, startTime + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      overGain.gain.setValueAtTime(gainVal * 0.25, startTime);
      overGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.35);

      osc.connect(gain);
      overtone.connect(overGain);
      overGain.connect(gain);

      gain.connect(this.dryGain);
      if (this.reverbNode) gain.connect(this.reverbNode);

      osc.start(startTime);
      overtone.start(startTime);
      osc.stop(startTime + duration + 0.05);
      overtone.stop(startTime + duration + 0.05);
    }

    toggle() {
      this.enabled = !this.enabled;
      if (this.enabled && !this.isStarted) {
        this.start();
      }
      if (this.ctx && this.masterGain) {
        if (this.ctx.state === "suspended" && this.enabled) {
          this.ctx.resume();
        }
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
        this.masterGain.gain.linearRampToValueAtTime(this.enabled ? 0.85 : 0.0001, now + 0.25);
      }
      if (this.usingMp3 && this.audioEl) {
        if (this.enabled) {
          this.audioEl.volume = 0.72;
          this.audioEl.play().catch(() => {});
        } else {
          this.audioEl.pause();
        }
      }
      return this.enabled;
    }
  }

  window.WinterAudioEngine = WinterAudioEngine;
})();
