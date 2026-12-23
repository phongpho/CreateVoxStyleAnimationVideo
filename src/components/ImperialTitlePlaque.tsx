import React from 'react';
import { useCurrentFrame } from 'remotion';
import { FONTS } from '../style/fonts';
import { boilJitter, paperPopTransform } from '../style/motion';
import { THEME } from '../style/theme';
import { HalftoneTape } from './HalftoneTape';

type ImperialTitlePlaqueProps = {
  readonly title: string;
  readonly subtitle?: string;
  readonly sealText?: string;
  readonly startFrame?: number;
  readonly titleFontSize?: number;
  readonly rotateDeg?: number;
  readonly width?: number | string;
  readonly style?: React.CSSProperties;
};

export const ImperialTitlePlaque: React.FC<ImperialTitlePlaqueProps> = ({
  title,
  subtitle,
  sealText,
  startFrame = 0,
  titleFontSize = 62,
  rotateDeg = -1.2,
  width = 'auto',
  style,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;
  if (localFrame < 0) {
    return null;
  }

  const pop = paperPopTransform(localFrame, rotateDeg);
  const jitter = boilJitter(frame, title.length * 4.7, 0.45, 0.2);

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-block',
        width,
        maxWidth: '100%',
        opacity: pop.opacity,
        scale: `${pop.scaleX} ${pop.scaleY}`,
        rotate: `${pop.rotate + jitter.rotate}deg`,
        translate: `${jitter.x}px ${pop.translateY + jitter.y}px`,
        filter: 'drop-shadow(5px 9px 14px rgba(14, 8, 4, 0.36))',
        ...style,
      }}
    >
      {/* Classic cream outer plaque with subtle torn silhouette */}
      <div
        style={{
          position: 'relative',
          backgroundColor: THEME.chapter.paperCream,
          padding: '10px',
          clipPath:
            'polygon(0.8% 3%, 15% 0.5%, 36% 2.2%, 64% 0.4%, 85% 2.4%, 99.3% 1.2%, 98.8% 50%, 99.5% 98.2%, 82% 99.6%, 56% 98.4%, 28% 99.5%, 1.0% 98.2%, 0.4% 48%)',
        }}
      >
        {/* Double-line antique frame */}
        <div
          style={{
            position: 'relative',
            border: `4px solid ${THEME.chapter.inkBlack}`,
            outline: `2px solid ${THEME.chapter.inkBlack}`,
            outlineOffset: '-9px',
            padding: '16px 34px 16px 34px',
            textAlign: 'center',
          }}
        >
          {/* Decorative corner notches */}
          {[
            { top: -4, left: -4 },
            { top: -4, right: -4 },
            { bottom: -4, left: -4 },
            { bottom: -4, right: -4 },
          ].map((pos, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                width: 14,
                height: 14,
                backgroundColor: THEME.chapter.paperCream,
                border: `3px solid ${THEME.chapter.inkBlack}`,
                ...pos,
              }}
            />
          ))}

          <div
            style={{
              fontFamily: FONTS.display,
              fontSize: titleFontSize,
              fontWeight: 700,
              lineHeight: 1.04,
              color: THEME.archive.archiveCrimson,
              letterSpacing: '0.03em',
              textTransform: 'uppercase',
            }}
          >
            {title}
          </div>

          {subtitle ? (
            <div
              style={{
                marginTop: 6,
                fontFamily: FONTS.mono,
                fontSize: 21,
                fontWeight: 700,
                color: THEME.chapter.inkBlack,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              {subtitle}
            </div>
          ) : null}
        </div>
      </div>

      {/* Opposite diagonal halftone masking tapes */}
      <HalftoneTape
        width={106}
        height={28}
        rotateDeg={-24}
        variant="dots"
        seed={startFrame + 3}
        style={{ position: 'absolute', top: -12, left: -24 }}
      />
      <HalftoneTape
        width={100}
        height={26}
        rotateDeg={20}
        variant="crosshatch"
        seed={startFrame + 9}
        style={{ position: 'absolute', bottom: -10, right: -22 }}
      />

      {/* Miniature square red seal tucked at bottom-right */}
      {sealText ? (
        <div
          style={{
            position: 'absolute',
            right: -18,
            top: -22,
            minWidth: 56,
            padding: '5px 7px',
            backgroundColor: THEME.chapter.paperCream,
            border: `3px solid ${THEME.archive.archiveCrimson}`,
            outline: `1.5px solid ${THEME.archive.archiveCrimson}`,
            outlineOffset: '-5px',
            color: THEME.archive.archiveCrimson,
            fontFamily: FONTS.display,
            fontSize: 16,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: '0.05em',
            textAlign: 'center',
            textTransform: 'uppercase',
            rotate: '7deg',
            boxShadow: '2px 4px 8px rgba(14,8,4,0.28)',
          }}
        >
          {sealText.split(' ').map((word, idx) => (
            <div key={idx}>{word}</div>
          ))}
        </div>
      ) : null}
    </div>
  );
};
