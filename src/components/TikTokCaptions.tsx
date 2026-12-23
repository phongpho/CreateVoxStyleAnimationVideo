import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { boilJitter } from '../style/motion';
import { SAFE_16X9, SAFE_9X16, THEME } from '../style/theme';

export type CaptionItem = {
  readonly sceneId: string;
  readonly surface: 'light' | 'archive' | 'parchment';
  readonly text: string;
  readonly startFrame: number;
  readonly endFrame: number;
};

type TikTokCaptionsProps = {
  readonly captions: readonly CaptionItem[];
  readonly fontFamily: string;
  readonly variant?: 'highlighter' | 'editorial-stroke';
  readonly aspect?: '9:16' | '16:9';
};

export const TikTokCaptions: React.FC<TikTokCaptionsProps> = ({
  captions,
  fontFamily,
  variant = 'highlighter',
  aspect = '9:16',
}) => {
  const frame = useCurrentFrame();
  const active = captions.find(
    (c) => frame >= c.startFrame && frame < c.endFrame
  );

  if (!active) {
    return null;
  }

  const safe = aspect === '16:9' ? SAFE_16X9 : SAFE_9X16;
  const localFrame = frame - active.startFrame;
  const textOpacity = interpolate(localFrame, [0, 4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (variant === 'editorial-stroke') {
    const popY = interpolate(localFrame, [0, 5], [8, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });

    return (
      <div
        style={{
          position: 'absolute',
          left: safe.left,
          right: safe.right,
          bottom: safe.captionBottom,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
          opacity: textOpacity,
          translate: `0px ${popY}px`,
        }}
      >
        <div
          style={{
            maxWidth: '100%',
            padding: aspect === '16:9' ? '6px 22px' : '7px 22px',
            borderRadius: 10,
            backgroundColor: 'rgba(24, 21, 18, 0.56)',
            textAlign: 'center',
            fontFamily,
            fontSize: aspect === '16:9' ? 38 : 42,
            fontWeight: 800,
            lineHeight: 1.24,
            color: '#FFFFFF',
            letterSpacing: '0.01em',
            WebkitTextStroke: '3px #181512',
            paintOrder: 'stroke fill',
            textShadow: '0 3px 10px rgba(10, 6, 4, 0.85)',
            boxShadow: '0 4px 14px rgba(10, 6, 4, 0.35)',
          }}
        >
          {active.text}
        </div>
      </div>
    );
  }

  const sweep = interpolate(localFrame, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const jitter = boilJitter(frame, active.startFrame, 0.45, 0.22);

  return (
    <div
      style={{
        position: 'absolute',
        left: safe.left,
        right: safe.right,
        bottom: safe.captionBottom,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        opacity: textOpacity,
        translate: `${jitter.x}px ${jitter.y}px`,
        rotate: `${-0.8 + jitter.rotate}deg`,
      }}
    >
      <div
        style={{
          position: 'relative',
          display: 'inline-block',
          maxWidth: '100%',
          padding: '8px 22px 10px 22px',
          textAlign: 'center',
        }}
      >
        {/* Animated Vox yellow highlighter brush strip behind caption */}
        <div
          style={{
            position: 'absolute',
            inset: '4px 0px',
            backgroundColor: THEME.vox.highlighter,
            opacity: 0.94,
            transformOrigin: 'left center',
            transform: `scaleX(${sweep})`,
            clipPath:
              'polygon(1% 8%, 22% 1%, 54% 5%, 84% 0%, 99% 7%, 98% 93%, 78% 100%, 42% 94%, 14% 99%, 0% 91%)',
            boxShadow: '2px 5px 10px rgba(24, 16, 8, 0.14)',
          }}
        />
        <span
          style={{
            position: 'relative',
            fontFamily,
            fontSize: 41,
            fontWeight: 800,
            lineHeight: 1.24,
            color: THEME.archive.archiveInk,
            letterSpacing: '0.01em',
          }}
        >
          {active.text}
        </span>
      </div>
    </div>
  );
};
