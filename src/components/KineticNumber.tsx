import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

type KineticNumberProps = {
  readonly from?: number;
  readonly to: number;
  readonly startFrame?: number;
  readonly countDurationFrames?: number;
  readonly prefix?: string;
  readonly suffix?: string;
  readonly fontFamily: string;
  readonly fontSize: number;
  readonly color: string;
  readonly fontWeight?: number;
  readonly useDots?: boolean;
  readonly style?: React.CSSProperties;
};

const formatVietnameseNumber = (val: number, useDots: boolean): string => {
  const rounded = Math.round(val);
  if (!useDots) {
    return String(rounded);
  }
  return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
};

export const KineticNumber: React.FC<KineticNumberProps> = ({
  from = 0,
  to,
  startFrame = 0,
  countDurationFrames = 24,
  prefix = '',
  suffix = '',
  fontFamily,
  fontSize,
  color,
  fontWeight = 700,
  useDots = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const value = interpolate(
    localFrame,
    [0, countDurationFrames],
    [from, to],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    }
  );
  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.7 },
  });

  return (
    <span
      style={{
        display: 'inline-block',
        fontFamily,
        fontSize,
        fontWeight,
        color,
        lineHeight: 1,
        fontVariantNumeric: 'tabular-nums',
        opacity: frame < startFrame ? 0 : Math.min(1, pop * 1.5),
        scale: 0.85 + pop * 0.15,
        ...style,
      }}
    >
      {prefix}
      {formatVietnameseNumber(value, useDots)}
      {suffix}
    </span>
  );
};
