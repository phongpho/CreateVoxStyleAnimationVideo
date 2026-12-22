import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { boilJitter } from '../style/motion';
import { SAFE_9X16, THEME } from '../style/theme';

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
};

export const TikTokCaptions: React.FC<TikTokCaptionsProps> = ({
  captions,
  fontFamily,
}) => {
  const frame = useCurrentFrame();
  const active = captions.find(
    (c) => frame >= c.startFrame && frame < c.endFrame
  );

  if (!active) {
    return null;
  }

  const localFrame = frame - active.startFrame;
  const sweep = interpolate(localFrame, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const textOpacity = interpolate(localFrame, [0, 4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const jitter = boilJitter(frame, active.startFrame, 0.45, 0.22);

  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE_9X16.left,
        right: SAFE_9X16.right,
        bottom: SAFE_9X16.captionBottom,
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
