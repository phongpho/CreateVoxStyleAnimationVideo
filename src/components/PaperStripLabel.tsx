import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { boilJitter, SPRING_PRESETS } from '../style/motion';
import { THEME } from '../style/theme';

type PaperStripLabelProps = {
  readonly text: string;
  readonly fontFamily: string;
  readonly startFrame?: number;
  readonly fontSize?: number;
  readonly bgColor?: string;
  readonly textColor?: string;
  readonly rotateDeg?: number;
  readonly padding?: string;
  readonly letterSpacing?: string;
  readonly fontWeight?: number;
  readonly style?: React.CSSProperties;
};

export const PaperStripLabel: React.FC<PaperStripLabelProps> = ({
  text,
  fontFamily,
  startFrame = 0,
  fontSize = 44,
  bgColor = THEME.archive.parchment,
  textColor = THEME.archive.archiveInk,
  rotateDeg = -1.5,
  padding = '12px 30px',
  letterSpacing = '0.02em',
  fontWeight = 700,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const localFrame = Math.max(0, frame - startFrame);
  const progress = spring({
    frame: localFrame,
    fps,
    config: SPRING_PRESETS.PAPER_SLAP,
  });
  const jitter = boilJitter(frame, text.length * 3.1, 0.6, 0.25);

  return (
    <div
      style={{
        display: 'inline-block',
        backgroundColor: bgColor,
        color: textColor,
        fontFamily,
        fontSize,
        fontWeight,
        letterSpacing,
        padding,
        clipPath:
          'polygon(0.5% 8%, 14% 2%, 34% 7%, 58% 1%, 82% 6%, 99.5% 2%, 99% 92%, 86% 99%, 61% 94%, 38% 99%, 15% 93%, 0% 97%)',
        boxShadow: '3px 6px 14px rgba(14, 10, 7, 0.30)',
        opacity: frame < startFrame ? 0 : Math.min(1, progress * 1.5),
        scale: 0.88 + progress * 0.12,
        translate: `${jitter.x}px ${jitter.y + (1 - progress) * 20}px`,
        rotate: `${rotateDeg + (1 - progress) * -5 + jitter.rotate}deg`,
        ...style,
      }}
    >
      {text}
    </div>
  );
};
