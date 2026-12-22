import React, { createContext, useContext } from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';

type CameraCtx = {
  readonly panX: number;
  readonly panY: number;
};

const VoxCameraContext = createContext<CameraCtx>({ panX: 0, panY: 0 });

type VoxCameraStageProps = {
  readonly durationInFrames: number;
  readonly fromScale?: number;
  readonly toScale?: number;
  readonly panX?: readonly [number, number];
  readonly panY?: readonly [number, number];
  readonly children: React.ReactNode;
};

export const VoxCameraStage: React.FC<VoxCameraStageProps> = ({
  durationInFrames,
  fromScale = 1.0,
  toScale = 1.055,
  panX = [0, -10],
  panY = [6, -14],
  children,
}) => {
  const frame = useCurrentFrame();
  const t = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.sin),
  });
  const scale = fromScale + (toScale - fromScale) * t;
  const cx = panX[0] + (panX[1] - panX[0]) * t;
  const cy = panY[0] + (panY[1] - panY[0]) * t;

  return (
    <VoxCameraContext.Provider value={{ panX: cx, panY: cy }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          scale,
          translate: `${cx * 0.45}px ${cy * 0.45}px`,
          transformOrigin: '50% 48%',
        }}
      >
        {children}
      </div>
    </VoxCameraContext.Provider>
  );
};

type ParallaxLayerProps = {
  readonly depth?: number; // 0.3 background, 1.0 mid, 1.5 foreground
  readonly children: React.ReactNode;
  readonly style?: React.CSSProperties;
};

export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({
  depth = 1,
  children,
  style,
}) => {
  const { panX, panY } = useContext(VoxCameraContext);
  const dx = panX * (depth - 0.45);
  const dy = panY * (depth - 0.45);
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        translate: `${dx}px ${dy}px`,
        pointerEvents: 'none',
        ...style,
      }}
    >
      {children}
    </div>
  );
};
