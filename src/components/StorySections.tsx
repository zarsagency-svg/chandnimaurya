import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useRef } from "react";
import { littleMoments } from "../content";
import { Diya, FloralDivider, SectionHeading, StarField } from "./Visuals";

export function LetterSection() {
  const reduce = useReducedMotion();
  return (
    <section id="letter" className="paper-grain grain relative overflow-hidden px-5 py-24 text-[#2b2330] sm:px-8 sm:py-32">
      <div className="absolute -left-24 top-20 h-64 w-64 rounded-full border border-[#b28b5c]/10" aria-hidden="true" />
      <div className="absolute -left-16 top-28 h-48 w-48 rounded-full border border-[#b28b5c]/10" aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          light
          eyebrow="Before anything else"
          title={<>No special occasion.<br /><em className="font-normal text-[#9b6d6d]">You are the occasion.</em></>}
        />

        <motion.article
          initial={reduce ? false : { opacity: 0, y: 90, rotate: -2.5, scale: 0.96 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0, rotate: -0.6, scale: 1 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-14 max-w-3xl border border-[#b79b72]/25 bg-[#fffaf0]/80 px-6 py-9 shadow-[0_28px_80px_rgba(75,53,43,.12)] sm:px-14 sm:py-14"
        >
          <span className="absolute left-3 top-3 h-8 w-8 border-l border-t border-[#b28b5c]/35" />
          <span className="absolute bottom-3 right-3 h-8 w-8 border-b border-r border-[#b28b5c]/35" />
          <div className="mb-8 flex items-center justify-between border-b border-[#ad916b]/20 pb-5">
            <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#9b7c58]">A letter for you</p>
            <p className="font-display text-sm italic text-[#9b7c58]">No date needed</p>
          </div>
          <motion.div
            initial={reduce ? false : "hidden"}
            whileInView={reduce ? undefined : "visible"}
            viewport={{ once: true, amount: 0.25 }}
            variants={{ visible: { transition: { staggerChildren: 0.14 } } }}
          >
            <motion.p variants={{ hidden: { opacity: 0, x: -20 }, visible: { opacity: 1, x: 0 } }} className="font-display text-4xl italic text-[#8f5e68] sm:text-5xl">Dear Chandni,</motion.p>
            <div className="mt-7 space-y-5 font-display text-[1.35rem] leading-[1.55] text-[#403440] sm:text-2xl sm:leading-[1.55]">
              <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                I could have waited for your birthday, a festival, or some other “right” day. But then I thought—why should celebrating you need a date on a calendar?
              </motion.p>
              <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                So here is something I do not say nearly enough: life is warmer, funnier and infinitely better with you in it. Thank you for every conversation that fixed nothing but somehow made everything feel okay. Thank you for knowing the real me and staying. Thank you for being the person I can be completely unfiltered with.
              </motion.p>
              <motion.p variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}>
                I hope you see yourself the way I do—brilliant, kind, a little chaotic in the best way, and so deeply worth celebrating. Not just today. On the ordinary Tuesdays, the difficult days, and all the days in between.
              </motion.p>
            </div>
            <motion.div variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }} className="mt-9 flex items-end justify-between gap-4">
              <div>
                <p className="text-[9px] uppercase tracking-[0.22em] text-[#9b7c58]">Always in your corner,</p>
                <p className="mt-1 font-display text-3xl italic text-[#332536]">Your best friend</p>
              </div>
              <Diya className="h-14 w-16 shrink-0" />
            </motion.div>
          </motion.div>
        </motion.article>
        <p className="mx-auto mt-7 max-w-md text-center text-[10px] leading-5 tracking-wide text-[#8d7c79]">Keep this letter. Come back to it on a day you forget how much you matter.</p>
      </div>
    </section>
  );
}

