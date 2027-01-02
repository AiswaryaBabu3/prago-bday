import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Mic, MicOff, Sparkles, Wind, RotateCcw } from 'lucide-react';
import { fireCakeFireworks } from '../utils/confetti';
import { useMissions } from '../context/MissionContext';

const CANDLES = [
  { id: 1, x: 84, height: 28, color: '#f472b6' },
  { id: 2, x: 107, height: 34, color: '#c084fc' },
  { id: 3, x: 130, height: 38, color: '#fbbf24' },
  { id: 4, x: 153, height: 34, color: '#c084fc' },
  { id: 5, x: 176, height: 28, color: '#f472b6' },
];

export default function BirthdayCake() {
  const { completeMission } = useMissions();
  const [stage, setStage] = useState('unlit'); // 'unlit' | 'lit' | 'blown'
  const [micActive, setMicActive] = useState(false);
  const [micError, setMicError] = useState('');
  const [blowLevel, setBlowLevel] = useState(0);

  const streamRef = useRef(null);
  const ctxRef = useRef(null);
  const rafRef = useRef(null);
  const blowFramesRef = useRef(0);

  const stopMic = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (ctxRef.current) {
      ctxRef.current.close().catch(() => {});
      ctxRef.current = null;
    }
    setMicActive(false);
    setBlowLevel(0);
    blowFramesRef.current = 0;
  };

  useEffect(() => {
    return () => stopMic();
  }, []);

  const handleLightCandles = () => {
    setMicError('');
    setStage('lit');
    completeMission('light_candles');
  };

  const handleBlowOut = () => {
    if (stage !== 'lit') return;
    stopMic();
    setStage('blown');
    completeMission('make_wish');
    fireCakeFireworks();
  };

  const handleStartMic = async () => {
    if (micActive) {
      stopMic();
      return;
    }
    setMicError('');

    if (!navigator.mediaDevices?.getUserMedia) {
      setMicError('Mic not supported here — use Tap to Blow!');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      ctxRef.current = ctx;

      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);
      blowFramesRef.current = 0;

      const checkVolume = () => {
        if (!streamRef.current) return;
        analyser.getByteFrequencyData(data);

        let sum = 0;
        for (let i = 0; i < data.length; i += 1) {
          sum += data[i];
        }
        const avg = sum / data.length;
        const normalized = Math.min(100, Math.round((avg / 70) * 100));
        setBlowLevel(normalized);

        // Sustained blow detection
        if (avg > 42) {
          blowFramesRef.current += 1;
          if (blowFramesRef.current >= 8) {
            handleBlowOut();
            return;
          }
        } else {
          blowFramesRef.current = Math.max(0, blowFramesRef.current - 1);
        }

        rafRef.current = requestAnimationFrame(checkVolume);
      };

      rafRef.current = requestAnimationFrame(checkVolume);
    } catch {
      setMicError('Mic permission denied — tap "Tap to Blow" instead!');
      stopMic();
    }
  };

  return (
    <motion.div
      id="cake"
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.32, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto mt-7 flex w-full max-w-sm flex-col items-center rounded-3xl border border-violet-300/20 bg-gradient-to-b from-violet-950/40 via-purple-950/25 to-amber-500/10 px-5 py-5 backdrop-blur-md shadow-[0_16px_44px_-12px_rgba(168,85,247,0.35)]"
    >
      {stage === 'unlit' && (
        <motion.span
          animate={{ opacity: [0.75, 1, 0.75], scale: [0.98, 1.04, 0.98] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="mb-1 inline-flex items-center gap-1 rounded-full border border-amber-300/45 bg-amber-400/15 px-3 py-0.5 text-[11px] font-semibold text-amber-200 shadow-[0_0_16px_rgba(251,191,36,0.35)]"
        >
          Tap me! 🎂
        </motion.span>
      )}
      {/* Interactive SVG Cake */}
      <button
        type="button"
        onClick={() => {
          if (stage === 'unlit') handleLightCandles();
          else if (stage === 'lit') handleBlowOut();
        }}
        aria-label={
          stage === 'unlit'
            ? 'Tap to light the birthday candles'
            : stage === 'lit'
              ? 'Tap to blow out the candles'
              : 'Birthday cake with blown out candles'
        }
        className={`group relative flex w-full flex-col items-center focus:outline-none ${
          stage !== 'blown' ? 'cursor-pointer' : 'cursor-default'
        }`}
      >
        {/* Warm candlelight glow when lit */}
        {stage === 'lit' && (
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.45, 0.75, 0.45], scale: [0.96, 1.05, 0.96] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-0 h-28 w-44 rounded-full bg-amber-400/25 blur-2xl"
          />
        )}

        <svg viewBox="0 0 260 190" className="relative z-10 h-44 w-full max-w-[260px] overflow-visible">
          <defs>
            <linearGradient id="cakeTier1" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#4c1d95" />
            </linearGradient>
            <linearGradient id="cakeTier2" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#6d28d9" />
            </linearGradient>
            <linearGradient id="frostingGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="50%" stopColor="#fde68a" />
              <stop offset="100%" stopColor="#fbcfe8" />
            </linearGradient>
            <linearGradient id="flameGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>

          {/* Plate */}
          <ellipse cx="130" cy="170" rx="98" ry="11" fill="rgba(255,255,255,0.12)" stroke="rgba(251,191,36,0.45)" strokeWidth="1.5" />

          {/* Bottom Tier */}
          <rect x="48" y="122" width="164" height="46" rx="12" fill="url(#cakeTier1)" />
          {/* Bottom Tier Frosting Drips */}
          <path
            d="M48 124 C48 117, 212 117, 212 124 L212 133 C202 140, 194 129, 184 136 C174 143, 165 130, 154 137 C144 144, 136 130, 126 137 C116 144, 108 130, 96 137 C86 144, 76 130, 66 136 C56 142, 48 132, 48 132 Z"
            fill="url(#frostingGrad)"
          />

          {/* Top Tier */}
          <rect x="68" y="82" width="124" height="40" rx="10" fill="url(#cakeTier2)" />
          {/* Top Tier Frosting Drips */}
          <path
            d="M68 84 C68 77, 192 77, 192 84 L192 92 C182 98, 174 88, 164 94 C154 100, 146 89, 136 95 C126 101, 118 89, 108 95 C98 101, 90 89, 80 95 C72 99, 68 92, 68 92 Z"
            fill="url(#frostingGrad)"
          />

          {/* Sprinkles */}
          <circle cx="88" cy="150" r="2.2" fill="#fde68a" />
          <circle cx="118" cy="155" r="2.2" fill="#f472b6" />
          <circle cx="148" cy="148" r="2.2" fill="#c4b5fd" />
          <circle cx="176" cy="154" r="2.2" fill="#fbbf24" />
          <circle cx="104" cy="108" r="2" fill="#fde68a" />
          <circle cx="132" cy="112" r="2" fill="#f472b6" />
          <circle cx="160" cy="107" r="2" fill="#fef3c7" />

          {/* Candles */}
          {CANDLES.map((c, idx) => {
            const topY = 80 - c.height;
            return (
              <g key={c.id}>
                {/* Candle body */}
                <rect x={c.x - 4} y={topY} width="8" height={c.height} rx="3" fill={c.color} />
                <line x1={c.x - 1.5} y1={topY + 4} x2={c.x - 1.5} y2={topY + c.height - 4} stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeLinecap="round" />
                {/* Wick */}
                <line x1={c.x} y1={topY - 5} x2={c.x} y2={topY} stroke="#e2e8f0" strokeWidth="1.5" strokeLinecap="round" />

                {/* Lit Flame */}
                {stage === 'lit' && (
                  <motion.g
                    animate={{
                      scaleY: [1, 1.16, 0.94, 1.1, 1],
                      scaleX: [1, 0.92, 1.06, 0.95, 1],
                      rotate: [-2, 3, -3, 2, 0],
                    }}
                    transition={{
                      duration: 0.75 + idx * 0.1,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    style={{ transformOrigin: `${c.x}px ${topY - 5}px` }}
                  >
                    <circle cx={c.x} cy={topY - 12} r="9" fill="rgba(251,191,36,0.28)" />
                    <path
                      d={`M${c.x} ${topY - 22} C${c.x + 6} ${topY - 14}, ${c.x + 5} ${topY - 6}, ${c.x} ${topY - 5} C${c.x - 5} ${topY - 6}, ${c.x - 6} ${topY - 14}, ${c.x} ${topY - 22} Z`}
                      fill="url(#flameGrad)"
                    />
                  </motion.g>
                )}

                {/* Smoke wisp after blowing out */}
                {stage === 'blown' && (
                  <motion.path
                    d={`M${c.x} ${topY - 6} Q${c.x - 5} ${topY - 18}, ${c.x + 3} ${topY - 28} T${c.x - 2} ${topY - 44}`}
                    stroke="rgba(226, 232, 240, 0.5)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    fill="none"
                    initial={{ opacity: 0.8, pathLength: 0, y: 0 }}
                    animate={{ opacity: 0, pathLength: 1, y: -12 }}
                    transition={{ duration: 1.8, delay: idx * 0.08, ease: 'easeOut' }}
                  />
                )}
              </g>
            );
          })}
        </svg>
      </button>

      {/* Interactive Status & Controls */}
      <AnimatePresence mode="wait">
        {stage === 'unlit' && (
          <motion.div
            key="cake-unlit"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="mt-2 flex flex-col items-center gap-2.5 text-center"
          >
            <p className="text-xs font-medium text-violet-200/85">
              Tap the cake to light your birthday candles
            </p>
            <button
              type="button"
              onClick={handleLightCandles}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-xs font-bold text-slate-950 shadow-[0_8px_24px_rgba(245,158,11,0.4)] transition hover:scale-105 active:scale-95"
            >
              <Flame className="h-3.5 w-3.5 fill-current" />
              <span>Light Candles</span>
            </button>
          </motion.div>
        )}

        {stage === 'lit' && (
          <motion.div
            key="cake-lit"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="mt-2 flex w-full flex-col items-center gap-2.5 text-center"
          >
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-200">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              <span>Close your eyes & make a wish!</span>
            </p>

            {/* Live blow meter when mic is active */}
            {micActive && (
              <div className="w-full max-w-[210px]">
                <div className="mb-1 flex items-center justify-between text-[10px] text-violet-200/80">
                  <span>Blow into your mic...</span>
                  <span className="text-amber-300">{blowLevel}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-violet-400 to-amber-400"
                    animate={{ width: `${blowLevel}%` }}
                    transition={{ duration: 0.08 }}
                  />
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={handleStartMic}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition ${
                  micActive
                    ? 'border-rose-400/60 bg-rose-500/20 text-rose-200'
                    : 'border-violet-300/30 bg-white/10 text-violet-100 hover:border-amber-300/50 hover:text-amber-200'
                }`}
              >
                {micActive ? <MicOff className="h-3.5 w-3.5" /> : <Mic className="h-3.5 w-3.5 text-amber-300" />}
                <span>{micActive ? 'Stop Mic' : 'Blow via Mic'}</span>
              </button>

              <button
                type="button"
                onClick={handleBlowOut}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500 to-amber-400 px-4 py-2 text-xs font-bold text-slate-950 shadow-[0_8px_22px_rgba(168,85,247,0.4)] transition hover:scale-105 active:scale-95"
              >
                <Wind className="h-3.5 w-3.5" />
                <span>Tap to Blow</span>
              </button>
            </div>

            {micError && (
              <p className="text-[11px] text-rose-300/90">{micError}</p>
            )}
          </motion.div>
        )}

        {stage === 'blown' && (
          <motion.div
            key="cake-blown"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-2 flex flex-col items-center gap-2.5 text-center"
          >
            <p className="text-sm font-bold">
              <span className="text-gradient-gold">Wish made! Happy Birthday babe!</span>{' '}
              <span>🎆</span>
            </p>
            <button
              type="button"
              onClick={handleLightCandles}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-violet-300/25 bg-white/5 px-3.5 py-1.5 text-[11px] font-medium text-violet-200 transition hover:border-amber-300/50 hover:text-amber-200"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Light Again</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
