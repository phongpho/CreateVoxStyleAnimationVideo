import React from 'react';
import { FONTS } from '../style/fonts';
import { THEME } from '../style/theme';
import { TornPaperSheet, TornSheetVariant } from './TornPaperSheet';

type NewspaperClippingProps = {
  readonly masthead: string;
  readonly headline: string;
  readonly body?: string;
  readonly accentColor?: string;
  readonly variant?: TornSheetVariant;
  readonly seed?: number;
  readonly rotateDeg?: number;
  readonly showTape?: boolean;
  readonly width?: number | string;
  readonly style?: React.CSSProperties;
};

export const NewspaperClipping: React.FC<NewspaperClippingProps> = ({
  masthead,
  headline,
  body,
  accentColor = THEME.archive.archiveCrimson,
  variant = 'cream',
  seed = 1,
  rotateDeg = 0,
  showTape = false,
  width = '100%',
  style,
}) => {
  const isDark = variant === 'crimson' || variant === 'ink';
  const textColor = isDark ? THEME.vox.stickerWhite : THEME.archive.archiveInk;
  const subColor = isDark ? 'rgba(250,247,240,0.88)' : '#463C31';

  return (
    <TornPaperSheet
      variant={variant}
      seed={seed}
      rotateDeg={rotateDeg}
      showTape={showTape}
      padding="18px 24px 20px 24px"
      style={{ width, ...style }}
    >
      {/* Newspaper hairline masthead */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `2px solid ${accentColor}`,
          paddingBottom: 6,
          marginBottom: 8,
        }}
      >
        <span
          style={{
            fontFamily: FONTS.mono,
            fontSize: 21,
            fontWeight: 700,
            letterSpacing: '0.08em',
            color: accentColor,
            textTransform: 'uppercase',
          }}
        >
          {masthead}
        </span>
        <span
          style={{
            width: 34,
            height: 4,
            backgroundColor: accentColor,
            opacity: 0.7,
          }}
        />
      </div>

      {/* Editorial headline */}
      <div
        style={{
          fontFamily: FONTS.display,
          fontSize: 36,
          fontWeight: 700,
          lineHeight: 1.06,
          color: textColor,
          textTransform: 'uppercase',
        }}
      >
        {headline}
      </div>

      {body ? (
        <div
          style={{
            marginTop: 7,
            fontFamily: FONTS.ui,
            fontSize: 24,
            fontWeight: 600,
            lineHeight: 1.28,
            color: subColor,
          }}
        >
          {body}
        </div>
      ) : null}
    </TornPaperSheet>
  );
};
