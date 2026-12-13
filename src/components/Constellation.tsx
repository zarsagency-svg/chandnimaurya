import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useState } from "react";
import { starReasons } from "../content";
import { SectionHeading, StarField } from "./Visuals";

export default function Constellation() {
  const [selected, setSelected] = useState<number | null>(null);
  const [found, setFound] = useState<Set<number>>(new Set());
  const reduce = useReducedMotion();
  const active = starReasons.find((star) => star.id === selected);

  const discover = (id: number) => {
    setSelected(id);
    setFound((previous) => new Set([...previous, id]));
  };

  return (
    <section id="reasons" className="relative overflow-hidden bg-[#100e1d] px-5 py-24 sm:px-8 sm:py-32">
      <StarField count={36} className="opacity-40" />
      <div className="absolute left-1/2 top-24 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-[#6e4b7c]/10 blur-3xl" />
      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="The Chandni constellation"
          title={<>Six truths I hope<br /><em className="gold-text font-normal">you never forget.</em></>}
          description="Tap each glowing star. I hid something in every one of them—and yes, you absolutely have to find all six."
        />

        <div className="relative mx-auto mt-10 h-[430px] max-w-3xl sm:h-[480px]">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 88" preserveAspectRatio="none" aria-hidden="true">
            <motion.path
              d="M17 25L48 14L79 28L65 56L87 76M65 56L31 59L17 25M31 59L48 14"
              fill="none"
              stroke="url(#constellation-line)"
              strokeWidth=".18"
              strokeDasharray="1 1.5"
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              whileInView={reduce ? undefined : { pathLength: 1, opacity: 0.65 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 2.3, ease: "easeInOut" }}
            />
            <defs><linearGradient id="constellation-line" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d7b775" stopOpacity=".2" /><stop offset=".5" stopColor="#d7b775" stopOpacity=".8" /><stop offset="1" stopColor="#c88996" stopOpacity=".25" /></linearGradient></defs>
          </svg>

          {starReasons.map((star, index) => {
            const isFound = found.has(star.id);
            const isActive = selected === star.id;
            return (
              <motion.button
                key={star.id}
                onClick={() => discover(star.id)}
                className="group absolute z-10 flex h-12 w-12 items-center justify-center rounded-full"
                style={{ left: `${star.x}%`, top: `${star.y}%`, x: "-50%", y: "-50%" }}
                initial={reduce ? false : { opacity: 0, scale: 0 }}
                whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + index * 0.12, type: "spring", stiffness: 180, damping: 12 }}
                whileTap={{ scale: 0.8 }}
                aria-label={`Discover truth ${star.id}: ${star.title}`}
                aria-pressed={isActive}
              >
                <motion.span
                  className={`absolute rounded-full ${isActive ? "bg-[#f4d894]/25" : "bg-[#f4d894]/10"}`}
                  style={{ width: star.size * 2.3, height: star.size * 2.3 }}
                  animate={reduce ? undefined : { scale: [0.8, 1.45, 0.8], opacity: [0.25, 0.65, 0.25] }}
                  transition={{ duration: 2.5 + index * 0.3, repeat: Infinity, ease: "easeInOut" }}
                />
                <svg width={star.size + 10} height={star.size + 10} viewBox="0 0 24 24" fill="none" className={`relative transition-all duration-300 ${isFound ? "text-[#f8df9e]" : "text-[#d9caa8]"} ${isActive ? "scale-125 drop-shadow-[0_0_8px_#f4d894]" : "group-hover:scale-110"}`}>
                  <path d="M12 1C12.8 7.2 16.8 11.2 23 12C16.8 12.8 12.8 16.8 12 23C11.2 16.8 7.2 12.8 1 12C7.2 11.2 11.2 7.2 12 1Z" fill="currentColor" />
                  {isFound && <circle cx="12" cy="12" r="2" fill="#fff9e9" />}
                </svg>
                <span className={`absolute top-10 whitespace-nowrap text-[8px] uppercase tracking-[0.15em] transition-opacity ${isActive ? "opacity-100 text-[#e2cb95]" : "opacity-0 text-white/50 group-hover:opacity-100"}`}>{String(star.id).padStart(2, "0")}</span>
              </motion.button>
            );
          })}
          <div className="absolute -bottom-14 left-1/2 w-max -translate-x-1/2 text-center">
            <p className="text-[9px] uppercase tracking-[0.25em] text-[#d7b775]/65">{found.size} of 6 little truths found</p>
            <div className="mt-3 flex justify-center gap-2">
              {starReasons.map((star) => <span key={star.id} className={`h-1 rounded-full transition-all duration-500 ${found.has(star.id) ? "w-5 bg-[#d7b775]" : "w-1 bg-white/20"}`} />)}
            </div>
          </div>
        </div>

        <div className="mx-auto mt-4 min-h-[265px] max-w-2xl">
          <AnimatePresence mode="wait">
            {active ? (
              <motion.article
                key={active.id}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 30, rotateX: -8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: -18, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="glass-night relative overflow-hidden rounded-[1.7rem] px-6 py-8 text-center sm:px-10 sm:py-10"
                aria-live="polite"
              >
                <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-transparent via-[#d7b775]/60 to-transparent" />
                <div className="mx-auto mb-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#d7b775]/25 text-[#d7b775]"><Sparkles size={15} /></div>
                <p className="text-[9px] uppercase tracking-[0.25em] text-[#d7b775]">Truth {String(active.id).padStart(2, "0")} · {active.short}</p>
                <h3 className="mt-3 font-display text-4xl text-[#f7f0e5] sm:text-5xl">{active.title}</h3>
                <p className="mx-auto mt-4 max-w-xl font-display text-xl leading-8 text-[#c9bdca] sm:text-[1.35rem]">{active.note}</p>
              </motion.article>
            ) : (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex min-h-[240px] flex-col items-center justify-center rounded-[1.7rem] border border-dashed border-[#d7b775]/20 px-6 text-center">
                <Sparkles className="mb-4 text-[#d7b775]/60" size={22} />
                <p className="font-display text-2xl italic text-[#c8bbc9]">The sky is waiting for your first tap.</p>
                <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-white/35">Start with any star you like</p>
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {found.size === 6 && (
              <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-5 text-center font-display text-xl italic text-[#e2c98f]">
                All six found. The seventh truth? There will always be more reasons than stars.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
