import { Sparkles } from 'lucide-react';
import { LOVE_WORDS } from '../data/birthdayData';

export default function LoveRibbon({ reverse = false, words = LOVE_WORDS }) {
  // Duplicate array so the CSS marquee loops seamlessly without gaps
  const items = [...words, ...words];

  return (
    <div
      aria-hidden="true"
      className="relative z-10 w-full overflow-hidden border-y border-violet-300/15 bg-gradient-to-r from-violet-950/35 via-purple-900/25 to-amber-950/25 py-3.5 backdrop-blur-sm select-none"
    >
      {/* Soft left/right fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#090612] to-transparent sm:w-24" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#090612] to-transparent sm:w-24" />

      <div
        className={`flex w-max items-center ${
          reverse ? 'animate-marquee-right' : 'animate-marquee-left'
        }`}
      >
        {items.map((word, idx) => {
          const isGold = idx % 2 === 0;
          return (
            <span
              key={`${word}-${idx}`}
              className="flex shrink-0 items-center gap-6 pr-6 sm:gap-8 sm:pr-8"
            >
              <span
                className={`font-signature text-2xl tracking-wide sm:text-3xl ${
                  isGold
                    ? 'text-gradient-gold drop-shadow-[0_0_12px_rgba(251,191,36,0.3)]'
                    : 'text-violet-200/90 drop-shadow-[0_0_12px_rgba(192,132,252,0.3)]'
                }`}
              >
                {word}
              </span>
              <Sparkles
                className={`h-3.5 w-3.5 ${
                  isGold ? 'text-violet-300/60' : 'text-amber-300/65'
                }`}
              />
            </span>
          );
        })}
      </div>
    </div>
  );
}
