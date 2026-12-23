import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { boilJitter, paperPopTransform, posterizeFrame } from '../style/motion';
import { THEME } from '../style/theme';

export type PuppetMotion = 'none' | 'breathe' | 'sway' | 'march' | 'float';

type CutoutPuppetProps = {
  readonly src: string;
  readonly width: number;
  readonly height: number;
  readonly startFrame?: number;
  readonly rotateDeg?: number;
  readonly seed?: number;
  readonly motion?: PuppetMotion;
  readonly rimWidth?: number;
  readonly bakedRim?: boolean;
  readonly shadow?: boolean;
  readonly style?: React.CSSProperties;
};

export const CutoutPuppet: React.FC<CutoutPuppetProps> = ({
  src,
  width,
  height,
  startFrame = 0,
  rotateDeg = 0,
  seed = 17,
  motion = 'breathe',
  rimWidth = 5,
  bakedRim = true,
  shadow = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;
  if (localFrame < 0) {
    return null;
  }

  const pop = paperPopTransform(localFrame, rotateDeg);
  const step = posterizeFrame(frame, 30, 10);
  const jitter = boilJitter(frame, seed, 0.9, 0.35);

  let mx = 0;
  let my = 0;
  let mRot = 0;
  let mScaleY = 1;

  if (motion === 'breathe') {
    mScaleY = 1 + Math.sin((step + seed) * 0.32) * 0.018;
    my = Math.sin((step + seed) * 0.32) * -2.5;
  } else if (motion === 'sway') {
    mRot = Math.sin((step + seed) * 0.28) * 2.2;
    my = Math.cos((step + seed) * 0.28) * 2;
  } else if (motion === 'march') {
    my = Math.abs(Math.sin((step + seed) * 0.65)) * -7;
    mx = Math.sin((step + seed) * 0.14) * 9;
    mRot = Math.sin((step + seed) * 0.65) * 1.4;
  } else if (motion === 'float') {
    my = Math.sin((step + seed) * 0.22) * 6;
    mx = Math.cos((step + seed) * 0.16) * 4;
    mRot = Math.sin((step + seed) * 0.18) * 1.6;
  }

  const w = rimWidth;
  const stickerFilter = bakedRim
    ? shadow
      ? 'drop-shadow(3px 6px 5px rgba(16, 10, 4, 0.28))'
      : undefined
    : `drop-shadow(${w}px 0px 0px ${THEME.vox.stickerWhite}) drop-shadow(-${w}px 0px 0px ${THEME.vox.stickerWhite}) drop-shadow(0px ${w}px 0px ${THEME.vox.stickerWhite}) drop-shadow(0px -${w}px 0px ${THEME.vox.stickerWhite}) drop-shadow(4px 7px 6px rgba(16, 10, 4, 0.30))`;

  return (
    <div
      style={{
        width,
        height,
        opacity: pop.opacity,
        scale: `${pop.scaleX} ${pop.scaleY * mScaleY}`,
        rotate: `${pop.rotate + jitter.rotate + mRot}deg`,
        translate: `${jitter.x + mx}px ${pop.translateY + jitter.y + my}px`,
        transformOrigin: motion === 'sway' || motion === 'march' ? '50% 90%' : '50% 60%',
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
