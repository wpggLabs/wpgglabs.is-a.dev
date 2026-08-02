"use client";

/**
 * City ambience, synthesised.
 *
 * Every sound here is generated with the Web Audio API — filtered noise for
 * rain and traffic, oscillators for horns and sirens. Nothing is sampled, so
 * there is no audio to download, no licence to track, and no risk of passing
 * off someone else's field recording as a New York street.
 *
 * Contract: nothing makes a sound until `start()` is called from a real user
 * gesture, every layer fades rather than jumps, and a rejected `resume()` is
 * reported back honestly instead of being swallowed.
 */

type EffectKind = "horn" | "siren" | "plane" | "steam" | "bus" | "phone";

const MASTER_CEILING = 0.5;

function noiseBuffer(ctx: AudioContext, seconds: number, brown: boolean): AudioBuffer {
  const length = Math.floor(ctx.sampleRate * seconds);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);

  if (brown) {
    let last = 0;
    for (let i = 0; i < length; i += 1) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
  } else {
    for (let i = 0; i < length; i += 1) data[i] = Math.random() * 2 - 1;
  }

  return buffer;
}

export class CityAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private layers: GainNode[] = [];
  private sources: AudioBufferSourceNode[] = [];
  private volume = 0.6;
  private running = false;

  get isRunning() {
    return this.running;
  }

  /** Must be called from a user gesture. Returns false if audio is unavailable. */
  async start(): Promise<boolean> {
    try {
      if (!this.ctx) {
        const Ctor =
          window.AudioContext ??
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
        if (!Ctor) return false;

        this.ctx = new Ctor();
        this.build();
      }

      await this.ctx.resume();
      this.running = this.ctx.state === "running";
      if (this.running) this.applyVolume(0.9);
      return this.running;
    } catch {
      // Autoplay policy, no output device, or audio disabled entirely.
      this.running = false;
      return false;
    }
  }

  private build() {
    const ctx = this.ctx;
    if (!ctx) return;

    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(ctx.destination);

    const white = noiseBuffer(ctx, 3, false);
    const brown = noiseBuffer(ctx, 3, true);

    // rain — bright, quiet, always there
    this.addLayer(white, 0.055, (input) => {
      const band = ctx.createBiquadFilter();
      band.type = "bandpass";
      band.frequency.value = 1350;
      band.Q.value = 0.55;
      input.connect(band);
      return band;
    });

    // distant traffic — low rumble
    this.addLayer(brown, 0.075, (input) => {
      const low = ctx.createBiquadFilter();
      low.type = "lowpass";
      low.frequency.value = 210;
      input.connect(low);
      return low;
    });

    // urban room tone, breathing slowly so the bed never sits still
    this.addLayer(brown, 0.04, (input) => {
      const low = ctx.createBiquadFilter();
      low.type = "lowpass";
      low.frequency.value = 620;
      input.connect(low);

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.07;
      lfoGain.gain.value = 180;
      lfo.connect(lfoGain).connect(low.frequency);
      lfo.start();

      return low;
    });
  }

  private addLayer(
    buffer: AudioBuffer,
    level: number,
    shape: (input: AudioBufferSourceNode) => AudioNode,
  ) {
    const ctx = this.ctx;
    if (!ctx || !this.master) return;

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;

    const gain = ctx.createGain();
    gain.gain.value = level;

    shape(source).connect(gain).connect(this.master);
    source.start();

    this.sources.push(source);
    this.layers.push(gain);
  }

  private applyVolume(seconds: number) {
    if (!this.ctx || !this.master) return;
    const target = this.running ? this.volume * MASTER_CEILING : 0;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.setTargetAtTime(target, this.ctx.currentTime, seconds / 3);
  }

  setVolume(value: number) {
    this.volume = Math.min(1, Math.max(0, value));
    this.applyVolume(0.4);
  }

  /** Fade out and suspend — used when muting or when the tab goes away. */
  async pause() {
    if (!this.ctx) return;
    this.running = false;
    this.applyVolume(0.5);
    // Let the fade finish before suspending, or it clicks.
    await new Promise((resolve) => setTimeout(resolve, 520));
    if (this.ctx.state === "running") await this.ctx.suspend().catch(() => {});
  }

  async resume(): Promise<boolean> {
    if (!this.ctx) return false;
    try {
      await this.ctx.resume();
      this.running = this.ctx.state === "running";
      this.applyVolume(0.9);
      return this.running;
    } catch {
      return false;
    }
  }

  /** One-shot, tied to something the visitor can actually see happening. */
  trigger(kind: EffectKind) {
    const ctx = this.ctx;
    if (!ctx || !this.master || !this.running) return;

    const now = ctx.currentTime;
    const bus = ctx.createGain();
    bus.connect(this.master);

    if (kind === "horn" || kind === "bus") {
      const level = kind === "bus" ? 0.1 : 0.14;
      const base = kind === "bus" ? 196 : 372;
      for (const detune of [0, 4.5]) {
        const osc = ctx.createOscillator();
        osc.type = "sawtooth";
        osc.frequency.value = base + detune;
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 1400;
        osc.connect(filter).connect(bus);
        osc.start(now);
        osc.stop(now + 0.75);
      }
      bus.gain.setValueAtTime(0, now);
      bus.gain.linearRampToValueAtTime(level, now + 0.05);
      bus.gain.setTargetAtTime(0, now + 0.32, 0.12);
      return;
    }

    if (kind === "siren") {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(620, now);
      for (let i = 0; i < 4; i += 1) {
        osc.frequency.linearRampToValueAtTime(940, now + 0.6 + i * 1.2);
        osc.frequency.linearRampToValueAtTime(620, now + 1.2 + i * 1.2);
      }
      osc.connect(bus);
      osc.start(now);
      osc.stop(now + 5.4);
      bus.gain.setValueAtTime(0, now);
      bus.gain.linearRampToValueAtTime(0.05, now + 0.9);
      bus.gain.setTargetAtTime(0, now + 3.6, 0.7);
      return;
    }

    if (kind === "plane") {
      const source = ctx.createBufferSource();
      source.buffer = noiseBuffer(ctx, 5, true);
      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(180, now);
      filter.frequency.linearRampToValueAtTime(620, now + 2.4);
      filter.frequency.linearRampToValueAtTime(180, now + 5);
      source.connect(filter).connect(bus);
      source.start(now);
      source.stop(now + 5);
      bus.gain.setValueAtTime(0, now);
      bus.gain.linearRampToValueAtTime(0.08, now + 1.6);
      bus.gain.setTargetAtTime(0, now + 3, 1);
      return;
    }

    if (kind === "steam") {
      const source = ctx.createBufferSource();
      source.buffer = noiseBuffer(ctx, 2, false);
      const filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = 2600;
      source.connect(filter).connect(bus);
      source.start(now);
      source.stop(now + 1.8);
      bus.gain.setValueAtTime(0, now);
      bus.gain.linearRampToValueAtTime(0.045, now + 0.2);
      bus.gain.setTargetAtTime(0, now + 0.6, 0.35);
      return;
    }

    // phone — the classic two-tone pair, once, never repeatedly
    for (const frequency of [440, 480]) {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = frequency;
      osc.connect(bus);
      osc.start(now);
      osc.stop(now + 1.6);
    }
    bus.gain.setValueAtTime(0, now);
    for (let i = 0; i < 2; i += 1) {
      const at = now + i * 0.8;
      bus.gain.linearRampToValueAtTime(0.07, at + 0.04);
      bus.gain.linearRampToValueAtTime(0, at + 0.42);
    }
  }

  destroy() {
    for (const source of this.sources) {
      try {
        source.stop();
      } catch {
        // already stopped
      }
    }
    this.sources = [];
    this.layers = [];
    this.ctx?.close().catch(() => {});
    this.ctx = null;
    this.running = false;
  }
}
