import { Howl } from "howler";
import { CROSSFADE_MS } from "./constants";

function clamp01(value: number): number {
  if (value < 0) return 0;
  if (value > 1) return 1;
  return value;
}

/** A target mix: sound id -> desired volume (0..1, pre-master). */
export type Mix = Record<string, number>;

interface Track {
  howl: Howl;
  /** Desired pre-master volume for this sound (0..1). */
  target: number;
}

export interface MixerOptions {
  /** Resolve a sound id to a playable audio URL. */
  resolveSrc: (id: string) => string | undefined;
  defaultFadeMs?: number;
}

/**
 * Imperative audio mixer built on Howler.js.
 *
 * Holds one looping Howl per active sound and crossfades between target mixes.
 * This is the integration seam the hex engine drives: every time the active
 * event changes, the engine computes a target mix and calls {@link applyMix}.
 *
 * Inspired by Moodist's Howler-based sound layering (MIT). See NOTICE.md.
 */
export class Mixer {
  private readonly tracks = new Map<string, Track>();
  private readonly resolveSrc: (id: string) => string | undefined;
  private readonly defaultFadeMs: number;
  private master: number;
  private muted = false;
  private paused = false;

  constructor(options: MixerOptions, master = 0.8) {
    this.resolveSrc = options.resolveSrc;
    this.defaultFadeMs = options.defaultFadeMs ?? CROSSFADE_MS;
    this.master = clamp01(master);
  }

  /** Volume actually sent to Howler, accounting for master and mute. */
  private effective(target: number): number {
    return this.muted ? 0 : clamp01(target * this.master);
  }

  /**
   * Crossfade the live mix toward `target`.
   * Sounds absent from `target` (or at volume 0) fade out and unload; sounds
   * present fade in or ramp to their new level.
   */
  applyMix(target: Mix, fadeMs = this.defaultFadeMs): void {
    // Fade out anything no longer wanted.
    for (const [id, track] of this.tracks) {
      const wanted = target[id] ?? 0;
      if (wanted <= 0) {
        this.fadeOutAndStop(id, track, fadeMs);
      }
    }

    // Fade in / ramp everything wanted.
    for (const [id, volume] of Object.entries(target)) {
      if (volume <= 0) continue;
      const existing = this.tracks.get(id);
      if (existing) {
        existing.target = volume;
        this.fadeTo(existing.howl, this.effective(volume), fadeMs);
        continue;
      }

      const src = this.resolveSrc(id);
      if (!src) continue;

      const howl = new Howl({
        src: [src],
        loop: true,
        volume: 0,
        html5: false,
      });
      this.tracks.set(id, { howl, target: volume });
      if (!this.paused) howl.play();
      this.fadeTo(howl, this.effective(volume), fadeMs);
    }
  }

  private fadeTo(howl: Howl, to: number, fadeMs: number): void {
    const from = howl.volume();
    const current = typeof from === "number" ? from : to;
    if (fadeMs <= 0 || current === to) {
      howl.volume(to);
      return;
    }
    howl.fade(current, to, fadeMs);
  }

  private fadeOutAndStop(id: string, track: Track, fadeMs: number): void {
    this.tracks.delete(id);
    const from = track.howl.volume();
    const current = typeof from === "number" ? from : 0;
    if (fadeMs <= 0 || current <= 0) {
      track.howl.stop();
      track.howl.unload();
      return;
    }
    track.howl.fade(current, 0, fadeMs);
    track.howl.once("fade", () => {
      track.howl.stop();
      track.howl.unload();
    });
  }

  private refreshVolumes(): void {
    for (const track of this.tracks.values()) {
      track.howl.volume(this.effective(track.target));
    }
  }

  setMaster(master: number): void {
    this.master = clamp01(master);
    this.refreshVolumes();
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    this.refreshVolumes();
  }

  /** Pause all audio without losing the current mix. */
  pause(): void {
    this.paused = true;
    for (const track of this.tracks.values()) {
      track.howl.pause();
    }
  }

  /** Resume all audio after a {@link pause}. */
  resume(): void {
    this.paused = false;
    for (const track of this.tracks.values()) {
      track.howl.play();
    }
  }

  stopAll(fadeMs = this.defaultFadeMs): void {
    for (const [id, track] of this.tracks) {
      this.fadeOutAndStop(id, track, fadeMs);
    }
  }

  /** The current target mix (pre-master volumes). */
  getMix(): Mix {
    const mix: Mix = {};
    for (const [id, track] of this.tracks) {
      mix[id] = track.target;
    }
    return mix;
  }
}
