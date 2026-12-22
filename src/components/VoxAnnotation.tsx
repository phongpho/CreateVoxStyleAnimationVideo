import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { boilJitter } from '../style/motion';
import { THEME } from '../style/theme';

type VoxAnnotationProps = {
  readonly variant: 'circle' | 'arrow' | 'dashed-underline';
  readonly width: number;
  readonly height: number;
  readonly startFrame?: number;
  readonly drawDuration?: number;
  readonly color?: string;
  readonly strokeWidth?: number;
  readonly flipX?: boolean;
  readonly seed?: number;
  readonly style?: React.CSSProperties;
};

export const VoxAnnotation: React.FC<VoxAnnotationProps> = ({
  variant,
  width,
  height,
  startFrame = 0,
  drawDuration = 14,
  color = THEME.archive.archiveCrimson,
  strokeWidth = 6,
  flipX = false,
  seed = 55,
  style,
}) => {
  const frame = useCurrentFrame();
  if (frame < startFrame) {
    return null;
  }

  const draw = interpolate(frame, [startFrame, startFrame + drawDuration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const jitter = boilJitter(frame, seed, 0.5, 0.3);

  return (
    <div
      style={{
        width,
        height,
        pointerEvents: 'none',
        translate: `${jitter.x}px ${jitter.y}px`,
        rotate: `${jitter.rotate}deg`,
        transform: flipX ? 'scaleX(-1)' : undefined,
        ...style,
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 200 100"
        preserveAspectRatio="none"
        style={{ display: 'block', overflow: 'visible' }}
      >
        {variant === 'circle' ? (
          <path
            d="M28,46 C22,18 78,6 138,14 C186,20 192,58 164,78 C134,98 54,96 22,74 C6,62 18,32 48,24"
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            strokeDashoffset={1 - draw}
          />
        ) : null}

        {variant === 'dashed-underline' ? (
          <g>
            {[0, 40, 82, 124, 162].map((x, idx) => {
              const segStart = idx * 0.16;
              const segDraw = Math.max(0, Math.min(1, (draw - segStart) / 0.25));
              return (
                <line
                  key={x}
                  x1={x + 4}
                  y1={50 + (idx % 2 === 0 ? -3 : 3)}
                  x2={x + 4 + 28 * segDraw}
                  y2={50 + (idx % 2 === 0 ? 2 : -2)}
                  stroke={color}
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  opacity={segDraw > 0 ? 1 : 0}
                />
              );
            })}
          </g>
        ) : null}

        {variant === 'arrow' ? (
          <g>
            <path
              d="M20,18 Q95,12 162,74"
              fill="none"
              stroke={color}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset={1 - draw}
            />
            {draw > 0.72 ? (
              <path
                d="M142,74 L166,77 L159,52"
                fill="none"
                stroke={color}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={Math.min(1, (draw - 0.72) / 0.25)}
              />
            ) : null}
          </g>
        ) : null}
      </svg>
    </div>
  );
};
