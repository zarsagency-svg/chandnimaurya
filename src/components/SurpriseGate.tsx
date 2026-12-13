import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import { useState } from "react";
import { FloralDivider } from "./Visuals";

export default function SurpriseGate({ onOpen, soundAvailable }: { onOpen: (withSound: boolean) => void; soundAvailable: boolean }) {
  const [withSound, setWithSound] = useState(true);
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="paper-grain grain fixed inset-0 z-[100] flex min-h-[100svh] items-center justify-center overflow-y-auto px-5 py-10 text-[#251d2c]"
      exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.06, filter: "blur(8px)" }}
      transition={{ duration: reduce ? 0.2 : 1.05, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="absolute inset-3 rounded-[2rem] border border-[#a7834b]/30 sm:inset-6" aria-hidden="true" />
      <div className="absolute inset-5 rounded-[1.6rem] border border-[#a7834b]/10 sm:inset-8" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.16]" aria-hidden="true">{Array.from({ length: 22 }, (_, i) => (<span key={i} className="absolute rounded-full bg-[#8a6c4b]" style={{ left: `${(i * 43.7 + 9) % 100}%`, top: `${(i * 57.3 + 11) % 100}%`, width: i % 6 === 0 ? 2 : 1, height: i % 6 === 0 ? 2 : 1, opacity: 0.35 + (i % 4) * 0.15 }} />))}</div>

      <motion.div
        className="relative z-10 mx-auto w-full max-w-md text-center"
        initial={reduce ? false : "hidden"}
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.13, delayChildren: 0.2 } } }}
      >
        <motion.div variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0 } }} className="mb-7 flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-[#a7834b]/60" />
          <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-[#84643d]">A surprise, sealed with love</span>
          <span className="h-px w-8 bg-[#a7834b]/60" />
        </motion.div>

        <motion.div
          variants={{ hidden: { opacity: 0, y: 45, rotate: -4 }, visible: { opacity: 1, y: 0, rotate: -2 } }}
          transition={{ type: "spring", stiffness: 90, damping: 16 }}
          className="relative mx-auto mb-9 h-[178px] w-[278px] max-w-full drop-shadow-[0_24px_35px_rgba(75,50,41,0.16)] sm:h-[196px] sm:w-[310px]"
          aria-hidden="true"
        >
          <div className="absolute inset-0 overflow-hidden rounded-lg border border-[#c4a678] bg-[#e9ddc9]">
            <div className="absolute inset-x-5 bottom-4 top-8 rounded-sm bg-[#faf5eb] px-5 pt-7 text-center shadow-sm">
              <p className="font-display text-xl italic text-[#8a6c4b]">For my favourite person</p>
              <div className="mx-auto mt-4 h-px w-24 bg-[#b99a6b]/40" />
            </div>
            <svg className="absolute inset-0 h-full w-full" viewBox="0 0 310 196" preserveAspectRatio="none">
              <path d="M0 0L155 111L310 0" fill="#f2e8d8" stroke="#c4a678" strokeWidth="1" />
              <path d="M0 196L119 82M310 196L191 82" stroke="#c4a678" strokeOpacity=".55" />
            </svg>
          </div>
          <motion.div
            className="absolute left-1/2 top-[48%] flex h-[66px] w-[66px] items-center justify-center rounded-full border border-[#81505a] bg-[#985f68] text-[#f3d9c3] shadow-[0_5px_12px_rgba(89,42,49,.35),inset_0_0_0_5px_rgba(255,255,255,.08)]"
            style={{ x: "-50%", y: "-50%" }}
            animate={reduce ? undefined : { rotate: [0, 3, -2, 0], scale: [1, 1.035, 1] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="font-display text-2xl tracking-tight">CM</span>
            <span className="absolute inset-1 rounded-full border border-dashed border-[#f3d9c3]/40" />
          </motion.div>
        </motion.div>

        <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }}>
          <p className="mb-1 font-display text-xl italic text-[#8c6a50]">Especially for</p>
          <h1 className="font-display text-[3.25rem] leading-[0.9] tracking-[-0.04em] text-[#2b2030] sm:text-6xl">Chandni Maurya</h1>
          <p className="mt-3 text-xs tracking-[0.35em] text-[#9a7353]">चाँदनी</p>
          <FloralDivider />
          <p className="mx-auto max-w-xs text-xs leading-6 text-[#75636a]">There is a little world of moonlight, memories and things I never say enough waiting inside.</p>
        </motion.div>

        <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="mx-auto mt-7 max-w-xs">
          <button
            onClick={() => onOpen(withSound)}
            className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#231c2d] px-6 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f5e8cd] shadow-[0_12px_30px_rgba(35,28,45,.2)] transition-transform active:scale-[0.98]"
          >
            Unwrap your surprise
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          {soundAvailable && (
            <button
              onClick={() => setWithSound((value) => !value)}
              className="mx-auto mt-4 flex items-center gap-2 rounded-full px-3 py-2 text-[10px] text-[#806d6b] transition hover:bg-[#8c6a50]/5"
              role="switch"
              aria-checked={withSound}
            >
              {withSound ? <Volume2 size={13} /> : <VolumeX size={13} />}
              {withSound ? "Open with a gentle melody" : "Open in quiet mode"}
              <span className={`relative ml-1 h-4 w-7 rounded-full transition-colors ${withSound ? "bg-[#9a7457]" : "bg-[#c8bdb0]"}`}>
                <span className={`absolute top-0.5 h-3 w-3 rounded-full bg-white shadow-sm transition-transform ${withSound ? "translate-x-3.5" : "translate-x-0.5"}`} />
              </span>
            </button>
          )}
        </motion.div>
      </motion.div>
      <p className="absolute bottom-6 left-0 right-0 text-center text-[8px] uppercase tracking-[0.3em] text-[#9c8876] sm:bottom-9">Best enjoyed slowly</p>
    </motion.div>
  );
}
