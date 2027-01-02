import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap,
  ArrowRight,
  RotateCcw,
  Trophy,
  Check,
  Sparkles,
} from 'lucide-react';
import { QUIZ_QUESTIONS, QUIZ_RESULT } from '../data/birthdayData';
import { fireMiniPop, fireUnlockConfetti } from '../utils/confetti';
import { useMissions } from '../context/MissionContext';

export default function QuizGame() {
  const { completeMission } = useMissions();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const total = QUIZ_QUESTIONS.length;
  const currentQ = QUIZ_QUESTIONS[currentIdx];
  const isCorrect = selectedOption === currentQ?.answer;

  const handleAnswer = (option) => {
    if (isFlipped) return;
    setSelectedOption(option);
    setIsFlipped(true);

    if (option === currentQ.answer) {
      setScore((s) => s + 1);
      fireMiniPop();
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= total) {
      setIsFinished(true);
      completeMission('complete_quiz');
      fireUnlockConfetti();
      return;
    }
    setIsFlipped(false);
    setSelectedOption(null);
    setCurrentIdx((i) => i + 1);
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsFlipped(false);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <section id="quiz" className="relative z-10 px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-md text-center">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6 }}
        >
          <span className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-amber-200 uppercase">
            <Zap className="h-3.5 w-3.5 text-amber-300" />
            Rapid-Fire Mini Game
          </span>
          <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Who&apos;s Most{' '}
            <span className="text-gradient-gold-violet">Likely To?</span>
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-sm text-violet-200/75 sm:text-base">
            {total} brutally honest questions. Flip the cards and test how well you
            know us.
          </p>
        </motion.div>

        {/* Score / Progress Strip */}
        {!isFinished && (
          <div className="mt-8 flex items-center justify-between px-1 text-xs font-semibold">
            <span className="text-violet-200/80">
              Card {currentIdx + 1} of {total}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-400/10 px-3 py-1 text-amber-200">
              <Sparkles className="h-3 w-3 text-amber-300" />
              Score: {score}/{total}
            </span>
          </div>
        )}

        {/* Stacked Card Stage */}
        <div className="relative mt-4 min-h-[24rem] sm:min-h-[25rem]">
          {/* Decorative stacked cards behind active card */}
          {!isFinished &&
            [2, 1].map((offset) => {
              const show = currentIdx + offset < total;
              if (!show) return null;
              return (
                <div
                  key={`stack-${offset}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[23.5rem] rounded-[2rem] border border-violet-300/15 bg-[#150d29]/80 transition-all duration-300 sm:h-[24rem]"
                  style={{
                    transform: `translateY(${offset * 12}px) scale(${
                      1 - offset * 0.045
                    })`,
                    opacity: offset === 1 ? 0.65 : 0.35,
                  }}
                />
              );
            })}

          <AnimatePresence mode="wait">
            {!isFinished ? (
              <motion.div
                key={currentQ.id}
                initial={{ opacity: 0, x: 64, rotate: 3, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, x: -72, rotate: -4, scale: 0.94 }}
                transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                className="perspective-1200 relative h-[23.5rem] w-full sm:h-[24rem]"
              >
                <motion.div
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="preserve-3d relative h-full w-full"
                >
                  {/* FRONT FACE: Question + Options */}
                  <div className="backface-hidden glass-card absolute inset-0 flex flex-col justify-between rounded-[2rem] p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold tracking-[0.2em] text-amber-300 uppercase">
                        Question {currentQ.number}
                      </span>
                      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-violet-300/25 bg-violet-500/15 text-xs font-bold text-violet-100">
                        ?
                      </span>
                    </div>

                    <h3 className="font-display my-4 text-2xl leading-snug font-bold text-white sm:text-[1.7rem]">
                      {currentQ.question}
                    </h3>

                    <div className="grid grid-cols-2 gap-2.5">
                      {currentQ.options.map((opt) => (
                        <motion.button
                          key={opt}
                          type="button"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={() => handleAnswer(opt)}
                          className={`rounded-2xl border px-4 py-3.5 text-sm font-bold transition cursor-pointer ${
                            opt === 'Both of us!'
                              ? 'col-span-2 border-amber-300/45 bg-gradient-to-r from-violet-600/50 via-purple-500/50 to-amber-500/50 text-amber-100 hover:border-amber-200'
                              : 'border-violet-300/25 bg-white/[0.06] text-violet-50 hover:border-amber-300/60 hover:bg-violet-500/20'
                          }`}
                        >
                          {opt}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* BACK FACE: Answer Reveal */}
                  <div
                    className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-[2rem] border p-6 sm:p-7 ${
                      isCorrect
                        ? 'border-amber-300/55 bg-gradient-to-br from-[#211342] via-[#1a0f33] to-[#2c1d10]'
                        : 'border-violet-400/45 bg-gradient-to-br from-[#221136] via-[#140a24] to-[#2a0f25]'
                    } shadow-[0_24px_65px_-20px_rgba(168,85,247,0.45)]`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-wider uppercase ${
                          isCorrect
                            ? 'border border-amber-300/40 bg-amber-400/15 text-amber-200'
                            : 'border border-fuchsia-300/40 bg-fuchsia-500/15 text-fuchsia-200'
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <Check className="h-3.5 w-3.5" /> Nailed it!
                          </>
                        ) : (
                          <>Oops, plot twist!</>
                        )}
                      </span>
                      <span className="text-2xl">{currentQ.revealEmoji}</span>
                    </div>

                    <div className="my-3">
                      <p className="text-xs font-semibold tracking-[0.2em] text-violet-200/70 uppercase">
                        Official Answer
                      </p>
                      <p className="font-display mt-1.5 text-3xl font-extrabold text-gradient-gold">
                        {currentQ.answer}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-violet-100/85">
                        {isCorrect ? currentQ.correctNote : currentQ.wrongNote}
                      </p>
                    </div>

                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={handleNext}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-600 to-amber-500 px-5 py-3.5 text-sm font-bold text-white shadow-lg cursor-pointer"
                    >
                      <span>
                        {currentIdx + 1 === total
                          ? 'See Final Verdict'
                          : 'Next Question'}
                      </span>
                      <ArrowRight className="h-4 w-4" />
                    </motion.button>
                  </div>
                </motion.div>
              </motion.div>
            ) : (
              /* Final Score Card */
              <motion.div
                key="quiz-summary"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card relative flex min-h-[23.5rem] flex-col items-center justify-center overflow-hidden rounded-[2rem] border-amber-300/40 p-7 text-center"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300 to-transparent" />

                <motion.div
                  animate={{ rotate: [0, -8, 8, 0], scale: [1, 1.08, 1] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400/25 to-violet-500/35 border border-amber-300/50 shadow-[0_0_32px_rgba(245,158,11,0.35)]"
                >
                  <Trophy className="h-8 w-8 text-amber-300" />
                </motion.div>

                <p className="text-xs font-semibold tracking-[0.2em] text-violet-200/75 uppercase">
                  Final Score: {score} / {total}
                </p>
                <h3 className="font-display mt-2 text-2xl font-extrabold text-gradient-gold-violet sm:text-3xl">
                  {QUIZ_RESULT.badge}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-violet-100/80">
                  {QUIZ_RESULT.subtitle}
                </p>

                <button
                  type="button"
                  onClick={handleRestart}
                  className="glass-pill mt-7 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-amber-200 transition hover:border-amber-300/60 hover:bg-amber-400/10 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Play Again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
