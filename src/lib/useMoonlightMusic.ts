import { useCallback, useEffect, useRef, useState } from "react";

type AudioContextConstructor = typeof AudioContext;

const melody = [0, 2, 4, 3, 1, 2, 0, 4, 2, 3, 1, 0, 2, 4, 3, 2];
const scale = [293.66, 329.63, 369.99, 440, 493.88];

export function useMoonlightMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [available, setAvailable] = useState(true);
  const contextRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | null>(null);
  const nextTimeRef = useRef(0);
  const stepRef = useRef(0);
  const playingRef = useRef(false);

  const pluck = useCallback((frequency: number, time: number, soft = false) => {
    const ctx = contextRef.current;
    const master = masterRef.current;
    if (!ctx || !master) return;

    const envelope = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const oscillator = ctx.createOscillator();
    const shimmer = ctx.createOscillator();
    const shimmerGain = ctx.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, time);
    shimmer.type = "triangle";
    shimmer.frequency.setValueAtTime(frequency * 2, time);
    shimmerGain.gain.setValueAtTime(soft ? 0.018 : 0.028, time);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1800, time);

    const volume = soft ? 0.038 : 0.075;
    envelope.gain.setValueAtTime(0.0001, time);
    envelope.gain.exponentialRampToValueAtTime(volume, time + 0.045);
    envelope.gain.exponentialRampToValueAtTime(0.0001, time + 2.6);

    oscillator.connect(filter);
    shimmer.connect(shimmerGain);
    shimmerGain.connect(filter);
    filter.connect(envelope);
    envelope.connect(master);
    oscillator.start(time);
    shimmer.start(time);
    oscillator.stop(time + 2.8);
    shimmer.stop(time + 2.8);
  }, []);

  const schedule = useCallback(() => {
    const ctx = contextRef.current;
    if (!ctx || !playingRef.current) return;
    while (nextTimeRef.current < ctx.currentTime + 2.5) {
      const step = stepRef.current;
      const note = scale[melody[step % melody.length]];
      pluck(note, nextTimeRef.current);
      if (step % 4 === 0) pluck(note / 2, nextTimeRef.current, true);
      if (step % 8 === 6) pluck(scale[(melody[step % melody.length] + 2) % scale.length] * 2, nextTimeRef.current + 0.3, true);
      nextTimeRef.current += step % 4 === 3 ? 1.15 : 0.78;
      stepRef.current += 1;
    }
  }, [pluck]);

  const initialise = useCallback(() => {
    if (contextRef.current) return true;
    try {
      const AudioCtor = (window.AudioContext || (window as typeof window & { webkitAudioContext?: AudioContextConstructor }).webkitAudioContext);
      if (!AudioCtor) {
        setAvailable(false);
        return false;
      }
      const ctx = new AudioCtor();
      const master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);
      contextRef.current = ctx;
      masterRef.current = master;
      return true;
    } catch {
      setAvailable(false);
      return false;
    }
  }, []);

  const start = useCallback(async () => {
    if (!initialise()) return;
    const ctx = contextRef.current;
    const master = masterRef.current;
    if (!ctx || !master) return;
    try {
      await ctx.resume();
      playingRef.current = true;
      setIsPlaying(true);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.65, ctx.currentTime + 1.4);
      nextTimeRef.current = ctx.currentTime + 0.08;
      schedule();
      if (timerRef.current) window.clearInterval(timerRef.current);
      timerRef.current = window.setInterval(schedule, 700);
    } catch {
      setAvailable(false);
      setIsPlaying(false);
    }
  }, [initialise, schedule]);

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
    master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.45);
  }, []);

  const toggle = useCallback(() => {
    if (playingRef.current) stop();
    else void start();
  }, [start, stop]);

  useEffect(() => () => {
    playingRef.current = false;
    if (timerRef.current) window.clearInterval(timerRef.current);
    void contextRef.current?.close();
  }, []);

  return { isPlaying, available, start, stop, toggle };
}
