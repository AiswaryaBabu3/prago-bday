import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';

export default function WelcomePopup({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="welcome-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-5 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="welcome-popup-title"
        >
          <motion.div
            key="welcome-card"
            initial={{ opacity: 0, scale: 0.88, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card relative w-full max-w-md overflow-hidden rounded-[2rem] border-amber-300/45 p-7 text-center sm:p-9"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-violet-500 via-pink-400 to-amber-400" />

            <motion.div
              animate={{ scale: [1, 1.12, 1], rotate: [0, -6, 6, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-pink-400/50 bg-gradient-to-br from-pink-500/25 to-violet-600/30 shadow-[0_0_32px_rgba(244,114,182,0.4)]"
            >
              <Heart className="h-8 w-8 fill-pink-400 text-pink-300" />
            </motion.div>

            <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[11px] font-semibold tracking-[0.2em] text-amber-200 uppercase">
              <Sparkles className="h-3 w-3 text-amber-300" />
              <span>Birthday Mission Briefing</span>
            </span>

            <h2
              id="welcome-popup-title"
              className="font-display mt-4 text-2xl font-extrabold text-white sm:text-3xl"
            >
              Hey Birthday Boy! ❤️
            </h2>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-violet-100/90 sm:text-base">
              <p>
                This isn&apos;t just a website. I&apos;ve hidden little surprises
                everywhere for you.
              </p>
              <p className="font-medium text-amber-200/95">
                Tap everything, explore every corner, and don&apos;t skip anything,
                mister!
              </p>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={onClose}
              className="shimmer-sweep mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-amber-500 px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_10px_28px_rgba(168,85,247,0.5)] sm:text-base"
            >
              <span>Let&apos;s Explore 💜</span>
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
