import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Music,
  SlidersHorizontal,
} from 'lucide-react';
import { MUSIC } from '../data/birthdayData';
import { musicPlayer } from '../utils/musicPlayer';

export default function MusicPlayer({ visible = true }) {
  const [playerState, setPlayerState] = useState(() => musicPlayer.getSnapshot());
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const unsubscribe = musicPlayer.subscribe(setPlayerState);
    musicPlayer.checkSource();
    return unsubscribe;
  }, []);

  if (!visible) return null;

  const { isPlaying, isMuted, volume, mode } = playerState;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 24, scale: 0.94 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed right-4 bottom-16 z-50 flex flex-col items-end gap-2 sm:right-6 sm:bottom-20"
    >
      {/* Expandable volume drawer */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="glass-card flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-xs text-violet-100"
          >
            <span className="font-medium text-violet-300">Volume</span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.02"
              value={isMuted ? 0 : volume}
              onChange={(e) => musicPlayer.setVolume(parseFloat(e.target.value))}
              aria-label="Music volume"
              className="h-1.5 w-24 cursor-pointer accent-amber-400"
            />
            <span className="w-8 text-right font-mono text-[11px] text-amber-300">
              {Math.round((isMuted ? 0 : volume) * 100)}%
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main floating music pill */}
      <div className="glass-card flex items-center gap-2.5 rounded-full py-2 pr-2.5 pl-3 shadow-[0_12px_40px_rgba(0,0,0,0.65)]">
        {/* Animated disc / equalizer indicator */}
        <div
          className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border ${
            isPlaying
              ? 'border-amber-300/50 bg-gradient-to-br from-violet-600/70 to-amber-500/40'
              : 'border-violet-300/25 bg-white/5'
          }`}
          aria-hidden="true"
        >
          {isPlaying && !isMuted ? (
            <div className="flex items-end gap-0.5 h-3.5">
              <span className="w-0.5 rounded-full bg-amber-300 animate-[bounce_0.9s_ease-in-out_infinite]" style={{ height: '65%' }} />
              <span className="w-0.5 rounded-full bg-violet-200 animate-[bounce_0.7s_ease-in-out_infinite_0.15s]" style={{ height: '100%' }} />
              <span className="w-0.5 rounded-full bg-amber-300 animate-[bounce_1.0s_ease-in-out_infinite_0.3s]" style={{ height: '50%' }} />
            </div>
          ) : (
            <Music className="h-3.5 w-3.5 text-violet-200/80" />
          )}
        </div>

        {/* Track info */}
        <div className="hidden max-w-[140px] flex-col leading-tight sm:flex">
          <span className="truncate text-xs font-semibold text-violet-50">
            {MUSIC.trackTitle}
          </span>
          <span className="truncate text-[10px] text-violet-300/80">
            {mode === 'synth' ? 'Music Box • ' : ''}
            {MUSIC.artist}
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => musicPlayer.togglePlay()}
            aria-label={isPlaying ? 'Pause music' : 'Play music'}
            title={isPlaying ? 'Pause music' : 'Play music'}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-amber-400 text-slate-950 shadow-sm transition hover:scale-105 active:scale-95"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5 fill-current" />
            ) : (
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
            )}
          </button>

          <button
            type="button"
            onClick={() => musicPlayer.toggleMute()}
            aria-label={isMuted ? 'Unmute music' : 'Mute music'}
            title={isMuted ? 'Unmute' : 'Mute'}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-violet-300/20 bg-white/5 text-violet-200 transition hover:border-amber-300/40 hover:text-amber-200"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5 text-rose-300" />
            ) : (
              <Volume2 className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label="Adjust volume"
            title="Volume"
            className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition ${
              expanded
                ? 'border-amber-300/50 bg-amber-400/15 text-amber-200'
                : 'border-violet-300/20 bg-white/5 text-violet-300 hover:border-amber-300/40 hover:text-amber-200'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
