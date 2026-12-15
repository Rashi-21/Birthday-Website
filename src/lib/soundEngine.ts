import { birthdayConfig } from "@/config/birthday";

export type MusicPlaybackState = {
  isPlaying: boolean;
  isMuted: boolean;
  autoplayBlocked: boolean;
  hasStartedOnce: boolean;
};

type StateListener = (state: MusicPlaybackState) => void;

const BIRTHDAY_MELODY: Array<{ freq: number; beats: number }> = [
  // "Happy birthday to you"
  { freq: 392.0, beats: 0.75 }, // G4
  { freq: 392.0, beats: 0.25 },
  { freq: 440.0, beats: 1.0 },  // A4
  { freq: 392.0, beats: 1.0 },  // G4
  { freq: 523.25, beats: 1.0 }, // C5
  { freq: 493.88, beats: 2.0 }, // B4
  // "Happy birthday to you"
  { freq: 392.0, beats: 0.75 },
  { freq: 392.0, beats: 0.25 },
  { freq: 440.0, beats: 1.0 },
  { freq: 392.0, beats: 1.0 },
  { freq: 587.33, beats: 1.0 }, // D5
  { freq: 523.25, beats: 2.0 }, // C5
  // "Happy birthday dear Liza"
  { freq: 392.0, beats: 0.75 },
  { freq: 392.0, beats: 0.25 },
  { freq: 783.99, beats: 1.0 }, // G5
  { freq: 659.25, beats: 1.0 }, // E5
  { freq: 523.25, beats: 1.0 }, // C5
  { freq: 493.88, beats: 1.0 }, // B4
  { freq: 440.0, beats: 2.0 },  // A4
  // "Happy birthday to you"
  { freq: 698.46, beats: 0.75 }, // F5
  { freq: 698.46, beats: 0.25 },
  { freq: 659.25, beats: 1.0 },  // E5
  { freq: 523.25, beats: 1.0 },  // C5
  { freq: 587.33, beats: 1.0 },  // D5
  { freq: 523.25, beats: 2.5 },  // C5
];

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private audioEl: HTMLAudioElement | null = null;
  private melodyTimer: number | null = null;
  private melodyStepIndex = 0;
  private usingSynthSong = false;
  private listeners = new Set<StateListener>();

  private state: MusicPlaybackState = {
    isPlaying: false,
    isMuted: false,
    autoplayBlocked: false,
    hasStartedOnce: false,
  };

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.state.isMuted ? 0 : 0.75;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public unlock(): void {
    this.ensureContext();
  }

  public subscribe(listener: StateListener): () => void {
    this.listeners.add(listener);
    listener({ ...this.state });
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit(): void {
    const snapshot = { ...this.state };
    this.listeners.forEach((fn) => fn(snapshot));
  }

  public getState(): MusicPlaybackState {
    return { ...this.state };
  }

  public setMuted(muted: boolean): void {
    this.state.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(
        muted ? 0 : 0.75,
        this.ctx.currentTime,
        0.04
      );
    }
    if (this.audioEl) {
      this.audioEl.muted = muted;
    }
    this.emit();
  }

  public toggleMute(): void {
    this.setMuted(!this.state.isMuted);
  }

  private playTone(
    freq: number,
    duration: number,
    options: {
      type?: OscillatorType;
      gain?: number;
      delay?: number;
      attack?: number;
    } = {}
  ): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.state.isMuted) return;

    const now = ctx.currentTime + (options.delay ?? 0);
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const peak = options.gain ?? 0.12;
    const attack = options.attack ?? 0.015;

    osc.type = options.type ?? "sine";
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  private playOptionalFile(path?: string): boolean {
    if (!path || typeof window === "undefined") return false;
    try {
      const fx = new Audio(path);
      fx.volume = this.state.isMuted ? 0 : 0.55;
      void fx.play().catch(() => {});
      return true;
    } catch {
      return false;
    }
  }

  public playGiftOpen(): void {
    if (this.state.isMuted) return;
    if (this.playOptionalFile(birthdayConfig.audio.giftOpen)) return;

    // Warm ascending celesta arpeggio
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((freq, idx) => {
      this.playTone(freq, 0.55, {
        type: "triangle",
        gain: 0.09,
        delay: idx * 0.065,
      });
    });
  }

  public playSparkle(): void {
    if (this.state.isMuted) return;
    if (this.playOptionalFile(birthdayConfig.audio.sparkle)) return;

    const notes = [880, 1174.66, 1396.91, 1760];
    notes.forEach((freq, idx) => {
      this.playTone(freq, 0.35, {
        type: "sine",
        gain: 0.055,
        delay: idx * 0.045,
      });
    });
  }

  public playWindBlow(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.state.isMuted) return;

    const bufferSize = Math.floor(ctx.sampleRate * 0.75);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(520, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.7);
    filter.Q.value = 1.6;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.75);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    noise.start();
    noise.stop(ctx.currentTime + 0.76);
  }

  public playCrateDrop(): void {
    if (this.state.isMuted) return;
    if (this.playOptionalFile(birthdayConfig.audio.crateOpen)) return;

    // Tactical impact thud + golden loot chime
    const ctx = this.ensureContext();
    if (ctx && this.masterGain) {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(135, now);
      osc.frequency.exponentialRampToValueAtTime(38, now + 0.28);
      gain.gain.setValueAtTime(0.26, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.35);
    }

    const fanfare = [587.33, 739.99, 880, 1174.66];
    fanfare.forEach((freq, idx) => {
      this.playTone(freq, 0.45, {
        type: "triangle",
        gain: 0.08,
        delay: 0.18 + idx * 0.075,
      });
    });
  }

  public playPaperFold(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.state.isMuted) return;

    const bufferSize = Math.floor(ctx.sampleRate * 0.25);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.5;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(900, ctx.currentTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.24);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start();
    noise.stop(ctx.currentTime + 0.25);

    this.playTone(659.25, 0.35, { type: "sine", gain: 0.05, delay: 0.05 });
  }

  private scheduleSynthSongStep = (): void => {
    if (!this.state.isPlaying || !this.usingSynthSong) return;
    const step = BIRTHDAY_MELODY[this.melodyStepIndex];
    const beatMs = 430;
    const durationSec = (step.beats * beatMs) / 1000;

    if (!this.state.isMuted) {
      // Main celesta voice + subtle octave shimmer
      this.playTone(step.freq, Math.max(0.45, durationSec * 1.15), {
        type: "sine",
        gain: 0.085,
        attack: 0.012,
      });
      this.playTone(step.freq * 0.5, Math.max(0.5, durationSec * 1.1), {
        type: "triangle",
        gain: 0.03,
        attack: 0.02,
      });
    }

    this.melodyStepIndex = (this.melodyStepIndex + 1) % BIRTHDAY_MELODY.length;
    const extraPause = this.melodyStepIndex === 0 ? 1400 : 0;
    this.melodyTimer = window.setTimeout(
      this.scheduleSynthSongStep,
      step.beats * beatMs + extraPause
    );
  };

  private startSynthSong(): void {
    this.stopSynthSong();
    this.usingSynthSong = true;
    this.state.isPlaying = true;
    this.state.autoplayBlocked = false;
    this.state.hasStartedOnce = true;
    this.emit();
    this.scheduleSynthSongStep();
  }

  private stopSynthSong(): void {
    if (this.melodyTimer !== null && typeof window !== "undefined") {
      window.clearTimeout(this.melodyTimer);
      this.melodyTimer = null;
    }
    this.usingSynthSong = false;
  }

  public async playBirthdaySong(): Promise<{
    started: boolean;
    autoplayBlocked: boolean;
  }> {
    if (typeof window === "undefined") {
      return { started: false, autoplayBlocked: false };
    }

    const ctx = this.ensureContext();
    this.stopSynthSong();

    try {
      if (!this.audioEl) {
        this.audioEl = new Audio(birthdayConfig.audio.birthdaySong);
        this.audioEl.loop = true;
        this.audioEl.volume = 0.55;
        this.audioEl.muted = this.state.isMuted;
      }

      await this.audioEl.play();

      // If the user hasn't replaced the tiny placeholder MP3 yet, duration will be < 2s.
      // Switch gracefully to the built-in music-box birthday instrumental!
      if (
        Number.isFinite(this.audioEl.duration) &&
        this.audioEl.duration > 0 &&
        this.audioEl.duration < 2
      ) {
        this.audioEl.pause();
        this.audioEl.currentTime = 0;
        if (ctx && ctx.state === "suspended") {
          await ctx.resume().catch(() => {});
        }
        this.startSynthSong();
        return { started: true, autoplayBlocked: false };
      }

      // Metadata might still be resolving; check again shortly
      if (!Number.isFinite(this.audioEl.duration)) {
        window.setTimeout(() => {
          if (
            this.audioEl &&
            Number.isFinite(this.audioEl.duration) &&
            this.audioEl.duration < 2 &&
            this.state.isPlaying
          ) {
            this.audioEl.pause();
            this.audioEl.currentTime = 0;
            this.startSynthSong();
          }
        }, 350);
      }

      this.state.isPlaying = true;
      this.state.autoplayBlocked = false;
      this.state.hasStartedOnce = true;
      this.emit();
      return { started: true, autoplayBlocked: false };
    } catch {
      // Autoplay was blocked or audio element couldn't start
      if (ctx && ctx.state === "running") {
        this.startSynthSong();
        return { started: true, autoplayBlocked: false };
      }
      this.state.isPlaying = false;
      this.state.autoplayBlocked = true;
      this.emit();
      return { started: false, autoplayBlocked: true };
    }
  }

  public pauseBirthdaySong(): void {
    this.stopSynthSong();
    if (this.audioEl) {
      this.audioEl.pause();
    }
    this.state.isPlaying = false;
    this.emit();
  }

  public async toggleBirthdaySong(): Promise<void> {
    if (this.state.isPlaying) {
      this.pauseBirthdaySong();
    } else {
      await this.playBirthdaySong();
    }
  }

  public resetMusic(): void {
    this.pauseBirthdaySong();
    this.melodyStepIndex = 0;
    if (this.audioEl) {
      this.audioEl.currentTime = 0;
    }
    this.state.autoplayBlocked = false;
    this.state.hasStartedOnce = false;
    this.emit();
  }
}

export const soundEngine = new SoundEngine();
