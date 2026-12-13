import { AnimatePresence } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import Constellation from "./components/Constellation";
import Finale from "./components/Finale";
import Hero from "./components/Hero";
import Navigation from "./components/Navigation";
import OpenWhen from "./components/OpenWhen";
import { LetterSection, LittleMoments, MoonlightMeaning, NameMarquee } from "./components/StorySections";
import SurpriseGate from "./components/SurpriseGate";
import WishStudio from "./components/WishStudio";
import { Toast } from "./components/Visuals";
import { useMoonlightMusic } from "./lib/useMoonlightMusic";

export default function App() {
  const [opened, setOpened] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimer = useRef<number | null>(null);
  const { isPlaying, available, start, toggle } = useMoonlightMusic();

  useEffect(() => {
    if (opened) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [opened]);

  useEffect(() => () => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
  }, []);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 4500);
  }, []);

  const openSurprise = (withSound: boolean) => {
    window.scrollTo(0, 0);
    setOpened(true);
    if (withSound) void start();
  };

  return (
    <div className="min-h-screen bg-[#100e1d]">
      {opened && <Navigation opened={opened} isPlaying={isPlaying} soundAvailable={available} onToggleSound={toggle} />}
      <main aria-hidden={!opened} inert={!opened}>
        <Hero opened={opened} />
        <LetterSection />
        <NameMarquee />
        <MoonlightMeaning />
        <Constellation />
        <LittleMoments />
        <OpenWhen />
        <WishStudio />
        <Finale onNotify={notify} />
      </main>
      <AnimatePresence>
        {!opened && <SurpriseGate onOpen={openSurprise} soundAvailable={available} />}
      </AnimatePresence>
      <Toast message={toast} onClose={() => setToast(null)} />
    </div>
  );
}
