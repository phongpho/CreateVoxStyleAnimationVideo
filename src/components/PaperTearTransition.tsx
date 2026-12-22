import type {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from '@remotion/transitions';
import React from 'react';
import { THEME } from '../style/theme';

export type PaperTearProps = {
  readonly direction: 'from-right' | 'from-left' | 'from-bottom';
};

const buildTearEdge = (
  progress: number,
  direction: PaperTearProps['direction'],
  leadOffset = 0
): string => {
  const teeth = 12;
  const pts: string[] = [];

  if (direction === 'from-right') {
    const edge = (1 - progress) * 100;
    for (let i = 0; i <= teeth; i++) {
      const y = (i / teeth) * 100;
      const tooth = (i % 2 === 0 ? -2.6 : 2.6) - leadOffset;
      pts.push(`${Math.max(0, Math.min(100, edge + tooth))}% ${y}%`);
    }
    pts.push('100% 100%', '100% 0%');
  } else if (direction === 'from-left') {
    const edge = progress * 100;
    pts.push('0% 0%');
    for (let i = 0; i <= teeth; i++) {
      const y = (i / teeth) * 100;
      const tooth = (i % 2 === 0 ? -2.6 : 2.6) + leadOffset;
      pts.push(`${Math.max(0, Math.min(100, edge + tooth))}% ${y}%`);
    }
    pts.push('0% 100%');
  } else {
    const edge = (1 - progress) * 100;
    pts.push('0% 100%');
    for (let i = 0; i <= teeth; i++) {
      const x = (i / teeth) * 100;
      const tooth = (i % 2 === 0 ? -2.2 : 2.2) - leadOffset;
      pts.push(`${x}% ${Math.max(0, Math.min(100, edge + tooth))}%`);
    }
    pts.push('100% 100%');
  }
  return `polygon(${pts.join(', ')})`;
};

const PaperTearComponent: React.FC<
  TransitionPresentationComponentProps<PaperTearProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  if (presentationDirection === 'exiting') {
    return <div style={{ position: 'absolute', inset: 0 }}>{children}</div>;
  }

  // Once transition finishes, unwrap cleanly so zero seam artifacts remain on the scene border
  if (presentationProgress >= 0.99) {
    return <div style={{ position: 'absolute', inset: 0 }}>{children}</div>;
  }

  // Stepped ~10fps handmade tear cadence
  const stepped = Math.min(0.96, Math.ceil(presentationProgress * 4) / 4);
  const clipScene = buildTearEdge(stepped, passedProps.direction, 0);
  const clipFiber = buildTearEdge(stepped, passedProps.direction, 2.8);
  const clipShadow = buildTearEdge(stepped, passedProps.direction, 4.4);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      {/* Soft shadow cast by torn incoming sheet onto outgoing sheet */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'rgba(24, 16, 8, 0.28)',
          clipPath: clipShadow,
        }}
      />
      {/* White paper fiber torn seam */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: THEME.vox.stickerWhite,
          clipPath: clipFiber,
        }}
      />
      {/* Incoming scene clipped cleanly inside torn boundary */}
      <div style={{ position: 'absolute', inset: 0, clipPath: clipScene }}>
        {children}
      </div>
    </div>
  );
};

export const paperTearTransition = (
  props: PaperTearProps
): TransitionPresentation<PaperTearProps> => {
  return {
    component: PaperTearComponent,
    props,
  };
};
