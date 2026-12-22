import React from 'react';
import { useCurrentFrame } from 'remotion';
import { boilJitter, posterizeFrame } from '../style/motion';
import { THEME } from '../style/theme';

type VoxAccentBlobProps = {
  readonly size: number;
  readonly startFrame?: number;
  readonly color?: string;
  readonly showTicks?: boolean;
  readonly seed?: number;
  readonly style?: React.CSSProperties;
};

const TICK_ANGLES = [-128, -94, -56, -18, 22, 152, 188];

export const VoxAccentBlob: React.FC<VoxAccentBlobProps> = ({
  size,
  startFrame = 0,
  color = THEME.vox.yellow,
  showTicks = true,
  seed = 23,
  style,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;
  if (localFrame < 0) {
    return null;
  }

  const pf = posterizeFrame(localFrame, 30, 10);
  const scale = pf < 3 ? 0.55 : pf < 6 ? 1.07 : pf < 9 ? 0.98 : 1;
  const jitter = boilJitter(frame, seed, 0.9, 0.9);
  const tickProgress = pf < 3 ? 0 : pf < 6 ? 0.65 : 1;

  return (
    <div
      style={{
        width: size,
        height: size,
        scale,
        rotate: `${jitter.rotate * 2.2}deg`,
        translate: `${jitter.x}px ${jitter.y}px`,
        pointerEvents: 'none',
        ...style,
      }}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 200 200"
        style={{ overflow: 'visible', display: 'block' }}
      >
        {/* Torn-edge mustard-yellow editorial disc */}
        <path
          d="M100,22 L120,24 L138,31 L155,44 L169,62 L177,82 L178,105 L173,128 L161,148 L143,164 L121,175 L97,178 L73,173 L52,162 L35,144 L25,121 L23,97 L29,72 L43,51 L62,36 L81,27 Z"
          fill={color}
          opacity={0.95}
        />

        {/* Hand-drawn sunburst ticks around blob */}
        {showTicks && tickProgress > 0
          ? TICK_ANGLES.map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const r1 = 92;
              const r2 = 92 + 22 * tickProgress + (idx % 2) * 8;
              return (
                <line
                  key={deg}
                  x1={100 + Math.cos(rad) * r1}
                  y1={100 + Math.sin(rad) * r1}
                  x2={100 + Math.cos(rad) * r2}
                  y2={100 + Math.sin(rad) * r2}
                  stroke={color}
                  strokeWidth={5.5}
                  strokeLinecap="round"
                />
              );
            })
          : null}
      </svg>
    </div>
  );
};