export function NameMarquee() {
  return (
    <div className="overflow-hidden border-y border-[#d7b775]/15 bg-[#171225] py-5" aria-hidden="true">
      <div className="marquee-track flex items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {["CHANDNI", "चाँदनी", "MOONLIGHT", "CHANDNI", "चाँदनी", "MOONLIGHT"].map((word, i) => (
              <div key={`${copy}-${i}`} className="flex items-center">
                <span className="px-7 font-display text-2xl tracking-[0.12em] text-[#d9c38f] sm:px-12 sm:text-3xl">{word}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-[#b27d88]" />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function MoonlightMeaning() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const moonX = useTransform(scrollYProgress, [0, 0.5, 1], ["-42%", "0%", "48%"]);
  const moonY = useTransform(scrollYProgress, [0, 0.5, 1], ["18%", "-4%", "-22%"]);
  const moonScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.7, 1.55, 0.85]);
  const moonRotate = useTransform(scrollYProgress, [0, 1], [-12, 18]);
  const firstOpacity = useTransform(scrollYProgress, [0, 0.2, 0.32], [1, 1, 0]);
  const firstY = useTransform(scrollYProgress, [0, 0.32], [0, -60]);
  const secondOpacity = useTransform(scrollYProgress, [0.28, 0.42, 0.57, 0.67], [0, 1, 1, 0]);
  const secondScale = useTransform(scrollYProgress, [0.28, 0.67], [0.86, 1.05]);
  const thirdOpacity = useTransform(scrollYProgress, [0.64, 0.79, 1], [0, 1, 1]);
  const thirdY = useTransform(scrollYProgress, [0.64, 1], [55, -10]);
  const orbitRotate = useTransform(scrollYProgress, [0, 1], [0, 210]);
  const bg = useTransform(scrollYProgress, [0, 0.52, 1], ["#100e1d", "#1b1427", "#121322"]);

  return (
    <section ref={ref} id="moonlight" className="relative h-[300svh]" aria-label="The meaning of Chandni">
      <motion.div className="sticky top-0 h-[100svh] overflow-hidden" style={reduce ? { backgroundColor: "#151122" } : { backgroundColor: bg }}>
        <StarField count={42} className="opacity-70" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(173,133,91,.07),transparent_65%)]" />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <motion.div
          className="relative h-[46vw] max-h-[520px] min-h-[250px] w-[46vw] max-w-[520px] min-w-[250px]"
          style={reduce ? { x: 0, y: 0, scale: 1.05 } : { x: moonX, y: moonY, scale: moonScale, rotate: moonRotate }}
        >
          <div className="absolute -inset-[22%] rounded-full bg-[#ecd9a1]/10 blur-2xl" />
          <div className="absolute inset-0 overflow-hidden rounded-full bg-[radial-gradient(circle_at_35%_28%,#fff5d5_0%,#e7d6aa_38%,#c4ad84_72%,#89785f_100%)] shadow-[inset_-25px_-20px_45px_rgba(75,58,49,.35),0_0_80px_rgba(237,216,161,.22)]">
            <span className="absolute left-[15%] top-[25%] h-[15%] w-[20%] rounded-full bg-[#9b896d]/15 blur-[2px]" />
            <span className="absolute bottom-[20%] left-[35%] h-[22%] w-[25%] rounded-full bg-[#9b896d]/15 blur-[3px]" />
            <span className="absolute right-[16%] top-[18%] h-[11%] w-[14%] rounded-full border border-[#9b896d]/15" />
            <span className="absolute right-[24%] top-[48%] h-[8%] w-[9%] rounded-full bg-[#fff8e0]/20" />
          </div>
        </motion.div>
        </div>
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <motion.svg
          className="h-[82vw] max-h-[760px] w-[82vw] max-w-[760px] opacity-25"
          style={reduce ? undefined : { rotate: orbitRotate }}
          viewBox="0 0 600 600"
          fill="none"
          aria-hidden="true"
        >
          <ellipse cx="300" cy="300" rx="285" ry="185" stroke="#d7b775" strokeWidth=".7" strokeDasharray="3 9" />
          <circle cx="63" cy="188" r="4" fill="#efd89b" />
          <circle cx="505" cy="445" r="3" fill="#c78e9d" />
        </motion.svg>
        </div>

        <motion.div className="absolute inset-0 flex items-center justify-center px-6 text-center" style={reduce ? { opacity: 0 } : { opacity: firstOpacity, y: firstY }}>
          <div className="relative max-w-3xl">
            {/* Soft halo behind the copy so the giant moon never swallows the words. */}
            <div className="pointer-events-none absolute -inset-x-8 -inset-y-12 -z-10 rounded-[3rem] bg-[radial-gradient(closest-side,rgba(12,10,24,.82),rgba(12,10,24,.45)_62%,transparent)] blur-md" aria-hidden="true" />
            <p className="mb-5 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#d7b775]">A small truth about your name</p>
            <h2 className="font-display text-[clamp(3rem,12vw,8.5rem)] leading-[0.88] tracking-[-0.045em] text-[#f7f0e5] [text-shadow:0_2px_24px_rgba(8,6,18,.65)]">Your name means<br /><em className="gold-text font-normal [text-shadow:none]">moonlight.</em></h2>
            <p className="mt-7 font-display text-xl italic text-[#d4c8d8] drop-shadow-[0_2px_10px_rgba(8,6,18,.8)] sm:text-2xl">Chandni. चाँदनी. Beautiful in every language.</p>
          </div>
        </motion.div>

        <motion.div className="absolute inset-0 flex items-center justify-center px-6 text-center" style={reduce ? { opacity: 0 } : { opacity: secondOpacity, scale: secondScale }}>
          <div className="max-w-4xl rounded-[2rem] border border-white/[0.05] bg-[#100e1d]/75 px-5 py-8 shadow-[0_20px_80px_rgba(0,0,0,.25)] backdrop-blur-md sm:px-8">
            <p className="mb-5 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#d7b775]">And honestly, it makes sense</p>
            <h2 className="text-balance font-display text-[clamp(3rem,10vw,7rem)] leading-[0.95] tracking-[-0.035em] text-[#fff6e5]">You make ordinary things feel a little more <em className="font-normal text-[#e0b4bd]">magical.</em></h2>
          </div>
        </motion.div>

        <motion.div className="absolute inset-0 flex items-center justify-center px-6" style={reduce ? { opacity: 1 } : { opacity: thirdOpacity, y: thirdY }}>
          <div className="max-w-2xl rounded-[2rem] bg-[#100e1d]/70 px-5 py-7 text-center backdrop-blur-sm sm:px-8 md:mr-[32%]">
            <p className="mb-5 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#d7b775]">But here is my favourite part</p>
            <h2 className="text-balance font-display text-[clamp(2.6rem,8.4vw,6.8rem)] leading-[0.96] tracking-[-0.04em] text-[#f7f0e5]">Even on dark days, you find a way to bring <em className="gold-text font-normal">light.</em></h2>
            <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-[#bfb4c5]">For others. For me. Sometimes even when you are running low on your own. I hope this little corner of the internet gives some of that light back to you.</p>
          </div>
        </motion.div>

        <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3 text-[8px] uppercase tracking-[0.25em] text-[#d7b775]/55">
          <span>Name</span><span className="h-px w-5 bg-[#d7b775]/25" /><span>Light</span><span className="h-px w-5 bg-[#d7b775]/25" /><span>You</span>
        </div>
      </motion.div>
    </section>
  );
}

