import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Check, X } from "lucide-react";
import { useMemo } from "react";

export function StarField({ count = 34, className = "" }: { count?: number; className?: string }) {
  const stars = useMemo(() => Array.from({ length: count }, (_, i) => ({
    left: `${(i * 37.7 + 11) % 100}%`,
    top: `${(i * 53.3 + 7) % 100}%`,
    duration: `${2.8 + (i % 7) * 0.55}s`,
    delay: `${-(i % 9) * 0.63}s`,
    size: i % 8 === 0 ? 3 : i % 3 === 0 ? 2 : 1,
  })), [count]);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {stars.map((star, i) => (
        <span
          key={i}
          className="star"
          style={{
            left: star.left,
            top: star.top,
            width: star.size,
            height: star.size,
            "--duration": star.duration,
            "--delay": star.delay,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}

export function FloralDivider({ dark = false }: { dark?: boolean }) {
  const color = dark ? "#b99a5c" : "#9d774b";
  return (
    <div className="flex items-center justify-center gap-3 py-3" aria-hidden="true">
      <span className="hairline w-16 opacity-70 sm:w-24" />
      <svg width="70" height="24" viewBox="0 0 70 24" fill="none">
        <path d="M35 20V5M35 12C28 12 24 8 24 4C30 4 34 7 35 12ZM35 15C42 15 47 11 47 6C40 6 36 10 35 15Z" stroke={color} strokeWidth="1" />
        <path d="M27 18C20 17 16 14 12 10M43 18C50 17 54 14 58 10" stroke={color} strokeWidth="1" strokeLinecap="round" />
        <circle cx="35" cy="4" r="2" fill={color} />
        <circle cx="10" cy="9" r="1.5" fill={color} />
        <circle cx="60" cy="9" r="1.5" fill={color} />
      </svg>
      <span className="hairline w-16 opacity-70 sm:w-24" />
    </div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  light = false,
  align = "center",
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  light?: boolean;
  align?: "center" | "left";
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 48, rotateX: 8 }}
      whileInView={reduce ? undefined : { opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className={`relative z-10 mx-auto max-w-2xl ${align === "center" ? "text-center" : "text-left"}`}
    >
      <div className={`mb-5 flex items-center gap-3 ${align === "center" ? "justify-center" : "justify-start"}`}>
        <span className={`h-px w-7 ${light ? "bg-[#aa8b52]" : "bg-[#d7b775]"}`} />
        <p className={`text-[10px] font-semibold uppercase tracking-[0.28em] ${light ? "text-[#8d6f42]" : "text-[#d7b775]"}`}>{eyebrow}</p>
        {align === "center" && <span className={`h-px w-7 ${light ? "bg-[#aa8b52]" : "bg-[#d7b775]"}`} />}
      </div>
      <h2 className={`font-display text-balance text-[2.75rem] leading-[0.98] tracking-[-0.035em] sm:text-6xl lg:text-7xl ${light ? "text-[#211b2d]" : "text-[#f7f0e5]"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mx-auto mt-6 max-w-xl text-sm leading-7 sm:text-base ${light ? "text-[#665b65]" : "text-[#bdb4c2]"} ${align === "left" ? "ml-0" : ""}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}

const confettiColors = ["#f1d28c", "#c88c9b", "#f6ede0", "#9c8fc1", "#d9a15f", "#a9c9bb"];

export function ConfettiBurst({ burst }: { burst: number }) {
  const reduce = useReducedMotion();
  const pieces = useMemo(() => Array.from({ length: 46 }, (_, i) => {
    const angle = (Math.PI * 2 * i) / 46 + ((i * 13) % 7) * 0.04;
    const distance = 110 + ((i * 47) % 250);
    return {
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance - 80,
      rotate: 180 + ((i * 97) % 540),
      color: confettiColors[i % confettiColors.length],
      width: 4 + (i % 4) * 2,
      height: 7 + (i % 3) * 3,
      delay: (i % 6) * 0.018,
    };
  }), [burst]);

  if (!burst || reduce) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true" key={burst}>
      <div className="absolute left-1/2 top-[58%]">
        {pieces.map((piece, i) => (
          <motion.span
            key={`${burst}-${i}`}
            className="absolute block rounded-[1px]"
            style={{ backgroundColor: piece.color, width: piece.width, height: piece.height }}
            initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.4 }}
            animate={{ x: piece.x, y: [0, piece.y, piece.y + 300], opacity: [1, 1, 0], rotate: piece.rotate, scale: 1 }}
            transition={{ duration: 2.1 + (i % 5) * 0.13, delay: piece.delay, ease: [0.15, 0.65, 0.35, 1] }}
          />
        ))}
      </div>
    </div>
  );
}

export function Toast({ message, onClose }: { message: string | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.97 }}
          role="status"
          style={{ x: "-50%" }}
          className="fixed bottom-5 left-1/2 z-[120] flex w-[calc(100%-2rem)] max-w-md items-center gap-3 rounded-2xl border border-[#d7b775]/25 bg-[#201b30]/95 px-4 py-3 text-left text-xs leading-5 text-[#f7f0e5] shadow-2xl backdrop-blur-xl sm:bottom-8"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#d7b775]/15 text-[#e4c681]"><Check size={14} /></span>
          <span className="flex-1">{message}</span>
          <button onClick={onClose} className="rounded-full p-1 text-white/50 transition hover:bg-white/10 hover:text-white" aria-label="Dismiss notification"><X size={15} /></button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function Diya({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 70 55" fill="none" aria-hidden="true">
      <ellipse cx="35" cy="28" rx="24" ry="22" fill="url(#glow)" opacity=".22" className="lantern-glow" />
      <path d="M35 29C27 22 32 14 37 7C37 16 44 19 39 27C38 29 36 30 35 29Z" fill="#f6d382" className="diya-flame" />
      <path d="M35 28C32 24 35 20 37 17C38 22 39 25 35 28Z" fill="#fff4cf" />
      <path d="M13 33C17 47 26 50 35 50C44 50 53 47 57 33H13Z" fill="url(#bowl)" />
      <path d="M11 33C11 31 22 29 35 29C48 29 59 31 59 33C59 35 48 37 35 37C22 37 11 35 11 33Z" fill="#b47a3d" />
      <path d="M18 39C28 43 42 43 52 39" stroke="#e4bd6f" strokeOpacity=".55" strokeLinecap="round" />
      <defs>
        <radialGradient id="glow"><stop stopColor="#ffd477" /><stop offset="1" stopColor="#ffd477" stopOpacity="0" /></radialGradient>
        <linearGradient id="bowl" x1="35" y1="33" x2="35" y2="50"><stop stopColor="#c28b48" /><stop offset="1" stopColor="#644128" /></linearGradient>
      </defs>
    </svg>
  );
}
