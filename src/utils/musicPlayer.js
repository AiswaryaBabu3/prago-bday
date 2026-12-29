import { MUSIC } from '../data/birthdayData';

/**
 * Dual-mode audio controller:
 * 1. Plays the custom MP3/audio file configured in `MUSIC.src` (if present).
 * 2. Seamlessly falls back to a warm, built-in Web Audio API music-box melody
 *    if no audio file is found or if playback fails.
 */

// Gentle romantic birthday music-box melody in F major (MIDI note numbers & durations in beats)
const MELODY_TEMPO_BPM = 84;
const BEAT_SEC = 60 / MELODY_TEMPO_BPM;

// [midiNote | null, durationInBeats]
const MELODY_NOTES = [
  // Phrase 1: "Happy birthday to you" (tender music-box phrasing)
  [60, 0.75], [60, 0.25], [62, 1.0], [60, 1.0], [65, 1.0], [64, 2.0],
  // Phrase 2: "Happy birthday to you"
  [60, 0.75], [60, 0.25], [62, 1.0], [60, 1.0], [67, 1.0], [65, 2.0],
  // Phrase 3: "Happy birthday dear Prago"
  [60, 0.75], [60, 0.25], [72, 1.0], [69, 1.0], [65, 1.0], [64, 1.0], [62, 2.0],
  // Phrase 4: "Happy birthday to you"
  [70, 0.75], [70, 0.25], [69, 1.0], [65, 1.0], [67, 1.0], [65, 3.0],
  // Gentle dreamy turnaround arpeggio
  [60, 0.5], [65, 0.5], [69, 0.5], [72, 1.5],
];

// Warm supporting chords [rootMidiNotes[], durationInBeats]
const CHORD_PROGRESSION = [
  [[53, 57, 60], 6.0], // Fmaj
  [[55, 60, 64], 6.0], // C/G -> C
  [[53, 57, 60], 3.0], // Fmaj
  [[50, 53, 57], 4.0], // Dm
  [[58, 62, 65], 2.0], // Bb
  [[55, 60, 64], 2.0], // C
  [[53, 57, 60], 6.0], // Fmaj
];

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

class MusicController {
  constructor() {
    this.mode = 'checking'; // 'checking' | 'mp3' | 'synth'
    this.isPlaying = false;
    this.isMuted = false;
    this.volume = typeof MUSIC.volume === 'number' ? MUSIC.volume : 0.65;
    this.listeners = new Set();

    this.audio = null;
    this.fadeTimer = null;

    // Web Audio API state for fallback synth
    this.ctx = null;
    this.masterGain = null;
    this.synthLoopTimer = null;
    this.activeOscillators = new Set();

    this.sourceChecked = false;
    this.hasValidMp3 = false;
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => this.listeners.delete(listener);
  }

  notify() {
    const snap = this.getSnapshot();
    this.listeners.forEach((fn) => fn(snap));
  }

  getSnapshot() {
    return {
      mode: this.mode,
      isPlaying: this.isPlaying,
      isMuted: this.isMuted,
      volume: this.volume,
    };
  }

  async checkSource() {
    if (this.sourceChecked) return this.hasValidMp3;
    this.sourceChecked = true;

    const src = (MUSIC.src || '').trim();
    if (!src) {
      this.hasValidMp3 = false;
      this.mode = 'synth';
      this.notify();
      return false;
    }

    try {
      const res = await fetch(src, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && !contentType.includes('text/html')) {
        this.hasValidMp3 = true;
        this.mode = 'mp3';
      } else {
        this.hasValidMp3 = false;
        this.mode = 'synth';
      }
    } catch {
      this.hasValidMp3 = false;
      this.mode = 'synth';
    }

    this.notify();
    return this.hasValidMp3;
  }

  ensureAudioElement() {
    if (this.audio) return this.audio;
    const audio = new Audio(MUSIC.src);
    audio.loop = MUSIC.loop !== false;
    audio.preload = 'auto';
    audio.volume = 0;

    audio.addEventListener('error', () => {
      // Fallback to built-in melody if the MP3 fails to load/decode
      const wasPlaying = this.isPlaying;
      this.hasValidMp3 = false;
      this.mode = 'synth';
      this.audio = null;
      this.notify();
      if (wasPlaying) {
        this.startSynth();
      }
    });

    this.audio = audio;
    return audio;
  }

  ensureAudioContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  applyVolume() {
    const target = this.isMuted ? 0 : this.volume;
    if (this.audio) {
      this.audio.volume = target;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.06);
    }
  }

  fadeAudioIn(targetVolume) {
    if (this.fadeTimer) clearInterval(this.fadeTimer);
    if (!this.audio) return;

    this.audio.volume = 0;
    const steps = 20;
    let step = 0;
    this.fadeTimer = setInterval(() => {
      step += 1;
      if (!this.audio || !this.isPlaying) {
        clearInterval(this.fadeTimer);
        return;
      }
      const nextVol = this.isMuted ? 0 : (targetVolume * step) / steps;
      this.audio.volume = Math.min(1, Math.max(0, nextVol));
      if (step >= steps) {
        clearInterval(this.fadeTimer);
      }
    }, 60);
  }

  scheduleMusicBoxNote(freq, startTime, durationSec, peakGain = 0.14) {
    if (!this.ctx || !this.masterGain) return;

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    // Soft bell/music-box overtone
    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, startTime);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.18, startTime);

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.02);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec + 0.45);

    osc.connect(noteGain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(startTime);
    harmonic.start(startTime);
    const stopTime = startTime + durationSec + 0.5;
    osc.stop(stopTime);
    harmonic.stop(stopTime);

    this.activeOscillators.add(osc);
    this.activeOscillators.add(harmonic);
    osc.onended = () => {
      this.activeOscillators.delete(osc);
      this.activeOscillators.delete(harmonic);
    };
  }

  schedulePadChord(notes, startTime, durationSec) {
    if (!this.ctx || !this.masterGain) return;

    notes.forEach((midi) => {
      const osc = this.ctx.createOscillator();
      const padGain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(midiToFreq(midi), startTime);

      padGain.gain.setValueAtTime(0.0001, startTime);
      padGain.gain.linearRampToValueAtTime(0.045, startTime + 0.4);
      padGain.gain.linearRampToValueAtTime(0.035, startTime + durationSec - 0.3);
      padGain.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec + 0.2);

      osc.connect(padGain);
      padGain.connect(this.masterGain);

      osc.start(startTime);
      osc.stop(startTime + durationSec + 0.25);

      this.activeOscillators.add(osc);
      osc.onended = () => this.activeOscillators.delete(osc);
    });
  }

  startSynth() {
    this.stopSynth();
    this.ensureAudioContext();
    this.applyVolume();

    const schedulePhrase = () => {
      if (!this.isPlaying || this.mode !== 'synth' || !this.ctx) return;

      const baseTime = this.ctx.currentTime + 0.08;
      let cursor = 0;

      for (const [midi, beats] of MELODY_NOTES) {
        const dur = beats * BEAT_SEC;
        if (midi !== null) {
          this.scheduleMusicBoxNote(midiToFreq(midi), baseTime + cursor, dur, 0.14);
        }
        cursor += dur;
      }

      let chordCursor = 0;
      for (const [notes, beats] of CHORD_PROGRESSION) {
        const dur = beats * BEAT_SEC;
        this.schedulePadChord(notes, baseTime + chordCursor, dur);
        chordCursor += dur;
      }

      const loopMs = cursor * 1000;
      this.synthLoopTimer = setTimeout(schedulePhrase, Math.max(1000, loopMs - 80));
    };

    schedulePhrase();
  }

  stopSynth() {
    if (this.synthLoopTimer) {
      clearTimeout(this.synthLoopTimer);
      this.synthLoopTimer = null;
    }
    this.activeOscillators.forEach((osc) => {
      try {
        osc.stop();
      } catch {
        // ignore already stopped
      }
    });
    this.activeOscillators.clear();
  }

  async play() {
    // Prime Web Audio synchronously inside user gesture if needed
    if (this.mode === 'synth') {
      this.isPlaying = true;
      this.startSynth();
      this.notify();
      return;
    }

    const hasMp3 = await this.checkSource();

    if (hasMp3) {
      const audio = this.ensureAudioElement();
      try {
        await audio.play();
        this.isPlaying = true;
        this.fadeAudioIn(this.volume);
        this.notify();
      } catch {
        // If MP3 play fails (e.g. decode error), fall back to synth
        this.mode = 'synth';
        this.isPlaying = true;
        this.startSynth();
        this.notify();
      }
    } else {
      this.mode = 'synth';
      this.isPlaying = true;
      this.startSynth();
      this.notify();
    }
  }

  pause() {
    this.isPlaying = false;
    if (this.fadeTimer) clearInterval(this.fadeTimer);
    if (this.audio) {
      this.audio.pause();
    }
    this.stopSynth();
    this.notify();
  }

  togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    this.applyVolume();
    this.notify();
  }

  setVolume(val) {
    this.volume = Math.min(1, Math.max(0, val));
    if (this.volume > 0 && this.isMuted) {
      this.isMuted = false;
    }
    this.applyVolume();
    this.notify();
  }
}

export const musicPlayer = new MusicController();
