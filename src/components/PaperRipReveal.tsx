import React from 'react';
import { useCurrentFrame } from 'remotion';
import { posterizeFrame } from '../style/motion';
import { THEME } from '../style/theme';

export type RipDirection = 'right' | 'left' | 'down' | 'up';

type PaperRipRevealProps = {
  readonly direction?: RipDirection;
  readonly startFrame?: number;
  readonly ripDuration?: number;
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
};

const TEETH = 9;

const buildRipClip = (progress: number, direction: RipDirection, extraPx = 0): string => {
  const p = Math.max(0, Math.min(1, progress)) * 100;
  const pts: string[] = [];

  if (direction === 'right') {
    pts.push('0% 0%');
    for (let i = 0; i <= TEETH; i++) {
      const y = (i / TEETH) * 100;
      const tooth = (i % 2 === 0 ? -3.2 : 3.2) + extraPx;
      pts.push(`${Math.max(0, Math.min(100, p + tooth))}% ${y}%`);
    }
    pts.push('0% 100%');
  } else if (direction === 'left') {
    const edge = 100 - p;
    pts.push('100% 0%');
    for (let i = 0; i <= TEETH; i++) {
      const y = (i / TEETH) * 100;
      const tooth = (i % 2 === 0 ? -3.2 : 3.2) - extraPx;
      pts.push(`${Math.max(0, Math.min(100, edge + tooth))}% ${y}%`);
    }
    pts.push('100% 100%');
  } else if (direction === 'down') {
    pts.push('0% 0%');
    for (let i = 0; i <= TEETH; i++) {
      const x = (i / TEETH) * 100;
      const tooth = (i % 2 === 0 ? -3.2 : 3.2) + extraPx;
      pts.push(`${x}% ${Math.max(0, Math.min(100, p + tooth))}%`);
    }
    pts.push('100% 0%');
  } else {
    const edge = 100 - p;
    pts.push('0% 100%');
    for (let i = 0; i <= TEETH; i++) {
      const x = (i / TEETH) * 100;
      const tooth = (i % 2 === 0 ? -3.2 : 3.2) - extraPx;
      pts.push(`${x}% ${Math.max(0, Math.min(100, edge + tooth))}%`);
    }
    pts.push('100% 100%');
  }
  return `polygon(${pts.join(', ')})`;
};

export const PaperRipReveal: React.FC<PaperRipRevealProps> = ({
  direction = 'right',
  startFrame = 0,
  ripDuration = 12,
  children,
  style,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0) {
    return null;
  }

  // Stepped 10fps stop-motion tear feel
  const stepped = posterizeFrame(localFrame, 30, 10);
  const progress = Math.min(1, (stepped + 1) / Math.max(1, ripDuration));
  const done = localFrame >= ripDuration;

  if (done) {
    return <div style={{ position: 'relative', ...style }}>{children}</div>;
  }

  const clipContent = buildRipClip(progress, direction, 0);
  const clipWhiteSeam = buildRipClip(progress, direction, 3.8);

  return (
    <div style={{ position: 'relative', ...style }}>
      {/* White torn-paper fiber seam traveling slightly ahead of the reveal */}
      <div
        style={{
          position: 'absolute',
          inset: -6,
          backgroundColor: THEME.vox.stickerWhite,
          clipPath: clipWhiteSeam,
          pointerEvents: 'none',
          opacity: 0.94,
          filter: 'drop-shadow(2px 4px 5px rgba(24, 16, 8, 0.22))',
        }}
      />
      <div style={{ clipPath: clipContent }}>{children}</div>
    </div>
  );
};
