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

  // The moon sits beside the copy on desktop and above it on mobile — either
  // way it never travels behind the words, so text stays crisp and readable.
  const moonRotate = useTransform(scrollYProgress, [0, 1], [-8, 14]);
  const moonFloat = useTransform(scrollYProgress, [0, 0.5, 1], ["0%", "-6%", "-2%"]);
  const haloOpacity = useTransform(scrollYProgress, [0, 0.4, 1], [0.5, 0.85, 0.6]);
  const firstOpacity = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
  const secondOpacity = useTransform(scrollYProgress, [0.26, 0.4, 0.58, 0.68], [0, 1, 1, 0]);
  const thirdOpacity = useTransform(scrollYProgress, [0.62, 0.78, 1], [0, 1, 1]);
  const bg = useTransform(scrollYProgress, [0, 0.52, 1], ["#100e1d", "#1a1428", "#121322"]);

  return (
    <section ref={ref} id="moonlight" className="relative h-[260svh]" aria-label="The meaning of Chandni">
      <motion.div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden px-5 pt-20 pb-14 sm:px-8" style={reduce ? { backgroundColor: "#151122" } : { backgroundColor: bg }}>
        <StarField count={38} className="opacity-60" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(173,133,91,.10),transparent_60%)]" aria-hidden="true" />

        <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center gap-7 sm:gap-9 lg:flex-row lg:justify-between lg:gap-14">
          {/* MOON — a painted orb with craters, halo and orbit ring, always clear of the words */}
          <div className="relative shrink-0" aria-hidden="true">
            <motion.div
              className="relative h-[38vw] max-h-44 min-h-28 w-[38vw] max-w-44 min-w-28 sm:h-56 sm:w-56 lg:h-72 lg:w-72 lg:max-h-none lg:max-w-none"
              style={reduce ? undefined : { rotate: moonRotate, y: moonFloat }}
            >
              <motion.div className="absolute -inset-[28%] rounded-full bg-[#f0d9a2] blur-2xl" style={reduce ? { opacity: 0.35 } : { opacity: haloOpacity }} />
              <div className="absolute -inset-[14%] rounded-full border border-dashed border-[#d7b775]/25" />
              <div className="absolute inset-0 overflow-hidden rounded-full bg-[radial-gradient(circle_at_36%_30%,#fdf3d2_0%,#ecd9ab_42%,#c9b184_74%,#98866a_100%)] shadow-[inset_-18px_-14px_36px_rgba(78,60,50,.35),0_0_70px_rgba(240,217,162,.28)]">
                <span className="absolute left-[18%] top-[26%] h-[16%] w-[21%] rounded-full bg-[#9b896d]/20 blur-[1px]" />
                <span className="absolute bottom-[22%] left-[38%] h-[20%] w-[24%] rounded-full bg-[#9b896d]/18 blur-[2px]" />
                <span className="absolute right-[18%] top-[20%] h-[10%] w-[13%] rounded-full border border-[#9b896d]/25" />
                <span className="absolute right-[26%] top-[50%] h-[7%] w-[8%] rounded-full bg-[#fff8e0]/25" />
                <span className="absolute bottom-[8%] right-[30%] h-[9%] w-[12%] rounded-full bg-[#8f7d63]/15" />
              </div>
            </motion.div>
            <span className="absolute left-1/2 top-full mt-4 w-max -translate-x-1/2 text-[8px] uppercase tracking-[0.3em] text-[#d7b775]/60">चाँदनी · moonlight</span>
          </div>

          {/* COPY — stacked panels cross-fade as you scroll; only one is visible at a time */}
          <div className="relative min-h-[340px] w-full max-w-xl lg:min-h-[330px]">
            <motion.div className="absolute inset-0 flex flex-col justify-center text-center lg:text-left" style={reduce ? { opacity: 1 } : { opacity: firstOpacity }}>
              <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#d7b775]">A small truth about your name</p>
              <h2 className="font-display text-[clamp(2.6rem,10vw,4.6rem)] leading-[0.92] tracking-[-0.035em] text-[#f7f0e5]">
                Your name means<br /><em className="gold-text font-normal">moonlight.</em>
              </h2>
              <p className="mt-4 font-display text-lg italic leading-7 text-[#c9bdd0] sm:text-xl">Chandni. चाँदनी.<br className="sm:hidden" /> Beautiful in every language.</p>
            </motion.div>

            <motion.div className="absolute inset-0 flex flex-col justify-center text-center lg:text-left" style={reduce ? { opacity: 0 } : { opacity: secondOpacity }}>
              <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#d7b775]">And honestly, it makes sense</p>
              <h2 className="font-display text-[clamp(2.1rem,8vw,3.6rem)] leading-[1.02] tracking-[-0.03em] text-[#fff6e5]">
                You make ordinary things feel a little more <em className="font-normal text-[#e0b4bd]">magical.</em>
              </h2>
            </motion.div>

            <motion.div className="absolute inset-0 flex flex-col justify-center text-center lg:text-left" style={reduce ? { opacity: 0 } : { opacity: thirdOpacity }}>
              <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.3em] text-[#d7b775]">But here is my favourite part</p>
              <h2 className="font-display text-[clamp(2.1rem,8vw,3.6rem)] leading-[1.02] tracking-[-0.03em] text-[#f7f0e5]">
                Even on dark days, you find a way to bring <em className="gold-text font-normal">light.</em>
              </h2>
              <p className="mx-auto mt-4 max-w-md text-[13px] leading-6 text-[#bdb3c6] sm:text-sm sm:leading-7 lg:mx-0">
                For others. For me. Sometimes even when you are running low on your own. I hope this little corner of the internet gives some of that light back to you.
              </p>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 items-center gap-3 text-[8px] uppercase tracking-[0.25em] text-[#d7b775]/55">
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
