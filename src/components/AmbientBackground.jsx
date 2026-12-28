import { motion } from 'framer-motion';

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

export default function AmbientBackground() {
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

      {/* Soft drifting romantic word whispers */}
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
            opacity: [0.04, 0.085, 0.04],
          }}
          transition={{
            duration: 9,
            delay: whisper.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`absolute font-signature whitespace-nowrap text-violet-200 select-none ${whisper.size}`}
        >
          {whisper.text}
        </motion.span>
      ))}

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
    </div>
  );
}
