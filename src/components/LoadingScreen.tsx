import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setVisible(false);
      onComplete();
      return;
    }

    const start = performance.now();
    const duration = 820;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 140);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050811] text-slate-100"
          role="status"
          aria-label="Loading Swamy Portfolio"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-6 px-6"
          >
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-500/30 bg-slate-900/80 shadow-[0_0_40px_-8px_rgba(6,182,212,0.5)]">
              <ShieldCheck className="h-8 w-8 text-cyan-400" strokeWidth={1.75} />
            </div>

            <div className="text-center">
              <p className="font-display text-xl font-bold tracking-[0.18em] text-white">
                SWAMY
              </p>
              <p className="mt-1.5 font-mono text-xs text-slate-400">
                DevOps · DevSecOps · Cybersecurity
              </p>
            </div>

            <div className="w-56">
              <div className="h-1 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 transition-transform duration-75"
                  style={{ transform: `scaleX(${progress / 100})`, transformOrigin: 'left center' }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-slate-500 tabular-nums">
                <span>Initializing workspace</span>
                <span>{progress}%</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
