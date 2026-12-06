// Movie-trailer opening: title cards fade in and out on black, then a gold “Play the trailer”
// button. Pressing it (or “Skip intro”) fades straight onto the palace doors.
import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { TRAILER } from './config';

const ON = 1900; // how long each title stays up (ms), fades included
const GAP = 450; // black between titles

export function Trailer({ onPlay }: { onPlay: () => void }) {
  // index of the title on screen; -1 = black gap; TRAILER.length = the play button
  const [step, setStep] = useState(-1);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let t = 0;
    const timers: number[] = [];
    TRAILER.forEach((_, i) => {
      timers.push(window.setTimeout(() => setStep(i), t + GAP));
      timers.push(window.setTimeout(() => setStep(-1), t + GAP + ON));
      t += GAP + ON;
    });
    timers.push(window.setTimeout(() => setStep(TRAILER.length), t + GAP));
    return () => timers.forEach(clearTimeout);
  }, []);

  const play = () => {
    if (leaving) return;
    setLeaving(true);
    onPlay();
  };

  const title = step >= 0 && step < TRAILER.length ? TRAILER[step] : null;

  return (
    <AnimatePresence>
      {!leaving && (
        <motion.div
          key="trailer"
          className="fixed inset-0 z-[70] grid place-items-center overflow-hidden bg-black"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
        >
          {/* faint projector vignette */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_50%,rgba(60,10,20,0.35),transparent_70%)]" />

          <AnimatePresence mode="wait">
            {title && (
              <motion.h1
                key={title}
                className="trailer-title relative px-6 text-center font-trailer text-[clamp(2.3rem,7.6vw,6.8rem)] leading-[1.02] tracking-[0.045em] text-[#f5ebde] uppercase"
                initial={{ opacity: 0, scale: 1.06, filter: 'blur(6px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.985, filter: 'blur(3px)' }}
                transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
              >
                {title}
              </motion.h1>
            )}
          </AnimatePresence>

          <AnimatePresence>
            {step === TRAILER.length && (
              <motion.button
                onClick={play}
                className="absolute top-[calc(50%+1.5rem)] rounded-full bg-[#ecc372] px-[clamp(2rem,3.4vw,3.2rem)] py-[clamp(0.85rem,1.4vw,1.3rem)] font-mono2 text-[clamp(0.78rem,1.05vw,1rem)] font-bold tracking-[0.28em] text-[#1a0f0a] uppercase shadow-[0_0_40px_rgba(236,195,114,0.25)] transition-[filter,box-shadow] hover:shadow-[0_0_60px_rgba(236,195,114,0.45)] hover:brightness-105"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                whileTap={{ scale: 0.96 }}
              >
                ▶&nbsp;&nbsp;Play the trailer
              </motion.button>
            )}
          </AnimatePresence>

          <button
            onClick={play}
            className="absolute right-[clamp(1rem,2vw,1.6rem)] bottom-[clamp(1rem,3svh,2rem)] font-mono2 text-[0.7rem] font-bold tracking-[0.22em] text-[#f5ebde]/35 uppercase transition-colors hover:text-[#f5ebde]/70"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
