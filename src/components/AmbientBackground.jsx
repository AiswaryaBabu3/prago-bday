import { motion, useScroll, useTransform } from 'framer-motion';

const SPARKLES = [
  { id: 1, top: '12%', left: '10%', size: 4, delay: 0, duration: 5.2, color: '#fde68a' },
  { id: 2, top: '24%', left: '84%', size: 5, delay: 1.1, duration: 6.4, color: '#c084fc' },
  { id: 3, top: '42%', left: '16%', size: 3, delay: 0.6, duration: 4.8, color: '#f5d0fe' },
  { id: 4, top: '58%', left: '88%', size: 4, delay: 1.8, duration: 5.7, color: '#fbbf24' },
  { id: 5, top: '76%', left: '22%', size: 5, delay: 0.4, duration: 6.8, color: '#a855f7' },
  { id: 6, top: '86%', left: '72%', size: 3, delay: 2.1, duration: 5.1, color: '#fde68a' },
  { id: 7, top: '18%', left: '48%', size: 3, delay: 1.4, duration: 5.9, color: '#e9d5ff' },
  { id: 8, top: '66%', left: '54%', size: 4, delay: 0.9, duration: 6.2, color: '#f59e0b' },
];

const FLOATING_WHISPERS = [
  { text: 'my world', top: '9%', left: '5%', rotate: -10, delay: 0, size: 'text-2xl sm:text-4xl' },
  { text: 'my shuttu', top: '20%', right: '6%', rotate: 8, delay: 1.2, size: 'text-2xl sm:text-4xl' },
  { text: 'always mine', top: '38%', left: '3%', rotate: -6, delay: 0.6, size: 'text-xl sm:text-3xl' },
  { text: 'my everything', top: '52%', right: '4%', rotate: 7, delay: 1.8, size: 'text-2xl sm:text-4xl' },
  { text: 'my kunju', top: '71%', left: '6%', rotate: -9, delay: 0.9, size: 'text-2xl sm:text-4xl' },
  { text: 'forever', top: '84%', right: '8%', rotate: 11, delay: 1.5, size: 'text-3xl sm:text-5xl' },
];

const FLYING_HEARTS = [
  { id: 1, left: '7%', size: 14, duration: 13, delay: 0, drift: 22, rotate: -14, color: '#f472b6', opacity: 0.34 },
  { id: 2, left: '16%', size: 18, duration: 16, delay: 3.2, drift: -26, rotate: 12, color: '#c084fc', opacity: 0.28 },
  { id: 3, left: '27%', size: 12, duration: 12, delay: 6.4, drift: 18, rotate: -10, color: '#fbbf24', opacity: 0.3 },
  { id: 4, left: '39%', size: 20, duration: 17, delay: 1.5, drift: -20, rotate: 16, color: '#f472b6', opacity: 0.24 },
  { id: 5, left: '51%', size: 13, duration: 14, delay: 8.1, drift: 24, rotate: -12, color: '#e9d5ff', opacity: 0.32 },
  { id: 6, left: '63%', size: 16, duration: 15, delay: 4.5, drift: -22, rotate: 10, color: '#fbbf24', opacity: 0.28 },
  { id: 7, left: '74%', size: 22, duration: 18, delay: 2.1, drift: 26, rotate: -16, color: '#f472b6', opacity: 0.26 },
  { id: 8, left: '84%', size: 14, duration: 13.5, delay: 7.3, drift: -18, rotate: 14, color: '#c084fc', opacity: 0.32 },
  { id: 9, left: '92%', size: 16, duration: 15.5, delay: 5.0, drift: -24, rotate: -8, color: '#f472b6', opacity: 0.28 },
  { id: 10, left: '22%', size: 15, duration: 14.5, delay: 10.2, drift: 20, rotate: 12, color: '#a855f7', opacity: 0.3 },
  { id: 11, left: '58%', size: 12, duration: 12.5, delay: 11.4, drift: -16, rotate: -14, color: '#fde68a', opacity: 0.28 },
  { id: 12, left: '88%', size: 19, duration: 16.5, delay: 9.6, drift: 18, rotate: 10, color: '#f472b6', opacity: 0.24 },
];

