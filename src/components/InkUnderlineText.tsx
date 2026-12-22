import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { THEME } from '../style/theme';

type InkUnderlineTextProps = {
  readonly text: string;
  readonly fontFamily: string;
  readonly fontSize: number;
  readonly color?: string;
  readonly lineColor?: string;
  readonly startFrame?: number;
  readonly fontStyle?: 'normal' | 'italic';
  readonly fontWeight?: number;
  readonly lineWidth?: number;
  readonly style?: React.CSSProperties;
};

export const InkUnderlineText: React.FC<InkUnderlineTextProps> = ({
  text,
  fontFamily,
  fontSize,
  color = THEME.light.inkPrimary,
  lineColor = THEME.light.signalRed,
  startFrame = 0,
  fontStyle = 'italic',
  fontWeight = 700,
  lineWidth = 6,
  style,
}) => {
  const frame = useCurrentFrame();
  const draw = interpolate(frame, [startFrame + 6, startFrame + 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const opacity = interpolate(frame, [startFrame, startFrame + 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div style={{ display: 'inline-block', opacity, ...style }}>
      <div
        style={{
          fontFamily,
          fontSize,
          fontStyle,
          fontWeight,
          color,
          lineHeight: 1.16,
          paddingBottom: 6,
        }}
      >
        {text}
      </div>
      <svg
        width="100%"
        height="18"
        viewBox="0 0 320 18"
        preserveAspectRatio="none"
        style={{ display: 'block', overflow: 'visible' }}
      >
        <path
          d="M2,11 Q80,4 162,9 T318,7"
          fill="none"
          stroke={lineColor}
          strokeWidth={lineWidth}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1"
          strokeDashoffset={1 - draw}
        />
      </svg>
    </div>
  );
};
