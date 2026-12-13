import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Check, LockKeyhole, Trash2 } from "lucide-react";
import { FormEvent, useEffect, useRef, useState } from "react";
import { intentions } from "../content";
import { SectionHeading, StarField } from "./Visuals";

type Wish = {
  id: string;
  text: string;
  intention: string;
  createdAt: number;
};

const STORAGE_KEY = "chandni-moonlight-wishes-v1";

function readWishes(): Wish[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((wish): wish is Wish => typeof wish?.id === "string" && typeof wish?.text === "string" && typeof wish?.intention === "string").slice(0, 12);
  } catch {
    return [];
  }
}

export default function WishStudio() {
  const [text, setText] = useState("");
  const [intention, setIntention] = useState(intentions[0].id);
  const [wishes, setWishes] = useState<Wish[]>(readWishes);
  const [released, setReleased] = useState<Wish | null>(null);
  const [error, setError] = useState("");
  const timerRef = useRef<number | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // The experience still works when private browsing blocks storage.
    }
  }, [wishes]);

  useEffect(() => () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
  }, []);

  const releaseWish = (event: FormEvent) => {
    event.preventDefault();
    const clean = text.trim().replace(/\s+/g, " ");
    if (clean.length < 3) {
      setError("Give your wish a few words first.");
      return;
    }
    const wish: Wish = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      text: clean.slice(0, 120),
      intention,
      createdAt: Date.now(),
    };
    setWishes((previous) => [wish, ...previous].slice(0, 12));
    setReleased(wish);
    setText("");
    setError("");
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setReleased(null), reduce ? 2500 : 4800);
  };

  const deleteWish = (id: string) => setWishes((previous) => previous.filter((wish) => wish.id !== id));
  const selectedIntention = intentions.find((item) => item.id === intention) ?? intentions[0];
  const releasedIntention = released ? intentions.find((item) => item.id === released.intention) ?? intentions[0] : selectedIntention;

  return (
    <section id="wishes" className="relative overflow-hidden bg-[#111322] px-5 py-24 sm:px-8 sm:py-32">
      <StarField count={46} className="opacity-55" />
      <div className="absolute left-1/2 top-40 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-[#647995]/10 blur-3xl" />
      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="A wish, just from you"
          title={<>Send a little hope<br /><em className="gold-text font-normal">to the moon.</em></>}
          description="This part is yours, Chandni. Write a dream, a prayer, or something your heart wants more of. Choose what it carries, then let it go."
        />

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
          <motion.form
            onSubmit={releaseWish}
            initial={reduce ? false : { opacity: 0, x: -50 }}
            whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="glass-night rounded-[1.8rem] bg-white/[0.03] p-5 shadow-[0_24px_70px_rgba(0,0,0,.25)] sm:p-8"
          >
            <fieldset>
              <legend className="mb-4 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#d7b775]">What should this wish carry?</legend>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
                {intentions.map((item) => (
                  <button
                    type="button"
                    key={item.id}
                    onClick={() => setIntention(item.id)}
                    aria-pressed={intention === item.id}
                    className={`flex items-center justify-center gap-2 rounded-full border px-3 py-2.5 text-[10px] transition-all ${intention === item.id ? "border-white/25 bg-white/10 text-white" : "border-white/10 text-white/50 hover:bg-white/5"}`}
                  >
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color, boxShadow: intention === item.id ? `0 0 10px ${item.color}` : "none" }} />
                    {item.label}
                  </button>
                ))}
              </div>
            </fieldset>

            <div className="mt-7">
              <div className="mb-3 flex items-center justify-between">
                <label htmlFor="moon-wish" className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[#d7b775]">Your wish</label>
                <span className={`text-[9px] ${text.length > 110 ? "text-[#e8b4a0]" : "text-white/35"}`}>{text.length}/120</span>
              </div>
              <textarea
                id="moon-wish"
                value={text}
                maxLength={120}
                rows={4}
                onChange={(event) => { setText(event.target.value); if (error) setError(""); }}
                placeholder="I wish for the courage to…"
                className="w-full resize-none rounded-2xl border border-white/10 bg-[#090b16]/35 px-4 py-4 font-display text-2xl leading-8 text-[#f7f0e5] placeholder:text-white/25 focus:border-[#d7b775]/50 focus:outline-none"
              />
              <div className="min-h-6 pt-2" aria-live="polite">{error && <p className="text-[11px] text-[#e8b4a0]">{error}</p>}</div>
            </div>

            <button type="submit" className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#e3c47f] px-6 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#211a2a] shadow-[0_12px_30px_rgba(215,183,117,.12)] transition hover:bg-[#f0d79e] active:scale-[0.98]">
              Release it to the moon <ArrowUp size={15} className="transition-transform group-hover:-translate-y-1" />
            </button>
            <p className="mt-4 flex items-start justify-center gap-2 text-center text-[9px] leading-4 text-white/35"><LockKeyhole size={11} className="mt-0.5 shrink-0" /> Private by default. Wishes stay only in this browser, on this device.</p>
          </motion.form>

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.92 }}
            whileInView={reduce ? undefined : { opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9 }}
            className="relative h-[430px] overflow-hidden rounded-[999px_999px_1.8rem_1.8rem] border border-[#d7b775]/20 bg-[radial-gradient(circle_at_50%_22%,#3b405a_0%,#1b2034_40%,#0d1020_85%)] shadow-[inset_0_0_60px_rgba(0,0,0,.25)]"
            aria-label="Your moonlit wish sky"
          >
            <StarField count={24} className="opacity-75" />
            <div className="absolute left-1/2 top-[12%] h-24 w-24 -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,#fff4cf,#d7c497_65%,#9e8e73)] shadow-[0_0_55px_rgba(241,218,160,.3)]">
              <span className="absolute left-5 top-8 h-5 w-6 rounded-full bg-[#94856e]/15" />
              <span className="absolute bottom-5 right-5 h-4 w-4 rounded-full bg-[#94856e]/15" />
            </div>
            <div className="absolute left-[-10%] top-[40%] h-10 w-36 rounded-full bg-[#a4aec0]/5 blur-md" />
            <div className="absolute right-[-15%] top-[31%] h-12 w-44 rounded-full bg-[#a4aec0]/5 blur-md" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#080b16] to-transparent" />

            <AnimatePresence>
              {released && (
                <motion.div
                  key={released.id}
                  className="absolute bottom-[2%] left-1/2 z-10 w-20 -translate-x-1/2"
                  exit={{ opacity: 0 }}
                  aria-hidden="true"
                >
                <motion.div
                  className="relative w-full"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 80, x: -20, scale: 0.65 }}
                  animate={reduce ? { opacity: 1 } : { opacity: [0, 1, 1, 0], y: -340, x: [0, 24, -12, 10], scale: [0.65, 1, 0.8, 0.35], rotate: [-3, 4, -2, 1] }}
                  transition={{ duration: reduce ? 0.3 : 4.6, ease: [0.25, 0.55, 0.35, 1] }}
                >
                  <div className="lantern-glow absolute -inset-8 rounded-full blur-xl" style={{ backgroundColor: `${releasedIntention.color}40` }} />
                  <svg viewBox="0 0 70 100" className="relative w-full drop-shadow-[0_0_18px_rgba(245,201,126,.5)]">
                    <path d="M12 20Q35 3 58 20L53 80Q35 94 17 80Z" fill={releasedIntention.color} fillOpacity=".82" stroke="#ffe5ae" strokeOpacity=".65" />
                    <path d="M12 20Q35 29 58 20M17 80Q35 71 53 80M35 14V85M19 17L24 83M51 17L46 83" stroke="#7b5139" strokeOpacity=".32" fill="none" />
                    <path d="M30 91H40L37 97H33Z" fill="#e6b969" />
                  </svg>
                </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="absolute inset-x-5 bottom-6 text-center">
              <AnimatePresence mode="wait">
                {released ? (
                  <motion.div key={`released-${released.id}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                    <p className="flex items-center justify-center gap-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#efd69c]"><Check size={12} /> Your wish is on its way</p>
                    <p className="mx-auto mt-2 max-w-xs truncate font-display text-lg italic text-white/65">“{released.text}”</p>
                  </motion.div>
                ) : (
                  <motion.div key="sky-empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <p className="font-display text-xl italic text-[#e1d5bd]/75">The moon is listening.</p>
                    <p className="mt-2 text-[8px] uppercase tracking-[0.25em] text-white/30">Write it. Release it. Believe it.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        <AnimatePresence>
          {wishes.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mx-auto mt-12 max-w-3xl">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-display text-2xl text-[#eee3d0]">Your wish jar</h3>
                <span className="text-[9px] uppercase tracking-[0.2em] text-white/35">{wishes.length} saved</span>
              </div>
              <div className="space-y-2">
                {wishes.map((wish) => {
                  const wishIntention = intentions.find((item) => item.id === wish.intention) ?? intentions[0];
                  return (
                    <motion.div layout key={wish.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 30 }} className="group flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] px-4 py-3">
                      <span className="h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: wishIntention.color }} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-lg text-[#d9d0dc]">“{wish.text}”</p>
                        <p className="mt-0.5 text-[8px] uppercase tracking-[0.16em] text-white/30">{wishIntention.label} · {new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short" }).format(wish.createdAt)}</p>
                      </div>
                      <button onClick={() => deleteWish(wish.id)} className="rounded-full p-2 text-white/25 transition hover:bg-white/10 hover:text-[#e8b4a0]" aria-label={`Delete wish: ${wish.text}`}><Trash2 size={14} /></button>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
