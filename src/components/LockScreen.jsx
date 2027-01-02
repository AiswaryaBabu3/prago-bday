import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useAnimationControls } from 'framer-motion';
import {
  Lock,
  LockOpen,
  Heart,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  Lightbulb,
} from 'lucide-react';
import { LOCK_SCREEN, PROFILE } from '../data/birthdayData';
import { fireUnlockConfetti } from '../utils/confetti';
import { musicPlayer } from '../utils/musicPlayer';

const OTP_LENGTH = LOCK_SCREEN.secretOtp.length;

const UNLOCK_HEARTS = [
  { id: 1, x: -42, y: -36, scale: 0.9, rotate: -18, color: '#f472b6', delay: 0.05 },
  { id: 2, x: 42, y: -34, scale: 1.05, rotate: 16, color: '#fbbf24', delay: 0.1 },
  { id: 3, x: -24, y: -56, scale: 0.85, rotate: -10, color: '#c084fc', delay: 0.14 },
  { id: 4, x: 24, y: -58, scale: 0.95, rotate: 12, color: '#f472b6', delay: 0.08 },
  { id: 5, x: 0, y: -64, scale: 1.15, rotate: 0, color: '#fde68a', delay: 0.02 },
  { id: 6, x: -54, y: -12, scale: 0.75, rotate: -24, color: '#fb7185', delay: 0.16 },
  { id: 7, x: 54, y: -10, scale: 0.8, rotate: 22, color: '#e9d5ff', delay: 0.12 },
];

