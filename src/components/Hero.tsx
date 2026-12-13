import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Heart, MoonStar, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { StarField } from "./Visuals";

export default function Hero({ opened }: { opened: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const moonButtonRef = useRef<HTMLButtonElement>(null);
  const secretCloseRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const [taps, setTaps] = useState(0);
  const [secretOpen, setSecretOpen] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);
  const shade = useTransform(scrollYProgress, [0, 1], [0.18, 0.72]);

  useEffect(() => {
    if (!secretOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => secretCloseRef.current?.focus(), 120);
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSecretOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
      moonButtonRef.current?.focus();
    };
  }, [secretOpen]);

  const touchMoon = () => {
    const next = taps + 1;
    setTaps(next);
    if (next >= 3) {
      setSecretOpen(true);
      setTaps(0);
    }
  };

  const scrollToLetter = () => document.getElementById("letter")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });

  return (
    <section ref={ref} className="relative h-[125svh] bg-[#100e1d]" aria-label="A moonlit surprise for Chandni Maurya">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <motion.div className="absolute -inset-[6%]" style={reduce ? undefined : { y: imageY, scale: imageScale }}>
          {/* Mobile: tall screens crop the painting gracefully. Desktop: show the
              whole arch so the moon and lanterns stay visible (and tappable). */}
          <div className="absolute inset-0 hidden md:block" aria-hidden="true">
            <img
              src="/images/chandni-moonlight.jpg"
              alt=""
              className="h-full w-full scale-110 object-cover opacity-60 blur-3xl brightness-[0.55] saturate-[0.85]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#0b0916]/70 via-[#100e1d]/35 to-[#100e1d]/85" />
          </div>
          <motion.img
            src="/images/chandni-moonlight.jpg"
            alt="A golden full moon above an Indian palace, with glowing diyas and flowers"
            className="relative h-full w-full object-cover object-[50%_42%] md:object-contain"
            initial={reduce ? false : { scale: 1.06 }}
            animate={opened ? { scale: 1 } : undefined}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.div
            className="absolute inset-0 bg-[#0c0a18]"
            initial={reduce ? false : { opacity: 0.6 }}
            animate={opened ? { opacity: 0 } : undefined}
            transition={{ duration: 1.8, ease: "easeOut" }}
          />
        </motion.div>
        <motion.div className="absolute inset-0 bg-[#0c0a18]" style={reduce ? { opacity: 0.3 } : { opacity: shade }} />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0916]/35 via-transparent via-35% to-[#100e1d]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,transparent_15%,rgba(8,6,18,.3)_100%)]" />
        <StarField count={30} className="opacity-70" />

        <button
          ref={moonButtonRef}
          onClick={touchMoon}
          className="group absolute left-1/2 top-[13%] z-10 h-[34vw] max-h-52 min-h-28 w-[34vw] min-w-28 max-w-56 -translate-x-1/2 rounded-full"
          aria-label="Touch the moon—there may be a secret"
        >
          <motion.span
            className="absolute inset-0 rounded-full border border-[#f5df9e]/0 group-active:border-[#f5df9e]/40"
            animate={taps ? { scale: [1, 1.16, 1], opacity: [0.8, 0, 0] } : { opacity: 0 }}
            transition={{ duration: 0.65 }}
            key={taps}
          />
        </button>

        <motion.div
          className="absolute inset-x-0 top-[30%] z-10 mx-auto flex max-w-5xl flex-col items-center px-5 text-center sm:top-[32%]"
          style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
          initial={reduce ? false : "hidden"}
          animate={opened ? "visible" : "hidden"}
          variants={{ visible: { transition: { staggerChildren: 0.14, delayChildren: 0.35 } } }}
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.8 }}
            className="mb-4 flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.28em] text-[#f0d9a1] sm:text-[10px]"
          >
            <MoonStar size={13} />
            <span>For my best friend, my favourite person</span>
          </motion.div>

          <div className="overflow-hidden pb-2">
            <motion.h1
              variants={{ hidden: { y: "110%", rotate: 2 }, visible: { y: 0, rotate: 0 } }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              className="gold-text font-display text-[clamp(4.7rem,20vw,11rem)] leading-[0.72] tracking-[-0.065em] drop-shadow-[0_8px_30px_rgba(0,0,0,.35)]"
            >
              Chandni
            </motion.h1>
          </div>
          <motion.p
            variants={{ hidden: { opacity: 0, letterSpacing: "0.7em" }, visible: { opacity: 1, letterSpacing: "0.42em" } }}
            transition={{ duration: 1.1 }}
            className="mt-5 pl-[0.42em] text-[12px] font-medium uppercase text-[#f5ead7] sm:text-sm"
          >
            Maurya
          </motion.p>
          <motion.p
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            className="mt-6 max-w-md text-balance font-display text-[1.35rem] italic leading-6 text-[#f6eee2]/90 sm:text-2xl sm:leading-8"
          >
            “Some people feel like home. You feel like home with a whole sky full of stars.”
          </motion.p>
          <motion.button
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
            onClick={scrollToLetter}
            className="group mt-7 flex items-center gap-3 rounded-full border border-[#f0d9a1]/35 bg-[#151020]/25 px-6 py-3 text-[9px] font-semibold uppercase tracking-[0.23em] text-[#f6e9cc] backdrop-blur-md transition hover:border-[#f0d9a1]/70 hover:bg-[#f0d9a1]/10 active:scale-95"
          >
            Begin our little story
            <ArrowDown size={14} className="transition-transform group-hover:translate-y-1" />
          </motion.button>
        </motion.div>

        <motion.div
          className="absolute bottom-5 left-0 right-0 z-10 flex flex-col items-center gap-2 text-[#f3dfb7]/65"
          initial={{ opacity: 0 }}
          animate={opened ? { opacity: 1 } : {}}
          transition={{ delay: 2.2, duration: 1 }}
          style={reduce ? undefined : { opacity: contentOpacity }}
        >
          <span className="text-[8px] uppercase tracking-[0.3em]">Scroll slowly</span>
          <div className="h-8 w-px overflow-hidden bg-white/15"><motion.div className="h-4 w-px bg-[#f3dfb7]" animate={reduce ? undefined : { y: [-16, 32] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }} /></div>
        </motion.div>

        <div className="absolute bottom-7 left-4 z-10 max-w-[92px] text-left text-[7px] uppercase leading-3 tracking-[0.18em] text-[#f3dfb7]/45 sm:left-5 sm:max-w-none sm:text-[8px] sm:tracking-[0.25em]">Psst… the moon keeps a secret</div>
      </div>

      <AnimatePresence>
        {secretOpen && (
          <motion.div className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0b0916]/75 p-5 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSecretOpen(false)}>
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="secret-title"
              className="glass-night grain relative w-full max-w-sm overflow-hidden rounded-[2rem] px-7 py-9 text-center"
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.75, y: 50, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 170, damping: 19 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button ref={secretCloseRef} onClick={() => setSecretOpen(false)} className="absolute right-4 top-4 rounded-full p-2 text-white/50 hover:bg-white/10 hover:text-white" aria-label="Close secret note"><X size={18} /></button>
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#e4c681]/25 bg-[#e4c681]/10 text-[#e4c681]"><Heart size={22} fill="currentColor" className="opacity-80" /></div>
              <p className="text-[9px] uppercase tracking-[0.28em] text-[#d7b775]">You found the moon’s secret</p>
              <h2 id="secret-title" className="mt-4 font-display text-4xl leading-tight text-[#f7f0e5]">No matter where life takes us…</h2>
              <p className="mt-5 font-display text-2xl italic leading-8 text-[#d9c9d7]">you will always have a home in my heart, and a best friend in your corner.</p>
              <p className="mt-6 text-[9px] uppercase tracking-[0.2em] text-white/40">Three taps. One forever promise.</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
