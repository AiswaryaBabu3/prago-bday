import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart } from 'lucide-react';

// December 29, 2025 (when Instagram changed everything)
const JOURNEY_START_MS = new Date('2025-12-29T00:00:00').getTime();

function computeElapsed() {
  const diff = Math.max(0, Date.now() - JOURNEY_START_MS);
  const totalSeconds = Math.floor(diff / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

export default function JourneyCounter() {
  const [elapsed, setElapsed] = useState(computeElapsed);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsed(computeElapsed());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: String(elapsed.days) },
    { label: 'Hours', value: pad2(elapsed.hours) },
    { label: 'Minutes', value: pad2(elapsed.minutes) },
    { label: 'Seconds', value: pad2(elapsed.seconds) },
  ];

  return (
    <section className="relative z-10 px-5 py-14 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <span className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-semibold tracking-[0.2em] text-amber-200 uppercase">
          <span className="h-2 w-2 animate-pulse rounded-full bg-pink-400 shadow-[0_0_8px_#f472b6]" />
          <span>Since Dec 29, 2025</span>
        </span>

        <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Our Journey <span className="text-gradient-gold-violet">Counter</span>
        </h2>

        <p className="mx-auto mt-2.5 max-w-md text-sm text-violet-200/80 sm:text-base">
          Since Instagram decided to change our lives…
        </p>

        {/* Live Days · Hours · Minutes · Seconds */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {units.map((unit, idx) => (
            <motion.div
              key={unit.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="glass-card relative overflow-hidden rounded-2xl border-violet-300/20 px-3 py-5 sm:rounded-3xl sm:px-5 sm:py-6"
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/50 to-transparent" />
              <div className="font-sans text-3xl leading-none font-extrabold tracking-tight tabular-nums text-gradient-gold-violet sm:text-4xl md:text-[2.75rem]">
                {unit.value}
              </div>
              <div className="mt-1.5 text-[10px] font-semibold tracking-[0.18em] text-violet-200/75 uppercase sm:text-xs">
                {unit.label}
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium text-violet-300/75">
          <Heart className="h-3.5 w-3.5 fill-pink-400 text-pink-400" />
          <span>Every second with you is my favorite</span>
          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
        </p>
      </div>
    </section>
  );
}