export default function LockScreen({ onUnlock }) {
  const [digits, setDigits] = useState(Array(OTP_LENGTH).fill(''));
  const [wrongCount, setWrongCount] = useState(0);
  const [status, setStatus] = useState('idle'); // 'idle' | 'wrong' | 'correct'
  const [showHint, setShowHint] = useState(false);

  const cardControls = useAnimationControls();
  const inputRefs = useRef([]);
  const clearTimerRef = useRef(null);

  useEffect(() => {
    inputRefs.current[0]?.focus();
    musicPlayer.checkSource();
    return () => {
      if (clearTimerRef.current) clearTimeout(clearTimerRef.current);
    };
  }, []);

  const verifyOtp = (nextDigits) => {
    const entered = nextDigits.join('');
    if (entered.length < OTP_LENGTH || status === 'correct') return;

    if (entered === LOCK_SCREEN.secretOtp) {
      setStatus('correct');
      fireUnlockConfetti();
      musicPlayer.play();
      setTimeout(() => {
        onUnlock();
      }, 1850);
    } else {
      setStatus('wrong');
      setWrongCount((c) => c + 1);
      cardControls.start({
        x: [0, -12, 12, -9, 9, -4, 4, 0],
        transition: { duration: 0.46, ease: 'easeInOut' },
      });

      if (clearTimerRef.current) clearTimeout(clearTimerRef.current);
      clearTimerRef.current = setTimeout(() => {
        setDigits(Array(OTP_LENGTH).fill(''));
        inputRefs.current[0]?.focus();
      }, 520);
    }
  };

  const handleChange = (index, rawValue) => {
    if (status === 'correct') return;

    // Cancel pending auto-clear if user starts typing immediately
    if (clearTimerRef.current) {
      clearTimeout(clearTimerRef.current);
      clearTimerRef.current = null;
    }

    const cleaned = rawValue.replace(/\D/g, '');
    if (!cleaned) {
      const updated = [...digits];
      updated[index] = '';
      setDigits(updated);
      if (status === 'wrong') setStatus('idle');
      return;
    }

    if (status === 'wrong') setStatus('idle');

    // Support typing or autofilling multiple digits
    const updated = [...digits];
    let cursor = index;
    for (const ch of cleaned) {
      if (cursor >= OTP_LENGTH) break;
      updated[cursor] = ch;
      cursor += 1;
    }
    setDigits(updated);

    if (updated.every((d) => d !== '')) {
      inputRefs.current[OTP_LENGTH - 1]?.blur();
      verifyOtp(updated);
    } else {
      inputRefs.current[Math.min(cursor, OTP_LENGTH - 1)]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (status === 'correct') return;

    if (e.key === 'Backspace') {
      if (digits[index]) {
        const updated = [...digits];
        updated[index] = '';
        setDigits(updated);
        if (status === 'wrong') setStatus('idle');
      } else if (index > 0) {
        const updated = [...digits];
        updated[index - 1] = '';
        setDigits(updated);
        if (status === 'wrong') setStatus('idle');
        inputRefs.current[index - 1]?.focus();
      }
      e.preventDefault();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    if (status === 'correct') return;
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, OTP_LENGTH);
    if (!pasted) return;

    const updated = Array(OTP_LENGTH).fill('');
    pasted.split('').forEach((ch, idx) => {
      updated[idx] = ch;
    });
    setDigits(updated);
    if (status === 'wrong') setStatus('idle');

    if (updated.every((d) => d !== '')) {
      inputRefs.current[OTP_LENGTH - 1]?.blur();
      verifyOtp(updated);
    } else {
      inputRefs.current[Math.min(pasted.length, OTP_LENGTH - 1)]?.focus();
    }
  };

  return (
    <motion.section
      key="lock-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.94, filter: 'blur(8px)' }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-10 flex min-h-dvh w-full flex-col items-center justify-center px-5 py-10"
    >
      {/* Top discreet badge */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="glass-pill mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium tracking-widest text-amber-200 uppercase"
      >
        <Lock className="h-3.5 w-3.5 text-amber-300" />
        <span>{LOCK_SCREEN.badge}</span>
      </motion.div>

      {/* Main lock card */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md"
      >
        <motion.div
          animate={cardControls}
          className="glass-card relative w-full overflow-hidden rounded-3xl p-6 text-center sm:p-8"
        >
        {/* Subtle top accent glow bar */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/70 to-transparent" />

        {/* Animated lock emblem + unlock heart burst */}
        <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center">
          <AnimatePresence>
            {status === 'correct' &&
              UNLOCK_HEARTS.map((h) => (
                <motion.div
                  key={h.id}
                  initial={{ opacity: 0.95, x: 0, y: 0, scale: 0.3, rotate: 0 }}
                  animate={{
                    opacity: 0,
                    x: h.x,
                    y: h.y,
                    scale: h.scale,
                    rotate: h.rotate,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.1, delay: h.delay, ease: 'easeOut' }}
                  className="pointer-events-none absolute z-20"
                  style={{ color: h.color, filter: `drop-shadow(0 0 8px ${h.color})` }}
                >
                  <Heart className="h-4 w-4 fill-current" />
                </motion.div>
              ))}
          </AnimatePresence>

          <motion.div
            animate={
              status === 'correct'
                ? { scale: [1, 1.24, 1.08], rotate: [0, -10, 8, 0] }
                : { y: [0, -4, 0] }
            }
            transition={
              status === 'correct'
                ? { duration: 0.65, ease: 'easeOut' }
                : { duration: 3.6, repeat: Infinity, ease: 'easeInOut' }
            }
            className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border transition-colors duration-300 ${
              status === 'correct'
                ? 'border-amber-300/85 bg-gradient-to-br from-amber-400/35 via-yellow-400/20 to-violet-500/30 shadow-[0_0_38px_rgba(251,191,36,0.65)]'
                : status === 'wrong'
                  ? 'border-rose-400/60 bg-rose-500/15 shadow-[0_0_24px_rgba(244,63,94,0.35)]'
                  : 'border-violet-400/40 bg-violet-500/15 shadow-[0_0_28px_rgba(168,85,247,0.35)]'
            }`}
          >
            {status === 'correct' ? (
              <LockOpen className="h-7 w-7 text-amber-300 drop-shadow-[0_0_10px_rgba(251,191,36,0.85)]" />
            ) : (
              <KeyRound
                className={`h-7 w-7 ${
                  status === 'wrong' ? 'text-rose-300' : 'text-violet-200'
                }`}
              />
            )}
          </motion.div>
        </div>

        <p className="mb-1 text-xs font-medium tracking-[0.22em] text-violet-300/80 uppercase">
          {LOCK_SCREEN.title}
        </p>
        <h1 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Hey{' '}
          <span className="text-gradient-gold-violet">{PROFILE.nickname}</span> ✨
        </h1>
        <p className="mx-auto mt-2 max-w-xs text-sm text-violet-200/75">
          {LOCK_SCREEN.subtitle}
        </p>

        {/* OTP Input Container */}
        <div className="mt-6 rounded-2xl border border-violet-300/15 bg-black/30 px-4 py-5">
          <p className="text-[11px] font-semibold tracking-[0.22em] text-amber-300/90 uppercase">
            {LOCK_SCREEN.otpLabel}
          </p>

          <div
            className="mt-4 flex items-center justify-center gap-3 sm:gap-4"
            onPaste={handlePaste}
          >
            {digits.map((digit, index) => (
              <motion.input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="one-time-code"
                maxLength={OTP_LENGTH}
                disabled={status === 'correct'}
                value={digit}
                aria-label={`OTP digit ${index + 1}`}
                placeholder="•"
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onFocus={(e) => e.target.select()}
                animate={
                  status === 'correct'
                    ? { scale: [1, 1.08, 1] }
                    : digit
                      ? { scale: [1, 1.06, 1] }
                      : { scale: 1 }
                }
                transition={{ duration: 0.22 }}
                className={`h-16 w-16 rounded-2xl border text-center font-display text-3xl font-bold outline-none transition-all duration-200 placeholder:text-violet-400/35 sm:h-[4.5rem] sm:w-[4.5rem] sm:text-4xl ${
                  status === 'correct'
                    ? 'border-amber-300/80 bg-gradient-to-br from-amber-400/20 to-violet-500/25 text-amber-200 shadow-[0_0_26px_rgba(251,191,36,0.45)]'
                    : status === 'wrong'
                      ? 'border-rose-400/75 bg-rose-500/15 text-rose-200 shadow-[0_0_20px_rgba(244,63,94,0.3)]'
                      : digit
                        ? 'border-violet-400/75 bg-violet-500/20 text-white shadow-[0_0_22px_rgba(168,85,247,0.35)]'
                        : 'border-violet-300/25 bg-white/[0.06] text-white focus:border-amber-300/80 focus:bg-violet-500/15 focus:shadow-[0_0_24px_rgba(245,158,11,0.28)]'
                }`}
              />
            ))}
          </div>

          <p className="mt-3.5 text-[11px] font-medium text-violet-300/60">
            Auto-unlocks the moment you type the right code
          </p>
        </div>

        {/* Dynamic feedback area (collapses cleanly when idle) */}
        <AnimatePresence mode="wait">
          {status === 'wrong' && (
            <motion.div
              key={`wrong-${wrongCount}`}
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6 }}
              className="mt-3.5 inline-flex items-center gap-2 rounded-xl border border-rose-400/35 bg-rose-500/15 px-4 py-2 text-sm font-medium text-rose-200"
            >
              <AlertCircle className="h-4 w-4 shrink-0 text-rose-300" />
              <span>
                {LOCK_SCREEN.wrongMessages[(wrongCount - 1) % LOCK_SCREEN.wrongMessages.length]}
              </span>
            </motion.div>
          )}

          {status === 'correct' && (
            <motion.div
              key="correct"
              initial={{ opacity: 0, y: 10, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="mt-3.5 flex flex-col items-center gap-1 rounded-2xl border border-amber-300/45 bg-gradient-to-br from-amber-400/15 to-violet-500/15 px-4 py-3 text-center shadow-[0_0_24px_rgba(251,191,36,0.2)]"
            >
              <div className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-200">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-300" />
                <span>{LOCK_SCREEN.successTitle}</span>
              </div>
              <p className="text-xs font-semibold text-violet-100">
                {LOCK_SCREEN.successSubtitle}
              </p>
              <p className="text-xs text-amber-100/85">
                {LOCK_SCREEN.successWelcome}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Subtle collapsible hint section */}
        <div className="mt-3.5">
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/20 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-amber-200/85 transition hover:border-amber-300/50 hover:bg-amber-400/10 cursor-pointer"
          >
            <Lightbulb className="h-3.5 w-3.5 text-amber-300" />
            <span>{showHint ? 'Hide hint' : LOCK_SCREEN.hintToggleLabel}</span>
          </button>

          <AnimatePresence initial={false}>
            {showHint && (
              <motion.div
                key="otp-hints"
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="rounded-2xl border border-amber-300/25 bg-amber-400/[0.07] px-4 py-3 text-left text-xs leading-relaxed text-amber-100/90">
                  {LOCK_SCREEN.hints.map((hint, idx) => (
                    <p key={idx} className={idx > 0 ? 'mt-1.5' : ''}>
                      <span className="font-bold text-amber-300">
                        Hint {idx + 1}:
                      </span>{' '}
                      {hint}
                    </p>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        </motion.div>
      </motion.div>

      <p className="mt-6 text-center text-xs text-violet-300/50">
        Crafted exclusively for {PROFILE.fullName} • {PROFILE.birthdayDisplay}
      </p>
    </motion.section>
  );
}
