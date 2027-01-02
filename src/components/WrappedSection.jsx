import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Heart,
  Film,
  Infinity as InfinityIcon,
  ChevronLeft,
  ChevronRight,
  Layers,
  Rows3,
  Camera,
  X,
  ZoomIn,
} from 'lucide-react';
import { WRAPPED_CARDS } from '../data/birthdayData';
import { useMissions } from '../context/MissionContext';

const ICON_MAP = {
  sparkles: Sparkles,
  heart: Heart,
  film: Film,
  infinity: InfinityIcon,
};

const SWIPE_THRESHOLD = 55;

function WrappedCardContent({ card, index, total, onSelectImage }) {
  const Icon = ICON_MAP[card.icon] || Sparkles;
  const hasMultipleImages = Array.isArray(card.images) && card.images.length > 0;

  return (
    <div
      className="relative flex h-full min-h-[27rem] w-full flex-col justify-between overflow-hidden rounded-[2rem] border border-white/15 p-6 text-left shadow-[0_28px_70px_-20px_rgba(0,0,0,0.85)] sm:min-h-[30rem] sm:p-8"
      style={{
        background: `radial-gradient(circle at 85% 15%, ${card.accentTo}55 0%, transparent 52%), radial-gradient(circle at 12% 88%, ${card.accentFrom}66 0%, transparent 58%), linear-gradient(155deg, #1a0f33 0%, #0d081a 100%)`,
        boxShadow: `0 24px 65px -20px ${card.glowColor}, inset 0 1px 0 rgba(255,255,255,0.18)`,
      }}
    >
      {/* Decorative subtle rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full border border-white/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full border border-amber-300/10"
      />

      {/* Top metadata */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/30 px-3 py-1 text-[11px] font-semibold tracking-[0.16em] text-amber-200 uppercase backdrop-blur-md">
          <Icon className="h-3.5 w-3.5 text-amber-300" />
          {card.dateBadge}
        </span>
        <span className="text-xs font-semibold tracking-widest text-violet-200/70">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
      </div>

      {/* Middle body */}
      <div className="relative z-10 my-5 flex flex-1 flex-col justify-center">
        <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-violet-200/75 uppercase">
          {card.tag}
        </p>
        <h3 className="font-display text-2xl leading-[1.12] font-extrabold text-white sm:text-3xl">
          {card.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-violet-100/85">
          {card.caption}
        </p>

        {/* Optional Photo Slot(s) */}
        {hasMultipleImages ? (
          <div className="mt-5">
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              {card.images.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectImage?.(img);
                  }}
                  className="group relative overflow-hidden rounded-2xl border border-white/20 bg-black/40 shadow-lg transition hover:border-amber-300/60 cursor-pointer"
                >
                  <div className="aspect-[9/15] w-full overflow-hidden">
                    <img
                      src={img.src}
                      alt={img.alt || `${card.title} photo ${i + 1}`}
                      draggable={false}
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/40 to-transparent px-2.5 pt-6 pb-2">
                    <span className="text-[10px] font-semibold tracking-wider text-amber-200 uppercase">
                      {img.label || `Pic ${i + 1}`}
                    </span>
                    <ZoomIn className="h-3.5 w-3.5 text-white/80 opacity-80 transition group-hover:opacity-100" />
                  </div>
                </button>
              ))}
            </div>
            <p className="mt-2 text-center text-[10px] font-medium tracking-wider text-violet-200/55 uppercase">
              Tap either screenshot to zoom in
            </p>
          </div>
        ) : card.imageUrl ? (
          <div className="mt-5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectImage?.({
                  src: card.imageUrl,
                  alt: card.title,
                  label: card.imageLabel || card.dateBadge,
                });
              }}
              className="group relative mx-auto block w-full max-w-[17rem] overflow-hidden rounded-2xl border border-white/20 bg-black/40 shadow-lg transition hover:border-amber-300/60 cursor-pointer"
            >
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={card.imageUrl}
                  alt={card.title}
                  draggable={false}
                  className="h-full w-full object-cover object-[50%_20%] transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/35 to-transparent px-3 pt-7 pb-2.5">
                <span className="text-[10px] font-semibold tracking-wider text-amber-200 uppercase">
                  {card.imageLabel || card.dateBadge}
                </span>
                <ZoomIn className="h-3.5 w-3.5 text-white/80 opacity-80 transition group-hover:opacity-100" />
              </div>
            </button>
            <p className="mt-2 text-center text-[10px] font-medium tracking-wider text-violet-200/55 uppercase">
              Tap photo to zoom in
            </p>
          </div>
        ) : (
          !card.statBars &&
          !card.stats && (
            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-dashed border-violet-300/25 bg-white/[0.04] px-4 py-3 text-xs text-violet-200/65">
              <Camera className="h-4 w-4 shrink-0 text-amber-300/80" />
              <span>{card.photoPlaceholderHint}</span>
            </div>
          )
        )}

        {/* Reel Spammer Stat Bars (Card 3) */}
        {card.statBars && (
          <div className="mt-5 space-y-3.5 rounded-2xl border border-white/10 bg-black/30 p-4 backdrop-blur-sm">
            {card.statBars.map((bar, i) => (
              <div key={bar.label}>
                <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
                  <span className="text-white">{bar.label}</span>
                  <span className="text-amber-300">{bar.percent}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${Math.max(bar.percent, 3)}%` }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.9,
                      delay: 0.15 + i * 0.18,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`h-full rounded-full bg-gradient-to-r ${bar.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Long Distance Survival Stats (Card 4) */}
        {card.stats && (
          <div className="mt-5 space-y-2.5">
            {card.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-black/30 px-4 py-3 backdrop-blur-sm"
              >
                <span className="text-xs font-semibold tracking-wider text-violet-200/80 uppercase">
                  {stat.label}
                </span>
                <span className="text-right text-sm font-bold text-amber-200">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Bottom Highlight Pill */}
      <div className="relative z-10 flex items-end justify-between gap-3 border-t border-white/12 pt-4">
        <p className="max-w-[66%] text-xs italic text-violet-200/70">
          {card.footerNote}
        </p>
        <div className="text-right">
          <p className="text-[10px] font-semibold tracking-[0.16em] text-violet-200/60 uppercase">
            {card.highlightLabel}
          </p>
          <p className="font-display text-sm font-extrabold text-gradient-gold sm:text-base">
            {card.highlightValue}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function WrappedSection() {
  const { completeMission } = useMissions();
  const [activeIndex, setActiveIndex] = useState(0);
  const [visitedIndices, setVisitedIndices] = useState(() => new Set([0]));
  const [direction, setDirection] = useState(1);
  const [viewMode, setViewMode] = useState('story'); // 'story' | 'all'
  const [lightboxImage, setLightboxImage] = useState(null);

  const total = WRAPPED_CARDS.length;

  useEffect(() => {
    if (viewMode === 'all' || visitedIndices.size >= total) {
      completeMission('explore_memories');
    }
  }, [viewMode, visitedIndices, total, completeMission]);

  useEffect(() => {
    if (!lightboxImage) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxImage(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxImage]);

  const goTo = (nextIdx) => {
    const clamped = (nextIdx + total) % total;
    setDirection(nextIdx > activeIndex ? 1 : -1);
    setActiveIndex(clamped);
    setVisitedIndices((prev) => {
      if (prev.has(clamped)) return prev;
      const next = new Set(prev);
      next.add(clamped);
      return next;
    });
  };

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -SWIPE_THRESHOLD) {
      goTo(activeIndex + 1);
    } else if (info.offset.x > SWIPE_THRESHOLD) {
      goTo(activeIndex - 1);
    }
  };

  return (
    <section id="wrapped" className="relative z-10 px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-amber-200 uppercase">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            Our Year In Chaos
          </span>
          <motion.div
            animate={{ opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="mt-2.5 flex justify-center"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-300/35 bg-violet-500/15 px-3 py-0.5 text-[11px] font-medium text-amber-200 shadow-[0_0_16px_rgba(168,85,247,0.3)]">
              ✨ Tap to see our memories
            </span>
          </motion.div>
          <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Prago <span className="text-gradient-gold-violet">Wrapped 2026</span>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-violet-200/75 sm:text-base">
            Swipe through the highlights—or switch to see every chapter stacked.
          </p>

          {/* View Mode Toggle */}
          <div className="mt-6 inline-flex items-center rounded-full border border-violet-300/20 bg-white/[0.04] p-1 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setViewMode('story')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                viewMode === 'story'
                  ? 'bg-gradient-to-r from-violet-600 to-amber-500 text-white shadow-md'
                  : 'text-violet-200/75 hover:text-white'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Story View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('all')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
                viewMode === 'all'
                  ? 'bg-gradient-to-r from-violet-600 to-amber-500 text-white shadow-md'
                  : 'text-violet-200/75 hover:text-white'
              }`}
            >
              <Rows3 className="h-3.5 w-3.5" />
              All Cards
            </button>
          </div>
        </motion.div>

        {/* Story Mode (Swipeable Spotify Wrapped Card Player) */}
        <AnimatePresence mode="wait">
          {viewMode === 'story' ? (
            <motion.div
              key="story-mode"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="mx-auto mt-10 max-w-md"
            >
              {/* Segmented Story Progress Bars */}
              <div className="mb-4 flex gap-2 px-2">
                {WRAPPED_CARDS.map((card, i) => (
                  <button
                    key={card.id}
                    type="button"
                    aria-label={`View story ${i + 1}: ${card.title}`}
                    onClick={() => goTo(i)}
                    className="group h-1.5 flex-1 overflow-hidden rounded-full bg-white/15 cursor-pointer"
                  >
                    <motion.div
                      initial={false}
                      animate={{
                        width: i <= activeIndex ? '100%' : '0%',
                      }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                      className={`h-full rounded-full ${
                        i === activeIndex
                          ? 'bg-gradient-to-r from-violet-400 to-amber-300'
                          : 'bg-violet-300/70'
                      }`}
                    />
                  </button>
                ))}
              </div>

              {/* Draggable Story Card */}
              <div className="relative">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={WRAPPED_CARDS[activeIndex].id}
                    custom={direction}
                    initial={{
                      opacity: 0,
                      x: direction > 0 ? 75 : -75,
                      rotate: direction > 0 ? 2.5 : -2.5,
                      scale: 0.96,
                    }}
                    animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }}
                    exit={{
                      opacity: 0,
                      x: direction > 0 ? -75 : 75,
                      rotate: direction > 0 ? -2.5 : 2.5,
                      scale: 0.96,
                    }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.25}
                    onDragEnd={handleDragEnd}
                    className="touch-pan-y select-none cursor-grab active:cursor-grabbing"
                  >
                    <WrappedCardContent
                      card={WRAPPED_CARDS[activeIndex]}
                      index={activeIndex}
                      total={total}
                      onSelectImage={setLightboxImage}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Story Navigation Controls */}
              <div className="mt-5 flex items-center justify-between px-1">
                <button
                  type="button"
                  onClick={() => goTo(activeIndex - 1)}
                  className="glass-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-semibold text-violet-100 transition hover:border-amber-300/50 hover:text-amber-200 cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Prev
                </button>

                <span className="text-[11px] font-medium tracking-wider text-violet-300/65 uppercase">
                  Swipe or tap arrows
                </span>

                <button
                  type="button"
                  onClick={() => goTo(activeIndex + 1)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600 to-amber-500 px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition hover:brightness-110 cursor-pointer"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          ) : (
            /* All Cards Vertical/Grid Mode */
            <motion.div
              key="all-mode"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="mt-10 grid gap-6 md:grid-cols-2"
            >
              {WRAPPED_CARDS.map((card, i) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <WrappedCardContent
                    card={card}
                    index={i}
                    total={total}
                    onSelectImage={setLightboxImage}
                  />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Tap-to-Zoom Photo Lightbox */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            key="wrapped-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxImage.alt || 'Screenshot preview'}
          >
            <motion.div
              key="wrapped-lightbox-content"
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90dvh] w-full max-w-md flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close image preview"
                className="absolute -top-2 right-0 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-md transition hover:border-amber-300/60 hover:text-amber-200 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <img
                src={lightboxImage.src}
                alt={lightboxImage.alt || 'Preview'}
                className="max-h-[82dvh] w-auto rounded-2xl border border-white/20 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
              />

              {lightboxImage.label && (
                <p className="mt-3 rounded-full border border-amber-300/35 bg-black/60 px-4 py-1 text-xs font-semibold tracking-widest text-amber-200 uppercase">
                  {lightboxImage.label}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
