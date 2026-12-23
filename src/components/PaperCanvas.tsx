import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { boilStep } from '../style/motion';
import { THEME } from '../style/theme';

export type PaperSurface = 'light' | 'wood' | 'parchment' | 'crimson' | 'ochre' | 'indigo';

type PaperCanvasProps = {
  readonly variant: PaperSurface;
  readonly showNewsprintEdges?: boolean;
  readonly innerParchmentFrame?: boolean;
  readonly children: React.ReactNode;
};

const TEXTURE_MAP: Record<'light' | 'wood' | 'parchment', string> = {
  light: 'shared/textures/paper-light.jpg',
  wood: 'shared/textures/wood-dark.jpg',
  parchment: 'shared/textures/parchment.jpg',
};

const BG_MAP: Record<PaperSurface, string> = {
  light: THEME.light.paperBase,
  wood: THEME.archive.woodDark,
  parchment: THEME.archive.parchment,
  crimson: THEME.chapter.crimson,
  ochre: THEME.chapter.ochre,
  indigo: THEME.chapter.indigo,
};

const isChapterSurface = (v: PaperSurface): v is 'crimson' | 'ochre' | 'indigo' =>
  v === 'crimson' || v === 'ochre' || v === 'indigo';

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

const NewsprintEdges: React.FC = () => {
  const stripStyle: React.CSSProperties = {
    position: 'absolute',
    backgroundColor: '#EFE4C8',
    backgroundImage:
      'repeating-linear-gradient(180deg, rgba(24,21,18,0.18) 0px, rgba(24,21,18,0.18) 3px, transparent 3px, transparent 12px)',
    boxShadow: '2px 4px 10px rgba(10,6,4,0.28)',
    pointerEvents: 'none',
    opacity: 0.9,
  };

  return (
    <>
      <div
        style={{
          ...stripStyle,
          top: -8,
          left: -10,
          width: 240,
          height: 155,
          rotate: '-6deg',
          clipPath: 'polygon(0% 0%, 100% 0%, 92% 48%, 74% 62%, 58% 92%, 22% 84%, 0% 98%)',
        }}
      />
      <div
        style={{
          ...stripStyle,
          top: -12,
          right: -14,
          width: 265,
          height: 140,
          rotate: '5deg',
          clipPath: 'polygon(14% 0%, 100% 0%, 100% 94%, 76% 78%, 48% 96%, 18% 64%, 0% 24%)',
        }}
      />
      <div
        style={{
          ...stripStyle,
          bottom: -10,
          left: -16,
          width: 290,
          height: 135,
          rotate: '4deg',
          clipPath: 'polygon(0% 18%, 28% 8%, 58% 36%, 86% 20%, 100% 100%, 0% 100%)',
        }}
      />
      <div
        style={{
          ...stripStyle,
          bottom: -14,
          right: -12,
          width: 250,
          height: 165,
          rotate: '-5deg',
          clipPath: 'polygon(30% 0%, 100% 16%, 100% 100%, 0% 100%, 10% 56%, 22% 28%)',
        }}
      />
    </>
  );
};

export const PaperCanvas: React.FC<PaperCanvasProps> = ({
  variant,
  showNewsprintEdges,
  innerParchmentFrame = false,
  children,
}) => {
  const chapter = isChapterSurface(variant);
  const edgesVisible = showNewsprintEdges ?? chapter;

  const vignette =
    variant === 'wood'
      ? 'radial-gradient(ellipse at 50% 42%, rgba(59,43,30,0.10) 0%, rgba(16,10,6,0.58) 100%)'
      : variant === 'parchment'
        ? 'radial-gradient(ellipse at 50% 46%, rgba(232,217,181,0.0) 40%, rgba(90,56,24,0.42) 100%)'
        : variant === 'light'
          ? 'radial-gradient(ellipse at 50% 50%, rgba(246,244,238,0.0) 58%, rgba(205,198,184,0.34) 100%)'
          : 'radial-gradient(ellipse at 50% 45%, rgba(255,245,220,0.06) 36%, rgba(14,8,4,0.44) 100%)';

  return (
    <AbsoluteFill style={{ backgroundColor: BG_MAP[variant], overflow: 'hidden' }}>
      {chapter ? (
        <Img
          src={staticFile('shared/textures/parchment.jpg')}
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.24,
            mixBlendMode: 'multiply',
          }}
        />
      ) : (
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
      )}

      {edgesVisible ? <NewsprintEdges /> : null}

      {innerParchmentFrame ? (
        <div
          style={{
            position: 'absolute',
            inset: '46px 28px 46px 28px',
            backgroundColor: THEME.chapter.parchment,
            backgroundImage: 'radial-gradient(rgba(166,124,78,0.12) 1px, transparent 0)',
            backgroundSize: '20px 20px',
            clipPath:
              'polygon(0.5% 1.2%, 14% 0.3%, 31% 1.4%, 52% 0.4%, 74% 1.3%, 91% 0.3%, 99.4% 1.4%, 98.9% 24%, 99.7% 48%, 98.8% 74%, 99.5% 98.6%, 84% 99.6%, 62% 98.5%, 38% 99.5%, 16% 98.6%, 0.6% 99.4%, 1.2% 76%, 0.3% 50%, 1.1% 24%)',
            boxShadow: '0 14px 32px rgba(10, 6, 4, 0.38)',
            pointerEvents: 'none',
          }}
        >
          <Img
            src={staticFile('shared/textures/parchment.jpg')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.72,
            }}
          />
        </div>
      ) : null}

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: vignette,
          pointerEvents: 'none',
        }}
      />
      <GrainOverlay opacity={variant === 'light' ? 0.08 : 0.13} />
      {children}
    </AbsoluteFill>
  );
};
