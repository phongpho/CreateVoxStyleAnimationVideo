import React from 'react';
import { useCurrentFrame } from 'remotion';
import { posterizeFrame } from '../style/motion';

type RiverWavesStripProps = {
  readonly height?: number;
  readonly style?: React.CSSProperties;
};

const WAVE_PATH =
  'M0,44 C90,14 180,68 270,38 C360,8 450,62 540,34 C630,6 720,64 810,36 C900,8 990,62 1080,36 C1170,10 1260,62 1350,36 L1350,180 L0,180 Z';

export const RiverWavesStrip: React.FC<RiverWavesStripProps> = ({
  height = 170,
  style,
}) => {
  const frame = useCurrentFrame();
  const step = posterizeFrame(frame, 30, 10);
  const backShift = -((step * 5) % 270);
  const midShift = -((step * -4) % 270) - 90;
  const frontShift = -((step * 7) % 270) - 30;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 0,
        height,
        overflow: 'hidden',
        pointerEvents: 'none',
        ...style,
      }}
    >
      <svg
        width="1350"
        height={height}
        viewBox="0 0 1350 180"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          left: backShift,
          bottom: 24,
          filter: 'drop-shadow(0 -3px 0 #FAF7F0)',
        }}
      >
        <path d={WAVE_PATH} fill="#355C8C" />
      </svg>

      <svg
        width="1350"
        height={height}
        viewBox="0 0 1350 180"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          left: midShift,
          bottom: 8,
          filter: 'drop-shadow(0 -3px 0 #FAF7F0)',
        }}
      >
        <path d={WAVE_PATH} fill="#2A7A91" />
      </svg>

      <svg
        width="1350"
        height={height}
        viewBox="0 0 1350 180"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          left: frontShift,
          bottom: -14,
          filter: 'drop-shadow(0 -3px 0 #FAF7F0)',
        }}
      >
        <path d={WAVE_PATH} fill="#1A3256" />
      </svg>
    </div>
  );
};
