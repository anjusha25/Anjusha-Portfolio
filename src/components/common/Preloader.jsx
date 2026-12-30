import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { profile } from '../../data/profile';

export function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const duration = 1550;
    let rafId;
    let timeoutId;

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Smooth ease-out cubic curve
      const eased = 1 - Math.pow(1 - t, 3);
      const value = Math.round(eased * 100);
      setProgress(value);

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        timeoutId = setTimeout(() => {
          setIsDone(true);
          onComplete?.();
        }, 220);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          key="preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{
            clipPath: 'inset(0% 0% 100% 0%)',
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[10000] flex flex-col justify-between bg-[#050505] p-6 sm:p-10 md:p-12"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-3"
            >
              <span className="inline-flex h-8 min-w-11 items-center justify-center rounded-md border border-[#E11D48]/60 px-2 font-display text-xs font-bold tracking-wider text-white">
                {profile.monogram}
              </span>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-zinc-400">
                Portfolio // 2026
              </span>
            </motion.div>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-zinc-500"
            >
              Loading Experience
            </motion.span>
          </div>

          {/* Center statement */}
          <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl"
              >
                {profile.name}
                <span className="text-[#E11D48]">.</span>
              </motion.p>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mt-3 font-mono-tech text-[11px] uppercase tracking-[0.26em] text-zinc-500"
            >
              {profile.role}
            </motion.p>
          </div>

          {/* Bottom counter + crimson progress bar */}
          <div className="flex flex-col gap-4">
            <div className="flex items-end justify-between">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-zinc-500">
                {progress < 100 ? 'Initializing shaders & motion' : 'Ready'}
              </span>
              <span className="font-display text-5xl font-bold leading-none tracking-tighter text-white sm:text-7xl">
                {String(progress).padStart(2, '0')}
                <span className="text-[#E11D48]">%</span>
              </span>
            </div>

            <div className="h-[1px] w-full overflow-hidden bg-white/10">
              <motion.div
                className="h-full origin-left bg-gradient-to-r from-[#E11D48] via-[#FF2E54] to-[#F5F5F7]"
                style={{ scaleX: progress / 100 }}
                transition={{ duration: 0.08 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
