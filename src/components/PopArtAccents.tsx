import React from 'react';
import { useCurrentFrame } from 'remotion';
import { boilJitter, paperPopTransform, posterizeFrame } from '../style/motion';
import { THEME } from '../style/theme';

export type PopArtShapeVariant = 'triangle' | 'circle' | 'zigzag' | 'petal';

type PopArtShapeProps = {
  readonly variant: PopArtShapeVariant;
  readonly size: number;
  readonly color: string;
  readonly startFrame?: number;
  readonly rotateDeg?: number;
  readonly seed?: number;
  readonly drift?: boolean;
  readonly style?: React.CSSProperties;
};

export const PopArtShape: React.FC<PopArtShapeProps> = ({
  variant,
  size,
  color,
  startFrame = 0,
  rotateDeg = 0,
  seed = 19,
  drift = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;
  if (localFrame < 0) {
    return null;
  }

  const pop = paperPopTransform(localFrame, rotateDeg);
  const step = posterizeFrame(frame, 30, 10);
  const jitter = boilJitter(frame, seed, 1.4, 0.8);

  const driftX = drift ? Math.sin((step + seed) * 0.08) * 18 : 0;
  const driftY = drift ? ((step * 2.2 + seed * 17) % 190) - 45 : 0;
  const driftRot = drift ? Math.sin((step + seed) * 0.11) * 18 : 0;

  return (
    <div
      style={{
        position: 'absolute',
        width: size,
        height: variant === 'zigzag' ? Math.round(size * 0.42) : size,
        opacity: pop.opacity * (variant === 'petal' ? 0.88 : 0.96),
        scale: `${pop.scaleX} ${pop.scaleY}`,
        rotate: `${pop.rotate + jitter.rotate + driftRot}deg`,
        translate: `${jitter.x + driftX}px ${pop.translateY + jitter.y + driftY}px`,
        filter: 'drop-shadow(2px 4px 4px rgba(16, 10, 4, 0.24))',
        pointerEvents: 'none',
        ...style,
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox={variant === 'zigzag' ? '0 0 120 50' : '0 0 100 100'}
        style={{ display: 'block', overflow: 'visible' }}
      >
        {variant === 'triangle' ? (
          <polygon points="8,88 52,10 92,80" fill={color} />
        ) : null}
        {variant === 'circle' ? (
          <circle cx="50" cy="50" r="42" fill={color} />
        ) : null}
        {variant === 'zigzag' ? (
          <polyline
            points="4,36 24,12 44,36 64,12 84,36 104,12 116,28"
            fill="none"
            stroke={color}
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="miter"
          />
        ) : null}
        {variant === 'petal' ? (
          <path
            d="M50,8 C72,22 86,52 70,76 C58,92 38,88 26,72 C14,54 24,24 50,8 Z"
            fill={color}
          />
        ) : null}
      </svg>
    </div>
  );
};

type PopArtClusterProps = {
  readonly preset: 'crimson' | 'ochre' | 'indigo';
};

export const PopArtCluster: React.FC<PopArtClusterProps> = ({ preset }) => {
  if (preset === 'crimson') {
    return (
      <>
        <PopArtShape
          variant="triangle"
          size={62}
          color={THEME.chapter.cobaltTriangle}
          rotateDeg={-18}
          startFrame={2}
          seed={11}
          style={{ left: 32, top: 382 }}
        />
        <PopArtShape
          variant="circle"
          size={44}
          color={THEME.chapter.goldAccent}
          startFrame={6}
          seed={17}
          style={{ right: 44, top: 430 }}
        />
        <PopArtShape
          variant="zigzag"
          size={112}
          color={THEME.chapter.paperCream}
          rotateDeg={-12}
          startFrame={8}
          seed={23}
          style={{ right: 24, top: 760 }}
        />
        <PopArtShape
          variant="triangle"
          size={50}
          color={THEME.chapter.paperCream}
          rotateDeg={26}
          startFrame={10}
          seed={29}
          style={{ left: 26, top: 960 }}
        />
        <PopArtShape
          variant="circle"
          size={36}
          color={THEME.chapter.cobaltTriangle}
          startFrame={12}
          seed={37}
          style={{ right: 62, top: 1210 }}
        />
        <PopArtShape
          variant="zigzag"
          size={92}
          color={THEME.chapter.goldAccent}
          rotateDeg={8}
          startFrame={14}
          seed={41}
          style={{ left: 22, top: 1320 }}
        />
      </>
    );
  }

  if (preset === 'ochre') {
    return (
      <>
        <PopArtShape
          variant="triangle"
          size={58}
          color={THEME.chapter.cobaltTriangle}
          rotateDeg={20}
          startFrame={2}
          seed={43}
          style={{ right: 42, top: 355 }}
        />
        <PopArtShape
          variant="circle"
          size={48}
          color={THEME.chapter.vermilionDot}
          startFrame={5}
          seed={47}
          style={{ left: 30, top: 460 }}
        />
        <PopArtShape
          variant="zigzag"
          size={108}
          color={THEME.chapter.inkBlack}
          rotateDeg={-9}
          startFrame={8}
          seed={53}
          style={{ right: 20, top: 825 }}
        />
        <PopArtShape
          variant="triangle"
          size={52}
          color={THEME.chapter.vermilionDot}
          rotateDeg={-24}
          startFrame={10}
          seed={59}
          style={{ left: 24, top: 1020 }}
        />
        <PopArtShape
          variant="circle"
          size={42}
          color={THEME.chapter.cobaltTriangle}
          startFrame={12}
          seed={61}
          style={{ right: 48, top: 1265 }}
        />
        <PopArtShape
          variant="zigzag"
          size={96}
          color={THEME.chapter.paperCream}
          rotateDeg={11}
          startFrame={14}
          seed={67}
          style={{ left: 30, top: 1360 }}
        />
      </>
    );
  }

  return (
    <>
      <PopArtShape
        variant="triangle"
        size={56}
        color={THEME.chapter.cobaltTriangle}
        rotateDeg={-14}
        startFrame={2}
        seed={71}
        style={{ right: 44, top: 340 }}
      />
      <PopArtShape
        variant="circle"
        size={44}
        color={THEME.chapter.vermilionDot}
        startFrame={5}
        seed={73}
        style={{ left: 36, top: 495 }}
      />
      <PopArtShape
        variant="zigzag"
        size={108}
        color={THEME.chapter.goldAccent}
        rotateDeg={-10}
        startFrame={7}
        seed={79}
        style={{ right: 28, top: 790 }}
      />
      <PopArtShape
        variant="triangle"
        size={46}
        color={THEME.chapter.paperCream}
        rotateDeg={28}
        startFrame={9}
        seed={83}
        style={{ left: 28, top: 1060 }}
      />
      <PopArtShape
        variant="petal"
        size={34}
        color="#F2B8C6"
        rotateDeg={18}
        startFrame={0}
        seed={89}
        drift={true}
        style={{ left: 160, top: 280 }}
      />
      <PopArtShape
        variant="petal"
        size={28}
        color="#F7D1DA"
        rotateDeg={-22}
        startFrame={0}
        seed={97}
        drift={true}
        style={{ right: 175, top: 520 }}
      />
      <PopArtShape
        variant="petal"
        size={32}
        color="#EBA5B8"
        rotateDeg={32}
        startFrame={0}
        seed={103}
        drift={true}
        style={{ left: 720, top: 910 }}
      />
      <PopArtShape
        variant="petal"
        size={26}
        color="#F7D1DA"
        rotateDeg={-16}
        startFrame={0}
        seed={109}
        drift={true}
        style={{ left: 120, top: 1180 }}
      />
    </>
  );
};
