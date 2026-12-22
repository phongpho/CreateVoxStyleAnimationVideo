import React from 'react';
import { THEME } from '../style/theme';

export type TornSheetVariant = 'cream' | 'kraft' | 'crimson' | 'ink' | 'yellow';

const BG_VARIANTS: Record<TornSheetVariant, string> = {
  cream: THEME.vox.cardCream,
  kraft: THEME.vox.folderKraft,
  crimson: THEME.archive.archiveCrimson,
  ink: THEME.archive.archiveInk,
  yellow: THEME.vox.highlighter,
};

const TORN_OUTER_POLYGONS = [
  'polygon(0.6% 2.4%, 11% 0.4%, 23% 2.8%, 37% 0.6%, 51% 2.3%, 66% 0.5%, 80% 2.6%, 94% 0.7%, 99.4% 2.5%, 98.4% 20%, 99.8% 38%, 98.2% 57%, 99.7% 77%, 98.6% 97.4%, 87% 99.6%, 72% 97.2%, 56% 99.5%, 41% 97.4%, 24% 99.4%, 9% 97.3%, 0.6% 98.6%, 1.8% 80%, 0.3% 61%, 1.7% 41%, 0.4% 21%)',
  'polygon(1.1% 1.4%, 15% 3.0%, 29% 0.5%, 44% 2.6%, 60% 0.7%, 75% 2.8%, 89% 0.4%, 99.2% 2.2%, 97.9% 25%, 99.6% 48%, 98.1% 71%, 99.5% 97.6%, 84% 96.8%, 68% 99.5%, 52% 97.1%, 35% 99.3%, 18% 96.9%, 0.8% 98.8%, 2.0% 74%, 0.5% 50%, 1.8% 26%)',
  'polygon(0.4% 2.8%, 13% 0.5%, 27% 2.4%, 42% 0.3%, 57% 2.7%, 73% 0.6%, 88% 2.5%, 99.5% 1.2%, 98.3% 22%, 99.7% 44%, 98.0% 66%, 99.6% 88%, 98.5% 98.4%, 82% 97.0%, 66% 99.6%, 48% 97.2%, 30% 99.5%, 13% 97.1%, 0.7% 98.9%, 1.6% 76%, 0.2% 52%, 1.7% 28%)',
] as const;

const TORN_INNER_POLYGONS = [
  'polygon(1.2% 3.1%, 12% 1.2%, 24% 3.4%, 38% 1.4%, 52% 3.0%, 67% 1.2%, 81% 3.2%, 93% 1.4%, 98.6% 3.2%, 97.6% 21%, 99.0% 39%, 97.5% 58%, 98.9% 78%, 97.9% 96.6%, 86% 98.8%, 71% 96.4%, 55% 98.7%, 40% 96.6%, 23% 98.6%, 8% 96.5%, 1.3% 97.8%, 2.5% 79%, 1.0% 60%, 2.4% 40%, 1.1% 20%)',
  'polygon(1.7% 2.2%, 16% 3.6%, 30% 1.3%, 45% 3.3%, 61% 1.4%, 76% 3.4%, 90% 1.1%, 98.4% 2.9%, 97.1% 26%, 98.8% 49%, 97.3% 72%, 98.7% 96.8%, 83% 96.0%, 67% 98.7%, 51% 96.3%, 34% 98.5%, 17% 96.1%, 1.5% 98.0%, 2.7% 73%, 1.2% 49%, 2.5% 25%)',
  'polygon(1.0% 3.4%, 14% 1.3%, 28% 3.1%, 43% 1.1%, 58% 3.4%, 74% 1.3%, 89% 3.2%, 98.7% 2.0%, 97.5% 23%, 98.9% 45%, 97.2% 67%, 98.8% 89%, 97.7% 97.6%, 81% 96.2%, 65% 98.8%, 47% 96.4%, 29% 98.7%, 12% 96.3%, 1.4% 98.1%, 2.3% 75%, 0.9% 51%, 2.4% 27%)',
] as const;

type TornPaperSheetProps = {
  readonly variant?: TornSheetVariant;
  readonly seed?: number;
  readonly rotateDeg?: number;
  readonly padding?: string;
  readonly showWhiteRim?: boolean;
  readonly showTape?: boolean;
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
};

export const TornPaperSheet: React.FC<TornPaperSheetProps> = ({
  variant = 'cream',
  seed = 0,
  rotateDeg = 0,
  padding = '22px 26px',
  showWhiteRim = true,
  showTape = false,
  children,
  style,
}) => {
  const idx = Math.abs(Math.floor(seed)) % TORN_OUTER_POLYGONS.length;
  const outerClip = TORN_OUTER_POLYGONS[idx];
  const innerClip = TORN_INNER_POLYGONS[idx];

  return (
    <div
      style={{
        position: 'relative',
        rotate: `${rotateDeg}deg`,
        filter: 'drop-shadow(4px 8px 10px rgba(24, 16, 8, 0.24))',
        ...style,
      }}
    >
      {/* White torn-paper fiber backing layer */}
      {showWhiteRim ? (
        <div
          style={{
            position: 'absolute',
            inset: -5,
            backgroundColor: THEME.vox.stickerWhite,
            clipPath: outerClip,
            pointerEvents: 'none',
          }}
        />
      ) : null}

      {/* Main jagged torn-paper surface */}
      <div
        style={{
          position: 'relative',
          backgroundColor: BG_VARIANTS[variant],
          clipPath: innerClip,
          padding,
        }}
      >
        {children}
      </div>

      {/* Optional masking tape strips at top corners */}
      {showTape ? (
        <>
          <div
            style={{
              position: 'absolute',
              top: -12,
              left: 26,
              width: 78,
              height: 24,
              backgroundColor: 'rgba(232, 220, 192, 0.85)',
              rotate: '-14deg',
              clipPath: 'polygon(3% 0%, 97% 6%, 100% 94%, 0% 100%)',
              boxShadow: '1px 2px 4px rgba(0,0,0,0.16)',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: -12,
              right: 26,
              width: 78,
              height: 24,
              backgroundColor: 'rgba(232, 220, 192, 0.85)',
              rotate: '12deg',
              clipPath: 'polygon(0% 8%, 100% 0%, 97% 100%, 3% 92%)',
              boxShadow: '1px 2px 4px rgba(0,0,0,0.16)',
              pointerEvents: 'none',
            }}
          />
        </>
      ) : null}
    </div>
  );
};
