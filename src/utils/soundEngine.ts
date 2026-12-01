// Procedural Web Audio API ambient soundscape & UI feedback engine (zero external audio files)

class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOscA: OscillatorNode | null = null;
  private droneOscB: OscillatorNode | null = null;
  private droneGain: GainNode | null = null;
  private enabled = false;
  private currentFreq = 146.83;

  private ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setEnabled(next: boolean) {
    this.enabled = next;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    if (next) {
      this.startAmbientDrone();
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.18, now, 0.45);
    } else {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(0.0, now, 0.25);
    }
  }

  public isEnabled() {
    return this.enabled;
  }

  private startAmbientDrone() {
    if (!this.ctx || !this.masterGain || this.droneOscA) return;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;

    this.droneGain = this.ctx.createGain();
    this.droneGain.gain.value = 0.22;

    this.droneOscA = this.ctx.createOscillator();
    this.droneOscA.type = 'sine';
    this.droneOscA.frequency.value = this.currentFreq;

    this.droneOscB = this.ctx.createOscillator();
    this.droneOscB.type = 'triangle';
    this.droneOscB.frequency.value = this.currentFreq * 1.5;

    const subGain = this.ctx.createGain();
    subGain.gain.value = 0.35;

    this.droneOscA.connect(filter);
    this.droneOscB.connect(subGain);
    subGain.connect(filter);
    filter.connect(this.droneGain);
    this.droneGain.connect(this.masterGain);

    this.droneOscA.start();
    this.droneOscB.start();
  }

  public setChapterTone(baseFreq: number) {
    this.currentFreq = baseFreq;
    if (!this.ctx || !this.droneOscA || !this.droneOscB) return;
    const now = this.ctx.currentTime;
    this.droneOscA.frequency.setTargetAtTime(baseFreq, now, 0.8);
    this.droneOscB.frequency.setTargetAtTime(baseFreq * 1.498, now, 0.8);
  }

  public playDoorTransition() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    // Soft pneumatic train-door whoosh via filtered noise + subtle chime
    const bufferSize = ctx.sampleRate * 0.6;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.4;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(320, now);
    bandpass.frequency.exponentialRampToValueAtTime(140, now + 0.55);
    bandpass.Q.value = 2.2;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.001, now);
    env.gain.linearRampToValueAtTime(0.25, now + 0.12);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.58);

    noise.connect(bandpass);
    bandpass.connect(env);
    env.connect(this.masterGain);

    noise.start(now);
    noise.stop(now + 0.6);

    // Subtle two-tone station chime
    const chime = ctx.createOscillator();
    const chimeGain = ctx.createGain();
    chime.type = 'sine';
    chime.frequency.setValueAtTime(587.33, now + 0.08);
    chime.frequency.setValueAtTime(440, now + 0.24);
    chimeGain.gain.setValueAtTime(0.001, now + 0.08);
    chimeGain.gain.linearRampToValueAtTime(0.09, now + 0.12);
    chimeGain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);

    chime.connect(chimeGain);
    chimeGain.connect(this.masterGain);
    chime.start(now + 0.08);
    chime.stop(now + 0.55);
  }

  public playSoftClick() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(280, now + 0.07);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.09);
  }
}

export const soundEngine = new SoundEngine();
