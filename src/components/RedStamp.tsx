import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { boilJitter, SPRING_PRESETS } from '../style/motion';
import { THEME } from '../style/theme';

type RedStampProps = {
  readonly text: string;
  readonly fontFamily: string;
  readonly startFrame?: number;
  readonly fontSize?: number;
  readonly color?: string;
  readonly rotateDeg?: number;
  readonly style?: React.CSSProperties;
};

export const RedStamp: React.FC<RedStampProps> = ({
  text,
  fontFamily,
  startFrame = 0,
  fontSize = 40,
  color = THEME.archive.archiveCrimson,
  rotateDeg = -7,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const slam = spring({
    frame: localFrame,
    fps,
    config: { ...SPRING_PRESETS.PAPER_SLAP, stiffness: 280, damping: 16 },
  });
  const jitter = boilJitter(frame, 88, 0.5, 0.25);

  if (frame < startFrame) {
    return null;
  }

  return (
    <div
      style={{
        display: 'inline-block',
        padding: '10px 24px',
        border: `5px solid ${color}`,
        outline: `2.5px solid ${color}`,
        outlineOffset: '-11px',
        backgroundColor: 'rgba(232, 217, 181, 0.90)',
        color,
        fontFamily,
        fontSize,
        fontWeight: 700,
        letterSpacing: '0.09em',
        textTransform: 'uppercase',
        borderRadius: 6,
        opacity: Math.min(0.95, slam * 1.6),
        scale: 1.75 - slam * 0.75,
        rotate: `${rotateDeg + jitter.rotate}deg`,
        translate: `${jitter.x}px ${jitter.y}px`,
        boxShadow: '2px 5px 12px rgba(20, 8, 6, 0.25)',
        ...style,
      }}
    >
      {text}
    </div>
  );
};
