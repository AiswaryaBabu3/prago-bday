import confetti from 'canvas-confetti';

const PALETTE = ['#a855f7', '#c084fc', '#f59e0b', '#fcd34d', '#f5d0fe', '#fef3c7'];

/**
 * Crisp celebratory burst when unlocking the lock screen or answering correctly.
 */
export function fireUnlockConfetti() {
  const defaults = {
    colors: PALETTE,
    zIndex: 100,
    disableForReducedMotion: true,
  };

  confetti({
    ...defaults,
    particleCount: 95,
    spread: 80,
    startVelocity: 42,
    origin: { y: 0.62 },
  });

  setTimeout(() => {
    confetti({
      ...defaults,
      particleCount: 55,
      angle: 60,
      spread: 60,
      origin: { x: 0.05, y: 0.7 },
    });
    confetti({
      ...defaults,
      particleCount: 55,
      angle: 120,
      spread: 60,
      origin: { x: 0.95, y: 0.7 },
    });
  }, 180);
}

/**
 * Quick cheerful pop for mini-game correct answers or opening the envelope.
 */
export function fireMiniPop() {
  confetti({
    particleCount: 42,
    spread: 64,
    startVelocity: 30,
    colors: PALETTE,
    origin: { y: 0.65 },
    zIndex: 100,
    disableForReducedMotion: true,
  });
}

/**
 * Dramatic multi-wave confetti celebration for the Secret Gift Vault climax!
 */
export function fireVaultConfetti() {
  const end = Date.now() + 2600;
  const defaults = {
    colors: PALETTE,
    zIndex: 120,
    disableForReducedMotion: true,
  };

  // Immediate center explosion
  confetti({
    ...defaults,
    particleCount: 120,
    spread: 110,
    startVelocity: 48,
    origin: { x: 0.5, y: 0.52 },
  });

  // Twin side cannons
  (function frame() {
    confetti({
      ...defaults,
      particleCount: 6,
      angle: 60,
      spread: 58,
      origin: { x: 0, y: 0.65 },
    });
    confetti({
      ...defaults,
      particleCount: 6,
      angle: 120,
      spread: 58,
      origin: { x: 1, y: 0.65 },
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

/**
 * Warm gold sparkle burst when tapping "Claim Virtual Hug".
 */
export function fireHugSparkles() {
  confetti({
    particleCount: 60,
    spread: 95,
    startVelocity: 32,
    scalar: 1.15,
    colors: ['#fde68a', '#f59e0b', '#e879f9', '#c084fc'],
    origin: { x: 0.5, y: 0.58 },
    zIndex: 130,
    disableForReducedMotion: true,
  });
}

/**
 * Sky fireworks + confetti celebration when blowing out the birthday candles.
 */
export function fireCakeFireworks() {
  const duration = 2800;
  const end = Date.now() + duration;
  const colors = ['#fbbf24', '#f472b6', '#c084fc', '#fde68a', '#38bdf8', '#ffffff'];

  // Initial celebratory confetti burst from the cake
  confetti({
    particleCount: 90,
    spread: 90,
    startVelocity: 45,
    colors,
    origin: { x: 0.5, y: 0.55 },
    zIndex: 130,
    disableForReducedMotion: true,
  });

  // Staggered sky firework bursts
  const interval = setInterval(() => {
    if (Date.now() > end) {
      clearInterval(interval);
      return;
    }

    confetti({
      particleCount: 45,
      startVelocity: 34,
      spread: 360,
      ticks: 65,
      scalar: 0.95,
      colors,
      origin: {
        x: 0.15 + Math.random() * 0.7,
        y: 0.15 + Math.random() * 0.35,
      },
      zIndex: 130,
      disableForReducedMotion: true,
    });
  }, 380);
}
