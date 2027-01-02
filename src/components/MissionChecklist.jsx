import { motion, AnimatePresence } from 'framer-motion';
import { ListChecks, X, Trophy, Sparkles, ChevronUp } from 'lucide-react';
import { useMissions } from '../context/MissionContext';

export default function MissionChecklist({ visible = true }) {
  const {
    missions,
    completedMap,
    completedCount,
    totalCount,
    canUnlockGift,
    allCompleted,
    isChecklistOpen,
    setIsChecklistOpen,
  } = useMissions();

  if (!visible) return null;

  const percent = Math.round((completedCount / totalCount) * 100);

  const scrollToSection = (targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setIsChecklistOpen(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.94 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 left-4 z-50 flex flex-col items-start gap-2.5 sm:bottom-6 sm:left-6"
    >
      {/* Expandable Checklist Drawer */}
      <AnimatePresence>
        {isChecklistOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card w-[calc(100vw-2rem)] max-w-xs overflow-hidden rounded-3xl border-amber-300/30 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.8)] sm:w-80 sm:p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-amber-300" />
                <h3 className="font-display text-sm font-bold text-white">
                  Birthday Missions
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsChecklistOpen(false)}
                aria-label="Close mission checklist"
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-violet-200 transition hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Progress bar */}
            <div className="mt-3">
              <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold">
                <span className="text-violet-200/80">
                  Progress — {completedCount}/{totalCount} completed
                </span>
                <span className="text-amber-300">{percent}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 via-pink-400 to-amber-400"
                  animate={{ width: `${percent}%` }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                />
              </div>
            </div>

            {/* Mission list */}
            <ul className="mt-3.5 max-h-60 space-y-1.5 overflow-y-auto pr-1">
              {missions.map((mission) => {
                const done = Boolean(completedMap[mission.id]);
                return (
                  <li key={mission.id}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(mission.targetId)}
                      className={`flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-left text-xs transition ${
                        done
                          ? 'bg-emerald-500/10 text-emerald-200'
                          : 'bg-white/[0.04] text-violet-100/90 hover:bg-white/[0.09]'
                      }`}
                    >
                      <span className="shrink-0 text-sm leading-none">
                        {done ? '✅' : '⬜'}
                      </span>
                      <span className={done ? 'line-through opacity-75' : 'font-medium'}>
                        {mission.label}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Completion celebration banner */}
            {(canUnlockGift || allCompleted) && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-3.5 rounded-2xl border border-amber-300/45 bg-gradient-to-br from-amber-400/20 to-violet-600/20 px-3 py-2.5 text-center"
              >
                <p className="text-xs font-extrabold text-amber-200">
                  {allCompleted ? '100% completed! 🏆' : 'All missions done! 🏆'}
                </p>
                <p className="mt-0.5 text-[11px] font-medium text-violet-100">
                  Good boy! Now you deserve your birthday gift. 😚❤️
                </p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Progress Pill Button */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setIsChecklistOpen((prev) => !prev)}
        className="glass-card flex cursor-pointer items-center gap-2.5 rounded-full border-amber-300/35 py-2 pr-3.5 pl-2.5 shadow-[0_12px_36px_rgba(0,0,0,0.65)] transition hover:border-amber-300/65"
      >
        <div
          className={`flex h-8 w-8 items-center justify-center rounded-full ${
            allCompleted
              ? 'bg-gradient-to-br from-amber-400 to-yellow-200 text-slate-950'
              : 'bg-gradient-to-br from-violet-500 to-pink-500 text-white'
          }`}
        >
          {allCompleted ? (
            <Trophy className="h-4 w-4" />
          ) : (
            <ListChecks className="h-4 w-4" />
          )}
        </div>

        <div className="flex flex-col text-left leading-tight">
          <span className="text-[11px] font-bold text-white">
            Progress — {completedCount}/{totalCount} completed
          </span>
          <span className="text-[10px] text-amber-200/85">
            {allCompleted
              ? '100% completed! 🏆'
              : canUnlockGift
                ? 'Gift unlocked! Tap to claim 🎁'
                : 'Tap to view missions'}
          </span>
        </div>

        <ChevronUp
          className={`h-3.5 w-3.5 text-violet-300 transition-transform duration-200 ${
            isChecklistOpen ? 'rotate-180' : ''
          }`}
        />
      </motion.button>
    </motion.div>
  );
}
