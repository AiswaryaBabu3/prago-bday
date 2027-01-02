import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import { fireMiniPop } from '../utils/confetti';
import { useMissions } from '../context/MissionContext';

const SPEECH_LINES = [
  'Happy Birthday Prago! 💜',
  'My shutumani forever ✨',
  'Dec 2025 → Always 🌙',
  '999 reels/day & counting 😂',
  'You are my favorite human 💖',
];

const BURST_PARTICLES = [
  { id: 1, x: -34, y: -52, scale: 0.9, color: '#f472b6' },
  { id: 2, x: 0, y: -68, scale: 1.15, color: '#fbbf24' },
  { id: 3, x: 36, y: -50, scale: 0.85, color: '#c084fc' },
  { id: 4, x: -18, y: -78, scale: 0.75, color: '#f472b6' },
  { id: 5, x: 20, y: -74, scale: 0.8, color: '#fde68a' },
];

export default function CoupleScene() {
  const { completeMission } = useMissions();
  const [lineIndex, setLineIndex] = useState(0);
  const [hugCount, setHugCount] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const isForeheadKiss = hugCount >= 5 && hugCount < 10;
  const isHugging = hugCount >= 10;
  const isMaxedOut = hugCount >= 15;

  const activeSpeech = isMaxedOut
    ? "Okay that's enough, I'll give the rest in person! 😂❤️"
    : hugCount === 10
      ? 'Warmest hug unlocked! 🫂💖'
      : hugCount === 5
        ? 'Mwah! Forehead kiss unlocked 😘💜'
        : SPEECH_LINES[lineIndex];

  const handleTap = () => {
    const next = hugCount + 1;
    setHugCount(next);
    setLineIndex((prev) => (prev + 1) % SPEECH_LINES.length);
    if (next === 5 || next === 10 || next === 15) {
      fireMiniPop();
    }
    if (next >= 15) {
      completeMission('send_hugs');
    }
  };

  return (
    <motion.div
      id="couple"
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.35, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto mt-6 flex w-full max-w-[300px] flex-col items-center sm:max-w-[340px]"
    >
      {/* Interactive speech bubble */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSpeech}
          initial={{ opacity: 0, y: 8, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.92 }}
          transition={{ duration: 0.25 }}
          className="glass-pill mb-2 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-amber-100 shadow-[0_8px_24px_rgba(168,85,247,0.28)]"
        >
          <Sparkles className="h-3 w-3 shrink-0 text-amber-300" />
          <span>{activeSpeech}</span>
        </motion.div>
      </AnimatePresence>

      {/* Interactive couple stage */}
      <motion.button
        type="button"
        onClick={handleTap}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileTap={{ scale: 0.97 }}
        aria-label="Interactive boy and girl illustration, tap for a cute message"
        className="group relative flex w-full cursor-pointer flex-col items-center rounded-3xl border border-violet-300/20 bg-gradient-to-b from-violet-950/40 via-purple-950/25 to-amber-500/10 px-4 pt-4 pb-3 backdrop-blur-md transition hover:border-amber-300/45 focus:outline-none"
      >
        {/* Ambient aura behind couple */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 top-4 bottom-4 rounded-full bg-gradient-to-r from-violet-600/25 via-pink-500/20 to-amber-400/25 blur-2xl transition duration-500 group-hover:opacity-100"
        />

        {/* Burst hearts on every tap */}
        <div className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2">
          <AnimatePresence>
            {hugCount > 0 &&
              BURST_PARTICLES.map((p) => (
                <motion.div
                  key={`${hugCount}-${p.id}`}
                  initial={{ opacity: 0.95, x: 0, y: 0, scale: 0.4 }}
                  animate={{ opacity: 0, x: p.x, y: p.y, scale: p.scale }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.85, ease: 'easeOut' }}
                  className="absolute"
                  style={{ color: p.color }}
                >
                  <Heart className="h-4 w-4 fill-current drop-shadow-[0_0_6px_currentColor]" />
                </motion.div>
              ))}
          </AnimatePresence>
        </div>

        {/* Stylized Boy & Girl standing together SVG */}
        <svg
          viewBox="0 0 260 175"
          className="relative z-10 h-36 w-full max-w-[260px] overflow-visible sm:h-40"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="moonGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="100%" stopColor="#f59e0b" />
            </linearGradient>
            <linearGradient id="boyShirt" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#5b21b6" />
            </linearGradient>
            <linearGradient id="girlDress" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f472b6" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>
            <linearGradient id="groundGlow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(168,85,247,0)" />
              <stop offset="50%" stopColor="rgba(251,191,36,0.45)" />
              <stop offset="100%" stopColor="rgba(168,85,247,0)" />
            </linearGradient>
          </defs>

          {/* Crescent Moon */}
          <motion.g
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="205" cy="34" r="18" fill="url(#moonGrad)" opacity="0.92" />
            <circle cx="212" cy="29" r="15" fill="#140c29" />
          </motion.g>

          {/* Twinkling Stars */}
          <motion.circle
            cx="42"
            cy="32"
            r="2"
            fill="#fde68a"
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.3, 0.8] }}
            transition={{ duration: 2.6, repeat: Infinity }}
          />
          <motion.circle
            cx="75"
            cy="20"
            r="1.6"
            fill="#e9d5ff"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 3.1, delay: 0.6, repeat: Infinity }}
          />
          <motion.circle
            cx="155"
            cy="24"
            r="2"
            fill="#fbcfe8"
            animate={{ opacity: [0.25, 0.95, 0.25], scale: [0.8, 1.25, 0.8] }}
            transition={{ duration: 2.8, delay: 1.1, repeat: Infinity }}
          />

          {/* Ground reflection line */}
          <ellipse cx="130" cy="158" rx="88" ry="6" fill="url(#groundGlow)" />

          {/* Floating heart / hug glow between them */}
          <motion.g
            animate={{
              y: isHugging ? [-6, -14, -6] : isHovered || isForeheadKiss ? [-4, -10, -4] : [0, -5, 0],
              scale: isHugging ? [1.25, 1.45, 1.25] : isHovered || isForeheadKiss ? [1.1, 1.28, 1.1] : [0.95, 1.08, 0.95],
            }}
            transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '130px 76px' }}
          >
            <path
              d="M130 82.5l-1.2-1.1C124.4 77.4 121.5 74.8 121.5 71.6c0-2.6 2-4.6 4.6-4.6 1.5 0 2.9.7 3.9 1.8 1-1.1 2.4-1.8 3.9-1.8 2.6 0 4.6 2 4.6 4.6 0 3.2-2.9 5.8-7.3 9.8l-1.2 1.1z"
              fill={isHugging ? '#fbbf24' : '#f472b6'}
            />
          </motion.g>

          {/* Warm hug aura when hugging (10+ taps) */}
          {isHugging && (
            <motion.ellipse
              cx="130"
              cy="108"
              rx="42"
              ry="48"
              fill="rgba(244, 114, 182, 0.16)"
              animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.5, 0.85, 0.5] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '130px 108px' }}
            />
          )}

          {/* BOY (Left) */}
          <motion.g
            animate={{
              x: isHugging ? 17 : isForeheadKiss ? 14 : isHovered ? 3 : 0,
              y: isForeheadKiss ? -2 : 0,
              rotate: isHugging ? 4 : isForeheadKiss ? 6 : isHovered ? 1.5 : [0, -0.8, 0],
            }}
            transition={{
              duration: isHugging || isForeheadKiss || isHovered ? 0.45 : 4,
              repeat: isHugging || isForeheadKiss || isHovered ? 0 : Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '104px 156px' }}
          >
            {/* Legs */}
            <rect x="93" y="122" width="8" height="32" rx="4" fill="#1e1b4b" />
            <rect x="105" y="122" width="8" height="32" rx="4" fill="#1e1b4b" />
            {/* Shoes */}
            <ellipse cx="96" cy="155" rx="6" ry="3.2" fill="#f8fafc" />
            <ellipse cx="110" cy="155" rx="6" ry="3.2" fill="#f8fafc" />

            {/* Left arm */}
            <path
              d="M90 88 C82 98, 82 112, 87 120"
              stroke="#8b5cf6"
              strokeWidth="7"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="87" cy="121" r="3.6" fill="#f6c7a6" />

            {/* Right arm: wraps around her when hugging, else holds hand */}
            <path
              d={
                isHugging
                  ? 'M114 90 C124 92, 134 98, 142 104'
                  : 'M114 90 C121 98, 124 106, 128 111'
              }
              stroke="#7c3aed"
              strokeWidth="6.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Torso / Hoodie */}
            <rect x="89" y="83" width="28" height="42" rx="10" fill="url(#boyShirt)" />
            {/* Cute heart pocket detail */}
            <circle cx="109" cy="96" r="2.2" fill="#fcd34d" opacity="0.85" />

            {/* Neck & Head */}
            <rect x="99" y="76" width="8" height="9" rx="3" fill="#f6c7a6" />
            <circle cx="103" cy="64" r="15" fill="#f6c7a6" />
            {/* Hair */}
            <path
              d="M88 61 C88 47, 118 46, 118 61 C114 55, 108 54, 102 55 C96 55, 91 57, 88 61 Z"
              fill="#1f1638"
            />
            {/* Happy eyes & smile */}
            {isForeheadKiss || isHugging ? (
              <>
                <path d="M96 64 Q98 61.5 100 64" stroke="#1f1638" strokeWidth="1.6" strokeLinecap="round" fill="none" />
                <path d="M106 64 Q108 61.5 110 64" stroke="#1f1638" strokeWidth="1.6" strokeLinecap="round" fill="none" />
              </>
            ) : (
              <>
                <circle cx="98" cy="64" r="1.6" fill="#1f1638" />
                <circle cx="108" cy="64" r="1.6" fill="#1f1638" />
              </>
            )}
            <path d="M99 70 Q103 73.5 107 70" stroke="#9a4e3a" strokeWidth="1.6" strokeLinecap="round" fill="none" />
            {/* Blush */}
            <ellipse cx="94" cy="67.5" rx="2.5" ry="1.3" fill="#fb7185" opacity={isForeheadKiss || isHugging ? '0.7' : '0.45'} />
            <ellipse cx="111" cy="67.5" rx="2.5" ry="1.3" fill="#fb7185" opacity={isForeheadKiss || isHugging ? '0.7' : '0.45'} />
          </motion.g>

          {/* GIRL (Right) */}
          <motion.g
            animate={{
              x: isHugging ? -16 : isForeheadKiss ? -8 : isHovered ? -3 : 0,
              rotate: isHugging ? -4 : isForeheadKiss ? -2 : isHovered ? -1.5 : [0, 0.8, 0],
            }}
            transition={{
              duration: isHugging || isForeheadKiss || isHovered ? 0.45 : 4,
              repeat: isHugging || isForeheadKiss || isHovered ? 0 : Infinity,
              ease: 'easeInOut',
            }}
            style={{ transformOrigin: '154px 156px' }}
          >
            {/* Long back hair */}
            <path
              d="M139 60 C135 76, 136 92, 141 100 L169 100 C174 92, 175 76, 170 60 Z"
              fill="#1a1230"
            />

            {/* Legs */}
            <rect x="145" y="128" width="6.5" height="26" rx="3.2" fill="#f6c7a6" />
            <rect x="156" y="128" width="6.5" height="26" rx="3.2" fill="#f6c7a6" />
            {/* Shoes */}
            <ellipse cx="148" cy="155" rx="5.5" ry="3" fill="#fbcfe8" />
            <ellipse cx="160" cy="155" rx="5.5" ry="3" fill="#fbcfe8" />

            {/* Right arm */}
            <path
              d="M167 90 C173 99, 173 111, 169 119"
              stroke="#f6c7a6"
              strokeWidth="5.8"
              strokeLinecap="round"
              fill="none"
            />

            {/* Left arm: wraps around him when hugging, else holds hand */}
            <path
              d={
                isHugging
                  ? 'M142 91 C132 94, 124 100, 118 106'
                  : 'M142 91 C136 99, 133 106, 130 111'
              }
              stroke="#f6c7a6"
              strokeWidth="5.8"
              strokeLinecap="round"
              fill="none"
            />

            {/* Dress */}
            <path
              d="M142 86 L166 86 L174 130 C162 134, 146 134, 135 130 Z"
              fill="url(#girlDress)"
            />
            {/* Dress waist ribbon */}
            <rect x="141" y="99" width="26" height="3.5" rx="1.5" fill="#fde68a" opacity="0.85" />

            {/* Neck & Head */}
            <rect x="151" y="77" width="7" height="10" rx="3" fill="#f6c7a6" />
            <circle cx="154.5" cy="66" r="14" fill="#f6c7a6" />
            {/* Front hair & cute hairclip */}
            <path
              d="M140 63 C141 49, 169 49, 169 63 C164 56, 158 55, 153 57 C148 56, 144 58, 140 63 Z"
              fill="#1a1230"
            />
            <circle cx="164" cy="57" r="2.2" fill="#fbbf24" />
            {/* Happy eyes & smile */}
            {isForeheadKiss || isHugging ? (
              <>
                <path d="M147.5 66 Q149.5 63.5 151.5 66" stroke="#1a1230" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                <path d="M157.5 66 Q159.5 63.5 161.5 66" stroke="#1a1230" strokeWidth="1.5" strokeLinecap="round" fill="none" />
              </>
            ) : (
              <>
                <circle cx="149.5" cy="66" r="1.5" fill="#1a1230" />
                <circle cx="159.5" cy="66" r="1.5" fill="#1a1230" />
              </>
            )}
            <path d="M151 71.5 Q154.5 74.8 158 71.5" stroke="#9a4e3a" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            {/* Blush */}
            <ellipse cx="145.5" cy="69" rx="2.4" ry="1.3" fill="#fb7185" opacity={isForeheadKiss || isHugging ? '0.78' : '0.5'} />
            <ellipse cx="163" cy="69" rx="2.4" ry="1.3" fill="#fb7185" opacity={isForeheadKiss || isHugging ? '0.78' : '0.5'} />
          </motion.g>

          {/* Forehead kiss sparkle heart (5-9 taps) */}
          {isForeheadKiss && (
            <motion.g
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0.8, 1.2, 0.9], opacity: [0.8, 1, 0.7], y: [0, -6, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '132px 54px' }}
            >
              <path
                d="M132 58l-0.9-0.8c-3.2-2.9-5.3-4.8-5.3-7.1 0-1.9 1.5-3.4 3.4-3.4 1.1 0 2.1.5 2.8 1.3.7-.8 1.7-1.3 2.8-1.3 1.9 0 3.4 1.5 3.4 3.4 0 2.3-2.1 4.2-5.3 7.1l-.9.8z"
                fill="#fb7185"
              />
            </motion.g>
          )}

          {/* Joined Hands (when standing side-by-side) */}
          {!isHugging && <circle cx="129.5" cy="112" r="4" fill="#f6c7a6" />}
        </svg>

        {/* Subtle glowing interactive prompt */}
        <motion.span
          animate={{ opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="mt-1 inline-flex items-center gap-1.5 rounded-full border border-pink-400/30 bg-pink-500/10 px-3 py-0.5 text-[11px] font-medium tracking-wide text-pink-200 shadow-[0_0_14px_rgba(244,114,182,0.28)] transition group-hover:border-amber-300/50 group-hover:text-amber-200"
        >
          <Heart className="h-3 w-3 fill-pink-400 text-pink-400" />
          <span>
            {hugCount >= 15
              ? `15/15 hugs sent! 💖`
              : hugCount > 0
                ? `Keep tapping us! ❤️ (${hugCount}/15)`
                : 'Keep tapping us! ❤️'}
          </span>
        </motion.span>
      </motion.button>
    </motion.div>
  );
}
