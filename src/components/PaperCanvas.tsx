import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { THEME } from '../style/theme';
import { boilStep } from '../style/motion';

export type PaperSurface = 'light' | 'wood' | 'parchment';

type PaperCanvasProps = {
  readonly variant: PaperSurface;
  readonly children: React.ReactNode;
};

const TEXTURE_MAP: Record<PaperSurface, string> = {
  light: 'shared/textures/paper-light.jpg',
  wood: 'shared/textures/wood-dark.jpg',
  parchment: 'shared/textures/parchment.jpg',
};

const BG_MAP: Record<PaperSurface, string> = {
  light: THEME.light.paperBase,
  wood: THEME.archive.woodDark,
  parchment: THEME.archive.parchment,
};

const GrainOverlay: React.FC<{ readonly opacity: number }> = ({ opacity }) => {
  const frame = useCurrentFrame();
  const step = boilStep(frame, 5);
  const shiftX = ((step * 17) % 12) - 6;
  const shiftY = ((step * 23) % 12) - 6;

  return (
    <div
      style={{
        position: 'absolute',
        inset: -16,
        pointerEvents: 'none',
        opacity,
        backgroundImage:
          'radial-gradient(rgba(28,28,30,0.22) 1px, transparent 0), radial-gradient(rgba(166,124,78,0.16) 1px, transparent 0)',
        backgroundSize: '24px 24px, 37px 37px',
        backgroundPosition: `${shiftX}px ${shiftY}px, ${-shiftY}px ${shiftX}px`,
      }}
    />
  );
};

export const PaperCanvas: React.FC<PaperCanvasProps> = ({ variant, children }) => {
  const vignette =
    variant === 'wood'
      ? 'radial-gradient(ellipse at 50% 42%, rgba(59,43,30,0.10) 0%, rgba(16,10,6,0.58) 100%)'
      : variant === 'parchment'
        ? 'radial-gradient(ellipse at 50% 46%, rgba(232,217,181,0.0) 40%, rgba(90,56,24,0.42) 100%)'
        : 'radial-gradient(ellipse at 50% 50%, rgba(246,244,238,0.0) 58%, rgba(205,198,184,0.34) 100%)';

  return (
    <AbsoluteFill style={{ backgroundColor: BG_MAP[variant], overflow: 'hidden' }}>
      <Img
        src={staticFile(TEXTURE_MAP[variant])}
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: variant === 'light' ? 0.55 : 0.94,
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: vignette,
          pointerEvents: 'none',
        }}
      />
      <GrainOverlay opacity={variant === 'light' ? 0.08 : 0.12} />
      {children}
    </AbsoluteFill>
  );
};
