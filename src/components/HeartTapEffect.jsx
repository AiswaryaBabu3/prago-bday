import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const COLORS = ['#f472b6', '#c084fc', '#fbbf24', '#fde68a'];

export default function HeartTapEffect() {
  const [bursts, setBursts] = useState([]);

  useEffect(() => {
    const handlePointerDown = (e) => {
      // Ignore clicks on inputs/sliders so we don't clutter typing/dragging
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea') return;

      const id = Date.now() + Math.random();
      const particles = Array.from({ length: 4 }, (_, i) => ({
        id: `${id}-${i}`,
        dx: (Math.random() - 0.5) * 56,
        dy: -28 - Math.random() * 44,
        scale: 0.65 + Math.random() * 0.55,
        rotate: (Math.random() - 0.5) * 40,
        color: COLORS[(i + Math.floor(Math.random() * COLORS.length)) % COLORS.length],
      }));

      setBursts((prev) => [...prev.slice(-8), { id, x: e.clientX, y: e.clientY, particles }]);

      setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 850);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 overflow-hidden">
      <AnimatePresence>
        {bursts.map((burst) =>
          burst.particles.map((p) => (
            <motion.div
              key={p.id}
              initial={{
                opacity: 0.95,
                x: burst.x - 7,
                y: burst.y - 7,
                scale: 0.4,
                rotate: 0,
              }}
              animate={{
                opacity: 0,
                x: burst.x - 7 + p.dx,
                y: burst.y - 7 + p.dy,
                scale: p.scale,
                rotate: p.rotate,
              }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
              className="fixed top-0 left-0"
              style={{ color: p.color, filter: `drop-shadow(0 0 6px ${p.color}88)` }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </motion.div>
          ))
        )}
      </AnimatePresence>
    </div>
  );
}
