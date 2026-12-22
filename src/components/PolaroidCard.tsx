import React from 'react';
import { Img, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { boilJitter, SPRING_PRESETS } from '../style/motion';
import { THEME } from '../style/theme';

type PolaroidCardProps = {
  readonly imageSrc: string; // path relative to public/
  readonly caption?: string;
  readonly captionFontFamily?: string;
  readonly width: number;
  readonly imageHeight: number;
  readonly rotateDeg?: number;
  readonly startFrame?: number;
  readonly showPaperclip?: boolean;
  readonly seed?: number;
  readonly style?: React.CSSProperties;
};

export const PolaroidCard: React.FC<PolaroidCardProps> = ({
  imageSrc,
  caption,
  captionFontFamily,
  width,
  imageHeight,
  rotateDeg = -2.2,
  startFrame = 0,
  showPaperclip = true,
  seed = 17,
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
  const jitter = boilJitter(frame, seed, 0.55, 0.25);

  if (frame < startFrame) {
    return null;
  }

  return (
    <div
      style={{
        position: 'relative',
        width,
        padding: '16px 16px 22px 16px',
        backgroundColor: '#EFE6D1',
        border: '1.5px solid #C8B58F',
        boxShadow: '6px 14px 28px rgba(10, 6, 4, 0.44)',
        opacity: Math.min(1, progress * 1.45),
        scale: 0.88 + progress * 0.12,
        translate: `${jitter.x}px ${jitter.y + (1 - progress) * 45}px`,
        rotate: `${rotateDeg + (1 - progress) * -6 + jitter.rotate}deg`,
        ...style,
      }}
    >
      <div
        style={{
          width: '100%',
          height: imageHeight,
          overflow: 'hidden',
          backgroundColor: '#2A1F16',
          border: '1px solid #B5A179',
        }}
      >
        <Img
          src={staticFile(imageSrc)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'contrast(1.06) saturate(0.86) sepia(0.10)',
          }}
        />
      </div>

      {caption ? (
        <div
          style={{
            marginTop: 14,
            textAlign: 'center',
            fontFamily: captionFontFamily,
            fontSize: 24,
            fontWeight: 600,
            color: THEME.archive.archiveInk,
            letterSpacing: '0.02em',
          }}
        >
          {caption}
        </div>
      ) : null}

      {showPaperclip ? (
        <svg
          width="42"
          height="92"
          viewBox="0 0 42 92"
          style={{
            position: 'absolute',
            top: -28,
            left: 22,
            filter: 'drop-shadow(2px 4px 3px rgba(0,0,0,0.4))',
            pointerEvents: 'none',
          }}
        >
          <path
            d="M14,22 L14,68 C14,78 28,78 28,68 L28,16 C28,6 8,6 8,16 L8,72 C8,86 34,86 34,72 L34,28"
            fill="none"
            stroke="#59534E"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M14,22 L14,68 C14,78 28,78 28,68 L28,16 C28,6 8,6 8,16"
            fill="none"
            stroke="#C7C1B8"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      ) : null}
    </div>
  );
};
