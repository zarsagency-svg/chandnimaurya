import { useCallback, useEffect, useRef, useState } from "react";

type AudioContextConstructor = typeof AudioContext;

/**
 * A gentle, generative "moonlight" lullaby.
 *
 * Earlier versions scheduled every catching-up note at once whenever the
 * background timer lagged (throttled tabs, slow devices). That pile-up of
 * oscillators, all summed into one gain without a limiter, was what produced
 * the buzzing / crackling people heard later in the song. This engine:
 *
 *  - guards against drift: notes are never scheduled in the past,
 *  - routes every voice through a soft low-pass bus, a shared reverb and a
 *    compressor acting as a safety limiter (no clipping, no buzz),
 *  - keeps the voice count and levels low so summations stay smooth,
 *  - realigns itself when the tab returns from the background,
 *  - fades in/out linearly (exponential ramps from silence cause pops).
 */

// D major pentatonic — consonant in every combination, impossible to sound harsh.
const melody = [0, 2, 4, 3, 1, 2, 0, 4, 2, 3, 1, 0, 2, 4, 3, 2];
const scale = [293.66, 329.63, 369.99, 440, 493.88];

const LOOKAHEAD_SECONDS = 1.1;
const SCHEDULER_MS = 240;
const MASTER_LEVEL = 0.85;

function buildImpulse(ctx: AudioContext, seconds = 2.2, decay = 2.6) {
  const rate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(rate * seconds));
  const impulse = ctx.createBuffer(2, length, rate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < length; i += 1) {
      const t = i / length;
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, decay) * (i < rate * 0.01 ? i / (rate * 0.01) : 1);
    }
  }
  return impulse;
}

