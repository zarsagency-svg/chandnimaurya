import { useCallback, useEffect, useRef, useState } from "react";

type AudioContextConstructor = typeof AudioContext;

/**
 * "Moonlight" — a slow ambient lullaby composed for this page.
 *
 * Instead of a bare pluck loop, the piece has three layers:
 *  1. A warm pad that breathes through four chords (Dmaj9 → Bm7 → Gmaj7 → A7sus).
 *  2. A sparse, echoing arpeggio that drifts over the chords.
 *  3. A soft sub-bass root that grounds everything.
 *
 * Everything runs through a shared reverb, a tape-style delay, a warmth
 * low-pass and a compressor acting as a safety limiter, so nothing can clip,
 * crackle or buzz — including after the tab has been in the background.
 */

// D major family — every chord shares the key, so any overlap stays consonant.
const CHORDS: number[][] = [
  [146.83, 185.0, 220.0, 277.18, 329.63], // Dmaj9  — D3 F#3 A3 C#4 E4
  [123.47, 146.83, 185.0, 220.0], //         Bm7    — B2 D3 F#3 A3
  [98.0, 123.47, 146.83, 185.0], //          Gmaj7  — G2 B2 D3 F#3
  [110.0, 123.47, 164.81, 220.0], //         A7sus  — A2 B2 E3 A3
];

const CHORD_SECONDS = 11.5;
const NOTE_LOOKAHEAD = 1.2;
const CHORD_LOOKAHEAD = 4.0;
const TICK_MS = 240;
const MASTER_LEVEL = 0.72;