export function LittleMoments() {
  const reduce = useReducedMotion();
  return (
    <section id="moments" className="relative overflow-hidden bg-[#eee3d5] px-5 py-24 text-[#29212f] sm:px-8 sm:py-32">
      <div className="absolute right-0 top-0 h-80 w-80 translate-x-1/3 -translate-y-1/3 rounded-full border border-[#9d774b]/15" />
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          light
          eyebrow="Our kind of magic"
          title={<>It was never about<br /><em className="font-normal text-[#9c6672]">big moments.</em></>}
          description="It is the tiny, ridiculous, wonderfully ordinary things that make a friendship feel like ours."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:mt-20 lg:gap-5">
          {littleMoments.map((moment, index) => (
            <motion.article
              key={moment.number}
              initial={reduce ? false : { opacity: 0, y: index % 2 ? 90 : 55, rotate: index % 2 ? 2 : -2 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
              className={`group relative min-h-[260px] overflow-hidden rounded-[1.6rem] border p-7 sm:p-9 ${index % 3 === 0 ? "border-[#9d774b]/20 bg-[#f8f1e7]" : index % 3 === 1 ? "border-[#8c6470]/15 bg-[#e6d5d3]" : "border-[#9d774b]/20 bg-[#e5ddd0]"}`}
            >
              <span className="absolute right-6 top-5 font-display text-[4.6rem] italic leading-none tracking-[-0.03em] text-[#6d5060]/[0.13] transition-transform duration-700 group-hover:-translate-y-1 group-hover:scale-105 sm:text-[5.4rem]">{moment.number}</span>
              <div className="relative flex h-full flex-col">
                <div className="mb-10 h-px w-10 origin-left bg-[#9d774b]/50 transition-transform duration-500 group-hover:scale-x-[1.9]" />
                <h3 className="max-w-xs font-display text-[2rem] leading-[1.02] text-[#342735] sm:text-4xl">{moment.title}</h3>
                <p className="mt-5 max-w-md text-[13px] leading-6 text-[#6c5c66]">{moment.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
        <FloralDivider />
        <p className="text-center font-display text-2xl italic text-[#866c6b] sm:text-3xl">Here is to a lifetime more of all four.</p>
      </div>
    </section>
  );
}

export function ScrollInvitation() {
  return (
    <div className="flex justify-center bg-[#100e1d] pb-8 pt-4 text-[#d7b775]/60">
      <div className="flex items-center gap-3 text-[8px] uppercase tracking-[0.25em]"><ArrowDown size={12} /> Keep scrolling, there is more</div>
    </div>
  );
}