const SHOOTING_STARS = [
  { id: 1, top: '12%', left: '15%', delay: 1.5, duration: 1.1, repeatDelay: 7.5 },
  { id: 2, top: '26%', left: '58%', delay: 4.8, duration: 0.95, repeatDelay: 9.0 },
  { id: 3, top: '8%', left: '42%', delay: 8.2, duration: 1.05, repeatDelay: 10.5 },
];

export default function AmbientBackground() {
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -70]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#090612]"
    >
      {/* Top-left neon violet aura */}
      <motion.div
        className="absolute -top-32 -left-24 h-[26rem] w-[26rem] rounded-full bg-purple-600/25 blur-[110px] sm:h-[36rem] sm:w-[36rem]"
        animate={{ x: [0, 28, -10, 0], y: [0, 20, -14, 0], scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Top-right warm gold glow */}
      <motion.div
        className="absolute top-[12%] -right-28 h-[22rem] w-[22rem] rounded-full bg-amber-500/18 blur-[120px] sm:h-[32rem] sm:w-[32rem]"
        animate={{ x: [0, -32, 12, 0], y: [0, 32, -18, 0], scale: [1, 0.95, 1.07, 1] }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Bottom center deep indigo/violet wash */}
      <motion.div
        className="absolute -bottom-40 left-1/2 h-[28rem] w-[34rem] -translate-x-1/2 rounded-full bg-violet-700/22 blur-[130px] sm:h-[34rem] sm:w-[52rem]"
        animate={{ scale: [1, 1.1, 1], opacity: [0.65, 0.9, 0.65] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Subtle dotted grid */}
      <div className="noise-overlay absolute inset-0 opacity-45" />

      {/* Soft drifting romantic word whispers with scroll parallax */}
      <motion.div style={{ y: parallaxY }} className="absolute inset-0">
        {FLOATING_WHISPERS.map((whisper) => (
        <motion.span
          key={whisper.text}
          style={{
            top: whisper.top,
            left: whisper.left,
            right: whisper.right,
            rotate: `${whisper.rotate}deg`,
          }}
          animate={{
            y: [0, -12, 0],
            opacity: [0.18, 0.32, 0.18],
          }}
          transition={{
            duration: 9,
            delay: whisper.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`absolute font-signature whitespace-nowrap text-violet-200 drop-shadow-[0_0_16px_rgba(192,132,252,0.38)] select-none ${whisper.size}`}
        >
          {whisper.text}
        </motion.span>
      ))}
      </motion.div>

      {/* Drifting stars/sparkles */}
      {SPARKLES.map((s) => (
        <motion.span
          key={s.id}
          className="absolute rounded-full"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            backgroundColor: s.color,
            boxShadow: `0 0 ${s.size * 3}px ${s.color}`,
          }}
          animate={{
            opacity: [0.15, 0.85, 0.15],
            scale: [0.8, 1.35, 0.8],
            y: [0, -10, 0],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Subtle shooting stars */}
      {SHOOTING_STARS.map((star) => (
        <motion.div
          key={star.id}
          className="absolute h-[2px] w-24 rounded-full bg-gradient-to-r from-transparent via-amber-200/80 to-white shadow-[0_0_10px_rgba(253,230,138,0.7)]"
          style={{ top: star.top, left: star.left, rotate: '25deg' }}
          initial={{ opacity: 0, x: 0, y: 0, scaleX: 0.3 }}
          animate={{
            opacity: [0, 0.9, 0],
            x: [0, 220],
            y: [0, 105],
            scaleX: [0.3, 1, 0.4],
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            repeatDelay: star.repeatDelay,
            ease: 'easeOut',
          }}
        />
      ))}

      {/* Flying hearts rising gently across the background */}
      {FLYING_HEARTS.map((h) => (
        <motion.div
          key={h.id}
          className="absolute -bottom-8"
          style={{
            left: h.left,
            color: h.color,
            filter: `drop-shadow(0 0 8px ${h.color}66)`,
          }}
          initial={{ y: '0vh', x: 0, opacity: 0, scale: 0.75, rotate: 0 }}
          animate={{
            y: ['0vh', '-115vh'],
            x: [0, h.drift, -h.drift * 0.6, h.drift * 0.35],
            opacity: [0, h.opacity, h.opacity, 0],
            scale: [0.75, 1.05, 0.95, 0.8],
            rotate: [0, h.rotate, -h.rotate * 0.7, h.rotate * 0.5],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <svg
            width={h.size}
            height={h.size}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
