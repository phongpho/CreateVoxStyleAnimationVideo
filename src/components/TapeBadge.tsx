import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { boilJitter, SPRING_PRESETS } from '../style/motion';
import { THEME } from '../style/theme';

type TapeBadgeProps = {
  readonly text: string;
  readonly fontFamily: string;
  readonly startFrame?: number;
  readonly style?: React.CSSProperties;
  readonly color?: string;
  readonly textColor?: string;
};

export const TapeBadge: React.FC<TapeBadgeProps> = ({
  text,
  fontFamily,
  startFrame = 0,
  style,
  color = 'rgba(222, 212, 190, 0.88)',
  textColor = THEME.light.inkPrimary,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const progress = spring({
    frame: localFrame,
    fps,
    config: SPRING_PRESETS.PAPER_SLAP,
  });
  const jitter = boilJitter(frame, 41, 0.6, 0.35);

  return (
    <div
      style={{
        display: 'inline-block',
        padding: '10px 26px',
        backgroundColor: color,
        color: textColor,
        fontFamily,
        fontWeight: 700,
        fontSize: 26,
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        clipPath:
          'polygon(2% 6%, 98% 0%, 100% 94%, 97% 100%, 1% 96%, 0% 18%)',
        boxShadow: '2px 5px 12px rgba(20, 14, 8, 0.20)',
        opacity: Math.min(1, progress * 1.4),
        translate: `${jitter.x}px ${jitter.y + (1 - progress) * -28}px`,
        rotate: `${-2.2 + jitter.rotate}deg`,
        scale: 0.92 + progress * 0.08,
        ...style,
      }}
    >
      {text}
    </div>
  );
};
