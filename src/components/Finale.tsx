import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, Download, Heart, Share2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { downloadChandniKeepsake } from "../lib/keepsake";
import { ConfettiBurst, StarField } from "./Visuals";

const PROMISE_KEY = "chandni-friendship-sealed-v1";
const HOLD_DURATION = 1400;

export default function Finale({ onNotify }: { onNotify: (message: string) => void }) {
  const [sealed, setSealed] = useState(() => {
    try { return window.localStorage.getItem(PROMISE_KEY) === "yes"; } catch { return false; }
  });
  const [progress, setProgress] = useState(sealed ? 1 : 0);
  const [burst, setBurst] = useState(0);
  const [downloading, setDownloading] = useState(false);
  const [sharing, setSharing] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startTimeRef = useRef(0);
  const progressRef = useRef(sealed ? 1 : 0);
  const holdingRef = useRef(false);
  const completedRef = useRef(sealed);
  const reduce = useReducedMotion();

  const complete = useCallback(() => {
    holdingRef.current = false;
    completedRef.current = true;
    progressRef.current = 1;
    setProgress(1);
    setSealed(true);
    setBurst(Date.now());
    try { window.localStorage.setItem(PROMISE_KEY, "yes"); } catch { /* Storage is optional. */ }
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  const tick = useCallback((time: number) => {
    if (!holdingRef.current) return;
    const value = Math.min((time - startTimeRef.current) / HOLD_DURATION, 1);
    progressRef.current = value;
    setProgress(value);
    if (value >= 1) complete();
    else rafRef.current = requestAnimationFrame(tick);
  }, [complete]);

  const startHolding = useCallback(() => {
    if (completedRef.current || holdingRef.current) return;
    holdingRef.current = true;
    startTimeRef.current = performance.now() - progressRef.current * HOLD_DURATION;
    rafRef.current = requestAnimationFrame(tick);
  }, [tick]);

  const stopHolding = useCallback(() => {
    if (!holdingRef.current) return;
    holdingRef.current = false;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (!completedRef.current) {
      progressRef.current = 0;
      setProgress(0);
    }
  }, []);

  useEffect(() => () => {
    holdingRef.current = false;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
  }, []);

  const saveKeepsake = async () => {
    if (downloading) return;
    setDownloading(true);
    const success = await downloadChandniKeepsake();
    setDownloading(false);
    onNotify(success ? "Your moonlight keepsake has been downloaded." : "The keepsake could not be downloaded here. Try opening this page in Safari or Chrome.");
  };

  const shareSurprise = async () => {
    if (sharing) return;
    setSharing(true);
    const data = {
      title: "A little moonlight for Chandni",
      text: "Chandni, there is a little universe of moonlight waiting here for you.",
      url: window.location.href,
    };
    try {
      if (navigator.share) {
        await navigator.share(data);
        onNotify("Surprise shared. Moonlight is on its way.");
      } else {
        let copied = false;
        if (navigator.clipboard?.writeText) {
          try { await navigator.clipboard.writeText(window.location.href); copied = true; } catch { copied = false; }
        }
        if (!copied) {
          const field = document.createElement("textarea");
          field.value = window.location.href;
          field.style.position = "fixed";
          field.style.opacity = "0";
          document.body.appendChild(field);
          field.select();
          copied = document.execCommand("copy");
          field.remove();
        }
        onNotify(copied ? "Link copied. Send a little moonlight to someone you love." : "Copy the page address from your browser to share this surprise.");
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        // Closing the native share sheet is not an error worth alarming anyone about.
      } else {
        onNotify("Sharing was unavailable. You can copy the page address from your browser instead.");
      }
    } finally {
      setSharing(false);
    }
  };

  return (
    <section id="promise" className="grain relative flex min-h-[100svh] items-center overflow-hidden bg-[#100e1d] px-5 py-24 sm:px-8 sm:py-28">
      <div className="absolute inset-0">
        <img src="/images/chandni-moonlight.jpg" alt="" className="h-full w-full object-cover object-[50%_85%] opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#111322] via-[#151122]/90 to-[#100e1d]/95" />
      </div>
      <StarField count={35} className="opacity-55" />
      <ConfettiBurst burst={burst} />

      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 60 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-5 flex items-center justify-center gap-3 text-[#d7b775]">
            <span className="h-px w-8 bg-[#d7b775]/50" />
            <p className="text-[9px] font-semibold uppercase tracking-[0.28em]">One last thing, best friend</p>
            <span className="h-px w-8 bg-[#d7b775]/50" />
          </div>
          <h2 className="text-balance font-display text-[clamp(3.5rem,11vw,7.8rem)] leading-[0.87] tracking-[-0.045em] text-[#f7f0e5]">
            In every version of life,<br /><em className="gold-text font-normal">I choose our friendship.</em>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-[#c2b6c5] sm:text-base">Through new cities, busy weeks, terrible jokes, big dreams and all the growing up still left to do—I hope we never forget how lucky we are to have each other.</p>
        </motion.div>

        <motion.div
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "visible"}
          viewport={{ once: true, amount: 0.25 }}
          variants={{ visible: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }}
          className="mx-auto mt-9 grid max-w-3xl gap-2 text-left sm:grid-cols-3 sm:gap-4"
        >
          {[
            "Celebrate your wins like they are my own",
            "Stay through the quiet, difficult chapters",
            "Always have time for your 2 a.m. thoughts",
          ].map((promise, index) => (
            <motion.div key={promise} variants={{ hidden: { opacity: 0, y: 25 }, visible: { opacity: 1, y: 0 } }} className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.035] px-4 py-3 sm:block sm:px-5 sm:py-5 sm:text-center">
              <span className="font-display text-xl italic text-[#d7b775] sm:block">0{index + 1}</span>
              <p className="text-[10px] leading-5 text-[#c4b9c6] sm:mt-2">{promise}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-10 flex flex-col items-center">
          <motion.button
            onPointerDown={(event) => { event.currentTarget.setPointerCapture(event.pointerId); startHolding(); }}
            onPointerUp={stopHolding}
            onPointerCancel={stopHolding}
            onKeyDown={(event) => {
              if ((event.key === " " || event.key === "Enter") && !event.repeat) { event.preventDefault(); startHolding(); }
            }}
            onKeyUp={(event) => { if (event.key === " " || event.key === "Enter") stopHolding(); }}
            onBlur={stopHolding}
            disabled={sealed}
            className={`relative flex h-28 w-28 items-center justify-center rounded-full border transition-transform active:scale-95 ${sealed ? "border-[#d7b775]/50 bg-[#d7b775]/15 text-[#f0d797]" : "border-[#d7b775]/30 bg-[#d7b775]/[0.07] text-[#e6c983] hover:bg-[#d7b775]/15"}`}
            aria-label={sealed ? "Friendship promise sealed" : "Press and hold to seal our friendship promise"}
            whileTap={reduce ? undefined : { scale: 0.95 }}
          >
            <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(215,183,117,.12)" strokeWidth="1.5" />
              <circle cx="50" cy="50" r="46" fill="none" stroke="#e5c77f" strokeWidth="2" strokeLinecap="round" strokeDasharray="289.03" strokeDashoffset={289.03 * (1 - progress)} className={progress > 0 && progress < 1 ? "" : "transition-[stroke-dashoffset] duration-200"} />
            </svg>
            <AnimatePresence mode="wait">
              {sealed ? (
                <motion.span key="sealed" initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 0 }} className="flex flex-col items-center gap-1"><Check size={27} /><span className="text-[7px] font-bold uppercase tracking-[0.2em]">Sealed</span></motion.span>
              ) : (
                <motion.span key="heart" exit={{ scale: 0 }} className="flex flex-col items-center gap-1"><Heart size={26} fill={progress > 0 ? "currentColor" : "none"} /><span className="text-[7px] font-bold uppercase tracking-[0.2em]">Hold</span></motion.span>
              )}
            </AnimatePresence>
          </motion.button>
          <div className="mt-4 min-h-[50px]">
            <AnimatePresence mode="wait">
              {sealed ? (
                <motion.div key="promise-done" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
                  <p className="font-display text-2xl italic text-[#ecd498]">Promise sealed. You are stuck with me.</p>
                  <p className="mt-1 text-[8px] uppercase tracking-[0.22em] text-white/35">No take-backs. Not that you would want any.</p>
                </motion.div>
              ) : (
                <motion.div key="promise-hold" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <p className="text-[9px] font-semibold uppercase tracking-[0.23em] text-[#d7b775]">Press & hold to seal our forever friendship</p>
                  <p className="mt-2 text-[8px] uppercase tracking-[0.16em] text-white/30">{progress > 0 ? "Keep holding… almost there" : "A tiny pinky promise, upgraded for the internet"}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mx-auto mt-8 flex max-w-md flex-col justify-center gap-3 sm:flex-row">
          <button onClick={saveKeepsake} disabled={downloading} className="flex items-center justify-center gap-2 rounded-full bg-[#e3c47f] px-6 py-3.5 text-[9px] font-bold uppercase tracking-[0.18em] text-[#241c2b] transition hover:bg-[#f0d79e] active:scale-95 disabled:opacity-60"><Download size={14} /> {downloading ? "Making your keepsake…" : "Save a keepsake"}</button>
          <button onClick={shareSurprise} disabled={sharing} className="flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3.5 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#e9deeb] transition hover:bg-white/10 active:scale-95 disabled:opacity-60"><Share2 size={14} /> {sharing ? "Opening share…" : "Share this surprise"}</button>
        </div>

        <div className="mt-14 border-t border-[#d7b775]/15 pt-7">
          <p className="font-display text-2xl italic text-[#cbb6c5]">Humari dosti ka koi expiry date nahi.</p>
          <p className="mt-3 text-[8px] uppercase tracking-[0.3em] text-[#d7b775]/55">Made with a ridiculous amount of love · For Chandni Maurya</p>
        </div>
      </div>
    </section>
  );
}
