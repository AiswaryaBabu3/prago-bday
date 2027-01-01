import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from 'framer-motion';

const TRAIL_COLORS = ['#f472b6', '#c084fc', '#fbbf24', '#fde68a'];

export default function ScrollProgress() {
  const { scrollYProgress, scrollY } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  const cometLeft = useTransform(smoothProgress, (v) => `${Math.min(99, Math.max(1, v * 100))}%`);
  const [scrollParticles, setScrollParticles] = useState([]);
  const lastSpawnRef = useRef(0);

  useEffect(() => {
    const unsubscribe = scrollY.on('change', () => {
      const now = Date.now();
      if (now - lastSpawnRef.current < 160) return;
      lastSpawnRef.current = now;

      const id = now + Math.random();
      const fromLeft = Math.random() > 0.5;
      const particle = {
        id,
        x: fromLeft ? 4 + Math.random() * 14 : 82 + Math.random() * 14,
        y: 25 + Math.random() * 55,
        dy: -40 - Math.random() * 45,
        dx: (Math.random() - 0.5) * 28,
        size: 10 + Math.random() * 8,
        color: TRAIL_COLORS[Math.floor(Math.random() * TRAIL_COLORS.length)],
      };

      setScrollParticles((prev) => [...prev.slice(-10), particle]);
      setTimeout(() => {
        setScrollParticles((prev) => prev.filter((p) => p.id !== id));
      }, 900);
    });

    return () => unsubscribe();
  }, [scrollY]);

  return (
    <>
      {/* Glowing top scroll progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] bg-white/[0.06]"
      >
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-violet-500 via-pink-400 to-amber-400 shadow-[0_0_12px_rgba(244,114,182,0.8)]"
          style={{ scaleX: smoothProgress }}
        />
        {/* Glowing comet dot at the tip */}
        <motion.div
          className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-200 shadow-[0_0_10px_#fbbf24,0_0_20px_#f472b6]"
          style={{ left: cometLeft }}
        />
      </div>

      {/* Scroll-triggered floating hearts along the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      >
        <AnimatePresence>
          {scrollParticles.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0.75, y: 0, x: 0, scale: 0.5 }}
              animate={{ opacity: 0, y: p.dy, x: p.dx, scale: 1.1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.85, ease: 'easeOut' }}
              className="fixed"
              style={{
                left: `${p.x}vw`,
                top: `${p.y}vh`,
                color: p.color,
                filter: `drop-shadow(0 0 8px ${p.color}88)`,
              }}
            >
              <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </>
  );
}
