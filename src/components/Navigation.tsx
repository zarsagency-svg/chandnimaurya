import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { Menu, MoonStar, Volume2, VolumeX, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { StarField } from "./Visuals";

const chapters = [
  { id: "letter", number: "01", title: "A letter for you", subtitle: "No occasion needed" },
  { id: "moonlight", number: "02", title: "Your name in moonlight", subtitle: "A little truth about Chandni" },
  { id: "reasons", number: "03", title: "The constellation", subtitle: "Six truths to discover" },
  { id: "moments", number: "04", title: "Our little moments", subtitle: "The magic in the ordinary" },
  { id: "open-when", number: "05", title: "Open when you need me", subtitle: "Five emergency letters" },
  { id: "wishes", number: "06", title: "Send a wish", subtitle: "The moon is listening" },
  { id: "promise", number: "07", title: "Our forever promise", subtitle: "One last thing" },
];

export default function Navigation({
  opened,
  isPlaying,
  soundAvailable,
  onToggleSound,
}: {
  opened: boolean;
  isPlaying: boolean;
  soundAvailable: boolean;
  onToggleSound: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const menuCloseRef = useRef<HTMLButtonElement>(null);
  const { scrollY, scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  useMotionValueEvent(scrollY, "change", (value) => setScrolled(value > 60));

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    const timer = window.setTimeout(() => menuCloseRef.current?.focus(), 120);
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      menuTriggerRef.current?.focus();
    };
  }, [menuOpen]);

  const goTo = (id: string) => {
    setMenuOpen(false);
    window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" }), 180);
  };

  return (
    <>
      <motion.header
        initial={{ y: -90 }}
        animate={opened ? { y: 0 } : { y: -90 }}
        transition={{ delay: 0.6, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-[60] transition-colors duration-500 ${scrolled && !menuOpen ? "border-b border-white/[0.06] bg-[#100e1d]/75 backdrop-blur-xl" : "bg-transparent"}`}
      >
        <motion.div className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-[#b78569] via-[#efd697] to-[#b98aa1]" style={{ scaleX: scrollYProgress }} />
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-4 sm:px-7">
          <button onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })} className="group flex items-center gap-3 text-left" aria-label="Back to the beginning">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#ecd392]/30 bg-[#151020]/20 font-display text-base text-[#f0d9a1] backdrop-blur-md transition group-hover:bg-[#ecd392]/10">CM</span>
            <span className="hidden sm:block"><span className="block text-[8px] font-semibold uppercase tracking-[0.24em] text-[#f2e5c9]/80">A little moonlight</span><span className="mt-0.5 block font-display text-sm italic text-[#f2e5c9]/55">for Chandni</span></span>
          </button>
          <div className="flex items-center gap-2">
            {soundAvailable && (
              <button onClick={onToggleSound} className="flex h-10 items-center gap-2 rounded-full border border-white/10 bg-[#151020]/25 px-3 text-[#f3e7cf]/80 backdrop-blur-md transition hover:bg-white/10" aria-label={isPlaying ? "Pause moonlight melody" : "Play moonlight melody"} aria-pressed={isPlaying}>
                {isPlaying ? <Volume2 size={15} /> : <VolumeX size={15} />}
                <span className="hidden text-[8px] font-semibold uppercase tracking-[0.18em] sm:inline">{isPlaying ? "Melody on" : "Melody off"}</span>
                {isPlaying && <span className="flex h-3 items-center gap-[2px]" aria-hidden="true">{[0, 1, 2].map((bar) => <motion.span key={bar} className="h-3 w-[2px] origin-center bg-[#e5c77f]" animate={reduce ? undefined : { scaleY: [0.3, 1, 0.5, 0.85, 0.3] }} transition={{ duration: 1.2, delay: bar * 0.15, repeat: Infinity, ease: "easeInOut" }} />)}</span>}
              </button>
            )}
            <button ref={menuTriggerRef} onClick={() => setMenuOpen(true)} className="flex h-10 items-center gap-2 rounded-full border border-white/10 bg-[#151020]/25 px-3 text-[#f3e7cf]/80 backdrop-blur-md transition hover:bg-white/10" aria-label="Open chapter menu" aria-expanded={menuOpen}>
              <Menu size={16} /><span className="hidden text-[8px] font-semibold uppercase tracking-[0.18em] sm:inline">Chapters</span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div className="fixed inset-0 z-[80] overflow-y-auto bg-[#131020]/[0.985] px-5 pb-8 pt-5 backdrop-blur-2xl sm:px-8" initial={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "circle(0% at 92% 5%)" }} animate={{ opacity: 1, clipPath: "circle(150% at 92% 5%)" }} exit={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "circle(0% at 92% 5%)" }} transition={{ duration: reduce ? 0.2 : 0.65, ease: [0.76, 0, 0.24, 1] }} role="dialog" aria-modal="true" aria-label="Surprise chapters">
            <StarField count={30} className="fixed opacity-35" />
            <div className="relative mx-auto max-w-3xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3"><MoonStar size={18} className="text-[#d7b775]" /><span className="text-[9px] font-semibold uppercase tracking-[0.26em] text-[#d7b775]">Your little universe</span></div>
                <button ref={menuCloseRef} onClick={() => setMenuOpen(false)} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-white/70 transition hover:bg-white/10 hover:text-white" aria-label="Close chapter menu"><X size={20} /></button>
              </div>
              <div className="mt-10 sm:mt-14">
                <p className="font-display text-3xl italic text-[#bfaec1]">Where shall we go, Chandni?</p>
                <nav className="mt-6" aria-label="Chapters">
                  {chapters.map((chapter, index) => (
                    <motion.button
                      key={chapter.id}
                      onClick={() => goTo(chapter.id)}
                      initial={reduce ? false : { opacity: 0, x: 45 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.16 + index * 0.055, duration: 0.45 }}
                      className="group flex w-full items-center gap-4 border-b border-white/[0.07] py-4 text-left transition hover:border-[#d7b775]/30 sm:gap-7 sm:py-5"
                    >
                      <span className="w-6 font-display text-lg italic text-[#d7b775]/60">{chapter.number}</span>
                      <span className="flex-1"><span className="block font-display text-[1.75rem] leading-none text-[#f3eadf] transition group-hover:translate-x-1 group-hover:text-[#ecd498] sm:text-4xl">{chapter.title}</span><span className="mt-1.5 block text-[8px] uppercase tracking-[0.17em] text-white/30">{chapter.subtitle}</span></span>
                      <span className="text-[#d7b775]/40 transition-transform group-hover:translate-x-1">↗</span>
                    </motion.button>
                  ))}
                </nav>
              </div>
              <p className="mt-8 text-center font-display text-lg italic text-white/35">Take your time. This little world is not going anywhere.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
