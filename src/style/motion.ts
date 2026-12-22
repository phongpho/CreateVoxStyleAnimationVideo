export const SPRING_PRESETS = {
  PAPER_SLAP: { damping: 14, stiffness: 220, mass: 0.8 },
  SMOOTH_PAN: { damping: 200, stiffness: 120, mass: 1 },
  CUTOUT_POP: { damping: 12, stiffness: 180, mass: 0.7 },
} as const;

// Stepped ~7.5 fps stop-motion boil for tactile paper feel at ~0 CPU cost
export const boilStep = (frame: number, holdFrames = 4): number => {
  return Math.floor(frame / holdFrames);
};

// Snap animation time to target stop-motion fps (default 10fps -> every 3 frames at 30fps)
export const posterizeFrame = (
  frame: number,
  fps = 30,
  targetFps = 10
): number => {
  const step = Math.max(1, Math.round(fps / targetFps));
  return Math.floor(frame / step) * step;
};

const hashNoise = (n: number): number => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return (s - Math.floor(s)) * 2 - 1;
};

export const boilJitter = (
  frame: number,
  seed: number,
  ampPx = 1.0,
  ampDeg = 0.35
): { x: number; y: number; rotate: number } => {
  const step = boilStep(frame);
  return {
    x: hashNoise(step * 13.7 + seed) * ampPx,
    y: hashNoise(step * 29.3 + seed + 7) * ampPx,
    rotate: hashNoise(step * 7.1 + seed + 19) * ampDeg,
  };
};

// Crisp 4-beat stop-motion paper unfold/slap entrance
export const paperPopTransform = (
  localFrame: number,
  targetRotateDeg = 0
): {
  opacity: number;
  scaleX: number;
  scaleY: number;
  rotate: number;
  translateY: number;
} => {
  if (localFrame < 0) {
    return {
      opacity: 0,
      scaleX: 0.7,
      scaleY: 0.62,
      rotate: targetRotateDeg - 8,
      translateY: 42,
    };
  }
  const f = posterizeFrame(localFrame, 30, 10);
  if (f < 3) {
    return {
      opacity: 0.92,
      scaleX: 0.78,
      scaleY: 0.70,
      rotate: targetRotateDeg - 7,
      translateY: 30,
    };
  }
  if (f < 6) {
    return {
      opacity: 1,
      scaleX: 1.06,
      scaleY: 1.03,
      rotate: targetRotateDeg + 2.5,
      translateY: -6,
    };
  }
  if (f < 9) {
    return {
      opacity: 1,
      scaleX: 0.98,
      scaleY: 1.01,
      rotate: targetRotateDeg - 0.8,
      translateY: 2,
    };
  }
  return {
    opacity: 1,
    scaleX: 1,
    scaleY: 1,
    rotate: targetRotateDeg,
    translateY: 0,
  };
};
