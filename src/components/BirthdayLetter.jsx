import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Heart, RotateCcw, Sparkles, Volume2, Pause } from 'lucide-react';
import { BIRTHDAY_LETTER } from '../data/birthdayData';
import { fireMiniPop } from '../utils/confetti';
import { useMissions } from '../context/MissionContext';

export default function BirthdayLetter() {
  const { completeMission } = useMissions();
  const [isOpen, setIsOpen] = useState(false);
  const [voicePlaying, setVoicePlaying] = useState(false);
  const [voiceNoteStatus, setVoiceNoteStatus] = useState('');
  const voiceAudioRef = useRef(null);

  const paragraphs = BIRTHDAY_LETTER.body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const handleToggleOpen = () => {
    if (!isOpen) {
      setIsOpen(true);
      completeMission('open_letter');
      fireMiniPop();
    } else {
      setIsOpen(false);
    }
  };

  const handlePlayVoice = async () => {
    completeMission('listen_voice');

    if (voicePlaying && voiceAudioRef.current) {
      voiceAudioRef.current.pause();
      setVoicePlaying(false);
      return;
    }

    try {
      const res = await fetch('/music/voice.mp3', { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && !contentType.includes('text/html')) {
        if (!voiceAudioRef.current) {
          voiceAudioRef.current = new Audio('/music/voice.mp3');
          voiceAudioRef.current.onended = () => setVoicePlaying(false);
        }
        await voiceAudioRef.current.play();
        setVoicePlaying(true);
        setVoiceNoteStatus('Playing Aishu’s voice note 💌');
        return;
      }
    } catch {
      // fallback below
    }

    setVoiceNoteStatus(
      'My voice is in every word I wrote for you 💌 (Drop voice.mp3 in public/music/ anytime!)'
    );
  };

  return (
    <section id="letter" className="relative z-10 px-5 py-20 sm:py-28">
      <div className="mx-auto max-w-xl text-center">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6 }}
        >
          <span className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1 text-[11px] font-semibold tracking-[0.2em] text-amber-200 uppercase">
            <Mail className="h-3.5 w-3.5 text-amber-300" />
            {BIRTHDAY_LETTER.sectionEyebrow}
          </span>
          <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            The Birthday{' '}
            <span className="text-gradient-gold-violet">Letter</span>
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-sm text-violet-200/75 sm:text-base">
            {isOpen
              ? 'Read slowly. Every word is yours.'
              : BIRTHDAY_LETTER.sectionSubtitle}
          </p>
          {!isOpen && (
            <motion.div
              animate={{ opacity: [0.75, 1, 0.75] }}
              transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
              className="mt-2.5 flex justify-center"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/10 px-3.5 py-1 text-[11px] font-medium text-amber-200 shadow-[0_0_16px_rgba(251,191,36,0.28)]">
                ✉️ Someone wrote something for you.
              </span>
            </motion.div>
          )}
        </motion.div>

        {/* Interactive Envelope + Emerging Letter */}
        <div className="mt-12 flex flex-col items-center">
          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.button
                key="sealed-envelope"
                type="button"
                onClick={handleToggleOpen}
                aria-label="Tap to open your birthday letter envelope"
                initial={{ opacity: 0, scale: 0.92, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 12 }}
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="group perspective-1200 relative h-56 w-full max-w-[23rem] cursor-pointer sm:h-64 sm:max-w-[26rem]"
              >
                {/* Envelope shadow glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-3xl bg-gradient-to-br from-violet-600/45 to-amber-400/35 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
                />

                {/* Envelope Back Body */}
                <div className="relative h-full w-full overflow-hidden rounded-2xl border border-amber-300/35 bg-gradient-to-br from-[#2a1752] via-[#1b0f38] to-[#120926] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)]">
                  {/* Inner letter peek strip */}
                  <div className="absolute inset-x-6 top-6 bottom-6 rounded-xl bg-[#fbf4e4]/90 shadow-inner" />

                  {/* Left triangular pocket */}
                  <div className="clip-pocket-left absolute inset-0 bg-gradient-to-br from-[#2e1959] to-[#1d103c]" />
                  {/* Right triangular pocket */}
                  <div className="clip-pocket-right absolute inset-0 bg-gradient-to-bl from-[#28164d] to-[#190d34]" />
                  {/* Bottom triangular pocket */}
                  <div className="clip-pocket-bottom absolute inset-0 border-t border-amber-300/20 bg-gradient-to-t from-[#1f1140] via-[#2b1755] to-[#3a1f6f]" />

                  {/* Top closing flap */}
                  <div className="clip-flap-top absolute inset-0 bg-gradient-to-b from-[#452480] via-[#341b63] to-[#28144e] shadow-[0_10px_25px_rgba(0,0,0,0.45)] transition-transform duration-500 origin-top group-hover:[transform:rotateX(18deg)]" />

                  {/* Gold foil border lines hint */}
                  <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-amber-300/25" />

                  {/* Stamp top-right */}
                  <div className="pointer-events-none absolute top-4 right-4 z-10 rounded-md border border-dashed border-amber-300/45 bg-black/30 px-2 py-1 text-[9px] font-bold tracking-widest text-amber-200/85 uppercase backdrop-blur-sm">
                    {BIRTHDAY_LETTER.stampText}
                  </div>

                  {/* Center wax seal */}
                  <motion.div
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{
                      duration: 2.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="absolute top-[52%] left-1/2 z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-amber-200/80 bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 shadow-[0_10px_28px_rgba(245,158,11,0.55)]"
                  >
                    <Heart className="h-7 w-7 fill-[#3a1426] text-[#3a1426]" />
                  </motion.div>

                  {/* Tap hint at bottom */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-3.5 z-20 flex items-center justify-center gap-1.5 text-[11px] font-semibold tracking-[0.2em] text-amber-200/90 uppercase">
                    <Sparkles className="h-3 w-3 text-amber-300" />
                    Tap to Open
                  </div>
                </div>
              </motion.button>
            ) : (
              /* Opened Envelope + Handwritten Parchment Letter */
              <motion.div
                key="opened-letter"
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.94 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full"
              >
                {/* Open flap accent behind paper */}
                <div
                  aria-hidden="true"
                  className="mx-auto -mb-8 h-16 w-[84%] rounded-t-3xl border-x border-t border-amber-300/30 bg-gradient-to-b from-[#3d2072] to-[#1f103d] opacity-80"
                />

                {/* Handwritten Letter Paper Card */}
                <motion.article
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.14, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="letter-paper relative overflow-hidden rounded-2xl border border-amber-700/20 px-6 py-8 text-left text-[#2b1f3a] sm:px-10 sm:py-11"
                >
                  {/* Tiny paper header stamp */}
                  <div className="mb-5 flex items-center justify-between border-b border-violet-900/15 pb-3">
                    <span className="font-sans text-[11px] font-semibold tracking-[0.2em] text-violet-900/60 uppercase">
                      {BIRTHDAY_LETTER.stampText}
                    </span>
                    <Heart className="h-4 w-4 fill-amber-500 text-amber-600" />
                  </div>

                  {/* Salutation */}
                  <p className="font-handwriting text-3xl font-bold text-[#3b1d6a] sm:text-4xl">
                    {BIRTHDAY_LETTER.salutation}
                  </p>

                  {/* Body text — renders clean handwriting even for long multi-paragraph letters */}
                  <div className="mt-4 space-y-4 font-handwriting text-[1.55rem] leading-[1.45] font-medium text-[#2d213d] break-words sm:text-[1.78rem]">
                    {paragraphs.map((para, idx) => (
                      <p key={idx} className="whitespace-pre-line">
                        {para}
                      </p>
                    ))}
                  </div>

                  {/* Closing & Signature */}
                  <div className="mt-8 pt-2">
                    <p className="font-handwriting text-2xl text-[#4a2e72] sm:text-[1.7rem]">
                      {BIRTHDAY_LETTER.closing}
                    </p>
                    <p className="font-signature mt-1.5 text-3xl leading-snug font-bold text-[#6d28d9] sm:text-4xl">
                      {BIRTHDAY_LETTER.signature}
                    </p>
                  </div>

                  {/* Voice Note Mission Button */}
                  <div className="mt-6 flex flex-col items-center gap-2 border-t border-dashed border-violet-900/15 pt-5 text-center">
                    <button
                      type="button"
                      onClick={handlePlayVoice}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 px-5 py-2.5 font-sans text-xs font-bold text-white shadow-md transition hover:scale-105 active:scale-95"
                    >
                      {voicePlaying ? (
                        <Pause className="h-3.5 w-3.5" />
                      ) : (
                        <Volume2 className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {voicePlaying ? 'Pause Voice Note' : 'Listen to my voice 💌'}
                      </span>
                    </button>
                    {voiceNoteStatus && (
                      <p className="font-sans text-[11px] font-medium text-violet-800/85">
                        {voiceNoteStatus}
                      </p>
                    )}
                  </div>

                  {/* Postscript */}
                  {BIRTHDAY_LETTER.postscript && (
                    <p className="mt-6 border-t border-dashed border-violet-900/15 pt-4 font-handwriting text-xl text-amber-900/80 sm:text-2xl">
                      {BIRTHDAY_LETTER.postscript}
                    </p>
                  )}
                </motion.article>

                {/* Refold Envelope Button */}
                <button
                  type="button"
                  onClick={handleToggleOpen}
                  className="glass-pill mt-6 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-violet-100 transition hover:border-amber-300/60 hover:text-amber-200 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Fold Envelope Back
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
