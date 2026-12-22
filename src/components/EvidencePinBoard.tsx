import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { THEME } from '../style/theme';

export type PinPoint = {
  readonly x: number;
  readonly y: number;
};

type EvidencePinBoardProps = {
  readonly pins: readonly PinPoint[];
  readonly stringStartFrames: readonly number[];
  readonly stringDrawDuration?: number;
  readonly width?: number;
  readonly height?: number;
};

export const EvidencePinBoard: React.FC<EvidencePinBoardProps> = ({
  pins,
  stringStartFrames,
  stringDrawDuration = 18,
  width = 1080,
  height = 1920,
}) => {
  const frame = useCurrentFrame();

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
    >
      {/* Animated red yarn lines connecting consecutive pins */}
      {pins.slice(0, -1).map((from, idx) => {
        const to = pins[idx + 1];
        const midX = (from.x + to.x) / 2;
        const sag = 34 + (idx % 2) * 18;
      const d = `M ${from.x} ${from.y} Q ${midX} ${Math.min(from.y, to.y) - sag} ${to.x} ${to.y}`;
        const start = stringStartFrames[idx] ?? 0;
        const draw = interpolate(
          frame,
          [start, start + stringDrawDuration],
          [0, 1],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          }
        );

        return (
          <g key={`str-${idx}`}>
            <path
              d={d}
              fill="none"
              stroke="rgba(12,6,4,0.45)"
              strokeWidth={7}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1 - draw}
              transform="translate(3, 5)"
            />
            <path
              d={d}
              fill="none"
              stroke={THEME.archive.pushpinRed}
              strokeWidth={5.5}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1 - draw}
            />
          </g>
        );
      })}

      {/* Red pushpins */}
      {pins.map((pin, idx) => {
        const popStart = idx === 0 ? 0 : (stringStartFrames[idx - 1] ?? 0) + 6;
        const scale = interpolate(frame, [popStart, popStart + 8], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.out(Easing.back(1.8)),
        });
        return (
          <g
            key={`pin-${idx}`}
            transform={`translate(${pin.x}, ${pin.y}) scale(${scale})`}
          >
            <circle cx={3} cy={5} r={14} fill="rgba(10,6,4,0.42)" />
            <circle cx={0} cy={0} r={14} fill={THEME.archive.pushpinRed} />
            <circle cx={-3} cy={-3} r={6} fill="#DC2626" />
            <circle cx={-5} cy={-5} r={2.5} fill="#FCA5A5" opacity={0.85} />
          </g>
        );
      })}
    </svg>
  );
};
