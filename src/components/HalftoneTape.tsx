import React from 'react';
import { useCurrentFrame } from 'remotion';
import { boilJitter } from '../style/motion';

export type HalftoneTapeVariant = 'dots' | 'crosshatch' | 'kraft';

type HalftoneTapeProps = {
  readonly width?: number;
  readonly height?: number;
  readonly rotateDeg?: number;
  readonly variant?: HalftoneTapeVariant;
  readonly seed?: number;
  readonly style?: React.CSSProperties;
};

export const HalftoneTape: React.FC<HalftoneTapeProps> = ({
  width = 112,
  height = 30,
  rotateDeg = -18,
  variant = 'dots',
  seed = 13,
  style,
}) => {
  const frame = useCurrentFrame();
  const jitter = boilJitter(frame, seed, 0.35, 0.2);

  const patternStyle: React.CSSProperties =
    variant === 'dots'
      ? {
          backgroundColor: 'rgba(245, 238, 219, 0.90)',
          backgroundImage: 'radial-gradient(#1E1B18 2.2px, transparent 2.4px)',
          backgroundSize: '9px 9px',
        }
      : variant === 'crosshatch'
        ? {
            backgroundColor: 'rgba(240, 232, 210, 0.88)',
            backgroundImage:
              'repeating-linear-gradient(45deg, rgba(28,25,22,0.55) 0 1.6px, transparent 1.6px 7px), repeating-linear-gradient(-45deg, rgba(28,25,22,0.55) 0 1.6px, transparent 1.6px 7px)',
          }
        : {
            backgroundColor: 'rgba(226, 208, 174, 0.86)',
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(166,124,78,0.16) 0 2px, transparent 2px 8px)',
          };

  return (
    <div
      style={{
        width,
        height,
        ...patternStyle,
        clipPath:
          'polygon(2% 4%, 97% 0%, 100% 24%, 96% 52%, 100% 79%, 96% 99%, 3% 95%, 0% 74%, 4% 46%, 0% 20%)',
        rotate: `${rotateDeg + jitter.rotate}deg`,
        translate: `${jitter.x}px ${jitter.y}px`,
        boxShadow: '1px 3px 6px rgba(16, 10, 4, 0.28)',
        pointerEvents: 'none',
        ...style,
      }}
    />
  );
};