export function useMoonlightMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [available, setAvailable] = useState(true);
  const contextRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const busRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | null>(null);
  const nextTimeRef = useRef(0);
  const stepRef = useRef(0);
  const playingRef = useRef(false);
  const fadeTimerRef = useRef<number | null>(null);

  /** One soft plucked note: rounded attack, warm low-pass, a whisper of shimmer. */
  const pluck = useCallback((frequency: number, time: number, soft = false) => {
    const ctx = contextRef.current;
    const bus = busRef.current;
    if (!ctx || !bus) return;

    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const osc = ctx.createOscillator();
    const panner = ctx.createStereoPanner();

    osc.type = "sine";
    osc.frequency.setValueAtTime(frequency, time);

    filter.type = "lowpass";
    filter.Q.setValueAtTime(0.35, time);
    filter.frequency.setValueAtTime(soft ? 1500 : 2400, time);
    filter.frequency.exponentialRampToValueAtTime(soft ? 700 : 900, time + 1.6);

    const peak = soft ? 0.05 : 0.11;
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(peak, time + 0.09);
    gain.gain.setTargetAtTime(peak * 0.55, time + 0.09, 0.35);
    gain.gain.setTargetAtTime(0, time + 1.5, 0.55);

    panner.pan.setValueAtTime(soft ? -0.18 : (Math.random() * 0.5 - 0.25), time);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    panner.connect(bus);

    // A warm octave shimmer, subtly detuned — only on the main (non-soft) notes.
    let shimmer: OscillatorNode | null = null;
    let shimmerGain: GainNode | null = null;
    if (!soft) {
      shimmer = ctx.createOscillator();
      shimmerGain = ctx.createGain();
      shimmer.type = "sine";
      shimmer.frequency.setValueAtTime(frequency * 2, time);
      shimmer.detune.setValueAtTime(4, time);
      shimmerGain.gain.setValueAtTime(0, time);
      shimmerGain.gain.linearRampToValueAtTime(0.014, time + 0.12);
      shimmerGain.gain.setTargetAtTime(0, time + 0.5, 0.25);
      shimmer.connect(shimmerGain);
      shimmerGain.connect(panner);
    }

    const release = time + (soft ? 2.6 : 3.0);
    osc.start(time);
    osc.stop(release);
    shimmer?.start(time);
    shimmer?.stop(release);
    osc.onended = () => {
      try {
        gain.disconnect();
        filter.disconnect();
        panner.disconnect();
        shimmerGain?.disconnect();
      } catch {
        // Nodes may already be detached during teardown; safe to ignore.
      }
    };
  }, []);

  const schedule = useCallback(() => {
    const ctx = contextRef.current;
    if (!ctx || !playingRef.current) return;

    // Drift guard: if the timers were throttled (background tab, busy device),
    // never emit a burst of overdue notes — simply continue from "now".
    if (nextTimeRef.current < ctx.currentTime + 0.05) {
      nextTimeRef.current = ctx.currentTime + 0.08;
    }

    while (nextTimeRef.current < ctx.currentTime + LOOKAHEAD_SECONDS) {
      const step = stepRef.current;
      const time = nextTimeRef.current;
      const noteIndex = melody[step % melody.length];
      const frequency = scale[noteIndex];

      pluck(frequency, time, false);
      if (step % 4 === 0) pluck(frequency / 2, time, true);
      if (step % 8 === 6) pluck(scale[(noteIndex + 2) % scale.length] * 2, time + 0.28, true);

      // Gentle sway so the loop never feels metronomic.
      const base = step % 4 === 3 ? 1.24 : 0.86;
      nextTimeRef.current += base + (Math.random() * 0.06 - 0.03);
      stepRef.current += 1;
    }
  }, [pluck]);

  const initialise = useCallback(() => {
    if (contextRef.current) return true;
    try {
      const AudioCtor = window.AudioContext
        || (window as typeof window & { webkitAudioContext?: AudioContextConstructor }).webkitAudioContext;
      if (!AudioCtor) {
        setAvailable(false);
        return false;
      }
      const ctx = new AudioCtor();

      const master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      masterRef.current = master;

      // Safety limiter — the reason the old build could buzz was a sum of
      // oscillators hitting the digital ceiling with no dynamics control.
      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.setValueAtTime(-20, ctx.currentTime);
      limiter.knee.setValueAtTime(26, ctx.currentTime);
      limiter.ratio.setValueAtTime(9, ctx.currentTime);
      limiter.attack.setValueAtTime(0.004, ctx.currentTime);
      limiter.release.setValueAtTime(0.28, ctx.currentTime);
      limiter.connect(master);

      // Warmth: tame the fizzy top of the sines, feed a shared soft reverb.
      const bus = ctx.createGain();
      bus.gain.value = 1;
      busRef.current = bus;

      const warmth = ctx.createBiquadFilter();
      warmth.type = "lowpass";
      warmth.frequency.setValueAtTime(6200, ctx.currentTime);
      warmth.Q.setValueAtTime(0.2, ctx.currentTime);
      bus.connect(warmth);

      const dry = ctx.createGain();
      dry.gain.value = 0.82;
      warmth.connect(dry);
      dry.connect(limiter);

      const reverb = ctx.createConvolver();
      reverb.buffer = buildImpulse(ctx);
      const wet = ctx.createGain();
      wet.gain.value = 0.3;
      warmth.connect(reverb);
      reverb.connect(wet);
      wet.connect(limiter);

      contextRef.current = ctx;
      return true;
    } catch {
      setAvailable(false);
      return false;
    }
  }, []);

  const beginScheduling = useCallback(() => {
    const ctx = contextRef.current;
    if (!ctx) return;
    nextTimeRef.current = ctx.currentTime + 0.06;
    schedule();
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(schedule, SCHEDULER_MS);
  }, [schedule]);

  const start = useCallback(async () => {
    if (!initialise()) return;
    const ctx = contextRef.current;
    const master = masterRef.current;
    if (!ctx || !master) return;
    try {
      if (ctx.state !== "running") await ctx.resume();
      if (fadeTimerRef.current) {
        window.clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
      playingRef.current = true;
      setIsPlaying(true);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(Math.max(master.gain.value, 0), ctx.currentTime);
      master.gain.linearRampToValueAtTime(MASTER_LEVEL, ctx.currentTime + 1.6);
      beginScheduling();
    } catch {
      setAvailable(false);
      setIsPlaying(false);
    }
  }, [beginScheduling, initialise]);

  const stop = useCallback(() => {
    const ctx = contextRef.current;
    const master = masterRef.current;
    playingRef.current = false;
    setIsPlaying(false);
    if (timerRef.current) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (!ctx || !master) return;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6);
    if (fadeTimerRef.current) window.clearTimeout(fadeTimerRef.current);
    fadeTimerRef.current = window.setTimeout(() => {
      if (!playingRef.current) void contextRef.current?.suspend().catch(() => undefined);
    }, 750);
  }, []);

  const toggle = useCallback(() => {
    if (playingRef.current) stop();
    else void start();
  }, [start, stop]);

  // Realign after the tab was hidden: timers throttle there, and resuming
  // without a fresh "now" anchor is exactly what caused bursts of notes.
  useEffect(() => {
    const onVisibility = () => {
      const ctx = contextRef.current;
      if (!ctx || !playingRef.current) return;
      if (document.hidden) {
        if (timerRef.current) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
      } else {
        nextTimeRef.current = ctx.currentTime + 0.12;
        if (ctx.state === "suspended") void ctx.resume().catch(() => undefined);
        if (!timerRef.current) timerRef.current = window.setInterval(schedule, SCHEDULER_MS);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [schedule]);

  useEffect(() => () => {
    playingRef.current = false;
    if (timerRef.current) window.clearInterval(timerRef.current);
    if (fadeTimerRef.current) window.clearTimeout(fadeTimerRef.current);
    void contextRef.current?.close().catch(() => undefined);
  }, []);

  return { isPlaying, available, start, stop, toggle };
}