function buildImpulse(ctx: AudioContext, seconds = 3.2, decay = 2.1) {
  const rate = ctx.sampleRate;
  const length = Math.max(1, Math.floor(rate * seconds));
  const impulse = ctx.createBuffer(2, length, rate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < length; i += 1) {
      const fade = i < rate * 0.012 ? i / (rate * 0.012) : 1;
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, decay) * fade;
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
  const fadeTimerRef = useRef<number | null>(null);
  const playingRef = useRef(false);

  const nextChordRef = useRef(0);
  const chordIndexRef = useRef(0);
  const activeChordRef = useRef(0);
  const nextNoteRef = useRef(0);
  const noteStepRef = useRef(0);

  /** A slow-breathing chord: detuned triangle/sine pairs with a long attack. */
  const playChord = useCallback((frequencies: number[], time: number) => {
    const ctx = contextRef.current;
    const bus = busRef.current;
    if (!ctx || !bus) return;

    const shape = ctx.createBiquadFilter();
    shape.type = "lowpass";
    shape.frequency.setValueAtTime(760, time);
    shape.Q.setValueAtTime(0.4, time);

    // A gentle 0.05 Hz swell on the filter keeps the pad alive without wobble.
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(0.05, time);
    lfoGain.gain.setValueAtTime(190, time);
    lfo.connect(lfoGain);
    lfoGain.connect(shape.frequency);
    lfo.start(time);
    lfo.stop(time + CHORD_SECONDS + 6);

    const voiceGain = ctx.createGain();
    voiceGain.gain.setValueAtTime(0, time);
    voiceGain.gain.linearRampToValueAtTime(0.05, time + 3.4);
    voiceGain.gain.setValueAtTime(0.05, time + CHORD_SECONDS - 1.4);
    voiceGain.gain.linearRampToValueAtTime(0, time + CHORD_SECONDS + 3.2);
    shape.connect(voiceGain);
    voiceGain.connect(bus);

    const oscillators: OscillatorNode[] = [];
    frequencies.forEach((frequency, index) => {
      const triangle = ctx.createOscillator();
      triangle.type = "triangle";
      triangle.frequency.setValueAtTime(frequency, time);
      triangle.detune.setValueAtTime(index % 2 === 0 ? -4 : 3, time);

      const halo = ctx.createOscillator();
      halo.type = "sine";
      halo.frequency.setValueAtTime(frequency, time);
      halo.detune.setValueAtTime(index % 2 === 0 ? 5 : -4, time);

      const haloGain = ctx.createGain();
      haloGain.gain.setValueAtTime(0.45, time);

      triangle.connect(shape);
      halo.connect(haloGain);
      haloGain.connect(shape);

      triangle.start(time);
      halo.start(time);
      triangle.stop(time + CHORD_SECONDS + 3.4);
      halo.stop(time + CHORD_SECONDS + 3.4);
      oscillators.push(triangle, halo);
    });

    // Sub root an octave below the chord's foundation.
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(frequencies[0] / 2, time);
    subGain.gain.setValueAtTime(0, time);
    subGain.gain.linearRampToValueAtTime(0.032, time + 4);
    subGain.gain.setValueAtTime(0.032, time + CHORD_SECONDS - 2);
    subGain.gain.linearRampToValueAtTime(0, time + CHORD_SECONDS + 2.6);
    sub.connect(subGain);
    subGain.connect(bus);
    sub.start(time);
    sub.stop(time + CHORD_SECONDS + 3);
    oscillators.push(sub);

    oscillators[0].onended = () => {
      try {
        shape.disconnect();
        voiceGain.disconnect();
        lfoGain.disconnect();
        subGain.disconnect();
        oscillators.forEach((oscillator) => oscillator.disconnect());
      } catch {
        // Nodes may already be detached while tearing down; safe to ignore.
      }
    };
  }, []);

  /** One soft music-box note with a rounded attack and a long decay. */
  const pluck = useCallback((frequency: number, time: number, level = 1) => {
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
    filter.Q.setValueAtTime(0.3, time);
    filter.frequency.setValueAtTime(2600, time);
    filter.frequency.exponentialRampToValueAtTime(1100, time + 1.4);

    const peak = 0.085 * level;
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(peak, time + 0.08);
    gain.gain.setTargetAtTime(peak * 0.4, time + 0.08, 0.32);
    gain.gain.setTargetAtTime(0, time + 1.3, 0.6);

    panner.pan.setValueAtTime(Math.random() * 0.5 - 0.25, time);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(panner);
    panner.connect(bus);
    osc.start(time);
    osc.stop(time + 3.1);
    osc.onended = () => {
      try {
        filter.disconnect();
        gain.disconnect();
        panner.disconnect();
      } catch {
        // Already detached — fine.
      }
    };
  }, []);

  const scheduleChords = useCallback((now: number) => {
    if (nextChordRef.current < now + 0.05) nextChordRef.current = now + 0.1;
    while (nextChordRef.current < now + CHORD_LOOKAHEAD) {
      const index = chordIndexRef.current % CHORDS.length;
      playChord(CHORDS[index], nextChordRef.current);
      nextChordRef.current += CHORD_SECONDS;
      chordIndexRef.current += 1;
    }
    // Work out which chord the notes should currently borrow from.
    activeChordRef.current = Math.max(0, chordIndexRef.current - 2) % CHORDS.length;
  }, [playChord]);

  const scheduleNotes = useCallback((now: number) => {
    if (nextNoteRef.current < now + 0.05) nextNoteRef.current = now + 0.35;
    while (nextNoteRef.current < now + NOTE_LOOKAHEAD) {
      const chord = CHORDS[activeChordRef.current];
      const step = noteStepRef.current;
      // Rest about a third of the time so the melody floats instead of marches.
      if (Math.random() > 0.34) {
        const note = chord[step % chord.length];
        const octave = step % 4 === 0 ? 4 : 2; // occasional high sparkle
        pluck(note * octave, nextNoteRef.current, octave === 4 ? 0.55 : 0.8);
      }
      nextNoteRef.current += 0.82 + Math.random() * 0.5;
      noteStepRef.current += 1;
    }
  }, [pluck]);

  const schedule = useCallback(() => {
    const ctx = contextRef.current;
    if (!ctx || !playingRef.current) return;
    const now = ctx.currentTime;
    scheduleChords(now);
    scheduleNotes(now);
  }, [scheduleChords, scheduleNotes]);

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

      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.setValueAtTime(-18, ctx.currentTime);
      limiter.knee.setValueAtTime(24, ctx.currentTime);
      limiter.ratio.setValueAtTime(8, ctx.currentTime);
      limiter.attack.setValueAtTime(0.005, ctx.currentTime);
      limiter.release.setValueAtTime(0.3, ctx.currentTime);
      limiter.connect(master);

      const bus = ctx.createGain();
      bus.gain.value = 1;
      busRef.current = bus;

      const warmth = ctx.createBiquadFilter();
      warmth.type = "lowpass";
      warmth.frequency.setValueAtTime(5400, ctx.currentTime);
      warmth.Q.setValueAtTime(0.2, ctx.currentTime);
      bus.connect(warmth);

      const dry = ctx.createGain();
      dry.gain.value = 0.78;
      warmth.connect(dry);
      dry.connect(limiter);

      const reverb = ctx.createConvolver();
      reverb.buffer = buildImpulse(ctx);
      const wet = ctx.createGain();
      wet.gain.value = 0.34;
      warmth.connect(reverb);
      reverb.connect(wet);
      wet.connect(limiter);

      // Tape-style echo on the arpeggio for space and depth.
      const delay = ctx.createDelay(1.5);
      delay.delayTime.setValueAtTime(0.46, ctx.currentTime);
      const feedback = ctx.createGain();
      feedback.gain.setValueAtTime(0.3, ctx.currentTime);
      const delayTone = ctx.createBiquadFilter();
      delayTone.type = "lowpass";
      delayTone.frequency.setValueAtTime(2400, ctx.currentTime);
      const delayWet = ctx.createGain();
      delayWet.gain.setValueAtTime(0.16, ctx.currentTime);
      warmth.connect(delay);
      delay.connect(delayTone);
      delayTone.connect(feedback);
      feedback.connect(delay);
      delayTone.connect(delayWet);
      delayWet.connect(limiter);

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
    nextChordRef.current = ctx.currentTime + 0.12;
    nextNoteRef.current = ctx.currentTime + 0.9;
    schedule();
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = window.setInterval(schedule, TICK_MS);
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
      master.gain.linearRampToValueAtTime(MASTER_LEVEL, ctx.currentTime + 2.4);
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
    master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.9);
    if (fadeTimerRef.current) window.clearTimeout(fadeTimerRef.current);
    fadeTimerRef.current = window.setTimeout(() => {
      if (!playingRef.current) void contextRef.current?.suspend().catch(() => undefined);
    }, 1100);
  }, []);

  const toggle = useCallback(() => {
    if (playingRef.current) stop();
    else void start();
  }, [start, stop]);

  // Returning from a background tab: re-anchor the timeline so notes never fire
  // as an overdue burst (the original source of the buzzing).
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
        nextChordRef.current = ctx.currentTime + 0.2;
        nextNoteRef.current = ctx.currentTime + 0.5;
        if (ctx.state === "suspended") void ctx.resume().catch(() => undefined);
        if (!timerRef.current) timerRef.current = window.setInterval(schedule, TICK_MS);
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
