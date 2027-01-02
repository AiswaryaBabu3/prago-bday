import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Sparkles, X, Heart, PackageCheck, Lock, Trophy } from 'lucide-react';
import { GIFT_VAULT } from '../data/birthdayData';
import { fireVaultConfetti, fireHugSparkles } from '../utils/confetti';
import { useMissions } from '../context/MissionContext';

export default function GiftVault() {
  const {
    canUnlockGift,
    allCompleted,
    completedCount,
    totalCount,
    completeMission,
    setIsChecklistOpen,
  } = useMissions();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [hugCount, setHugCount] = useState(0);
  const [lockedWarning, setLockedWarning] = useState(false);

  const openVault = () => {
    if (!canUnlockGift) {
      setLockedWarning(true);
      return;
    }
    setLockedWarning(false);
    completeMission('unlock_gift');
    setIsModalOpen(true);
    fireVaultConfetti();
  };

  const closeVault = () => {
    setIsModalOpen(false);
  };

  const sendHug = () => {
    setHugCount((c) => c + 1);
    fireHugSparkles();
  };

  // Close modal with Escape key
  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeVault();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isModalOpen]);

  const hugReply =
    hugCount > 0
      ? GIFT_VAULT.hugReplies[(hugCount - 1) % GIFT_VAULT.hugReplies.length]
      : '';

  return (
    <section id="vault" className="relative z-10 px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65 }}
          className="glass-card relative overflow-hidden rounded-[2.25rem] border-amber-300/30 px-6 py-12 sm:px-10 sm:py-14"
        >
          {/* Ambient radial highlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-16 mx-auto h-40 w-72 rounded-full bg-gradient-to-r from-violet-600/35 to-amber-400/35 blur-3xl"
          />

          <span className="glass-pill relative inline-flex items-center gap-2 rounded-full px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-amber-200 uppercase">
            <Gift className="h-3.5 w-3.5 text-amber-300" />
            {GIFT_VAULT.eyebrow}
          </span>

          <h2 className="font-display relative mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {GIFT_VAULT.heading}
          </h2>
          <p className="relative mx-auto mt-3 max-w-sm text-sm leading-relaxed text-violet-200/80 sm:text-base">
            {GIFT_VAULT.subtext}
          </p>

          {/* Completion celebration when all prerequisite missions are done */}
          {canUnlockGift && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mx-auto mt-6 max-w-sm rounded-2xl border border-amber-300/45 bg-gradient-to-br from-amber-400/20 to-violet-600/20 px-4 py-3 text-center shadow-[0_0_24px_rgba(251,191,36,0.2)]"
            >
              <p className="inline-flex items-center gap-1.5 text-sm font-extrabold text-amber-200">
                <Trophy className="h-4 w-4 text-amber-300" />
                <span>{allCompleted ? '100% completed! 🏆' : 'Missions complete! 🏆'}</span>
              </p>
              <p className="mt-1 text-xs font-medium text-violet-100">
                Good boy! Now you deserve your birthday gift. 😚❤️
              </p>
            </motion.div>
          )}

          {/* Glowing climax button (locked until missions complete) */}
          <motion.button
            type="button"
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={openVault}
            className={`shimmer-sweep relative mt-7 inline-flex w-full max-w-sm cursor-pointer items-center justify-center gap-2.5 overflow-hidden rounded-full border px-6 py-4 text-sm font-extrabold tracking-wide text-white sm:px-8 sm:py-4.5 sm:text-base ${
              canUnlockGift
                ? 'btn-vault-glow border-amber-200/70 bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-500'
                : 'border-violet-300/30 bg-white/10 text-violet-200 hover:border-amber-300/50'
            }`}
          >
            {canUnlockGift ? (
              <Gift className="h-5 w-5 shrink-0" />
            ) : (
              <Lock className="h-5 w-5 shrink-0 text-amber-300" />
            )}
            <span>
              {canUnlockGift
                ? GIFT_VAULT.buttonLabel
                : `Locked (${completedCount}/${totalCount} Missions Done)`}
            </span>
          </motion.button>

          {/* Cheeky warning if trying to skip missions */}
          <AnimatePresence>
            {lockedWarning && !canUnlockGift && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6 }}
                className="mx-auto mt-4 max-w-sm rounded-2xl border border-rose-400/40 bg-rose-500/15 px-4 py-3 text-center"
              >
                <p className="text-sm font-bold text-rose-200">
                  Ahaaa! Trying to skip my hard work? 😒
                </p>
                <p className="mt-0.5 text-xs text-rose-100/90">
                  Go back and finish your birthday missions, baby!
                </p>
                <button
                  type="button"
                  onClick={() => setIsChecklistOpen(true)}
                  className="mt-2 inline-flex cursor-pointer items-center gap-1 rounded-full border border-amber-300/40 bg-amber-400/15 px-3 py-1 text-[11px] font-semibold text-amber-200 transition hover:bg-amber-400/25"
                >
                  Open Mission Checklist
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Mysterious Secret Gift Teaser (no spoilers!) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, delay: 0.12 }}
          className="glass-card relative mt-6 overflow-hidden rounded-3xl border-violet-300/20 px-6 py-7 text-center sm:px-8"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/60 to-transparent"
          />

          <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-400/10 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-amber-200 uppercase">
            <Lock className="h-3 w-3 text-amber-300" />
            <span>{GIFT_VAULT.teaserBadge}</span>
          </div>

          <div className="mt-4 flex items-center justify-center gap-2">
            <PackageCheck className="h-5 w-5 text-amber-300" />
            <h3 className="font-display text-lg font-bold text-white sm:text-xl">
              {GIFT_VAULT.teaserTitle}
            </h3>
            <span aria-hidden="true" className="text-lg">🎁</span>
          </div>

          <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed font-medium text-violet-100/90 sm:text-base">
            {GIFT_VAULT.teaserLine}
          </p>
          <p className="mt-2 font-signature text-xl text-amber-200/90 sm:text-2xl">
            {GIFT_VAULT.teaserSubline}
          </p>
        </motion.div>
      </div>

      {/* Fake-Out Vault Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            key="vault-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeVault}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 p-5 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="gift-vault-title"
          >
            <motion.div
              key="vault-modal"
              initial={{ opacity: 0, scale: 0.86, y: 28, rotate: -1.5 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 18 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card relative w-full max-w-md overflow-hidden rounded-[2rem] border-amber-300/50 p-7 text-center sm:p-9"
            >
              {/* Shimmer top edge */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-500 via-amber-300 to-violet-500" />

              {/* Close button */}
              <button
                type="button"
                onClick={closeVault}
                aria-label="Close modal"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-violet-200 transition hover:border-amber-300/50 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Playful animated badge */}
              <motion.div
                animate={{ rotate: [0, -8, 8, -4, 4, 0] }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-300/60 bg-gradient-to-br from-amber-400/25 to-violet-600/35 shadow-[0_0_38px_rgba(251,191,36,0.45)]"
              >
                <Sparkles className="h-8 w-8 text-amber-300" />
              </motion.div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/15 px-3.5 py-1 text-xs font-bold tracking-widest text-amber-200 uppercase">
                {GIFT_VAULT.modalBadge}
              </span>

              <h3
                id="gift-vault-title"
                className="font-display mt-3 text-2xl font-extrabold text-gradient-gold-violet sm:text-3xl"
              >
                {GIFT_VAULT.modalTitle}
              </h3>

              {/* Exact requested cheeky message */}
              <p className="mt-4 rounded-2xl border border-white/12 bg-black/35 px-5 py-5 text-base leading-relaxed font-medium text-violet-50 sm:text-lg">
                {GIFT_VAULT.modalMessage}
              </p>

              {/* Playful Virtual Hug action */}
              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                onClick={sendHug}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-400 to-violet-500 px-6 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg cursor-pointer"
              >
                <Heart className="h-4 w-4 fill-slate-950" />
                <span>
                  {GIFT_VAULT.hugButtonLabel}
                  {hugCount > 0 ? ` (${hugCount})` : ''}
                </span>
              </motion.button>

              <div className="mt-3 min-h-[1.75rem]">
                <AnimatePresence mode="wait">
                  {hugCount > 0 && (
                    <motion.p
                      key={hugCount}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="text-xs font-medium text-amber-200/90"
                    >
                      {hugReply}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
