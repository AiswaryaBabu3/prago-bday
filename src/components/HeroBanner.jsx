import { motion } from 'framer-motion';
import { Sparkles, ChevronDown, Lock, PartyPopper } from 'lucide-react';
import { PROFILE } from '../data/birthdayData';
import { fireUnlockConfetti } from '../utils/confetti';
import CoupleScene from './CoupleScene';
import BirthdayCake from './BirthdayCake';

export default function HeroBanner({ onRelock }) {
  const scrollToWrapped = () => {
    const el = document.getElementById('wrapped');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="relative z-10 flex min-h-[92dvh] flex-col items-center justify-between px-5 pt-5 pb-12 sm:min-h-[90dvh] sm:pt-7">
      {/* Slim top navigation */}
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="glass-pill flex w-full max-w-3xl items-center justify-between rounded-full px-4 py-2"
      >
        <div className="flex items-center gap-2.5">
          <img
            src="/bday-logo.jpeg"
            alt={`${PROFILE.nickname} logo`}
            className="h-8 w-8 rounded-full object-cover ring-1 ring-amber-300/50 shadow-sm"
          />
          <span className="text-sm font-semibold tracking-wide text-violet-100">
            {PROFILE.nickname}
            <span className="hidden text-violet-300/70 sm:inline">
              {' '}
              • 2027 Edition
            </span>
          </span>
        </div>

        <div className="hidden items-center gap-5 text-xs font-medium text-violet-200/80 sm:flex">
          <a href="#wrapped" className="transition hover:text-amber-300">
            Wrapped
          </a>
          <a href="#quiz" className="transition hover:text-amber-300">
            Quiz
          </a>
          <a href="#letter" className="transition hover:text-amber-300">
            Letter
          </a>
          <a href="#vault" className="transition hover:text-amber-300">
            Gift
          </a>
        </div>

        <button
          type="button"
          onClick={onRelock}
          title="Replay lock screen"
          className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/25 bg-white/5 px-3 py-1 text-xs font-medium text-violet-200 transition hover:border-amber-300/50 hover:text-amber-200 cursor-pointer"
        >
          <Lock className="h-3 w-3" />
          <span className="hidden sm:inline">Lock</span>
        </button>
      </motion.nav>

      {/* Main floating hero centerpiece */}
      <div className="mx-auto my-auto flex w-full max-w-2xl flex-col items-center py-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="glass-pill mb-5 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-[0.18em] text-amber-200 uppercase"
        >
          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
          <span>{PROFILE.heroEyebrow}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="animate-float-slow relative"
        >
          {/* Halo behind headline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-8 -inset-y-6 rounded-full bg-gradient-to-r from-violet-600/30 via-fuchsia-500/25 to-amber-400/25 blur-3xl"
          />

          <h1 className="font-display relative text-[2.75rem] leading-[1.03] font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl">
            Happy Birthday
            <span className="mt-1 block text-gradient-gold-violet">
              {PROFILE.nickname}
            </span>
          </h1>

          <p className="relative mt-3 font-signature text-2xl text-amber-200/90 sm:text-3xl">
            {PROFILE.fullName}
          </p>
        </motion.div>

        {/* Interactive Birthday Cake + Couple Scene */}
        <div className="mt-2 grid w-full max-w-2xl grid-cols-1 items-center gap-5 md:grid-cols-2">
          <BirthdayCake />
          <CoupleScene />
        </div>

        {/* Optional Hero Photo slot */}
        {PROFILE.heroPhotoUrl && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-7 h-44 w-44 overflow-hidden rounded-full border-2 border-amber-300/60 p-1 shadow-[0_0_40px_rgba(168,85,247,0.5)] sm:h-52 sm:w-52"
          >
            <img
              src={PROFILE.heroPhotoUrl}
              alt={PROFILE.nickname}
              className="h-full w-full rounded-full object-cover"
            />
          </motion.div>
        )}

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42, duration: 0.65 }}
          className="mt-6 max-w-md text-base leading-relaxed text-violet-100/80 sm:text-lg"
        >
          {PROFILE.heroSubtitle}
        </motion.p>

        {/* Action pills */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.56, duration: 0.6 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={scrollToWrapped}
            className="shimmer-sweep relative overflow-hidden rounded-full bg-gradient-to-r from-violet-600 via-purple-500 to-amber-500 px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_34px_-8px_rgba(168,85,247,0.75)] cursor-pointer"
          >
            Open Prago Wrapped 2026
          </motion.button>

          <motion.button
            type="button"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={fireUnlockConfetti}
            className="inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-white/[0.06] px-5 py-3.5 text-sm font-semibold text-amber-200 transition hover:border-amber-300/70 hover:bg-amber-400/10 cursor-pointer"
          >
            <PartyPopper className="h-4 w-4" />
            <span>Pop Confetti</span>
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll prompt */}
      <motion.button
        type="button"
        onClick={scrollToWrapped}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 7, 0] }}
        transition={{
          opacity: { delay: 0.8 },
          y: { duration: 2.1, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="flex flex-col items-center gap-1 text-xs font-medium tracking-[0.2em] text-violet-300/75 uppercase transition hover:text-amber-300 cursor-pointer"
      >
        <span>Scroll down</span>
        <ChevronDown className="h-5 w-5" />
      </motion.button>
    </header>
  );
}
