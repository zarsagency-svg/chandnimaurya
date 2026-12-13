import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Mail, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { openWhenNotes } from "../content";
import { FloralDivider, SectionHeading } from "./Visuals";

export default function OpenWhen() {
  const [index, setIndex] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const note = openWhenNotes[index];

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => closeRef.current?.focus(), 120);
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
      triggerRef.current?.focus();
    };
  }, [isOpen]);

  const changeNote = (next: number) => {
    setIndex((next + openWhenNotes.length) % openWhenNotes.length);
  };

  return (
    <section id="open-when" className="paper-grain grain relative overflow-hidden px-5 py-24 text-[#2d2330] sm:px-8 sm:py-32">
      <div className="absolute -right-20 top-32 h-72 w-72 rounded-full border border-[#9f7180]/10" />
      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          light
          eyebrow="Five tiny emergency letters"
          title={<>Open when<br /><em className="font-normal text-[#9c6672]">you need me.</em></>}
          description="For the days I cannot be right beside you. Pick the envelope that matches your moment; there is a little piece of my voice inside."
        />

        <div className="no-scrollbar -mx-5 mt-10 flex snap-x gap-2 overflow-x-auto px-5 pb-3 sm:mx-0 sm:justify-center sm:px-0" role="tablist" aria-label="Choose an open-when letter">
          {openWhenNotes.map((item, itemIndex) => (
            <button
              key={item.id}
              onClick={() => changeNote(itemIndex)}
              role="tab"
              aria-selected={index === itemIndex}
              className={`flex shrink-0 snap-start items-center gap-2 rounded-full border px-4 py-2.5 text-[10px] font-medium transition-all ${index === itemIndex ? "border-[#3a2b3d] bg-[#3a2b3d] text-[#fff6e7] shadow-md" : "border-[#8b6f6e]/20 bg-white/30 text-[#75616b] hover:border-[#8b6f6e]/50"}`}
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
              {item.tab}
            </button>
          ))}
        </div>

        <div className="relative mx-auto mt-7 max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={note.id}
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: 45, rotate: 1.5 }}
              animate={{ opacity: 1, x: 0, rotate: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, x: -45, rotate: -1.5 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-[2rem] border border-[#9c7f68]/25 bg-[#fbf5e9]/70 p-5 shadow-[0_25px_70px_rgba(82,53,52,.12)] sm:p-8"
            >
              <div className="absolute right-0 top-0 h-28 w-28 translate-x-8 -translate-y-8 rounded-full opacity-30 blur-2xl" style={{ backgroundColor: note.color }} />
              <div className="grid items-center gap-7 sm:grid-cols-[0.85fr_1.15fr] sm:gap-10">
                <motion.button
                  ref={triggerRef}
                  onClick={() => setIsOpen(true)}
                  className="group relative mx-auto block h-[190px] w-[270px] max-w-full text-left drop-shadow-[0_18px_20px_rgba(65,43,42,.13)]"
                  whileHover={reduce ? undefined : { y: -5, rotate: -1 }}
                  whileTap={{ scale: 0.98 }}
                  aria-label={`Open letter: ${note.title}`}
                >
                  <div className="absolute inset-x-3 top-0 h-[155px] rounded-sm border border-[#b69d82]/30 bg-[#fffaf0] p-5 transition-transform duration-500 group-hover:-translate-y-3">
                    <p className="font-display text-lg italic text-[#9b6d74]">For Chandni</p>
                    <div className="mt-3 h-px w-20 bg-[#9b6d74]/20" />
                    <div className="mt-2 h-px w-28 bg-[#9b6d74]/15" />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 top-[38px] overflow-hidden rounded-md border border-[#b69d82]/40" style={{ backgroundColor: `${note.color}55` }}>
                    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 270 152" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0 152L104 66Q135 40 166 66L270 152" fill={note.color} fillOpacity=".24" stroke="#9e7c73" strokeOpacity=".3" />
                      <path d="M0 0L111 83Q135 100 159 83L270 0" fill="#f6eadb" fillOpacity=".82" stroke="#9e7c73" strokeOpacity=".3" />
                    </svg>
                  </div>
                  <span className="absolute left-1/2 top-[92px] flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-white/30 bg-[#8f5e68] font-display text-lg text-[#fae6cc] shadow-md">CM</span>
                  <span className="absolute bottom-3 right-4 flex items-center gap-1.5 text-[8px] font-semibold uppercase tracking-[0.18em] text-[#664854]"><Mail size={11} /> Tap to open</span>
                </motion.button>

                <div className="text-center sm:text-left">
                  <p className="font-display text-6xl leading-none text-[#9c6672]/25">{note.number}</p>
                  <h3 className="mt-2 font-display text-[2.5rem] leading-[0.98] text-[#352736] sm:text-5xl">{note.title}</h3>
                  <p className="mt-4 text-[13px] leading-6 text-[#76636b]">{note.preview}</p>
                  <button onClick={() => setIsOpen(true)} className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#332737] px-5 py-3 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#fff0d7] transition hover:bg-[#513c4b] active:scale-95">
                    Read this letter <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex items-center justify-center gap-5">
            <button onClick={() => changeNote(index - 1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#7c626d]/25 text-[#725b67] transition hover:bg-white/50 active:scale-90" aria-label="Previous letter"><ArrowLeft size={16} /></button>
            <p className="text-[9px] uppercase tracking-[0.22em] text-[#8c767b]">{String(index + 1).padStart(2, "0")} / {String(openWhenNotes.length).padStart(2, "0")}</p>
            <button onClick={() => changeNote(index + 1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#7c626d]/25 text-[#725b67] transition hover:bg-white/50 active:scale-90" aria-label="Next letter"><ArrowRight size={16} /></button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div className="fixed inset-0 z-[85] flex items-end justify-center bg-[#17101d]/80 p-0 backdrop-blur-md sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsOpen(false)}>
            <motion.article
              role="dialog"
              aria-modal="true"
              aria-labelledby="open-letter-title"
              className="paper-grain relative max-h-[90svh] w-full max-w-xl overflow-y-auto rounded-t-[2rem] border border-[#d8bc8f]/30 px-6 pb-8 pt-10 text-[#332737] shadow-2xl sm:rounded-[2rem] sm:px-12 sm:py-12"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 120, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 80, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 180, damping: 23 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button ref={closeRef} onClick={() => setIsOpen(false)} className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#705563]/15 text-[#705563] transition hover:bg-[#705563]/10" aria-label="Close letter"><X size={17} /></button>
              <div className="mx-auto mb-5 h-1.5 w-1.5 rounded-full" style={{ backgroundColor: note.color, boxShadow: `0 0 0 7px ${note.color}30` }} />
              <p className="text-center text-[9px] font-semibold uppercase tracking-[0.28em] text-[#9a785a]">Letter {note.number} · For Chandni</p>
              <AnimatePresence mode="wait">
                <motion.div key={note.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <h2 id="open-letter-title" className="mt-5 text-balance text-center font-display text-4xl leading-[1.02] sm:text-5xl">{note.title}</h2>
                  <FloralDivider />
                  <div className="space-y-5 font-display text-[1.35rem] leading-[1.55] text-[#4c3b47] sm:text-2xl">
                    {note.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                  <p className="mt-7 border-l-2 pl-4 font-display text-lg italic leading-7 text-[#936572]" style={{ borderColor: note.color }}>{note.postscript}</p>
                </motion.div>
              </AnimatePresence>
              <div className="mt-8 flex items-center justify-between border-t border-[#8f7475]/15 pt-5">
                <button onClick={() => setIsOpen(false)} className="text-[9px] font-semibold uppercase tracking-[0.18em] text-[#806872]">Keep this close</button>
                <button onClick={() => changeNote(index + 1)} className="flex items-center gap-2 rounded-full bg-[#3c2d3e] px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#fff0db]">Next letter <ArrowRight size={12} /></button>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
