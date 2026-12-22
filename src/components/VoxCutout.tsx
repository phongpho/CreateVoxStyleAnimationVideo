import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { boilJitter, paperPopTransform } from '../style/motion';
import { THEME } from '../style/theme';

type VoxCutoutProps = {
  readonly src: string; // relative to public/
  readonly width: number;
  readonly height: number;
  readonly startFrame?: number;
  readonly rotateDeg?: number;
  readonly seed?: number;
  readonly bobAmpPx?: number;
  readonly stickerBorder?: boolean;
  readonly style?: React.CSSProperties;
};

export const VoxCutout: React.FC<VoxCutoutProps> = ({
  src,
  width,
  height,
  startFrame = 0,
  rotateDeg = 0,
  seed = 17,
  bobAmpPx = 1.6,
  stickerBorder = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;
  if (localFrame < 0) {
    return null;
  }

  const pop = paperPopTransform(localFrame, rotateDeg);
  const jitter = boilJitter(frame, seed, bobAmpPx, 0.55);

  // Zero-blur crisp paper-cutout sticker rim + subtle paper lift shadow (fast on i3)
  const stickerFilter = stickerBorder
    ? `drop-shadow(4px 0px 0px ${THEME.vox.stickerWhite}) drop-shadow(-4px 0px 0px ${THEME.vox.stickerWhite}) drop-shadow(0px 4px 0px ${THEME.vox.stickerWhite}) drop-shadow(0px -4px 0px ${THEME.vox.stickerWhite}) drop-shadow(3px 6px 5px rgba(24, 16, 8, 0.24))`
    : 'drop-shadow(3px 6px 5px rgba(24, 16, 8, 0.22))';

  return (
    <div
      style={{
        width,
        height,
        opacity: pop.opacity,
        scale: `${pop.scaleX} ${pop.scaleY}`,
        rotate: `${pop.rotate + jitter.rotate}deg`,
        translate: `${jitter.x}px ${pop.translateY + jitter.y}px`,
        transformOrigin: '50% 60%',
        pointerEvents: 'none',
        ...style,
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'contain',
          filter: stickerFilter,
        }}
      />
    </div>
  );
};
